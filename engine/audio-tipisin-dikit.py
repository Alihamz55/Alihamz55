# Tipisin Dikit, Kang. Musik: engine/music santai-04 (pangkas rambut) + santai-07 (malam) CC0. SFX: engine/sfx (CC0) + hujan, mesin cukur (sintetis).
import numpy as np, wave, subprocess
SR=48000; DUR=1461/30; N=int(DUR*SR); F=lambda fr: fr/30
BANK='/home/user/Alihamz55/engine/'
def W(name,x):
    x=x/(np.abs(x).max()+1e-9)*0.9
    with wave.open(name,'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
def place(buf,s,t0,g=1.0):
    i=int(t0*SR); j=min(N,i+len(s))
    if 0<=i<N: buf[i:j]+=s[:j-i]*g
def sfxfile(p):
    w=wave.open(BANK+'sfx/'+p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    return x.reshape(-1,w.getnchannels()).mean(1) if w.getnchannels()>1 else x
def musikfile(nama,dur):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',BANK+f'music/{nama}.mp3','-t',str(dur),'-ac','1','-ar','48000','-f','s16le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.int16).astype(np.float32)/32768
def fade(n,a,b):
    e=np.ones(n)
    if a: e[:a]=np.linspace(0,1,a)
    if b: e[-b:]=np.linspace(1,0,b)
    return e
music=np.zeros(N); sfx=np.zeros(N)
m4=musikfile('santai-04-snail-march',75); m7=musikfile('santai-07-warm-milk-nocturne',75)
def seg(src,a,b,off,fi=10,fo=6,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
def P(x,fr,g=1.0): place(sfx,x,F(fr),g)
np.random.seed(11)
def lp(x,k): return np.convolve(x,np.ones(k)/k,mode='same')
def hujan(a,b,g):  # hujan: noise lowpass + tetes acak
    n=int(F(b-a)*SR); x=lp(np.random.randn(n),6)*0.5
    d=np.zeros(n); idx=np.random.randint(0,n-400,int(n/SR*90)); 
    for i in idx: d[i:i+300]+=np.random.randn(300)*np.exp(-np.arange(300)/40)*0.6
    place(sfx,(x+d)*fade(n,int(0.4*SR),int(0.4*SR)),F(a),g)
def mesin(d):  # dengung mesin cukur
    n=int(d*SR); t=np.arange(n)/SR; x=np.sign(np.sin(2*np.pi*120*t))*0.5+np.sin(2*np.pi*240*t)*0.3+lp(np.random.randn(n),3)*0.15
    return x*fade(n,int(0.03*SR),int(0.06*SR))
seg(m4,0,300,0,10,8,0.65)
seg(m4,401,765,10,10,10,0.65)          # musik diam saat BZZZ & reveal
seg(m7,895,1422,0,16,12,0.7)
hujan(0,869,0.16)                      # hujan deras di luar
hujan(870,1422,0.07)                   # gerimis
S('cinematic-hits/cinematic-thunder-big.wav',120,0.18)
S('cinematic-hits/cinematic-thunder-big.wav',560,0.14)
P(mesin(3.2),0,0.22)
P(mesin(0.85),304,0.45)                # BZZZ (kedorong)
S('notifications/notification-failure-fall.wav',318,0.3)
P(mesin(4.2),525,0.32)                 # kanan... kiri...
S('swishes-and-zips/swish-hard.wav',640,0.3)
S('whooshes/whoosh-fast-hard.wav',762,0.35)                     # kursi diputar
S('impacts/impact-heavy-hard.wav',842,0.35)                      # GAYA OPPA RONDA
S('swishes-and-zips/swish-hard.wav',856,0.3)                     # kain cukur dikibas
S('everyday-props/props-splash.wav',905,0.22)                    # injak genangan
S('everyday-props/props-drip.wav',1040,0.25)
S('pops/pop-medium-in.wav',1240,0.3)
S('impacts/impact-light-soft.wav',1340,0.35)                     # PROMO
S('pops/pop-medium-in.wav',1424,0.7)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
