# Puisi kinetik (gaya lyric video / voxtyle)

Animasi tulisan per kata + latar bergerak, tanpa narasi. Contoh: "Aku Ingin" (Sapardi Djoko Damono).

- `index.html`: kanvas 1080x1920. Teks & waktu tiap baris ada di array `L` (t0, t1, baris kata).
  Gaya kata: `s` serif tebal, `i` serif miring, `h` tulisan tangan. Efek khusus: `fire`, `ash`, `rain`, `vanish`.
  Latar berubah dari api (bait 1) ke awan + hujan (bait 2) lewat fungsi `mood(t)`.
- `render.mjs`: `node render.mjs test "5,15"` (tes gambar) atau `node render.mjs full` (render 46 detik).
- `music.py`: piano + pad + suara api/hujan sintetis ke `music.wav`.

Langkah: salin folder ke `/home/user/shorts/<proyek>`, `ln -s "$(npm root -g)" node_modules`,
render, `python3 music.py`, lalu gabungkan:
`ffmpeg -i video_silent.mp4 -i music.wav -c:v copy -c:a aac -b:a 192k -shortest hasil.mp4`
