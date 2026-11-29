# Musik: engine/music/santai-01-melty-afternoon (CC0). SFX: engine/sfx (CC0, wyzowl/sfx-kit). Sedih pakai santai-03 (blues).
import numpy as np, wave, subprocess
SR=48000; DUR=1345/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m1=musikfile('santai-01-melty-afternoon',40); m3=musikfile('santai-03-droopy-socks-blues',40)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
seg(m1,0,752,0,0,8); seg(m3,790,1000,0,20,10); seg(m3,1080,1345,8,20,30)
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
S('notifications/notification-success-ding-ding.wav',14,0.8); S('money/money-coins-pour.wav',20,0.5)
for fr in (250,388,554): S('money/money-register.wav',fr,0.7)
S('notifications/notification-failure-fall.wav',757,0.9)
def whistle(d=0.9):
    n=int(d*SR); t=np.arange(n)/SR; f=2900+120*np.sign(np.sin(2*np.pi*28*t)); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.08)*0.6
place(sfx,whistle(),F(998),0.8)
S('money/money-coin-drop.wav',1060,0.8)
S('notifications/notification-failure-wobble.wav',1078,0.6)
S('pops/pop-medium-in.wav',1300,0.7)
sfx=np.tanh(sfx*5)/np.tanh(5)
W('music.wav',music); W('sfx.wav',sfx)
