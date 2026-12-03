# Musik: engine/music santai-06 (mimpi) + santai-08 (kejar) CC0. SFX: engine/sfx (CC0) + derit pintu, paduan suara "surga", pukulan sapu (sintetis). Malam Jumat Antre Kamar Mandi.
import numpy as np, wave, subprocess
SR=48000; DUR=1570/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m6=musikfile('santai-06-five-beats-on-a-cloud',75); m8=musikfile('santai-08-crumbly-charleston',75)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
def P(x,fr,g=1.0): place(sfx,x,F(fr),g)
def lp(x,k=6): return np.convolve(x,np.ones(k)/k,mode='same')
np.random.seed(11)
def creak(d=1.1):   # pintu berderit
    n=int(d*SR); t=np.arange(n)/SR; f0=180+120*np.sin(2*np.pi*0.7*t)+40*np.random.randn(n).cumsum()/np.sqrt(n)*3
    ph=2*np.pi*np.cumsum(f0)/SR; x=np.sign(np.sin(ph))*0.5+np.sin(3*ph)*0.3; x*=(0.6+0.4*(np.sin(2*np.pi*13*t)>0)); return lp(x,8)*fade(n,800,3000)
def choir(d=3.2):   # "aaa" surga
    n=int(d*SR); t=np.arange(n)/SR; x=np.zeros(n)
    for fq in [261.6,329.6,392.0,523.3]:
        v=1+0.004*np.sin(2*np.pi*5.5*t); x+=np.sin(2*np.pi*fq*v*t)+0.3*np.sin(4*np.pi*fq*v*t)
    return lp(x,10)*fade(n,int(0.5*SR),int(0.8*SR))
def thwack():       # sapu ke kasur
    n=int(0.12*SR); t=np.arange(n)/SR; return lp(np.random.randn(n),3)*np.exp(-t*45)+0.5*np.sin(2*np.pi*110*t)*np.exp(-t*30)
seg(m6,0,1022,0,20,12,0.8)            # musik mimpi (celesta/harpa)
seg(m8,1150,1532,0,8,14,0.85)         # kejar-kejaran pagi (charleston)
seg(m6,1452,1536,20,10,8,0.5)
S('whooshes/whoosh-slow-medium.wav',0,0.25)
P(creak(),184,0.32)                   # pintu kebuka sendiri
S('risers-and-fallers/faller-2s-soft.wav',200,0.18)
S('impacts/impact-light-soft.wav',540,0.3)       # pocong terungkap
S('appear-and-vanish/appear-poof.wav',630,0.45)  # tuyul muncul
S('impacts/impact-light-soft.wav',700,0.3)       # ANTRE NO.5
S('notifications/notification-failure-wobble.wav',890,0.3)
P(creak(0.7),925,0.25); P(choir(),930,0.22)      # pintu surga
S('risers-and-fallers/riser-2s-strong.wav',962,0.2)
S('impacts/impact-heavy-hard.wav',1029,0.45); S('swishes-and-zips/swish-hard.wav',1028,0.3)   # CUMA MIMPI
S('everyday-props/props-drip.wav',1042,0.5)      # tes... (basah)
S('cinematic-hits/cinematic-slam-big.wav',1096,0.3)   # PULAU
S('notifications/notification-failure-fall.wav',1130,0.3)
for fr in range(1156,1296,15): P(thwack(),fr,0.35)
S('risers-and-fallers/faller-1s-strong.wav',1385,0.2)
S('whooshes/whoosh-fast-hard.wav',1414,0.35)
S('impacts/impact-medium-firm.wav',1428,0.45); S('bounce-spin-zoom/move-bounce.wav',1430,0.4)   # CTAK!
P(creak(0.6),1452,0.22)
S('pops/pop-medium-in.wav',1536,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
