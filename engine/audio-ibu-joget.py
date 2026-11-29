# Musik: engine/music/santai-01-melty-afternoon (CC0). SFX: engine/sfx (CC0, wyzowl/sfx-kit). Joget pakai santai-08 (charleston).
import numpy as np, wave, subprocess
SR=48000; DUR=1479/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m1=musikfile('santai-01-melty-afternoon',DUR+1); m8=musikfile('santai-08-crumbly-charleston',30)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
seg(m1,0,420,0,0,10); seg(m8,427,486,0,4,2,1.2); seg(m1,500,553,15,8,6); seg(m8,555,618,2,4,4,1.2); seg(m1,700,772,18,10,6)
seg(m8,775,806,5,4,2,1.0); seg(m1,834,1316,25,15,10); seg(m1,1436,1479,40,10,20)
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
S('pops/pop-medium-in.wav',2,0.6)
S('bounce-spin-zoom/move-bounce.wav',424,0.5)
S('impacts/impact-heavy-hard.wav',486,1.0); S('everyday-props/props-shop-bell.wav',488,0.5)  # KLONTANG
S('whooshes/whoosh-fast-soft.wav',570,0.6)
S('cinematic-hits/cinematic-drum-big.wav',620,0.7)   # ASEP!
S('whooshes/whoosh-slow-medium.wav',772,0.5)
S('bounce-spin-zoom/move-spin.wav',802,0.7); S('impacts/impact-heavy-hard.wav',812,1.0)  # GUBRAK
S('notifications/notification-failure-deflate.wav',850,0.7)  # gosong
S('phone/phone-vibrate-table.wav',1004,0.4)
S('notifications/notification-success-ding-ding.wav',1200,0.7)
S('money/money-coins-pour.wav',1215,0.5)   # views naik
S('cinematic-hits/cinematic-slam-big.wav',1299,0.7)
S('notifications/notification-failure-wobble.wav',1322,0.6)
S('pops/pop-medium-in.wav',1436,0.7)
sfx=np.tanh(sfx*1.6)/np.tanh(1.6)
W('music.wav',music); W('sfx.wav',sfx)
