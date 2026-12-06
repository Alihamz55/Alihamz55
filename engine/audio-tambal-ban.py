# Cuma Tambal Ban, Kang. Musik: santai-03 + santai-02 + santai-05 (CC0). SFX: bank engine/sfx + sintetis: decit ban kempes, detak stetoskop + flatline, kunci beradu, stempel.
import numpy as np, wave, subprocess
SR=48000; TOTAL=1494; DUR=TOTAL/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m3=rd(BANK+'music/santai-03-droopy-socks-blues.mp3'); m2=rd(BANK+'music/santai-02-sleepy-bossa.mp3'); m5=rd(BANK+'music/santai-05-pillow-waltz.mp3')
def seg(src,a,b,off,fi=10,fo=8,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,rd(BANK+'sfx/'+p),F(fr),g)
STET,MON,MONE,TOT,SALAH,UCIN,STET2,JLN,CARD=140,440,508,690,878,930,1100,1185,1468
seg(m3,0,SALAH-1,0,4,4,0.42)           # bengkel (berhenti saat stempel SALAH MOTOR)
seg(m2,SALAH+40,JLN-4,0,20,10,0.4)     # Ucup datang
seg(m5,JLN,TOTAL,0,14,30,0.42)         # jalan pulang magrib
def squeak(d=0.16):   # ban kempes "plek" karet
    n=int(d*SR); tt=np.arange(n)/SR; x=np.sin(2*np.pi*np.cumsum(220+160*np.exp(-tt*30))/SR)*np.exp(-tt*18)
    x+=band(rng.standard_normal(n),100,900)*np.exp(-tt*30)*0.6; return x*0.6
for k in range(0,70,11): place(sfx,squeak(),F(k+3),0.35)
for k in range(JLN+6,CARD-10,14): place(sfx,squeak(),F(k),0.22)
def thump(d=0.22):   # detak lewat stetoskop
    n=int(d*SR); tt=np.arange(n)/SR; return np.sin(2*np.pi*55*tt)*np.exp(-tt*22)
def flat(d):          # monitor jantung "tiiiit"
    n=int(d*SR); tt=np.arange(n)/SR; return np.sin(2*np.pi*1000*tt)*0.35*fade(n,int(0.01*SR),int(0.06*SR))
for fr0 in (STET+6,STET+12): place(sfx,thump(),F(fr0),0.5)
place(sfx,flat(0.8),F(168),0.35)
for k in range(10): place(sfx,thump(0.15),F(STET2+8+k*5),0.45)   # dada Ucup deg-degan
def clank(d=0.25,f0=2400):   # kunci pas beradu
    n=int(d*SR); tt=np.arange(n)/SR; x=sum(np.sin(2*np.pi*f0*r*tt)*np.exp(-tt*(14+6*r)) for r in (1,1.47,2.09,2.76))
    return x*0.25+band(rng.standard_normal(n),2000,8000)*np.exp(-tt*90)*0.4
for k,fr0 in enumerate(range(MON,MONE,5)): place(sfx,clank(f0=2000+300*(k%4)),F(fr0+1),0.22)
S('whooshes/whoosh-slow-medium.wav',MON-2,0.28); S('time/time-clock.wav',MON+4,0.18)
S('money/money-register.wav',165,0.25)
for fr0 in (380,410,MON+6,MON+18,MON+30,MON+42,MON+54): S('money/money-coin-drop.wav',fr0,0.2)
S('tones/tone-ding-high.wav',650,0.18)
S('money/money-register.wav',TOT,0.35); S('impacts/impact-medium-firm.wav',TOT,0.3)
S('impacts/impact-heavy-hard.wav',SALAH,0.45); S('notifications/notification-failure-wobble.wav',SALAH+12,0.25)
S('notifications/notification-failure-fall.wav',963,0.22)
S('whooshes/whoosh-fast-soft.wav',JLN-3,0.25)
S('notifications/notification-failure-deflate.wav',1440,0.2)
S('pops/pop-medium-in.wav',CARD,0.6)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
