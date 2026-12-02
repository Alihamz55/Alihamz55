# Musik: engine/music/santai-01-melty-afternoon (CC0). SFX: engine/sfx (CC0, wyzowl/sfx-kit). Asep Kenalan Nona Ambon: wobble tiap salah paham, ding kamus, popper 'seng = atap', deflate saat dijelaskan.
import numpy as np, wave, subprocess
SR=48000; DUR=1453/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m1=musikfile('santai-01-melty-afternoon',75)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
seg(m1,0,762,0,0,3)
seg(m1,800,1300,26,8,4)
seg(m1,1306,1453,48,8,30,0.8)
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
S('pops/pop-medium-in.wav',2,0.6)
S('notifications/notification-failure-wobble.wav',268,0.4); S('pops/pop-small-out.wav',344,0.4); S('tones/tone-ding-high.wav',362,0.35)
S('cinematic-hits/cinematic-slam-big.wav',457,0.35); S('pops/pop-small-out.wav',529,0.4); S('tones/tone-ding-high.wav',547,0.35)
S('notifications/notification-failure-knock.wav',766,0.45)
S('celebration/celebration-popper.wav',806,0.4); S('bounce-spin-zoom/move-bounce.wav',830,0.4)
S('notifications/notification-failure-deflate.wav',909,0.45); S('tones/tone-ding-high.wav',927,0.35)
S('whooshes/whoosh-fast-soft.wav',985,0.4)
S('impacts/impact-medium-firm.wav',1107,0.55)
S('bounce-spin-zoom/move-bounce.wav',1168,0.4)
S('notifications/notification-failure-fall.wav',1320,0.4)
S('pops/pop-medium-in.wav',1428,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
