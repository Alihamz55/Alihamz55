# Sendal Jumatan. Musik: engine/music santai-01 (masjid) + santai-03 blues (pulang sial) CC0. SFX: engine/sfx (CC0) + tali sendal putus, langkah sendal jepit, rak kayu terseret (sintetis).
import numpy as np, wave, subprocess
SR=48000; DUR=1570/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m1=musikfile('santai-01-melty-afternoon',75); m3=musikfile('santai-03-droopy-socks-blues',75)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
def P(x,fr,g=1.0): place(sfx,x,F(fr),g)
def lp(x,k=6): return np.convolve(x,np.ones(k)/k,mode='same')
np.random.seed(12)
def plok():         # langkah sendal jepit
    n=int(0.07*SR); t=np.arange(n)/SR; return lp(np.random.randn(n),4)*np.exp(-t*70)+0.4*np.sin(2*np.pi*240*t)*np.exp(-t*60)
def snap():         # tali sendal putus
    n=int(0.18*SR); t=np.arange(n)/SR; x=np.random.randn(n)*np.exp(-t*40); x[:int(0.004*SR)]*=3; return x+0.6*np.sin(2*np.pi*(900-3000*t)*t)*np.exp(-t*25)
def kletak():       # kayu rak beradu
    n=int(0.09*SR); t=np.arange(n)/SR; f=np.random.choice([520,610,700]); return (np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*2.7*t))*np.exp(-t*55)+0.3*lp(np.random.randn(n),3)*np.exp(-t*80)
seg(m1,0,642,0,16,12,0.8)             # masjid
seg(m3,643,1437,0,12,14,0.85)         # pulang pincang + ketahuan
seg(m1,1438,1532,30,10,10,0.75)       # Jumat berikutnya
S('whooshes/whoosh-slow-medium.wav',0,0.25)
S('impacts/impact-light-soft.wav',28,0.35)            # syok
S('pops/pop-small-out.wav',433,0.35)                  # Bapak nunjuk
S('notifications/notification-failure-wobble.wav',515,0.3)   # RATING 1 bintang
for fr in range(643,668,12): P(plok(),fr,0.3)
P(snap(),668,0.55); S('impacts/impact-medium-firm.wav',668,0.35)   # PLETAK
S('notifications/notification-failure-fall.wav',700,0.25)
for fr in range(786,836,15): P(plok(),fr,0.28); P(plok(),fr+7,0.12)  # jalan pincang
S('everyday-props/props-shop-bell.wav',791,0.18)
S('tones/tone-ding-high.wav',1004,0.3)                # kilau sendal baru
S('risers-and-fallers/riser-2s-strong.wav',1180,0.18)
S('cinematic-hits/cinematic-slam-big.wav',1240,0.32)  # PELAKU: ORANG DALAM
S('notifications/notification-failure-deflate.wav',1426,0.3)
S('whooshes/whoosh-fast-soft.wav',1436,0.3)
S('impacts/impact-light-soft.wav',1504,0.25)
for fr in range(1508,1538,4): P(kletak(),fr+np.random.randint(0,2),0.4)   # rak ikut terseret
S('pops/pop-medium-in.wav',1530,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
