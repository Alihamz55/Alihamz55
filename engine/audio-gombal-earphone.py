# Musik: engine/music/santai-01-melty-afternoon (CC0). SFX: engine/sfx (CC0, wyzowl/sfx-kit). Gombal Pakai Earphone: musik santai-01 + SFX telepon, bzzt sinyal (sintetis), boing.
import numpy as np, wave, subprocess
SR=48000; DUR=1444/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m1=musikfile('santai-01-melty-afternoon',60)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
seg(m1,0,MAU:=1118,0,0,4)
seg(m1,1124,1444,30,8,30)
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
def bzzt(dur=0.45):  # statik sinyal nyasar (sintetis)
    n=int(dur*SR); t=np.arange(n)/SR; rng=np.random.default_rng(7)
    x=rng.standard_normal(n)*(0.5+0.5*np.sign(np.sin(2*np.pi*23*t)))*np.exp(-t*2.5)+0.4*np.sign(np.sin(2*np.pi*120*t))*np.exp(-t*4)
    return x*0.5
S('pops/pop-medium-in.wav',2,0.6)
S('bounce-spin-zoom/move-spring.wav',135,0.4)
S('tones/tone-ding-high.wav',284,0.35)
S('phone/phone-ring-classic.wav',379,0.45)
place(sfx,bzzt(),F(436),0.8); S('cinematic-hits/cinematic-slam-big.wav',549,0.45)
S('notifications/notification-failure-knock.wav',662,0.4)
S('bounce-spin-zoom/move-bounce.wav',786,0.5); place(sfx,bzzt(0.3),F(843),0.6)
S('cinematic-hits/cinematic-drum-big.wav',935,0.45)
S('celebration/celebration-popper.wav',MAU,0.55); S('celebration/celebration-confetti.wav',MAU+4,0.4)
S('appear-and-vanish/appear-poof.wav',1158,0.6); S('notifications/notification-failure-wobble.wav',1180,0.45)
place(sfx,bzzt(0.3),F(1225),0.6)
S('impacts/impact-medium-firm.wav',1356,0.6)
S('notifications/notification-failure-deflate.wav',1395,0.45)
S('pops/pop-medium-in.wav',1414,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
