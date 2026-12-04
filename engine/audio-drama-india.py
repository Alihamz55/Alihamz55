# Ibu Demam Drama India: Kucek-Kucek Hota Hai. LAGU=1 (default): potongan lagu "Kuch Kuch Hota Hai" kiriman pengguna (song.wav, TIDAK di-commit; hak cipta label).
# LAGU=0: versi tanpa lagu, diganti musik santai CC0 (engine/music). SFX: engine/sfx (CC0) + record scratch & tabla sintetis.
import numpy as np, wave, subprocess, os, json
LAGU=os.environ.get('LAGU','1')=='1'
SR=48000; DUR=1474/30; N=int(DUR*SR); F=lambda fr: fr/30
BANK='/home/user/Alihamz55/engine/'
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
music=np.zeros(N); sfx=np.zeros(N)
m5=rd(BANK+'music/santai-05-pillow-waltz.mp3'); m2=rd(BANK+'music/santai-02-sleepy-bossa.mp3'); m1=rd(BANK+'music/santai-01-melty-afternoon.mp3')
def seg(src,a,b,off,fi=10,fo=8,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,rd(BANK+'sfx/'+p),F(fr),g)
def P(x,fr,g=1.0): place(sfx,x,F(fr),g)
np.random.seed(7)
def scratch():  # piringan digores
    n=int(0.55*SR); t=np.arange(n)/SR; f=900*np.exp(-t*5)+120; ph=np.cumsum(2*np.pi*f/SR)
    return (np.sign(np.sin(ph))*0.4+np.random.randn(n)*0.3)*np.exp(-t*3)
def tabla(k):  # "dha" sintetis
    n=int(0.35*SR); t=np.arange(n)/SR; f0=[180,140,220][k%3]; f=f0*(1+0.6*np.exp(-t*30))
    return np.sin(np.cumsum(2*np.pi*f/SR))*np.exp(-t*9)+np.random.randn(n)*np.exp(-t*80)*0.3
seg(m1,0,560,0,6,12,0.55)                       # dapur pagi
seg(m2,851,1190,4,10,10,0.55)                   # siang normal (Pak Darman)
if LAGU:
    song=rd('song.wav'); SG=json.load(open('songs.json'))
    for k,(t0,off,d) in enumerate(SG):
        x=song[int(off*SR):int((off+d)*SR)].copy(); n=len(x); e=fade(n,int(0.25*SR),int(0.5*SR))
        if k==0:  # Asep ngomong (649-756): lagu turun
            t=np.arange(n)/SR+t0; e*=np.where((t>F(645))&(t<F(760)),0.45,1.0)
        place(music,x*e,t0,1.0)
    seg(m5,1366,1474,0,10,10,0.5)
else:
    seg(m5,572,850,0,14,12,0.7)                # mode Bollywood: waltz santai
    seg(m5,1198,1474,20,14,10,0.7)
for hs in [(66,76,86),(1430,1440,1450)]:
    for k,h in enumerate(hs): S('cinematic-hits/cinematic-drum-big.wav',h,0.5+0.12*k)
S('cinematic-hits/cinematic-slam-big.wav',86,0.35); S('cinematic-hits/cinematic-slam-big.wav',1450,0.35)
S('whooshes/whoosh-slow-medium.wav',205,0.25)   # kipas angin
S('risers-and-fallers/riser-2s-strong.wav',520,0.3)
S('whooshes/whoosh-slow-medium.wav',572,0.35)
P(scratch(),850,0.55)                           # balik ke dunia nyata
S('impacts/impact-medium-firm.wav',880,0.35)
S('everyday-props/props-splash.wav',920,0.25)
S('notifications/notification-failure-wobble.wav',1090,0.3)
for i in range(8): P(tabla(i),1198+i*15,0.25)  # tabla saat joget
S('pops/pop-medium-in.wav',1460,0.6)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
