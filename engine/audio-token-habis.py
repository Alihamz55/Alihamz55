# Musik: engine/music/santai-07-warm-milk-nocturne (CC0). SFX: engine/sfx (CC0) + bunyi token tit-tit, jangkrik, JEGLEK (sintetis). Mati Lampu, Ternyata Token Habis.
import numpy as np, wave, subprocess
SR=48000; DUR=1585/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m1=musikfile('santai-07-warm-milk-nocturne',75)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
def lp(x,k=6):  # lowpass sederhana (rata-rata bergerak)
    return np.convolve(x,np.ones(k)/k,mode='same')
def tit(n=2):  # bunyi peringatan token
    out=[]
    for i in range(n):
        t=np.arange(int(0.09*SR))/SR; out.append(np.sin(2*np.pi*2900*t)*fade(len(t),40,200)); out.append(np.zeros(int(0.08*SR)))
    return np.concatenate(out)
def jangkrik(dur=3.0):
    n=int(dur*SR); t=np.arange(n)/SR; car=np.sin(2*np.pi*4300*t); am=(np.sin(2*np.pi*28*t)>0.3).astype(float)*(np.sin(2*np.pi*1.6*t)>-0.2)
    return lp(car*am,2)*fade(n,2000,4000)
def jeglek():
    n=int(0.4*SR); t=np.arange(n)/SR; x=np.random.randn(n)*np.exp(-t*40)+np.sin(2*np.pi*70*t)*np.exp(-t*12); return lp(x,6)
np.random.seed(7)
def P(x,fr,g=1.0): place(sfx,x,F(fr),g)
seg(m1,40,1365,0,30,10,0.75)          # musik pelan (masuk setelah jeglek, berhenti saat HP mati)
P(jeglek(),2,0.8)                      # JEGLEK lampu mati
S('notifications/notification-failure-deflate.wav',6,0.3)
for fr in [300,620,760,800,840]: P(tit(),fr,0.22)   # tit-tit token dari meteran
for fr in [230,700,1190]: P(jangkrik(2.5),fr,0.10)  # jangkrik asli di latar (ironi)
S('notifications/notification-failure-wobble.wav',470,0.3)   # lilin bengkok
S('impacts/impact-light-soft.wav',560,0.35)                  # CUMA RUMAH INI
S('cinematic-hits/cinematic-slam-big.wav',895,0.28)          # TIGA HARI?!
S('notifications/notification-failure-fall.wav',1182,0.35)   # setelah jangkrik digital
P(jangkrik(1.2),1190,0.18)
S('notifications/notification-failure-knock.wav',1372,0.45)  # HP mati
S('impacts/impact-light-soft.wav',1470,0.5)                  # lilin patah
S('pops/pop-medium-in.wav',1545,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
