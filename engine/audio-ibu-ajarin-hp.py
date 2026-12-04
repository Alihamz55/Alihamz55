# Ibu Minta Diajarin HP. Musik: engine/music santai-02 (19.00-20.30) + santai-07 (22.00) + santai-01 (pagi) CC0. SFX: engine/sfx (CC0) + ketukan layar & kamera (sintetis).
import numpy as np, wave, subprocess
SR=48000; DUR=1485/30; N=int(DUR*SR); F=lambda fr: fr/30
BANK='/home/user/Alihamz55/engine/'
def W(name,x):
    x=x/(np.abs(x).max()+1e-9)*0.9
    with wave.open(name,'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
def place(buf,s,t0,g=1.0):
    i=int(t0*SR); j=min(N,i+len(s))
    if 0<=i<N: buf[i:j]+=s[:j-i]*g
def sfxfile(p):
    w=wave.open(BANK+'sfx/'+p); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
def musikfile(nama,dur):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',BANK+f'music/{nama}.mp3','-t',str(dur),'-ac','1','-ar','48000','-f','s16le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.int16).astype(np.float32)/32768
def fade(n,a,b):
    e=np.ones(n)
    if a: e[:a]=np.linspace(0,1,a)
    if b: e[-b:]=np.linspace(1,0,b)
    return e
music=np.zeros(N); sfx=np.zeros(N)
m2=musikfile('santai-02-sleepy-bossa',75); m7=musikfile('santai-07-warm-milk-nocturne',75); m1=musikfile('santai-01-melty-afternoon',75)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
def P(x,fr,g=1.0): place(sfx,x,F(fr),g)
np.random.seed(7)
def tap():
    n=int(0.035*SR); t=np.arange(n)/SR; return np.random.randn(n)*np.exp(-t*300)*0.5+np.sin(2*np.pi*1800*t)*np.exp(-t*250)
def shutter():
    n=int(0.18*SR); t=np.arange(n)/SR; x=np.random.randn(n)*(np.exp(-t*90)+0.7*np.exp(-np.maximum(t-0.09,0)*90)*(t>0.09)); return x
seg(m2,0,399,0,16,10,0.75)            # 19.00
seg(m2,400,784,14,8,10,0.7)           # 20.30
seg(m7,785,1289,0,10,10,0.7)          # 22.00 (lebih ngantuk)
seg(m1,1290,1445,0,12,12,0.75)        # pagi
S('whooshes/whoosh-fast-soft.wav',8,0.3)                       # HP disodorkan
S('time/time-clock.wav',4,0.25)
S('pops/pop-small-out.wav',150,0.35)                           # layar HP
for fr in (172,190,208): P(tap(),fr,0.35)
S('bounce-spin-zoom/move-bounce.wav',262,0.35)                 # klip rambut ditempel
S('notifications/notification-failure-wobble.wav',300,0.25)
S('time/time-clock.wav',400,0.3)                               # 20.30
P(shutter(),448,0.45); S('notifications/notification-success-ding-ding.wav',470,0.3)   # selfie terkirim
S('pops/pop-medium-in.wav',560,0.35)
S('impacts/impact-light-soft.wav',545,0.3)
S('time/time-clock.wav',785,0.3)                               # 22.00
S('notifications/notification-failure-deflate.wav',830,0.25)
S('pops/pop-small-out.wav',1040,0.35)                          # layar resep
S('impacts/impact-heavy-hard.wav',1112,0.35)                   # DITERUSKAN BALIK
S('whooshes/whoosh-slow-medium.wav',1290,0.3)                  # pagi
S('bounce-spin-zoom/move-bounce.wav',1332,0.3)                 # Bapak jepit klip
S('pops/pop-medium-in.wav',1446,0.7)                           # kartu penutup
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
