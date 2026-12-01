# Musik: engine/music/santai-01-melty-afternoon (CC0). SFX: engine/sfx (CC0, wyzowl/sfx-kit). Satu Love, Satu RT Heboh: musik santai-01 + SFX notif/HP.
import numpy as np, wave, subprocess
SR=48000; DUR=1557/30; N=int(DUR*SR); F=lambda fr: fr/30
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
seg(m1,0,1100,0,0,8)
seg(m1,1103,1557,20,6,30)
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
S('pops/pop-medium-in.wav',2,0.6); S('pops/pop-small-out.wav',22,0.5)
S('pops/pop-large-bubble.wav',112,0.7); S('notifications/notification-success-ding-ding.wav',114,0.4)
S('impacts/impact-medium-firm.wav',145,0.6)
for fr in (322,330,372,395,418): S('pops/pop-small-out.wav',fr,0.5)
S('phone/phone-vibrate-table.wav',435,0.5)
S('phone/phone-ring-classic.wav',458,0.35)
S('money/money-register.wav',545,0.5)
S('whooshes/whoosh-fast-hard.wav',606,0.5)
S('phone/phone-vibrate-table.wav',836,0.6); S('notifications/notification-success-ding-ding.wav',905,0.5)
S('risers-and-fallers/riser-2s-strong.wav',935,0.35)
S('pops/pop-medium-in.wav',1040,0.5)
S('risers-and-fallers/faller-1s-strong.wav',1170,0.5); S('notifications/notification-failure-deflate.wav',1195,0.6)
S('cinematic-hits/cinematic-drum-big.wav',1340,0.55)
S('impacts/impact-medium-firm.wav',1470,0.7); S('notifications/notification-failure-wobble.wav',1475,0.5)
S('pops/pop-medium-in.wav',1536,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
