# Musik: engine/music/santai-08-crumbly-charleston (CC0). SFX: engine/sfx (CC0) + kardus/langkah sintetis. Tamu Mau Datang: Rumah Mode Darurat.
import numpy as np, wave, subprocess
SR=48000; DUR=1500/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m1=musikfile('santai-08-crumbly-charleston',75)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
def lp(x,k=6):  # lowpass sederhana (rata-rata bergerak)
    return np.convolve(x,np.ones(k)/k,mode='same')
def bruk():  # kardus jatuh/ditaruh
    n=int(0.25*SR); t=np.arange(n)/SR; x=np.random.randn(n)*np.exp(-t*28)+0.8*np.sin(2*np.pi*90*t)*np.exp(-t*18); return lp(x,10)
np.random.seed(7)
def P(x,fr,g=1.0): place(sfx,x,F(fr),g)
seg(m1,0,792,0,0,3)            # musik santai sampai bel
seg(m1,832,1140,30,10,3,0.7)   # "mode anggun" pelan
seg(m1,1272,1500,44,4,30)      # mode darurat lagi
S('time/time-alarm.wav',8,0.45)                 # hook: alarm tamu
S('notifications/notification-success-ding-ding.wav',2,0.4)
S('cinematic-hits/cinematic-slam-big.wav',230,0.3)   # MODE DARURAT
S('time/time-clock.wav',240,0.18)
for fr in [335,372,410,700,745]: P(bruk(),fr,0.5)   # kardus
S('whooshes/whoosh-fast-soft.wav',326,0.35)
S('pops/pop-medium-in.wav',440,0.45)                # kaleng
S('impacts/impact-light-soft.wav',605,0.4)
S('appear-and-vanish/appear-burst.wav',650,0.35)   # gelas pusaka berkilau
S('notifications/notification-failure-fall.wav',760,0.35)
S('everyday-props/props-doorbell.wav',795,0.7)      # TING TONG (musik diam)
S('appear-and-vanish/appear-poof.wav',810,0.55)     # berubah kebaya
S('notifications/notification-failure-wobble.wav',1068,0.4)  # bukan tante
S('phone/phone-vibrate-table.wav',1144,0.35)
S('notifications/notification-failure-deflate.wav',1215,0.4)
S('appear-and-vanish/appear-poof.wav',1270,0.55)    # balik daster
S('cinematic-hits/cinematic-slam-big.wav',1282,0.3)
for fr in [1328,1336,1345,1352]: P(bruk(),fr,0.6)   # Asep tertimbun
S('notifications/notification-failure-fall.wav',1400,0.35)
S('pops/pop-medium-in.wav',1442,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
