# Teh, Kerupuk Satu. Musik: engine/music santai-08 (crumbly charleston, belanja) + santai-06 (five beats on a cloud) + santai-04 (snail march, pulang) CC0.
# SFX: engine/sfx (CC0) + sintetis: bip scanner kasir tiap barang, dengung printer struk, AC/kulkas minimarket, jangkrik malam, langkah lari.
import numpy as np, wave, subprocess
SR=48000; TOTAL=1284; DUR=TOTAL/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m6=rd(BANK+'music/santai-06-five-beats-on-a-cloud.mp3'); m8=rd(BANK+'music/santai-08-crumbly-charleston.mp3'); m4=rd(BANK+'music/santai-04-snail-march.mp3')
def seg(src,a,b,off,fi=10,fo=8,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,rd(BANK+'sfx/'+p),F(fr),g)
seg(m8,0,626,0,4,10,0.45)          # belanja makin kalap
seg(m6,836,990,2,10,6,0.4)         # "bisa kok, kerupuknya aja" (diam saat total & "cuma bawa dua rebu")
seg(m4,1022,TOTAL,0,8,30,0.45)     # pulang
# AC + kulkas minimarket (dengung rendah) di dalam toko
t=np.arange(N)/SR; hum=band(rng.standard_normal(N),60,400); hum/=np.abs(hum).max(); sfx+=hum*0.05*env([(0,1),(1018,1),(1020,0)])
# jangkrik malam di rumah
cr=np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0.3)*(np.sin(2*np.pi*0.9*t)>-0.2); sfx+=cr*0.03*env([(0,0),(1020,0),(1024,1),(TOTAL,1)])
# bip scanner tiap barang masuk
def bip(d=0.09,f0=2100):
    n=int(d*SR); tt=np.arange(n)/SR; return np.sin(2*np.pi*f0*tt)*fade(n,int(0.004*SR),int(0.02*SR))
ITEMS=[96,126,156,186,318,334,350,520,570,580,590,600,608,614,619,623,627,631]
for k,fr in enumerate(ITEMS): place(sfx,bip(),F(fr),0.22 if fr<560 else 0.16)
place(sfx,bip(),F(30),0.22)   # kerupuk discan
# printer struk "zrrrt" terus menerus, makin cepat di montase
i0,i1=int(F(215)*SR),int(F(688)*SR); n=i1-i0; tt=np.arange(n)/SR
pr=band(rng.standard_normal(n),900,5000)*(0.55+0.45*np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(9,22,n))/SR)))
sfx[i0:i1]+=pr/np.abs(pr).max()*0.07*fade(n,int(0.05*SR),int(0.1*SR))
S('pops/pop-medium-in.wav',240,0.3)                          # mode gengsi
S('pops/pop-small-out.wav',400,0.3)
S('whooshes/whoosh-slow-medium.wav',561,0.28)                # 5 menit kemudian
S('time/time-clock.wav',566,0.2)
S('money/money-register.wav',690,0.4)                        # kaching total
S('impacts/impact-medium-firm.wav',700,0.35)                 # punch (kick)
S('notifications/notification-failure-fall.wav',745,0.32)    # kalah
S('money/money-coin-drop.wav',768,0.3)                       # uang di saku 2.000
S('appear-and-vanish/appear-poof.wav',VANISH if (VANISH:=880) else 0,0.5)
S('notifications/notification-success-ding-ding.wav',900,0.25)
S('whooshes/whoosh-fast-hard.wav',992,0.5)                   # kabur
S('everyday-props/props-shop-bell.wav',1006,0.35)            # bel pintu toko
# langkah lari pulang
for fr in range(1020,1056,6): place(sfx,band(rng.standard_normal(int(0.05*SR)),80,900)*fade(int(0.05*SR),10,int(0.03*SR)),F(fr),0.25)
S('pops/pop-medium-in.wav',1190,0.35)                        # panjang struk 1,2 km
S('notifications/notification-failure-wobble.wav',1200,0.25)
S('pops/pop-medium-in.wav',1258,0.6)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
