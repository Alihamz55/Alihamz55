# Asep Wearing vs Styling. Musik: engine/music santai-08 (kamar, konten) + santai-06 (halaman) CC0. SFX: engine/sfx (CC0).
import numpy as np, wave, subprocess
SR=48000; DUR=1550/30; N=int(DUR*SR); F=lambda fr: fr/30
BANK='/home/user/Alihamz55/engine/'
def W(name,x):
    x=x/(np.abs(x).max()+1e-9)*0.9
    with wave.open(name,'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
def place(buf,s,t0,g=1.0):
    i=int(t0*SR); j=min(N,i+len(s))
    if 0<=i<N: buf[i:j]+=s[:j-i]*g
def rd(path):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',path,'-ac','1','-ar','48000','-f','s16le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.int16).astype(np.float32)/32768
def fade(n,a,b):
    e=np.ones(n)
    if a: e[:a]=np.linspace(0,1,a)
    if b: e[-b:]=np.linspace(1,0,b)
    return e
music=np.zeros(N); sfx=np.zeros(N)
m8=rd(BANK+'music/santai-08-crumbly-charleston.mp3'); m6=rd(BANK+'music/santai-06-five-beats-on-a-cloud.mp3')
def seg(src,a,b,off,fi=10,fo=8,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,rd(BANK+'sfx/'+p),F(fr),g)
seg(m8,0,560,0,6,12,0.6)
seg(m6,568,1150,0,12,14,0.6)          # musik turun saat punchline gorden
seg(m6,1300,1514,25,14,10,0.5)
for t in (66,168,210): S('appear-and-vanish/appear-poof.wav',t-2,0.45); S('whooshes/whoosh-fast-soft.wav',t-6,0.3)
S('bounce-spin-zoom/'+__import__('os').listdir(BANK+'sfx/bounce-spin-zoom')[0],250,0.25)
S('everyday-props/props-doorbell.wav',255,0.0)
S('whooshes/whoosh-slow-medium.wav',568,0.3)
S('appear-and-vanish/appear-poof.wav',638,0.45)
S('notifications/notification-failure-wobble.wav',880,0.3)
S('impacts/impact-light-soft.wav',925,0.3)
S('risers-and-fallers/faller-1s-strong.wav',1140,0.25)
S('impacts/impact-medium-firm.wav',1268,0.4)                 # "diiket"
S('notifications/notification-failure-thud.wav',1330,0.35)
S('pops/pop-medium-in.wav',1514,0.6)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
