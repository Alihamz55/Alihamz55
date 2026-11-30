# Gaya line-art (tes "timeline story")

Adegan garis tinta: jalan kampung dari pagi sampai malam dalam 10 detik.
Library di `lib/` diambil dari github.com/JDhruv14/line-art-animation (lisensi MIT, lihat `lib/LICENSE-line-art-animation`), diubah dari TypeScript ke JS.

Cara render:
1. `cp -r engine/lineart /home/user/shorts/lineart && cp -r engine/pipeline-template/web/fonts /home/user/shorts/lineart/`
2. `cd /home/user/shorts/lineart && ln -s "$(npm root -g)" node_modules && (python3 -m http.server 8765 &)`
3. `node render.mjs test "0,150,299"` untuk cek, lalu `node render.mjs frames` (300 gambar, ±45 detik)
4. `python3 audio.py`, lalu gabungkan dengan ffmpeg (lihat contoh perintah di riwayat commit)
