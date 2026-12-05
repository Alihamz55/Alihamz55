# Setahun Ngapain Aja? (Evaluasi Akhir Tahun). Musik: engine/music santai-04 (evaluasi) + santai-02 (pojok colokan) CC0. SFX: engine/sfx (CC0).
import numpy as np, wave, subprocess
SR=48000; DUR=1475/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m4=rd(BANK+'music/santai-04-snail-march.mp3'); m2=rd(BANK+'music/santai-02-sleepy-bossa.mp3')
def seg(src,a,b,off,fi=10,fo=8,g=1.0):
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); o=int(off*SR); x=src[o:o+(j-i)]; n=len(x); music[i:i+n]+=x*fade(n,int(fi/30*SR),int(fo/30*SR))*g
S=lambda p,fr,g=1.0: place(sfx,rd(BANK+'sfx/'+p),F(fr),g)
seg(m4,0,940,0,6,30,0.55)              # musik hilang saat Bos ditanya balik (canggung)
seg(m4,1150,1285,20,10,10,0.45)
seg(m2,1290,1440,0,14,10,0.55)
S('whooshes/whoosh-slow-medium.wav',150,0.3)               # Asep membeku
S('whooshes/whoosh-fast-soft.wav',230,0.25)                # pindah ke ruang meeting
for t in (390,560,620): S('notifications/notification-success-ding-ding.wav',t,0.3)
S('impacts/impact-medium-firm.wav',770,0.4)                # stempel INI KEGIATAN
S('notifications/notification-failure-wobble.wav',990,0.25)
S('impacts/impact-light-soft.wav',1136,0.35)               # "kebanyakan" (kick)
S('notifications/notification-failure-deflate.wav',1152,0.3)
S('pops/pop-medium-in.wav',1440,0.6)
sfx=np.tanh(sfx*3)/np.tanh(3)
W('music.wav',music); W('sfx.wav',sfx)
