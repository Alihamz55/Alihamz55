# Asep Pertama Kali Nge-Gym. Musik: engine/music santai-08 (crumbly charleston) + santai-06 CC0. SFX: engine/sfx (CC0)
# + sintetis: peluit coach, dengung treadmill yang makin cepat, sepeda statis "wrrr", detak jantung.
import numpy as np, wave, subprocess
SR=48000; TOTAL=1559; DUR=TOTAL/30; N=int(DUR*SR); F=lambda fr: fr/30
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
seg(m8,0,1050,0,6,14,0.5)          # latihan
seg(m6,1050,1283,0,8,6,0.45)       # twist gorengan
seg(m6,1362,TOTAL,8,12,30,0.45)    # (diam saat "dua ribu kalori")
# peluit coach
def peluit(d=0.45):
    n=int(d*SR); t=np.arange(n)/SR; f=2900+120*np.sin(2*np.pi*28*t); return np.sin(2*np.pi*np.cumsum(f)/SR)*fade(n,int(0.01*SR),int(0.08*SR))*0.6
for fr in (112,222,506,786): place(sfx,peluit(),F(fr),0.32)
# detak jantung di hook
beat=lambda: np.sin(2*np.pi*55*np.arange(int(0.12*SR))/SR)*np.exp(-np.arange(int(0.12*SR))/(0.03*SR))
for t in np.arange(0.2,3.6,0.36): place(sfx,beat(),t,0.5); place(sfx,beat(),t+0.13,0.35)
# treadmill: dengung motor naik terus
i0,i1=int(F(500)*SR),int(F(612)*SR); n=i1-i0; t=np.arange(n)/SR; fr_=np.linspace(70,260,n)
hum=(np.sin(2*np.pi*np.cumsum(fr_)/SR)+0.4*np.sin(4*np.pi*np.cumsum(fr_)/SR))*np.linspace(0.3,1,n)*fade(n,int(0.2*SR),int(0.02*SR)); sfx[i0:i1]+=hum*0.18
S('whooshes/whoosh-fast-hard.wav',612,0.5)              # terlempar
S('impacts/impact-heavy-hard.wav',629,0.45)             # nabrak samsak
S('bounce-spin-zoom/move-spring.wav',633,0.35)
S('swishes-and-zips/swish-hard.wav',650,0.2)            # melorot
S('impacts/impact-light-soft.wav',490,0.4)              # Asep jatuh telentang
S('bounce-spin-zoom/move-spring.wav',398,0.3)           # Asep yang keangkat
# sepeda statis "wrrr"
i0,i1=int(F(789)*SR),int(F(1046)*SR); n=i1-i0; t=np.arange(n)/SR
rng=np.random.default_rng(3); wr=rng.standard_normal(n)*(0.5+0.5*np.sin(2*np.pi*2.2*t)); X=np.fft.rfft(wr); fq=np.fft.rfftfreq(n,1/SR); wr=np.fft.irfft(X*((fq>150)&(fq<900)),n)
sfx[i0:i1]+=wr/np.abs(wr).max()*0.08*fade(n,int(0.2*SR),int(0.3*SR))
S('whooshes/whoosh-slow-medium.wav',886,0.3)            # 1 jam kemudian
S('time/time-clock.wav',890,0.25)
S('tones/tone-ding-high.wav',930,0.35)                  # layar kalori
S('notifications/notification-failure-deflate.wav',945,0.35)
S('appear-and-vanish/appear-burst.wav',1052,0.35)       # kantong gorengan
S('pops/pop-medium-in.wav',1170,0.4)
S('impacts/impact-medium-firm.wav',1232,0.35)           # punch (kick)
S('notifications/notification-failure-fall.wav',1290,0.35)   # +2.000 kkal
S('notifications/notification-failure-wobble.wav',1425,0.25)
S('pops/pop-medium-in.wav',1530,0.6)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
