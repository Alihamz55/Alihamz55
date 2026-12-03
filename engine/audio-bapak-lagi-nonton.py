# Bapak Tidur Tapi Lagi Nonton. Musik: engine/music santai-05 (malam) + santai-01 (dapur) CC0. SFX: engine/sfx (CC0) + ngorok & klik remote (sintetis).
import numpy as np, wave, subprocess
SR=48000; DUR=1503/30; N=int(DUR*SR); F=lambda fr: fr/30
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
def fade(n,a,b):  # envelope 0..1, fade in over a samples, out over b samples
    e=np.ones(n); 
    if a: e[:a]=np.linspace(0,1,a)
    if b: e[-b:]=np.linspace(1,0,b)
    return e
music=np.zeros(N); sfx=np.zeros(N)
m5=musikfile('santai-05-pillow-waltz',75); m1=musikfile('santai-01-melty-afternoon',75)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
def P(x,fr,g=1.0): place(sfx,x,F(fr),g)
def lp(x,k=6): return np.convolve(x,np.ones(k)/k,mode='same')
np.random.seed(13)
def snore(d=1.6):   # ngorok: noise berdesis + dengung rendah
    n=int(d*SR); t=np.arange(n)/SR; env=np.sin(np.pi*t/d)**2
    x=lp(np.random.randn(n),18)*(0.6+0.4*np.sign(np.sin(2*np.pi*28*t)))+0.5*np.sin(2*np.pi*70*t)*(np.sin(2*np.pi*28*t)>0)
    return x*env
def klik():
    n=int(0.04*SR); t=np.arange(n)/SR; return np.random.randn(n)*np.exp(-t*220)+0.6*np.sin(2*np.pi*2400*t)*np.exp(-t*160)
LINES=[(12,113),(126,194),(218,299),(313,385),(407,522),(549,651),(661,769),(790,858),(885,1023),(1054,1119),(1144,1311),(1368,1450)]
busy=lambda fr: any(a-6<=fr<=b+4 for a,b in LINES)
seg(m5,0,548,0,16,10,0.75)            # ruang tengah malam
seg(m1,549,779,0,10,10,0.7)           # dapur
seg(m5,780,1319,18,10,10,0.75)
seg(m5,1320,1470,40,12,12,0.7)        # malam berikutnya
for fr in list(range(0,548,62))+list(range(780,1319,62)):    # Bapak ngorok (hanya di sela dialog)
    if not busy(fr) and not busy(fr+40): P(snore(),fr,0.22)
for fr in range(1330,1365,60): P(snore(1.2),fr,0.16)
P(klik(),100,0.45); S('whooshes/whoosh-fast-soft.wav',96,0.25)          # ambil remote
P(klik(),160,0.5); S('bounce-spin-zoom/move-bounce.wav',162,0.3)        # kartun
S('swishes-and-zips/swish-hard.wav',220,0.35); P(klik(),226,0.5)        # remote direbut
S('impacts/impact-light-soft.wav',228,0.3)
S('notifications/notification-failure-wobble.wav',525,0.22)
S('tones/tone-ding-high.wav',1000,0.35); S('notifications/notification-success-ding-ding.wav',1004,0.25)   # 100% BENAR
S('impacts/impact-heavy-hard.wav',1088,0.35)                            # BLUETOOTH
S('whooshes/whoosh-slow-medium.wav',1318,0.3)
S('pops/pop-small-out.wav',1374,0.35)                                   # HP diambil
S('pops/pop-medium-in.wav',1462,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
