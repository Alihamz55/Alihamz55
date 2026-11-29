# Bank suara (SFX) Malam Komedi

**Sumber:** [wyzowl/sfx-kit](https://github.com/wyzowl/sfx-kit) (GitHub). Lisensi **CC0**: bebas dipakai, boleh dimonetisasi, tidak wajib mencantumkan kredit (lihat `LICENSE-CC0.txt`). Diambil 45 dari 320 suara yang cocok untuk komedi, lalu diubah ke WAV 48 kHz mono 16-bit.
Dengar semuanya di `demo-sfx.mp3` (urutan suaranya ada di `daftar-urutan-demo.txt`).

| Folder | File | Cocok untuk |
|---|---|---|
| celebration | applause-big / applause-small | tepuk tangan penonton (panggung, stand up) |
| celebration | popper / confetti | menang, berhasil, kejutan |
| notifications | failure-deflate / fall / wobble / thud / knock | momen GAGAL, kecewa, "yaah..." |
| notifications | success-ding-ding | jawaban benar, ide muncul |
| bounce-spin-zoom | move-bounce / spin / spring / zoom-in | gerakan kartun, melompat, pusing, zoom |
| appear-and-vanish | appear-poof / burst | muncul atau hilang tiba-tiba |
| pops | pop-large-bubble / medium-in / small-out | teks atau stiker muncul |
| impacts | heavy-hard / medium-firm / light-soft / deep-hard | jatuh, tabrakan, kepentok |
| cinematic-hits | slam-big / drum-big / thunder-big | punchline besar, kartu judul, petir |
| whooshes, swishes | whoosh-fast-hard / fast-soft / slow-medium, swish | ganti adegan, lari, lempar barang |
| risers-and-fallers | riser-2s-strong / faller-1s-strong / faller-2s-soft | bikin tegang sebelum punchline / jatuh |
| everyday-props | doorbell / splash / drip / shop-bell | bel rumah, kecebur, air menetes, warung |
| money | register / coin-drop / coins-pour | bayar, harga mahal, celengan |
| phone | ring-classic / vibrate-table | telepon atau chat masuk |
| time | alarm / clock | kesiangan, nunggu lama |
| tones | ding-high | "ting!" |

**Cara pakai di `audio.py`:**
```python
import wave, numpy as np
def sfxfile(path):  # baca WAV dari bank suara, hasilnya array -1..1 (48 kHz)
    w = wave.open('/home/user/Alihamz55/engine/sfx/' + path)
    return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
place(sfx, sfxfile('notifications/notification-failure-deflate.wav'), F(735), 0.8)
```

**Belum ada di sini:** tawa penonton asli, kentut, suara hewan. Untuk itu tetap pakai suara sintetis (`crowd_laugh` di `engine/audio-cpns.py`) atau file dari Freesound yang kamu kirim sendiri.
