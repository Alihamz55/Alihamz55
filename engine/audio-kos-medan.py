# Kos Bareng Anak Medan. Musik: santai-08 + santai-02 + santai-04 (CC0). SFX: bank engine/sfx + sintetis: jangkrik, burung, langkah, ban didorong.
import numpy as np, wave, subprocess
SR=48000; TOTAL=1489; DUR=TOTAL/30; N=int(DUR*SR); F=lambda fr: fr/30
BANK='/home/user/Alihamz55/engine/'
rng=np.random.default_rng(11)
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
def band(x,lo,hi):
    X=np.fft.rfft(x); fq=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X*((fq>lo)&(fq<hi)),len(x))
def env(points):
    t=np.arange(N)/SR*30; fr=[p[0] for p in points]; g=[p[1] for p in points]; return np.interp(t,fr,g)
music=np.zeros(N); sfx=np.zeros(N)
m8=rd(BANK+'music/santai-08-crumbly-charleston.mp3'); m4=rd(BANK+'music/santai-04-snail-march.mp3'); m2=rd(BANK+'music/santai-02-sleepy-bossa.mp3')
def seg(src,a,b,off,fi=10,fo=8,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,rd(BANK+'sfx/'+p),F(fr),g)
MOVE,RING,PUNCH,PAGI,CARD=303,545,847,1192,1462
seg(m8,90,RING-4,0,20,6,0.36)            # malam, habis teriakan pembuka
seg(m2,600,PUNCH-12,0,30,4,0.3)          # telepon Mamak: lembut
seg(m4,900,PAGI-6,0,20,6,0.34)           # ke pajak
seg(m8,PAGI+4,TOTAL,30,15,30,0.38)       # pagi seminggu kemudian
t=np.arange(N)/SR
# jangkrik malam
cr=np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*26*t)>0.3)*(np.sin(2*np.pi*0.6*t)>-0.2); sfx+=cr*0.025*(t<F(PAGI))
# burung pagi
for k in range(7):
    t0=F(PAGI)+0.6+k*1.3+rng.random()*0.5; n=int(0.18*SR); tt=np.arange(n)/SR; f0=2600+900*np.sin(2*np.pi*9*tt)
    place(sfx,np.sin(2*np.pi*np.cumsum(f0)/SR)*np.sin(np.pi*tt/0.18)*0.4,t0,0.25)
def step(g=1.0):
    n=int(0.09*SR); tt=np.arange(n)/SR; return band(rng.standard_normal(n),80,1800)*np.exp(-tt*55)*g
for k in range(4): place(sfx,step(),F(81+k*5),0.3)
for k in range(8): place(sfx,step(),F(PAGI+k*5),0.3)
# dorong motor: gesekan ban
n=int(1.5*SR); tt=np.arange(n)/SR; place(sfx,band(rng.standard_normal(n),100,900)*np.sin(np.pi*tt/1.5)*0.6,F(MOVE+4),0.35)
S('impacts/impact-medium-firm.wav',12,0.35)                 # WOI!
S('impacts/impact-medium-firm.wav',458,0.3)
S('notifications/notification-failure-wobble.wav',215,0.18)
S('phone/phone-ring-classic.wav',RING,0.3)
S('impacts/impact-heavy-hard.wav',PUNCH+1,0.4)
S('notifications/notification-failure-wobble.wav',1110,0.18)
S('whooshes/whoosh-slow-medium.wav',PAGI-4,0.28)
S('impacts/impact-light-soft.wav',1251,0.25)
S('notifications/notification-success-ding-ding.wav',1434,0.2)
S('pops/pop-medium-in.wav',CARD,0.6)
for fr0 in (100,1015,1120): S('pops/pop-small-out.wav',fr0,0.25)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
