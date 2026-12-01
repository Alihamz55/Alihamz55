# Musik: engine/music/santai-01-melty-afternoon (CC0). SFX: engine/sfx (CC0, wyzowl/sfx-kit). Long Lonely December: lagu pengguna (src/dec.mp3) 0-17.2 dtk, scratch, lalu musik konyol CC0.
import numpy as np, wave, subprocess
SR=48000; DUR=1198/30; N=int(DUR*SR); F=lambda fr: fr/30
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
raw=subprocess.run(['ffmpeg','-loglevel','error','-i','src/dec.mp3','-t','17.4','-ac','1','-ar','48000','-f','s16le','-'],capture_output=True).stdout
song=np.frombuffer(raw,np.int16).astype(np.float32)/32768
n=int(17.2*SR); song=song[:n]*fade(n,int(0.05*SR),int(0.12*SR)); music[:n]+=song*1.0
m8=musikfile('santai-08-crumbly-charleston',30)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
seg(m8,560,1198,0,15,30,0.55)
def scratch(d=0.45):
    k=int(d*SR); t=np.arange(k)/SR; f=600+1800*np.abs(np.sin(2*np.pi*3.2*t)); ph=2*np.pi*np.cumsum(f)/SR
    rng=np.random.default_rng(3); return (0.6*np.sign(np.sin(ph))*0.5+rng.standard_normal(k)*0.4)*np.exp(-t/0.25)
place(sfx,scratch(),F(516),1.0)
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
S('impacts/impact-heavy-hard.wav',536,0.7)     # pintu dibuka
S('pops/pop-medium-in.wav',4,0.4)
S('cinematic-hits/cinematic-drum-big.wav',905,0.7)
S('everyday-props/props-splash.wav',1006,0.6)
S('notifications/notification-failure-deflate.wav',1120,0.6)
S('pops/pop-medium-in.wav',1156,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
