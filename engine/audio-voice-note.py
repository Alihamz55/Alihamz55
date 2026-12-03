# Musik: engine/music/santai-04-snail-march (CC0). SFX: engine/sfx (CC0) + ayam berkokok, motor lewat, ketikan (sintetis). Voice Note Bapak 7 Menit.
import numpy as np, wave, subprocess
SR=48000; DUR=1559/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m1=musikfile('santai-04-snail-march',75)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
seg(m1,0,806,0,0,4)
seg(m1,810,1320,27,6,4)
seg(m1,1324,1559,45,8,30,0.85)
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
def lp(x,k=6):  # lowpass sederhana (rata-rata bergerak)
    return np.convolve(x,np.ones(k)/k,mode='same')
def ayam(dur=1.25):  # "ku-ku-ruu-yuuuk" sintetis
    parts=[(0.16,780,820),(0.16,820,860),(0.3,700,980),(0.6,1000,640)]; out=[]
    for d,f0,f1 in parts:
        n=int(d*SR); t=np.arange(n)/SR; fr=np.linspace(f0,f1,n)+18*np.sin(2*np.pi*7*t); ph=2*np.pi*np.cumsum(fr)/SR
        x=sum(a*np.sin(k*ph) for k,a in [(1,1),(2,.6),(3,.35),(4,.2),(5,.12)])+0.15*np.random.randn(n)*np.sin(ph)
        out.append(x*fade(n,int(0.015*SR),int(0.04*SR))); out.append(np.zeros(int(0.03*SR)))
    return lp(np.concatenate(out),3)
def motor(dur=2.6):
    n=int(dur*SR); t=np.arange(n)/SR; f=48*(1+0.06*np.sin(2*np.pi*0.4*t))*np.where(t<dur/2,1.04,0.96); ph=2*np.pi*np.cumsum(f)/SR
    x=sum(np.sin(k*ph)/k for k in range(1,14))+0.4*np.random.randn(n); x=lp(x,8)
    env=np.exp(-((t-dur/2)/(dur/3.2))**2); return x*env
def ketik(n=12,gap=0.13):
    out=np.zeros(int((n*gap+0.1)*SR))
    for i in range(n):
        k=np.random.randn(int(0.02*SR))*np.exp(-np.linspace(0,8,int(0.02*SR))); j=int((i*gap+np.random.rand()*0.03)*SR); out[j:j+len(k)]+=k*0.5
    return lp(out,2)
np.random.seed(7)
def P(x,fr,g=1.0): place(sfx,x,F(fr),g)
S('notifications/notification-success-ding-ding.wav',4,0.5)       # notif VN masuk
S('pops/pop-small-out.wav',100,0.35)                                 # tombol play
P(motor(),352,0.32)                                                  # motor lewat di VN
P(ayam(),396,0.42)                                                   # ayam berkokok
S('whooshes/whoosh-fast-soft.wav',690,0.4)                           # geser skip
S('notifications/notification-failure-knock.wav',806,0.35)           # VN habis
S('cinematic-hits/cinematic-slam-big.wav',810,0.3)
P(ketik(16,0.13),890,0.35)
S('whooshes/whoosh-fast-soft.wav',962,0.3)                           # kirim
S('notifications/notification-success-ding-ding.wav',972,0.5)        # VN 12 menit masuk
S('impacts/impact-medium-firm.wav',985,0.5)
S('phone/phone-ring-classic.wav',1080,0.25)
S('notifications/notification-failure-deflate.wav',1205,0.4)
S('notifications/notification-success-ding-ding.wav',1322,0.5)       # VN Ibu masuk
S('notifications/notification-failure-fall.wav',1440,0.35)
S('pops/pop-medium-in.wav',1536,0.7)
# ayam kecil-kecil di latar saat telepon Bapak
P(ayam()*0.5,1150,0.18)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
