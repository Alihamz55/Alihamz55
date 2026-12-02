# Musik: engine/music/santai-02-sleepy-bossa (CC0). SFX: engine/sfx (CC0, wyzowl/sfx-kit). Ngedate In This Economy: koin saldo turun, popper saat diterima, gagal saat 2045.
import numpy as np, wave, subprocess
SR=48000; DUR=1360/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m1=musikfile('santai-02-sleepy-bossa',75)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
seg(m1,0,936,0,0,4)
seg(m1,944,1230,32,6,4)
seg(m1,1236,1360,50,8,30,0.8)
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
S('pops/pop-medium-in.wav',2,0.6)
S('money/money-coin-drop.wav',128,0.45)
S('bounce-spin-zoom/move-bounce.wav',341,0.5); S('money/money-coin-drop.wav',345,0.35)
S('notifications/notification-failure-wobble.wav',420,0.4)
S('pops/pop-small-out.wav',462,0.45)
S('whooshes/whoosh-fast-soft.wav',552,0.45); S('money/money-coin-drop.wav',558,0.35)
S('notifications/notification-failure-knock.wav',640,0.45)
S('pops/pop-small-out.wav',742,0.4); S('tones/tone-ding-high.wav',766,0.35)
S('cinematic-hits/cinematic-slam-big.wav',938,0.4); S('celebration/celebration-popper.wav',944,0.45)
S('bounce-spin-zoom/move-bounce.wav',979,0.45)
S('notifications/notification-failure-deflate.wav',1098,0.45)
S('impacts/impact-medium-firm.wav',1180,0.6); S('notifications/notification-failure-fall.wav',1186,0.4)
S('notifications/notification-failure-wobble.wav',1290,0.4)
S('pops/pop-medium-in.wav',1336,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
