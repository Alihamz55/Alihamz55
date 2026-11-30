# Suara latar sintetis 10 detik: kecapi pentatonis, burung, motor, langkah, jangkrik, ding pergantian waktu.
import numpy as np, wave
SR = 48000; T = 10.0; n = int(SR * T)
rng = np.random.default_rng(7)
mus = np.zeros(n); sfx = np.zeros(n)
t = np.arange(n) / SR
def add(buf, start, sig):
    i = int(start * SR); j = min(n, i + len(sig))
    if i < n: buf[i:j] += sig[: j - i]
def pluck(freq, dur=1.6, damp=0.996):
    N = int(SR / freq); ring = rng.uniform(-1, 1, N); out = np.zeros(int(SR * dur))
    for k in range(len(out)):
        v = ring[k % N]; out[k] = v; ring[k % N] = damp * 0.5 * (v + ring[(k + 1) % N])
    return out * np.exp(-np.arange(len(out)) / (SR * 0.7))
# kecapi: pelog-ish pentatonic on D
scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25]
pat_day = [0, 2, 4, 5, 4, 2, 3, 1]; pat_night = [5, 3, 1, 0, 2, 1]
tt = 0.0; k = 0
while tt < T - 0.4:
    night = tt > 7.7
    deg = (pat_night if night else pat_day)[k % (6 if night else 8)]
    f0 = scale[deg] * (0.5 if night else 1)
    add(mus, tt, pluck(f0) * (0.5 if k % 4 == 0 else 0.32))
    if k % 4 == 0: add(mus, tt, pluck(scale[deg] / 2, 2.2) * 0.22)
    tt += 0.46 if night else 0.31; k += 1
def chirp(start, f1, f2, d=0.09, a=0.25):
    m = int(SR * d); tl = np.arange(m) / SR
    fr = np.linspace(f1, f2, m); ph = 2 * np.pi * np.cumsum(fr) / SR
    add(sfx, start, np.sin(ph) * np.sin(np.pi * tl / d) ** 2 * a)
for s0, s1 in [(0.1, 2.3), (5.4, 7.2)]:
    x = s0
    while x < s1:
        for r in range(rng.integers(2, 4)): chirp(x + r * 0.11, rng.uniform(3200, 4200), rng.uniform(4500, 5600))
        x += rng.uniform(0.35, 0.7)
# motor fading up the road
m0, m1 = 0.2, 2.9; i0, i1 = int(m0 * SR), int(m1 * SR); tl = t[i0:i1] - m0
fm = 70 + 6 * np.sin(tl * 3); ph = 2 * np.pi * np.cumsum(fm) / SR
eng = np.sign(np.sin(ph)) * 0.5 + np.sin(2 * ph) * 0.3 + rng.normal(0, 0.15, len(tl))
eng = np.convolve(eng, np.ones(40) / 40, 'same')
env = np.minimum(1, tl / 0.3) * np.exp(-tl / 1.1)
sfx[i0:i1] += eng * env * 0.5
# footsteps (sandal on asphalt)
def step(at, a=0.35):
    m = int(SR * 0.06); nz = rng.normal(0, 1, m) * np.exp(-np.arange(m) / (SR * 0.012))
    nz = np.convolve(nz, np.ones(6) / 6, 'same'); add(sfx, at, nz * a)
x = 2.55 + 0.1
while x < 7.4: step(x, 0.28); x += 0.31
x = 7.95 + 0.15
while x < 9.35: step(x, 0.22); x += 0.45
# crickets
c0 = int(7.7 * SR); tl = t[c0:] - 7.7
cr = np.sin(2 * np.pi * 4700 * tl) * (np.sin(2 * np.pi * 28 * tl) > 0.3) * (np.sin(2 * np.pi * 1.6 * tl) > -0.2)
sfx[c0:] += cr * np.minimum(1, tl / 0.8) * 0.07
# ding at each part of the day
def ding(at, f0):
    m = int(SR * 1.2); tl = np.arange(m) / SR
    s = (np.sin(2 * np.pi * f0 * tl) + 0.4 * np.sin(2 * np.pi * f0 * 2.76 * tl)) * np.exp(-tl * 4)
    add(sfx, at, s * 0.3)
for at, f0 in [(0.05, 1174.7), (2.72, 1318.5), (5.32, 1174.7), (7.62, 880.0)]: ding(at, f0)
def save(name, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('music.wav', mus); save('sfx.wav', sfx)
