# Musik: engine/music/santai-01-melty-afternoon (CC0). SFX: engine/sfx (CC0, wyzowl/sfx-kit). Tanpa tepuk tangan.
import numpy as np, wave, subprocess
SR=48000; DUR=1395/30; N=int(DUR*SR); F=lambda fr: fr/30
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
m=musikfile('santai-01-melty-afternoon',DUR+1)
# musik jalan -> berhenti saat hening (dramatis) -> lanjut setelah teriakan -> berhenti saat STOP kedua -> lanjut di kartu penutup
segs=[(0,158,0,12),(300,1219,20,6),(1300,1395,15,30)]
for a,b,fi,fo in segs:
    i,j=int(F(a)*SR),min(N,int(F(b)*SR)); seg=m[i:j]*fade(j-i,int(fi/30*SR),int(fo/30*SR)); music[i:j]+=seg
S=lambda p,fr,g=1.0: place(sfx,sfxfile(p),F(fr),g)
S('time/time-clock.wav',164,0.35)                         # hening... detak jam
S('whooshes/whoosh-fast-hard.wav',170,0.7)                # Asep lari masuk
S('impacts/impact-heavy-hard.wav',196,1.0)                # pintu dibanting
S('cinematic-hits/cinematic-slam-big.wav',211,0.9)        # STOP THE WEDDING!
S('cinematic-hits/cinematic-drum-big.wav',300,0.6)        # Ibu kaget
S('risers-and-fallers/faller-1s-strong.wav',405,0.5)      # Ucup sedih
S('whooshes/whoosh-fast-soft.wav',511,0.5)
S('pops/pop-large-bubble.wav',600,0.8)                    # RENDANG!
S('notifications/notification-failure-deflate.wav',740,0.8)   # "kirain ada apa"
S('bounce-spin-zoom/move-spring.wav',820,0.5)             # Rina malu-malu
S('notifications/notification-success-ding-ding.wav',975,0.8) # prasmanan dibuka
S('celebration/celebration-popper.wav',990,0.6)
S('whooshes/whoosh-slow-medium.wav',988,0.5)              # transisi setengah jam kemudian
S('cinematic-hits/cinematic-slam-big.wav',1221,0.9)       # STOP! (kedua)
S('notifications/notification-failure-wobble.wav',1262,0.6)   # ...ternyata motor
S('pops/pop-medium-in.wav',1340,0.7)                      # kartu penutup
sfx=np.tanh(sfx*1.6)/np.tanh(1.6)
W('music.wav',music); W('sfx.wav',sfx)
