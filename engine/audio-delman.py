import numpy as np, wave
SR=48000; DUR=1350/30; N=int(DUR*SR); rng=np.random.default_rng(152); F=lambda fr: fr/30
def W(name,x):
    x=x/(np.abs(x).max()+1e-9)*0.9
    with wave.open(name,'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
def place(buf,s,t0,g=1.0):
    i=int(t0*SR); j=min(N,i+len(s))
    if 0<=i<N: buf[i:j]+=s[:j-i]*g
def env(n,a=.005,r=.3): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
midi=lambda m:440*2**((m-69)/12)
def synth(f,dur,r=.3,br=.5,a=.004):
    n=int(dur*SR);t=np.arange(n)/SR; return sum((br**k)*np.sin(2*np.pi*f*(k+1)*t)/(k+1) for k in range(6))*env(n,a,r)
def pluck(f,dur=.35):  # ukulele-ish
    n=int(dur*SR);t=np.arange(n)/SR; return sum(np.sin(2*np.pi*f*k*t)*(0.6**k) for k in range(1,6))*np.exp(-t/0.12)*np.minimum(1,t/.002)
RIDE,TAIL,SNEEZE,FART,FART2=486,533,628,735,1295
music=np.zeros(N); sfx=np.zeros(N)
# musik ceria original (polka/ukulele, C mayor) -- BUKAN melodi lagu Naik Delman
b=60/132; prog=[(48,[60,64,67]),(53,[60,65,69]),(55,[59,62,67]),(48,[60,64,67])]
mel=[76,74,72,74,76,76,76,None,74,74,74,None,76,79,79,None]  # motif sendiri
def polka(t0,t1,gain=1.0,melody=True):
    t=t0;k=0
    while t<t1-b:
        root,ch=prog[(k//8)%4]
        if k%2==0: place(music,synth(midi(root-12),b*.8,.18,.3),t,.55*gain)
        else: [place(music,pluck(midi(m)),t,.22*gain) for m in ch]
        if melody and k%2==0:
            m=mel[(k//2)%16]
            if m: place(music,synth(midi(m),b*1.6,.25,.45),t,.2*gain)
        t+=b;k+=1
polka(0.0,F(FART)-0.1)
# hening saat kentut, lalu terompet sedih "wah wah wah"
def wah(m,d):
    n=int(d*SR);t=np.arange(n)/SR; f=midi(m)*(1-0.03*t/d); ph=2*np.pi*np.cumsum(f)/SR
    x=np.sign(np.sin(ph))*0.5+np.sin(ph); return x*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.08)*(0.6+0.4*np.sin(2*np.pi*5*t))
for i,(m,d) in enumerate([(62,.35),(61,.35),(60,.35),(59,1.0)]): place(music,wah(m,d),F(790)+i*.36,.18)
polka(F(870),F(FART2)-0.1,0.8)
# tapak kuda "tuk tik tak" selama delman jalan
def clop(f0):
    n=int(.06*SR);t=np.arange(n)/SR; return (np.sin(2*np.pi*f0*t)+.5*rng.standard_normal(n)*np.exp(-t/.004))*np.exp(-t/.018)
t=F(RIDE); k=0; pat=[0,.13,.36,.49]
while t<DUR-.3:
    for j,o in enumerate(pat): place(sfx,clop([900,1250,1050,1400][j]),t+o,.35)
    t+=0.72; k+=1
# roda kayu berderit pelan
def creak(d):
    n=int(d*SR);t=np.arange(n)/SR; return np.sin(2*np.pi*(380+60*np.sin(2*np.pi*.8*t))*t)*(np.sin(2*np.pi*1.4*t)>0.85)*.08
place(sfx,creak(DUR-F(RIDE)),F(RIDE),1.0)
# kibasan ekor: whoosh + plak
def whoosh(d=.3):
    n=int(d*SR);x=rng.standard_normal(n);X=np.fft.rfft(x);fq=np.fft.rfftfreq(n,1/SR);X*=np.exp(-((fq-2500)/1500)**2);y=np.fft.irfft(X,n);t=np.arange(n)/SR;return y/np.abs(y).max()*np.sin(np.pi*t/d)
def slap():
    n=int(.15*SR);t=np.arange(n)/SR;return (rng.standard_normal(n)*np.exp(-t/.01)+np.sin(2*np.pi*180*t)*np.exp(-t/.03))
place(sfx,whoosh(),F(TAIL)-.1,.6); place(sfx,slap(),F(TAIL)+.18,.9)
# bersin kuda: tarikan napas + "PFRRRT" bergetar + cipratan
def snort():
    n=int(.9*SR);t=np.arange(n)/SR; x=rng.standard_normal(n); X=np.fft.rfft(x);fq=np.fft.rfftfreq(n,1/SR);X*=(fq>200)&(fq<3000);y=np.fft.irfft(X,n);y/=np.abs(y).max()
    inh=y*np.minimum(1,t/.25)*(t<.35)*.4; ex=y*(1+0.8*np.sign(np.sin(2*np.pi*32*t)))*np.exp(-np.maximum(0,t-.4)/.18)*(t>=.4)
    return inh+ex
place(sfx,snort(),F(SNEEZE)-.45,1.0)
def splat():
    out=np.zeros(int(.5*SR))
    for i in range(12):
        d=clop(2500+i*300)*0.3; s=int(rng.uniform(0,.4)*SR); out[s:s+len(d)]+=d
    return out
place(sfx,splat(),F(SNEEZE)+.05,.5)
# kentut kuda (panjang) + kentut kedua (pendek)
def fart(d,f0=85):
    n=int(d*SR);t=np.arange(n)/SR; f=f0*(1+0.25*np.sin(2*np.pi*3*t)+0.15*rng.standard_normal(n).cumsum()/np.sqrt(n)*3)
    ph=2*np.pi*np.cumsum(f)/SR; x=np.sign(np.sin(ph))*0.6+np.sin(2*ph)*0.4
    flut=0.6+0.4*np.sin(2*np.pi*22*t+2*np.sin(2*np.pi*3*t)); X=np.fft.rfft(x*flut);fq=np.fft.rfftfreq(n,1/SR);X*=1/(1+(fq/700)**2);y=np.fft.irfft(X,n)
    y=y/np.abs(y).max(); return y*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.25)
place(sfx,fart(1.5),F(FART),1.0); place(sfx,fart(0.9,95),F(FART2),1.0)
# burung pagi di awal
def chirp():
    n=int(.12*SR);t=np.arange(n)/SR; return np.sin(2*np.pi*(3200+2500*t/.12)*t)*np.sin(np.pi*t/.12)*.15
for tt in [0.6,0.8,2.4,2.55,4.9,5.05,8.2]: place(sfx,chirp(),tt,.6)
sfx=np.tanh(sfx*2.2)/np.tanh(2.2)
W('music.wav',music); W('sfx.wav',sfx)
