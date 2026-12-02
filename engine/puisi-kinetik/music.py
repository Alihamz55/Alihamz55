import numpy as np, wave
SR=48000; D=46.0; N=int(SR*D); t=np.arange(N)/SR
rng=np.random.default_rng(7)
out=np.zeros((N,2))
def n2f(n): return 440*2**((n-69)/12)
def env(L,a=0.01,r=1.0):
    e=np.ones(L); A=int(a*SR); e[:A]=np.linspace(0,1,A)
    return e*np.exp(-np.arange(L)/SR/r)
def piano(f,dur,vel):
    L=int(dur*SR); tt=np.arange(L)/SR
    s=sum(np.sin(2*np.pi*f*k*tt*(1+0.0004*k))/k**1.6 for k in range(1,7))
    return s*env(L,0.005,1.4)*vel
def add(sig,start,pan=0.5):
    i=int(start*SR); L=min(len(sig),N-i)
    if L<=0: return
    out[i:i+L,0]+=sig[:L]*(1-pan); out[i:i+L,1]+=sig[:L]*pan
bpm=66; beat=60/bpm; bar=4*beat
# Am F C G  | Dm F Am E -> akor lembut
prog=[(57,[57,60,64]),(53,[53,57,60]),(48,[52,55,60]),(55,[55,59,62])]
b=0; tm=0.4
while tm<D-3:
    root,ch=prog[b%4]
    # pad
    L=int(bar*SR*1.1); tt=np.arange(L)/SR
    pad=sum(np.sin(2*np.pi*n2f(n)*tt+np.sin(2*np.pi*0.3*tt)*0.5) for n in ch)/3
    pe=np.minimum(1,tt/1.2)*np.minimum(1,(L/SR-tt)/1.2)
    add(pad*pe*0.05,tm,0.5)
    add(piano(n2f(root-12),3.5,0.22),tm,0.45)
    # arpeggio
    arp=[ch[0]+12,ch[1]+12,ch[2]+12,ch[1]+12,ch[2]+12,ch[0]+24,ch[2]+12,ch[1]+12]
    for k,n in enumerate(arp):
        add(piano(n2f(n),2.0,0.10+0.03*rng.random()),tm+k*beat/2,0.3+0.4*rng.random())
    tm+=bar; b+=1
# ambience: api (crackle) 0-23 dtk, hujan 21-46
mood=np.clip((t-21.4)/3,0,1)
crack=np.zeros(N)
for _ in range(900):
    i=rng.integers(0,int(24*SR)); L=int(SR*0.004)
    if i+L<N: crack[i:i+L]+=rng.normal(0,1,L)*np.exp(-np.arange(L)/40)*rng.random()*0.25
noise=rng.normal(0,1,N)
from numpy.fft import rfft,irfft
def band(x,lo,hi):
    X=rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X[(f<lo)|(f>hi)]=0; return irfft(X,len(x))
roar=band(noise,60,400)*0.08
rain=band(rng.normal(0,1,N),1500,9000)*0.10
amb=(crack+roar)*(1-mood)+rain*mood
amb*=np.minimum(1,t/1.5)
out[:,0]+=amb; out[:,1]+=amb*0.95
# reverb sederhana
for dl,g in [(0.13,0.3),(0.21,0.22),(0.34,0.15),(0.55,0.1)]:
    k=int(dl*SR); out[k:]+=out[:-k][:, ::-1]*g
fade=np.minimum(1,np.minimum(t/1.0,(D-t)/2.5)).clip(0,1)
out*=fade[:,None]; out/=np.abs(out).max()/0.85
w=wave.open('music.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out*32767).astype('<i2').tobytes()); w.close()
