# Musik: engine/music/santai-08-crumbly-charleston (CC0). SFX: engine/sfx (CC0, wyzowl/sfx-kit). Demi Gratis Ongkir: detak jam hitung mundur, kasir, bel pintu, efek gagal.
import numpy as np, wave, subprocess
SR=48000; DUR=1501/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m1=musikfile('santai-08-crumbly-charleston',75)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
seg(m1,0,328,0,0,4,0.8)
seg(m1,336,1198,11,4,4)
seg(m1,1232,1501,40,10,30)
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
S('pops/pop-medium-in.wav',2,0.6)
for fr in range(20,259,30): S('time/time-clock.wav',fr,0.25)
for fr in (259,283,306): S('tones/tone-ding-high.wav',fr,0.35)
S('risers-and-fallers/riser-2s-strong.wav',270,0.3)
S('cinematic-hits/cinematic-slam-big.wav',330,0.5)
S('money/money-register.wav',363,0.5); S('celebration/celebration-popper.wav',400,0.4)
S('pops/pop-large-bubble.wav',470,0.4)
S('notifications/notification-failure-deflate.wav',560,0.5)
S('cinematic-hits/cinematic-drum-big.wav',627,0.45)
S('whooshes/whoosh-slow-medium.wav',733,0.5)
S('money/money-coins-pour.wav',790,0.45)
S('notifications/notification-success-ding-ding.wav',905,0.45); S('notifications/notification-failure-wobble.wav',935,0.35)
S('everyday-props/props-doorbell.wav',946,0.5)
S('whooshes/whoosh-fast-soft.wav',1118,0.45)
S('pops/pop-small-out.wav',1200,0.6); S('notifications/notification-failure-fall.wav',1222,0.4)
S('phone/phone-vibrate-table.wav',1279,0.35)
S('impacts/impact-medium-firm.wav',1440,0.55)
S('pops/pop-medium-in.wav',1478,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
