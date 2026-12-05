# Asep Ketiduran di KRL, Muter Seharian. Musik: engine/music santai-05 (pillow waltz) + santai-02 (sleepy bossa) CC0. SFX: engine/sfx (CC0)
# + sintetis: dengung kereta (noise low-pass) + "tak-dug tak-dug" rel, "ding-dong" pengumuman.
import numpy as np, wave, subprocess
SR=48000; TOTAL=1559; DUR=TOTAL/30; N=int(DUR*SR); F=lambda fr: fr/30
BANK='/home/user/Alihamz55/engine/'
rng=np.random.default_rng(7)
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
def lp(x,a):   # low-pass (lewat FFT, cepat); a ~ frekuensi potong relatif
    X=np.fft.rfft(x); fr=np.fft.rfftfreq(len(x),1/SR); fc=a*SR/(2*np.pi)
    return np.fft.irfft(X/(1+(fr/fc)**2),len(x))
music=np.zeros(N); sfx=np.zeros(N)
m5=rd(BANK+'music/santai-05-pillow-waltz.mp3'); m2=rd(BANK+'music/santai-02-sleepy-bossa.mp3')
def seg(src,a,b,off,fi=10,fo=8,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,rd(BANK+'sfx/'+p),F(fr),g)
# musik: ninabobo selama Asep tidur; diam saat "belum pulang dari kemarin" (punch), lanjut bossa di tag
seg(m5,0,975,0,6,20,0.5)
seg(m2,1150,TOTAL,0,12,30,0.5)
# dengung kereta: noise rendah + rel tak-dug tiap ~0,9 dtk (berhenti saat kereta diam di stasiun 340-470)
nz=lp(rng.standard_normal(N).astype(np.float64)*0.5,0.012); nz=nz/np.abs(nz).max()
move=np.ones(N); i0,i1=int(F(340)*SR),int(F(470)*SR); move[i0:i1]=0.15; k=SR//2; cs=np.cumsum(np.concatenate([np.full(k//2,move[0]),move,np.full(k-k//2,move[-1])])); move=(cs[k:]-cs[:-k])[:N]/k
sfx+=nz*0.10*move
clk=np.exp(-np.arange(int(0.08*SR))/(0.012*SR))*np.sin(2*np.pi*95*np.arange(int(0.08*SR))/SR)
t=0.3
while t<DUR-0.5:
    fr=t*30
    if not (340<fr<470) and fr<1520:
        place(sfx,clk,t,0.28); place(sfx,clk,t+0.16,0.2)
    t+=0.92
# ding-dong pengumuman sebelum tiap suara PENGUMUMAN
def dingdong():
    n=int(0.5*SR); tt=np.arange(n)/SR; e=np.exp(-tt*5)
    a=np.sin(2*np.pi*659*tt)*e; b=np.sin(2*np.pi*523*tt)*e
    out=np.zeros(int(1.0*SR)); out[:n]+=a; out[int(0.4*SR):int(0.4*SR)+n]+=b; return out
for fr in (226,438,700): place(sfx,dingdong(),F(fr),0.35)
S('whooshes/whoosh-slow-medium.wav',233,0.3)                # lompat waktu
S('whooshes/whoosh-slow-medium.wav',447,0.3)
S('whooshes/whoosh-slow-medium.wav',708,0.3)
S('time/time-clock.wav',862,0.3)                            # pagi
S('pops/pop-medium-in.wav',750,0.45)                        # stiker BARANG HILANG
S('impacts/impact-medium-firm.wav',1078,0.4)                # punch (kick)
S('notifications/notification-failure-wobble.wav',1108,0.3) # HAH
S('pops/pop-medium-in.wav',1160,0.4)                        # kartu riwayat
S('notifications/notification-failure-deflate.wav',1205,0.3)
S('notifications/notification-failure-fall.wav',1445,0.3)   # tidur lagi
S('pops/pop-medium-in.wav',1520,0.6)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
