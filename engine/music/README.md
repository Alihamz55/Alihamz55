# Musik latar santai (CC0)

**Sumber:** [uncle-sheepsky/duru-ai-cc0-bgm](https://github.com/uncle-sheepsky/duru-ai-cc0-bgm) (GitHub), seri "Zone-out" (alat musik akustik CC0 dari VSCO 2 + sintesis kode). Lisensi **CC0**: bebas dipakai, boleh dimonetisasi, **tanpa kredit** (lihat `LICENSE-CC0.txt`).
Setiap lagu dipotong jadi 75 detik (fade-out di akhir) dan volumenya disamakan (-18 LUFS). Contoh 12 detik tiap lagu: `demo-musik-santai.mp3` (urutan 1–8).

| No | File | Alat musik | Cocok untuk |
|---|---|---|---|
| 1 | santai-01-melty-afternoon | klarinet, flute, kazoo, tuba | ⭐ komedi santai sehari-hari (paling serbaguna) |
| 2 | santai-02-sleepy-bossa | flute, gitar nilon | sore santai, nongkrong, pos ronda |
| 3 | santai-03-droopy-socks-blues | trompet sordin, piano | kapok, sial, galau lucu |
| 4 | santai-04-snail-march | tuba, glockenspiel | lambat, antre, nunggu lama |
| 5 | santai-05-pillow-waltz | music box, harpa | malam, tidur, adik bayi |
| 6 | santai-06-five-beats-on-a-cloud | celesta, harpa | melamun, mimpi |
| 7 | santai-07-warm-milk-nocturne | piano, klarinet, biola | haru, keluarga |
| 8 | santai-08-crumbly-charleston | klarinet, banjo, trombone | konyol, kejar-kejaran pelan |

**Cara pakai di `audio.py`** (ganti musik sintetis):
```python
import subprocess, numpy as np
def musikfile(nama, durasi):  # baca mp3 jadi array mono 48 kHz, panjang = durasi detik
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'/home/user/Alihamz55/engine/music/{nama}.mp3',
        '-t', str(durasi), '-ac', '1', '-ar', '48000', '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
music = np.zeros(N); m = musikfile('santai-01-melty-afternoon', DUR); music[:len(m)] = m
```
`mix.py` tetap menjaga musik -6 dB di bawah suara.
