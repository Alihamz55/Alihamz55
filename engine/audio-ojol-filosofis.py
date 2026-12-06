# Ojol Filosofis. Musik: santai-06 + santai-01 + santai-07 (CC0). SFX: bank engine/sfx + sintetis: seruput kopi, langkah, lalu lintas pagi, tik-tok jam.
import numpy as np, wave, subprocess
SR=48000; TOTAL=1491; DUR=TOTAL/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m6=rd(BANK+'music/santai-06-five-beats-on-a-cloud.mp3'); m1=rd(BANK+'music/santai-01-melty-afternoon.mp3'); m7=rd(BANK+'music/santai-07-warm-milk-nocturne.mp3')
def seg(src,a,b,off,fi=10,fo=8,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,rd(BANK+'sfx/'+p),F(fr),g)
JUMP,JUMPE,REV,BAYAR,JLN,PINTU,SORE,CARD=561,593,886,1140,1182,1224,1235,1466
seg(m6,0,REV-1,0,4,4,0.42)              # pagi santai (berhenti saat "Itu. Sebelah.")
seg(m1,940,PINTU-1,0,20,4,0.38)         # habis reveal
seg(m7,SORE+4,TOTAL,0,20,30,0.42)       # sore ngopi
t=np.arange(N)/SR
# lalu lintas pagi pelan (sampai sore)
tr=band(rng.standard_normal(N),60,500); tr/=np.abs(tr).max(); sfx+=tr*0.05*(1+0.5*np.sin(2*np.pi*0.13*t))*(t<F(SORE))
def vroom(d=2.2):
    n=int(d*SR); tt=np.arange(n)/SR; f0=95+25*np.sin(np.pi*tt/d); x=np.sign(np.sin(2*np.pi*np.cumsum(f0)/SR))*0.4+band(rng.standard_normal(n),80,1500)*0.3
    return band(x,60,2500)*np.sin(np.pi*tt/d)**2*0.5
for fr0 in (200,700,1050): place(sfx,vroom(),F(fr0),0.18)
def step(g=1.0):
    n=int(0.09*SR); tt=np.arange(n)/SR; return band(rng.standard_normal(n),80,1800)*np.exp(-tt*55)*g
for k in range(0,45,5): place(sfx,step(),F(k),0.35)
for k in range(12): place(sfx,step(),F(JLN+k*(PINTU-JLN)/12),0.4)
def slurp(d=0.55):
    n=int(d*SR); tt=np.arange(n)/SR; x=band(rng.standard_normal(n),900,6000)*(0.5+0.5*np.sin(2*np.pi*14*tt))**2
    return x*np.sin(np.pi*tt/d)*0.6
for a,b in [[128,150],[540,575],[826,851],[890,920],[1330,1344],[1380,1420]]: place(sfx,slurp(min(0.8,(b-a)/30)),F(a+2),0.3)
S('whooshes/whoosh-slow-medium.wav',JUMP-2,0.28); S('time/time-clock.wav',JUMP+2,0.22)
S('impacts/impact-medium-firm.wav',REV+20,0.3); S('tones/tone-ding-high.wav',REV+22,0.2)
S('notifications/notification-failure-wobble.wav',935,0.2)
S('money/money-register.wav',BAYAR,0.28)
for fr0 in (BAYAR+14,BAYAR+28): S('money/money-coin-drop.wav',fr0,0.2)
S('impacts/impact-heavy-hard.wav',PINTU,0.4); S('notifications/notification-failure-deflate.wav',PINTU+8,0.25)
S('whooshes/whoosh-fast-soft.wav',SORE-3,0.22)
S('notifications/notification-success-ding-ding.wav',1440,0.18)
S('pops/pop-medium-in.wav',CARD,0.6)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
