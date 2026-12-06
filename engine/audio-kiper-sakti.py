# Kiper Paling Sakti Se-RT. Musik: engine/music santai-06 (five beats on a cloud) + santai-03 (droopy socks blues, montase kebobolan) + santai-01 (melty afternoon, galon) CC0.
# SFX: engine/sfx (CC0) + sintetis: peluit wasit, tendangan bola, decit sepatu, dengung GOR.
import numpy as np, wave, subprocess
SR=48000; TOTAL=1388; DUR=TOTAL/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m6=rd(BANK+'music/santai-06-five-beats-on-a-cloud.mp3'); m3=rd(BANK+'music/santai-03-droopy-socks-blues.mp3'); m1=rd(BANK+'music/santai-01-melty-afternoon.mp3')
def seg(src,a,b,off,fi=10,fo=8,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,rd(BANK+'sfx/'+p),F(fr),g)
seg(m6,0,632,0,4,8,0.45)           # sok sakti
seg(m3,684,955,0,10,8,0.45)        # kebobolan terus (diam saat bola kena muka & galon masuk)
seg(m1,1010,TOTAL,0,10,30,0.42)    # galon jadi pahlawan
t=np.arange(N)/SR
hum=band(rng.standard_normal(N),60,300); hum/=np.abs(hum).max(); sfx+=hum*0.04
def peluit(d=0.5):
    n=int(d*SR); tt=np.arange(n)/SR; f=2900+120*np.sin(2*np.pi*28*tt); return np.sin(2*np.pi*np.cumsum(f)/SR)*fade(n,int(0.01*SR),int(0.08*SR))*0.6
place(sfx,peluit(),F(4),0.3); place(sfx,peluit(0.9),F(866),0.28)
def tendang():
    n=int(0.09*SR); tt=np.arange(n)/SR; return (np.sin(2*np.pi*90*tt)*np.exp(-tt/0.025)+band(rng.standard_normal(n),200,2500)*np.exp(-tt/0.01)*0.4)
def decit():
    n=int(0.12*SR); tt=np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(np.linspace(2600,3300,n))/SR)*fade(n,int(0.01*SR),int(0.05*SR))
K1,K2,K3,HIT,MON,GPOP,KG,SAVE=185,378,632,648,817,955,975,990
MONK=[MON+4+k*3.3 for k in range(14)]
for k in [K1,K2,K3,KG]+MONK: place(sfx,tendang(),F(k),0.5 if k not in MONK else 0.3)
for k in [K1,K2,K3,KG]: place(sfx,decit(),F(k-12),0.12); place(sfx,decit(),F(k-6),0.1)
for fr in (K1+22,K2+20): S('swishes-and-zips/swish-hard.wav',fr,0.3)      # bola nyangkut jaring
for k in MONK: S('swishes-and-zips/swish-hard.wav',k+6,0.12)
S('tones/tone-ding-high.wav',120,0.25)                                     # kilau "sakti"
S('notifications/notification-failure-wobble.wav',K1+26,0.3)               # gol 1
S('whooshes/whoosh-fast-soft.wav',K2+2,0.35)                               # loncat
S('impacts/impact-medium-firm.wav',404,0.35)                               # mendarat
S('notifications/notification-failure-fall.wav',K2+24,0.28)
S('impacts/impact-heavy-hard.wav',HIT,0.5)                                 # BUGH
S('bounce-spin-zoom/move-spring.wav',662,0.35)                             # masuk jaring
S('notifications/notification-success-ding-ding.wav',770,0.25)             # bola diamankan
S('whooshes/whoosh-slow-medium.wav',MON,0.28); S('time/time-clock.wav',MON+4,0.2)
S('appear-and-vanish/appear-poof.wav',GPOP,0.45)                           # galon masuk gawang
S('impacts/impact-light-soft.wav',SAVE,0.45); S('bounce-spin-zoom/move-bounce.wav',SAVE+1,0.35)
S('celebration/celebration-applause-small.wav',SAVE+6,0.35)
S('celebration/celebration-popper.wav',1005,0.3)                           # man of the match
S('notifications/notification-failure-deflate.wav',1030,0.22)
S('pops/pop-medium-in.wav',1300,0.35)                                      # manajer galon
S('pops/pop-medium-in.wav',1362,0.6)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
