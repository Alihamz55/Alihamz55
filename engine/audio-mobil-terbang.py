# Asep Naik Mobil Terbang. Musik: engine/music santai-06 (five beats on a cloud, fantasi) + santai-08 (crumbly charleston, pasar malam)
# + santai-04 (snail march, ngantre lagi) CC0. SFX: engine/sfx (CC0) + sintetis: angin, dengung baling-baling/motor wahana, kokok ayam, ramai pasar malam.
import numpy as np, wave, subprocess
SR=48000; TOTAL=1536; DUR=TOTAL/30; N=int(DUR*SR); F=lambda fr: fr/30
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
def env(points):   # [(frame, gain), ...] -> amplop per sampel
    t=np.arange(N)/SR*30; fr=[p[0] for p in points]; g=[p[1] for p in points]; return np.interp(t,fr,g)
music=np.zeros(N); sfx=np.zeros(N)
m6=rd(BANK+'music/santai-06-five-beats-on-a-cloud.mp3'); m8=rd(BANK+'music/santai-08-crumbly-charleston.mp3'); m4=rd(BANK+'music/santai-04-snail-march.mp3')
def seg(src,a,b,off,fi=10,fo=8,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,rd(BANK+'sfx/'+p),F(fr),g)
seg(m6,0,516,0,6,4,0.5)            # fantasi "di atas awan"
seg(m8,540,1236,0,14,12,0.42)      # pasar malam (setelah reveal)
seg(m4,1346,TOTAL,0,12,30,0.45)    # ngantre lagi (diam saat "tiga puluh senti")
# angin di fantasi (noise rendah), hilang tepat saat reveal
wind=band(rng.standard_normal(N),80,700); wind/=np.abs(wind).max(); sfx+=wind*0.10*env([(0,0),(8,1),(505,1),(515,0),(1141,0),(1146,0.8),(1228,0.8),(1233,0)])
# dengung baling-baling/motor wahana (sama bunyinya, cuma beda kesan): ada selama wahana jalan, berhenti di STOP 1312
t=np.arange(N)/SR; buzz=np.sign(np.sin(2*np.pi*38*t))*0.5+np.sin(2*np.pi*76*t); buzz=band(buzz*(0.7+0.3*np.sin(2*np.pi*3.5*t)),40,900); buzz/=np.abs(buzz).max()
sfx+=buzz*0.07*env([(0,0.6),(514,0.6),(515,1),(1300,1),(1312,0.15),(1325,0)])
# ramai pasar malam (gumam orang) setelah reveal
mur=band(rng.standard_normal(N),250,1800); mur*=1+0.5*band(rng.standard_normal(N),0.5,4); mur/=np.abs(mur).max(); sfx+=mur*0.05*env([(0,0),(514,0),(518,1),(1236,1),(1240,0.5),(TOTAL,0.5)])
# turbulensi: gemuruh
i0,i1=int(F(280)*SR),int(F(415)*SR); rb=band(rng.standard_normal(i1-i0),30,160); sfx[i0:i1]+=rb/np.abs(rb).max()*0.22*fade(i1-i0,int(0.1*SR),int(0.3*SR))
# kokok ayam (sintetis)
def kokok():
    out=[]
    for d,f0 in ((0.09,700),(0.09,720),(0.32,900)):
        n=int(d*SR); tt=np.arange(n)/SR; fr=f0*(1+0.25*np.sin(np.pi*tt/d))-200*tt/d; ph=np.cumsum(fr)/SR
        out.append((np.sign(np.sin(2*np.pi*ph))*0.4+np.sin(4*np.pi*ph)*0.3)*fade(n,int(0.01*SR),int(0.04*SR))); out.append(np.zeros(int(0.04*SR)))
    return band(np.concatenate(out),300,4000)
for fr,g in ((430,0.35),(466,0.3),(548,0.4),(990,0.12)): place(sfx,kokok(),F(fr),g)
S('whooshes/whoosh-fast-soft.wav',438,0.3)                  # ayam "nyalip"
S('bounce-spin-zoom/move-spring.wav',455,0.3)               # mendarat di kepala
S('risers-and-fallers/faller-1s-strong.wav',508,0.35)       # REVEAL
S('notifications/notification-failure-wobble.wav',518,0.3)
S('pops/pop-medium-in.wav',522,0.35)                        # label 30 cm
S('pops/pop-small-out.wav',548,0.35)
S('pops/pop-medium-in.wav',803,0.3)                         # penonton = antrean
S('pops/pop-medium-in.wav',1030,0.35)                       # kalkulator
S('money/money-coins-pour.wav',1050,0.3)
S('money/money-register.wav',1085,0.3)
S('whooshes/whoosh-slow-medium.wav',1146,0.25)              # fantasi lagi
S('impacts/impact-medium-firm.wav',1288,0.35)               # punch (kick)
S('notifications/notification-failure-fall.wav',1296,0.3)
S('tones/tone-ding-high.wav',STOP if (STOP:=1312) else 0,0.45)   # waktu habis
S('notifications/notification-failure-deflate.wav',1326,0.3)
S('pops/pop-medium-in.wav',1430,0.4)                        # antrean ke-21
S('pops/pop-medium-in.wav',1510,0.6)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
