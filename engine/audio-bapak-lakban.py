# Bapak Bisa Benerin Sendiri. Musik: santai-04 + santai-01 + santai-06 (CC0). SFX: bank engine/sfx + sintetis: semprotan air, sobek lakban, putar keran.
import numpy as np, wave, subprocess
SR=48000; TOTAL=1538; DUR=TOTAL/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m4=rd(BANK+'music/santai-04-snail-march.mp3'); m1=rd(BANK+'music/santai-01-melty-afternoon.mp3'); m6=rd(BANK+'music/santai-06-five-beats-on-a-cloud.mp3')
def seg(src,a,b,off,fi=10,fo=8,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,rd(BANK+'sfx/'+p),F(fr),g)
TAPE1,PIPE,MON,MONE,ASEPT,VALVE,MUTE,CARD=425,540,712,787,776,1100,1306,1512
seg(m4,0,VALVE-2,0,4,6,0.42)          # Bapak sok ahli (berhenti mendadak saat KLIK)
seg(m1,1151,1400,0,14,10,0.4)         # ceramah
seg(m6,1401,TOTAL,0,10,30,0.42)       # tag halaman
t=np.arange(N)/SR
# semprotan air: noise berpita, kekuatan mengikuti story
def wstr(fr):
    if fr>=VALVE+4 or fr>=1401: return 0
    v=0
    if fr<TAPE1: v=1
    else: v=max(0,np.sin(fr*0.21))*(0.45 if fr<MON else 0.6)*0.6
    if PIPE<=fr<MON+2: v=max(v,1)
    elif fr>=MON+2: v=max(v,max(0,np.sin(fr*0.19+1))*0.3)
    return v
fr=np.arange(N)/SR*30; e=np.array([wstr(x) for x in np.arange(0,TOTAL+2)]); ew=np.interp(fr,np.arange(len(e)),e)
hiss=band(rng.standard_normal(N),700,7000); hiss/=np.abs(hiss).max(); gurgle=band(rng.standard_normal(N),150,600); gurgle/=np.abs(gurgle).max()
sfx+=(hiss*0.22+gurgle*0.12)*ew*(1+0.15*np.sin(2*np.pi*7*t))
def rip(d=0.38):
    n=int(d*SR); tt=np.arange(n)/SR; x=band(rng.standard_normal(n),1200,9000); cr=(rng.random(n)<0.02)*rng.standard_normal(n)*3
    x=(x/np.abs(x).max()+band(cr,500,8000))*(1+0.6*np.sin(2*np.pi*60*tt)); return x*fade(n,int(0.01*SR),int(0.08*SR))*0.6
for f0,g in [(360,0.35),(385,0.35),(410,0.4),(ASEPT-6,0.45),(MUTE-2,0.6)]: place(sfx,rip(),F(f0),g)
TP=[MON+2,MON+6,MON+10,MON+14,MON+18,MON+22,MON+26,MON+30,MON+34,MON+38,MON+41,MON+44,MON+47,MON+50,MON+53,MON+56,MON+59,MON+62,MON+64,MON+66]
for k in TP: place(sfx,rip(0.14),F(k-2),0.3)
S('everyday-props/props-splash.wav',4,0.45)
S('everyday-props/props-splash.wav',PIPE,0.55); S('impacts/impact-medium-firm.wav',PIPE,0.3)
S('impacts/impact-light-soft.wav',222,0.35); S('tones/tone-ding-high.wav',226,0.18)        # kotak dibuka
S('notifications/notification-success-ding-ding.wav',436,0.22)                              # beres
S('whooshes/whoosh-slow-medium.wav',MON,0.28); S('time/time-clock.wav',MON+4,0.2)
S('notifications/notification-failure-wobble.wav',ASEPT,0.25)
for k in range(6): S('everyday-props/props-drip.wav',820+k*30,0.15)
# keran utama: decit putar + KLIK
n=int(0.35*SR); tt=np.arange(n)/SR; creak=np.sin(2*np.pi*np.cumsum(300+80*np.sin(2*np.pi*13*tt))/SR)*band(rng.standard_normal(n),200,3000)*0.5*fade(n,int(0.02*SR),int(0.05*SR))
place(sfx,creak,F(VALVE-12),0.35); S('impacts/impact-light-soft.wav',VALVE,0.5)
S('notifications/notification-failure-deflate.wav',VALVE+30,0.2)
S('pops/pop-medium-in.wav',CARD,0.6)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
