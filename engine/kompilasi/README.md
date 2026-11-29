# Kompilasi panjang (video vertikal 8–10 menit)

Dibuat tanpa render ulang: gabungkan video jadi (versi TANPA akhiran), potong ajakan subscribe/follow lama di ujung video, beri label bab, lalu 1 akhiran di akhir.

## Kompilasi #1: Asep di Kondangan (29 Nov 2026) — 9:32
File repo: `video/kompilasi/Kompilasi-Asep-di-Kondangan-ringan.mp4` (versi ringan <100 MB karena batas GitHub; versi kualitas penuh dikirim ke pengguna).

| Bab | Mulai | Video | Potong di (dtk) |
|---|---|---|---|
| 1 | 0:02 | Stop-The-Wedding | penuh |
| 2 | 0:49 | Kondangan | 36.95 |
| 3 | 1:26 | Diundang-Mantan-2-Aqiqah | penuh |
| 4 | 2:04 | Seri-Mantan-3 | 28.55 |
| 5 | 2:32 | Hayati-Minta-Balikan | 37.4 |
| 6 | 3:10 | Battle-Gombal-Asep-vs-Ucup | penuh |
| 7 | 3:57 | Gombalin-Cewek-Genit-FB | 50.6 |
| 8 | 4:47 | Kenalan-Cewek-di-Facebook-FB | 45.2 |
| 9 | 5:33 | Pacaran-Sama-AI | penuh |
| 10 | 7:00 | Malam-Minggu-Kelabu-FB | 113.2 |
| 11 | 8:53 | Doa-Jomblo-Malam-Minggu | penuh |
| — | 9:26 | Akhiran-YouTube-Asep-Kondangan | |

## Cara membuat
1. Kartu pembuka + label bab (PNG): `node kartu-kompilasi.mjs` (pakai Playwright + font `web/fonts`; ubah daftar `CH` dan teks judul).
2. Tiap video: `ffmpeg [-t POTONG] -i video.mp4 -loop 1 -i chNN.png -filter_complex "[1:v]format=rgba,fade=t=in:st=0.2:d=0.3:alpha=1,fade=t=out:st=3.2:d=0.4:alpha=1[l];[0:v]scale=1080:1920,fps=30,format=yuv420p[b];[b][l]overlay=0:1620:shortest=1[v];[0:a]aresample=48000,aformat=channel_layouts=stereo[a]" ...` → `seg/NN.mp4`.
3. Gabung semua dengan filter `concat` + `loudnorm=I=-14`, simpan versi penuh (crf 20) dan versi ringan 2-pass 1150k untuk repo.
4. Cari titik potong outro: `ffmpeg -ss (durasi-14) -i X.mp4 -vf "select='gt(scene,0.25)',showinfo" -f null -` lalu cek gambarnya.

## Thumbnail
`thumbnail.mjs` (Playwright): 16:9 1280x720 untuk YouTube + 9:16 1080x1920 untuk TikTok/FB. Gambar tokoh: render ulang frame TANPA teks (sementara tambahkan `return;` di awal `overlayAt`, lalu kembalikan), potong wajah dengan ffmpeg `crop`. Simpan sebagai JPG (<2 MB, syarat YouTube). Hasil kompilasi #1 ada di `video/kompilasi/thumbnail-kompilasi-1-*.jpg`.
