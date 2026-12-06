# Malam Komedi: catatan proyek untuk Claude

Repo ini milik kreator konten **Malam Komedi**, berisi sketsa komedi kartun Indonesia untuk YouTube Shorts, TikTok, dan Facebook.
Isi repo: naskah (`naskah/`), video jadi (`video/`), kode animasi (`engine/`), dan website (`site/`).

## Cara menjawab pengguna

- Bahasa Indonesia santai dan sederhana. Pengguna sedang belajar coding dari nol.
- Mulai dengan **satu rekomendasi terbaik**, lalu alasannya dalam 1–2 kalimat. Beri maksimal 3 opsi dan tandai yang paling disarankan.
- Beri langkah konkret. Bilang terus terang kalau ada risiko. Kalau permintaannya kurang jelas, tanya satu pertanyaan singkat dulu.
- Jangan meng-upload ke YouTube, TikTok, atau Facebook. Upload selalu dilakukan pengguna sendiri.

## Aturan konten (wajib)

- **Politik:** tanpa nama, wajah, atau karikatur tokoh asli. Pakai negara atau tokoh fiktif, dan caption "Konten satire/komedi". Data channel menunjukkan video politik sepi penonton, jadi lebih baik dihindari.
- **Caption setiap video:** "Konten komedi. Semua tokoh fiktif."
- **Video Lagu Kartini** jangan di-upload tanpa izin Dodit Mulyanto.
- **Kloning suara** hanya dengan persetujuan. Jangan meniru materi komedian lain.
- **Tragedi** (kecelakaan, kematian, KDRT) tidak dijadikan bahan lelucon.
- **Merek** (misalnya brownies tertentu, logo YouTube) jangan ditampilkan. Tombol subscribe dibuat generik.

## Menulis naskah komedi (wajib)

Setiap kali menulis naskah, ide, atau materi komedi, **ikuti `panduan/master-comedy-writer.md`**. Ringkasannya:
- **Rumus:** SETUP → EXPECTATION → MISDIRECTION → PUNCHLINE → TAG.
- **Teknik humor:** observational, misunderstanding, exaggeration, irony, analogy, wordplay, callback, rule of three.
- **Struktur:** Hook (0–3 dtk) → Setup (3–10) → Build-up (10–20) → Punchline (20–30) → Tag/Callback (30–40) → Ending yang mudah diingat.
- **Format output naskah:**
  1. Judul
  2. Hook
  3. Naskah lengkap
  4. Punchline utama
  5. Tag
  6. Callback penutup
  7. Estimasi durasi
  8. Arahan intonasi & jeda
- **Gaya bahasa:** sehari-hari, santai, sedikit sarkastik, campuran gaya Jaksel dan humor lokal. Tapi **tetap pertahankan ciri tokoh tetap**: Asep logat Sunda yang polos, Pak Darman kolot, Ibu cerewet.
- **Aturan konten di atas tetap berlaku.** Panduan ini tidak membolehkan humor politik nyata, lelucon soal tragedi, atau merek.
- Durasi tetap mengikuti format video: cerita maksimal 52 detik.

## Menuju monetisasi (wajib, mulai 3 Des 2026)

- Sebelum menulis naskah atau ide, isi **brief** di `panduan/brief-video.md`: tujuan (subscribe/share/tonton ulang), penonton, emosi, **3 opsi hook** (pilih 1 dan beri alasan), contoh video sukses, CTA, larangan. Tampilkan brief singkat di awal usulan.
- Baca `panduan/data-video.md` dulu. Pengguna mengisi angka 48 jam setelah upload. Sebut pola yang menang dan kalah, lalu sesuaikan ide.
- Target realistis: jalur 500 subscriber (3 juta views Shorts per 90 hari, aturannya tidak berubah). Syarat iklan naik mulai 1 Feb 2027 (8.000 jam / 20 juta views Shorts). Kompilasi panjang dipakai untuk jam tonton.

## Kostum baru setiap video (wajib)

- Setiap video baru, buat **kostum baru yang cocok dengan cerita** untuk tokoh utama (minimal Asep) di `roman.js`, supaya penonton tidak bosan.
- Wajah, warna kulit, dan suara tokoh tetap sama. Kostum tidak boleh memakai logo atau merek asli.
- Jangan mengulang kostum dari 5 video terakhir. Daftar dan aturan lengkapnya ada di **`panduan/kostum.md`**, dan setiap kostum baru dicatat di sana.
- Saat mengusulkan naskah, sebutkan juga rencana kostumnya.

## Channel dan tren

- YouTube **@malamkomedi** (sekitar 100 subscriber per November 2026). Video terlaris: Handphone Baru (24 ribu) dan Diundang ke Nikahan Mantan (23 ribu). Keduanya bertema relate sehari-hari.
- **Rotasi tokoh & latar (wajib, mulai 5 Des 2026):** Asep tetap tokoh utama, tapi pendamping utama & lokasi berganti tiap episode (Ibu/Pak Darman & rumah maks. 1 dari 3 episode; lokasi tidak mengulang dari 3 episode terakhir; boleh buat tokoh fiktif & latar baru). Aturan, bank ide, dan riwayat di **`panduan/rotasi-episode.md`**: cek sebelum usul naskah, isi setelah video jadi.
- Strategi: **seri dengan tokoh tetap**, tema relate dan lagi tren (cari lewat Firecrawl), upload 1 video per hari jam 18.00–21.00 WIB.
- Website **https://malam-komedi.vercel.app**: proyek Vercel `malam-komedi`, tim `team_vpElMlyQBcpuyBLecPx3Pkgj`, kode di `site/`. Terverifikasi di Google Search Console (tag meta di `site/index.html`, jangan dihapus). Gambar kartu diambil lewat jsDelivr dari repo ini.

## Tokoh tetap (outfit di `roman.js`, suara Speko/Gemini)

| Tokoh | Outfit | Suara | Ciri |
|---|---|---|---|
| Asep | `sarung` (peci); varian `asepKoki` (topi koki + celemek), `gunungA` (jaket) | **Achird** (mulai 16 Nov 2026; video lama pakai Fenrir). Instruksi: "Anak muda Indonesia logat Sunda, polos, sok pede, semangat, bicara cepat dan lucu" | anak muda, polos, sok pede |
| Pak Darman | `darman` (batik) | Charon | bapak kolot, salah paham bahasa gaul |
| Ibu (Bu Darman) | `tante` (kebaya pink); varian `ibuDaster`, `ibuPasar` (selendang batik) | Gacrux | cerewet, hemat |
| Ucup | `gunungU` (jaket merah) / `teman` | Puck | teman Asep, penakut |
| Pocong | FX `fxPocong` (bukan outfit) | Algenib + efek gema | sopan, followers sejuta, selalu butuh colokan |
| Mang Ujang | `ujang` (celemek, handuk di leher) | Umbriel | pedagang cabai yang santai |
| Adik bayi | `bayi` (s 0.5) | (tidak bicara) | |
| Bos (kantor) | `bosMilenial` (rompi puffer, kacamata, ID card) | Orus. Instruksi: "Bos kantor umur 40-an yang sok milenial, campur bahasa Inggris, santai tapi sok berwibawa" | atasan Asep di seri kantor, suka meeting |
| Mang Wahana (pasar malam) | `mangWahana` (kaos hijau, topi merah, kumis, handuk kuning) | Iapetus. Instruksi: "Bapak operator wahana pasar malam, datar, ngantuk, pelan seperti sudah bosan" | operator wahana koin, selalu datar, merusak khayalan Asep |
| Coach Bang Otot (gym) | `coachOtot` (kaos tanpa lengan merah, peluit; skala `s` 1.1) | Alnilam. Instruksi: "Pelatih gym Indonesia berotot yang super semangat, bicara keras seperti berteriak memberi motivasi" | pelatih pribadi Asep, selalu teriak (kecuali saat kecewa: datar) |
| Teteh Kasir (minimarket) | `tehKasir` (polo merah, celemek biru, ID card, cepol + jepit bunga) | Laomedeia. Instruksi: "Kasir minimarket perempuan muda Indonesia, ramah, senyum terus, bicara cepat dan lancar seperti hafalan tanpa jeda napas" | selalu senyum, nawarin "sekalian pulsanya, Kak?" tanpa henti |
| Bang Kapten (futsal) | `kaptenFutsal` (jersey merah garis putih, ikat kepala kuning, cepak) | Sadachbia. Instruksi: "Kapten tim futsal kampung, anak muda Indonesia logat Jakarta santai, tegas dan cepat" | kapten tim futsal RT, teriak lalu makin capek & datar |
| Kang Oli (bengkel) | `kangOli` (wearpack biru dongker, cepak, kacamata di kepala, kumis, handuk merah) | Rasalgethi. Instruksi: "Montir bengkel motor Indonesia umur 40-an, santai, tenang, bicara pelan dan serius seperti dokter spesialis" | montir yang mendiagnosis motor seperti pasien, selalu "komplikasi" |
| Bang Ojol (warkop) | `bangOjol` (jaket ritsleting ungu polos, helm hitam, kumis, handuk kuning) | Enceladus. Instruksi: "Bapak ojek online Indonesia umur 30-an yang filosofis, super santai, bicara pelan, dalam, dan bijak seperti motivator, banyak jeda, tidak pernah terburu-buru" | ojol yang ngopi dulu & selalu berfilosofi "hidup itu kayak kopi" |
| Bang Togar (kos) | `bangTogar` (kaos hitam, sarung kotak merah marun, gempal, keriting, kumis) | Algieba. Instruksi: "Pria muda dari Medan umur 25-an, logat Medan Batak yang kental, suara sangat keras dan lantang, tegas, tapi sebenarnya ramah" | anak kos dari Medan, ngomong biasa kedengaran marah, lembut cuma ke Mamak; kamus: kereta = motor, pajak = pasar, lae = saudara |

**Speko TTS:** `voice` sesuai tabel, `intent:{language:'id',optimizeFor:'accuracy'}`, `constraints:{allowedProviders:{tts:['google-tts:gemini-3.8-flash-lite-tts']}}`, plus `instructions` untuk gaya bicara.
Hasilnya tersimpan di file tool-result. Ambil audionya dengan `json.loads(json.load(f)[1]['text'])['audio_base64']` (WAV 24 kHz).

## Gaya video standar (terbaru)

- **Durasi cerita maksimal 52 detik**, lalu tempel `video/Akhiran-YouTube-Asep.mp4` (5,9 detik) supaya total di bawah 60 detik. Versi siap upload diberi nama `*-YT.mp4`.
- ~~Tempo cepat (ganti adegan tiap kalimat)~~ **diganti** oleh "Gaya sinematik baru" di bawah (mulai 3 Des 2026).
- **Telop gaya "game-show"** (dari plugin lemo-opuscar), digambar di **overlay layar** (`overlayAt` di story, setelah efek lensa) supaya tajam:
  - papan subtitle berwarna per tokoh dengan label nama, kata aktif kuning (`fxTelop`, y≈1300–1430)
  - kata kunci dengan ledakan bintang (`fxJudge`)
  - banner (`fxBanner`)
  - kartu pembuka dan penutup (`fxRoundCard`)
  - font Fredoka (`web/fonts`)
- **Sinematik:** kamera rendah, close-up, *over-the-shoulder*, DOF kuat (`cinf` 8 di close-up), cahaya hangat, tekstur dari `web/tex` (dibuat oleh `scripts/buat-tekstur.py`).
- **Cara berjalan (standar baru, mulai 17 Nov 2026):** kalau tokoh berjalan, jangan pakai `step` lagi, karena tokoh jadi terlihat meluncur. Pakai siklus jalan baru:
  - **Opsi tokoh:** `walk: (f / C) % 1` (C sekitar 24–32 frame per siklus; Asep cepat sekitar 24, Pak Darman lambat sekitar 34), `L: 'swing', R: 'swing'`, `facing` sesuai arah jalan.
  - **Gerak badan:** `bob: 0.022 * (0.5 - 0.5 * cos(4π·walk))`, dan `headTilt` sedikit terlambat dari badan.
  - **Hasilnya:** kaki yang menapak lurus, kaki yang terangkat menekuk ke luar, kaki tidak menyilang, dan tangan berayun.
  - **Contoh:** `engine/story-tes-jalan.js`.
  - **Efek volume 2.5D (`vol: 1`) tidak dipakai.** Pengguna memilih tampilan lama.
- **Bayangan tegas (gaya Sci-Fi Sitcom, mulai 17 Nov 2026):** bayangan pada tokoh dibuat tegas, tanpa gradasi. Fitur ini **aktif otomatis** di `roman.js` (`opts.flat` bawaan 1; isi `flat: 0` kalau ingin gradasi lama).
  - **Garis bergetar (`boil`) tidak dipakai**, karena menurut pengguna terasa aneh.
- **Kick kamera = zoom halus (mulai 17 Nov 2026):** di punchline kamera mendekat sebentar lalu kembali selama 12 frame, tanpa getar dan tanpa miring (`motion.js`). Getaran dan kemiringan lama membuat layar terlihat goyang dan tidak seimbang.
- **Audio:** musik dan SFX sintetis di `audio.py`. `mix.py` menjaga musik di -6 dB terhadap suara, dan puncak SFX ≤ 0,7× puncak suara. Kalau SFX terlalu pelan, cari puncaknya lalu kecilkan bunyi yang paling keras.

## Gaya sinematik baru (WAJIB mulai 3 Des 2026, disetujui pengguna)
Alasan: pengguna menilai ritme & kamera lama terlalu cepat dan datar. Contoh acuan: `engine/story-tes-sinematik.js` (+ `video/tes/Tes-Gaya-Baru-Mode-Darurat.mp4` vs `Versi-Lama-20dtk.mp4`).
- **Ritme:**
  - Suara `atempo` 1,05–1,1 (bukan 1,2–1,3), `silenceremove stop_duration=0.45`.
  - Jeda antar kalimat 0,4–0,6 dtk; **jeda 0,6–1 dtk sebelum punchline**; **tahan reaksi 0,8–1,4 dtk sesudahnya** (shot reaksi, bukan langsung kalimat berikutnya).
  - Naskah 10–12 kalimat per video (cerita ≤52 dtk). Buang lelucon lemah.
- **Shot:**
  - 1 shot = 2–3 kalimat (3–8 dtk). Ganti shot hanya kalau ada alasan (pindah lokasi, punchline, reaksi).
  - Pola: **wide/establishing → medium berdua dibiarkan jalan → close-up hanya di punchline & reaksi kaget**.
  - Pendengar tetap di frame dan bereaksi (kaget, melirik, menoleh).
- **Sudut kamera** (tokoh 2D: jangan putar kamera >±25° ke samping, nanti tokoh terlihat pipih):
  - **Low angle** (kamera y≈1,2–1,5, menatap kepala) untuk tokoh yang berkuasa/marah.
  - **High angle** (kamera y≈3,6, menatap lantai) untuk tokoh yang kalah/kecil/kasihan.
  - **Foreground + kedalaman:** satu tokoh/benda dekat kamera (koran, pintu, kardus), tokoh lain di belakang; **pindah fokus** lewat `dofAt` (lerp jarak fokus).
  - Gerak kamera pelan dan bermakna (push-in saat tegang, diam saat canggung). Kick hanya 1–2 per video, kecil (a 0,04–0,05). Tanpa flash tiap ganti shot.
- **Akting:** tokoh masuk/keluar frame (siklus jalan), ancang-ancang, jeda sebelum menunjuk, *double take*, pose ganti di tengah kalimat.
- **Latar:** 2–3 lokasi berbeda per video. Variasikan waktu (pagi/sore/malam) dan properti tiap episode. Cerita "di dalam rumah" jangan disyuting di halaman depan.
- Overlay tetap (fxBigCap y1430, banner/timer di atas), tapi jangan menutupi kepala tokoh di shot high angle (pindahkan judge ke bawah, mis. y1080).

## Cara membuat video (pipeline)

Folder kerja `/home/user/shorts/` ada di server sementara dan **tidak ikut tersimpan**. Template lengkapnya ada di `engine/pipeline-template/`.

1. `cp -r engine/pipeline-template /home/user/shorts/<proyek>` lalu `cd` ke sana. Playwright sudah terpasang; kalau `import 'playwright'` gagal, jalankan `ln -s "$(npm root -g)" node_modules`.
2. Buat suara per kalimat dengan Speko, simpan ke `lines/lNN.wav`, lalu `ffmpeg -af atempo=1.08` (gaya sinematik baru) ke `fast/`.
3. Edit `assemble.py` (`spk`, `gap_after`, jumlah kalimat), lalu `python3 assemble.py`. Hasilnya `orig.wav` dan daftar `LINES` (frame mulai dan akhir tiap kalimat).
4. `ffmpeg -i orig.wav -ar 48000 voice_full.wav` lalu `python3 tools/lips.py voice_full.wav TOTAL > web/lips.js`.
5. Tulis `web/story_main.js`. Contoh terbaru ada di `engine/story-live.js`, `story-brownies.js`, dan `story-cabai.js`.
   - Latar yang tersedia di `main.js` (posisi x): panggung 0, kamar/ruang tengah -40, rumah No. 17 240, pos ronda 120, pantai 200, gunung 320, pasar 400, dapur 480, gedung pernikahan 40, terminal bandara 560, teras masjid 760, pangkas rambut 840, **kantor coworking 920** (open space x≈-3, ruang meeting x≈+1, pojok colokan + AC x≈+4.4), **gerbong kereta komuter 1000** (bangku x≈-0.6, tiang x -2.4/-0.3/+2.0, gantungan tangan y 3.2, rak tas y 3.3), **gym "Otot Jaya" 1100** (pintu masuk x≈-4.2, rak dumbel x≈-2.4, cermin + treadmill x≈+0.6..+2.2, samsak x≈+2.9, sepeda statis x≈+4.4), **pasar malam 1200** (sore-malam: wahana koin berpagar di x 0 (pagar r 1,5, rel atas y≈1,4), papan WAHANA KOIN x≈-2.3, tenda sate kiri x≈-3.4, tenda mainan kanan x≈+4.2, bianglala berputar di latar z -14, lampu untai; `worldAt` `rideOn` 0/1 = lampu wahana), **minimarket "Serba Murah" 1300** (siang terang neon: meja kasir x≈-0.3 (Teteh z -1,35, pembeli z 0), printer struk x+0.15, rak voucher/pulsa di belakang kasir, rak produk kiri x≈-3.6, kulkas minuman x≈+2.3/+3.4, dinding kaca + pintu KELUAR kanan x≈+5.5), **lapangan futsal indoor "GOR RT 05" 1400** (malam, lampu sorot: gawang x 0 (garis gawang z -2, jaring belakang z -3, mistar y 2,5), kiper z -1,2, bangku cadangan kiri x≈-4.3, spanduk "FUTSAL CUP RT 05", papan SKOR kanan atas x≈+4.2 (angka di overlay)), **bengkel motor "BENGKEL OLI JAYA" 1500** (sore: lantai semen bernoda oli, jalan aspal z>2,6, papan nama y 3,75, papan perkakas x≈-1.4, tumpukan ban x≈-3.9, meja kerja x≈+1.4 z -2,7, kompresor merah x≈+3.1, drum biru x≈+3.9; const di main.js `BKX`). **warung kopi "WARKOP SINGGAH" + kantor sebelah 1600** (pagi: etalase kaca x≈-1.3 z -1,75 (atas y 1,51), Ojol berdiri x≈+0.3 z -0,85, bangku panjang x≈-3.0 z -0,05 (papan depan menutupi kaki tokoh duduk, turunkan tokoh 0,27), rak toples + renceng sachet polos, papan MENU x≈-4.0, sekat x +1,75, kantor fiktif "PT MAJU TERUS" pintu kaca x≈+3.7 z -1,7 + papan INTERVIEW x≈+2.7; const di main.js `WKX`). **kos-kosan "KOS PUTRA BERKAH" 1700** (malam/pagi: lorong lantai catur z -1,6..+0,7, pintu kamar 2/3/4 di x -4.4/-1.6/+1.4 (muka pintu z -1,55, nomor y 2,3), papan aturan kos x≈+3.6, rak sandal x≈-0.35, dispenser x≈-3.2, tiang putih z 0,75 di x ±3.4/±5.4, jemuran x≈+3.8 z 1,4, pagar rendah z 4,4; const di main.js `KSX`).
6. Setiap kali mengubah `toonbase.js`, `roman.js`, atau `zfx.js`, jalankan `cat toonbase.js roman.js zfx.js > toon.js` di `web/`. Nama fungsi FX tidak boleh bentrok dengan yang sudah ada.
7. Tes beberapa gambar dulu: `node render.mjs test "60,300,..."`, lalu buat tile dengan ffmpeg dan lihat hasilnya.
8. Render penuh di latar belakang (3 proses): `node render.mjs frames "0-N"`. Waktunya sekitar 4 detik per gambar, jadi 50 detik video ±35 menit.
9. `python3 audio.py && python3 mix.py voice_full.wav music.wav sfx.wav --out mix_raw.wav && bash finish.sh "Judul"`. Cek QA: tidak ada black/freeze, dan loudness sekitar -14 LUFS.
10. Tempel akhiran: `ffmpeg -i video.mp4 -i video/Akhiran-YouTube-Asep.mp4 -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]" ...` ke `video/<Judul>-YT.mp4`.
11. Commit dan push ke branch kerja, lalu kirim file ke pengguna dengan SendUserFile.

## Status per 17 November 2026

- **Data channel (28 hari):** 73,5 ribu penayangan, 73,5% penonton tetap menonton, 120 subscriber. Jam tonton video panjang masih 0.
- **Siap upload (13 video `*-YT.mp4`):**
  - HP Baru Gaptek 2 (lanjutan video terlaris, upload duluan)
  - Ibu Ngambek Dibonceng
  - Parkir Rp35 Ribu
  - Asep Kuis Satu Miliar
  - Asep Galau Dijogetin (lagu dengan izin, tulis kredit di deskripsi)
  - Cabai Rp80 Ribu
  - Brownies Viral
  - Asep & Ucup Naik Gunung v3
  - Ibu Live Jualan
  - Adik Nggak Mau Tidur
  - Sep Angkat Jemuran
  - Bahasa Gaul #1
- **Gaya terbaru:**
  - **Kartu teks kecil di atas layar:** banner y≈165 dengan skala 1.3, judge y≈200 dengan skala 0.92, kartu pembuka dan penutup y≈300 dengan skala 1.2.
  - **Subtitle:** y≈1540–1560 dengan skala 1.2, supaya wajah tokoh tidak tertutup.
  - **Contoh terbaru:** `engine/story-ngambek.js`, `story-hpai.js`, dan `story-parkir.js`.
- **Ide berikutnya:**
  - "Diundang Mantan 2: Aqiqah Anaknya" (lanjutan video terlaris kedua)
  - "Ibu Checkout Promo 12.12" (upload awal Desember)
  - kompilasi panjang 8–10 menit untuk jam tonton (tanpa render, cukup gabungkan video yang ada)
  - video panjang "Pak Darman vs Asisten AI", dikerjakan per babak
- **Pengguna sedang fokus ke Shorts.** Pengguna khawatir token habis kalau render terlalu lama, jadi pekerjaan panjang dikerjakan per bagian dan setiap bagian langsung di-commit.

## Catatan lanjutan (19 Nov 2026)
- **Gaya baru (dipakai mulai video Jumat Berkah):** alis tipis ekspresif, poni naik, rambut mengkilap (`toonbase.js`), lip sync bentuk mulut `tools/visemes.py` (pakai `VIS` di story, bukan `LIPS`), caption tengah `fxBigCap` (y 1430, skala 1.75), kamera dekat (langit maks ±20% layar). Contoh: `engine/story-jumat-berkah.js`.
- **Video baru siap upload:** Asep Maksain Game Berat, Hujan Meteor, Battle Gombal, Antre Jumat Berkah (semua ada versi `-YT.mp4`).
- **Antrean berikutnya:** (1) produksi naskah EN `naskah/en/potato-phone-game-too-big.md` untuk channel bahasa Inggris (suara sama, arahan bahasa Inggris, teks layar Inggris, akhiran versi Inggris); (2) naskah `asep-nabung-ps5.md`.
- Program unduhan dari internet (mis. Rhubarb) tidak boleh dijalankan di server ini; pakai `tools/visemes.py`.

## Catatan lanjutan (26 Nov 2026)
- **Gaya "santai" (permintaan pengguna di video Tebak-tebakan Pos Ronda):** tanpa tawa penonton, shot panjang dengan dorongan kamera pelan, tanpa kick/flash, tempo suara `atempo=1.06`, jeda 0,35–0,65 detik. Contoh: `engine/story-tebak-tebakan.js`, audio `engine/audio-tebak-tebakan.py`. Tawa sitkom (`crowd_laugh` di `engine/audio-cpns.py`) hanya dipakai kalau diminta.
- Asep Belajar Prompt AI (2 Des): laptop dengan wajah AI berganti mode (`fxLaptopAI`: guru/ibu/tolak/asep/sedih, mulut ikut visemes), kotak prompt diketik huruf per huruf, overlay pindah ke bawah saat shot laptop: `engine/story-prompt-ai.js`. Suara AI: Kore + `highpass=f=180,aecho=0.8:0.6:9:0.25`.
- Ngedate In This Economy (2 Des): saldo "BUDGET" di pojok kanan atas yang turun tiap ganti barang (angka minus merah melayang), kartu "VERSI IN THIS ECONOMY" (barang dicoret ⬇ gantinya), kartu prakiraan harga cabai; opsi outfit baru `bowtie` (dasi kupu-kupu) di `roman.js`: `engine/story-ngedate-economy.js`.
- Asep Kenalan Nona Ambon (2 Des): latar pantai sore, kartu "KAMUS AMBON" (tebakan Asep ❌ dicoret / arti asli ✅ muncul belakangan), lencana hitungan "SALAH PAHAM x1–x4", bar "ASEP v0.1 (BETA) loading" di akhir; opsi outfit baru `longHair`, `earrings`, `flowerClip`; suara Nona: Despina (logat Ambon): `engine/story-nona-ambon.js`.
- Voice Note Bapak 7 Menit (3 Des): **gaya natural (permintaan pengguna: adegan & suara tidak kaku)**: kata spontan di naskah ("eh, bentar"), `silenceremove stop_duration=0.35` supaya jeda napas tetap ada, VN difilter suara HP (`highpass=280,lowpass=3600,acompressor`), pose ganti di tengah kalimat, kepala mengangguk halus (`nod`), kamera goyang tangan halus, Darman jalan pakai siklus jalan; UI chat HP di overlay (gelembung VN dengan progres, mengetik, panggilan); ayam/motor/ketikan sintetis di audio: `engine/story-voice-note.js`, `engine/audio-voice-note.py`.
- Tamu Mau Datang: Rumah Mode Darurat (3 Des): video pertama yang memakai **brief** (tujuan SHARE). Timer hitung mundur 10:00 di atas + lencana "MODE DARURAT" berkedip, "TING TONG!" saat bel (musik diam), Ibu ganti kostum instan dengan "poof" (`fxSmoke` + flash, outfit dipilih per frame), kardus menumpuk di kamar Asep, pesan HP Tante di overlay; FX baru `fxKaleng`, `fxGelasLebaran`; musik santai-08: `engine/story-tamu-darurat.js`, `engine/audio-tamu-darurat.py`.
- Mati Lampu, Ternyata Token Habis (3 Des): video pertama **gaya sinematik baru** penuh. **Set baru "gang malam"** di `main.js` (`worldAt` `gang: 1`, `led: 1` = LED meteran berkedip, `blackout: 1` = lampu meja kamar mati): rumah tetangga kanan/kiri dengan jendela terang, lampu jalan, jendela No.17 gelap, meteran token di dinding. **Kegelapan + cahaya** (HP/lilin/lampu gerobak) digambar di overlay: fungsi `darkness()` + `proj()` (proyeksi titik dunia ke layar) di `engine/story-token-habis.js`; FX `fxLilin`; lighting `gelap`/`malam`; musik santai-07; audio tit-tit/jangkrik/jeglek sintetis: `engine/audio-token-habis.py`. Main.js versi ini disimpan di `engine/pipeline-template/web/main.js`.
- Demi Gratis Ongkir (2 Des): 3 latar dalam 1 video (kamar malam → bandara → rumah) lewat `where(id)` per shot, kartu hitung mundur, kartu produk + ongkir, tiket vs ongkir, "ukuran asli": `engine/story-gratis-ongkir.js`. Render >30 menit: jalankan dengan timeout panjang (7200000), kalau terhenti lanjutkan dari frame yang belum ada.
- Gombal Pakai Earphone (1 Des): contoh lencana sinyal earphone + panggilan masuk + Ibu "nyasar" lewat telepon (filter suara highpass/lowpass), semak di depan tokoh `fxSemak`: `engine/story-gombal-earphone.js`.
- **Video baru siap upload (22–26 Nov):** Oyen Lepas di Pesawat, Ibu Kecanduan Sinetron, Wakil Presiden Rumah Tangga, Kata yang Paling Sering Diucapkan Ibu, Hidup Sekadar Hidup, Asep Anak Jaksun, Asep Disuruh Daftar CPNS, Begadang Nonton Bola, Tebak-tebakan Pos Ronda, ..., Ku Duduk di Muka, Stop The Wedding, Ibu Ikut Tren Joget, Gajian Cuma Mampir, Ibu Ikut Tren Bareface, Rekap Tahunan Asep 2026, Bahasa Gaul #2, Long Lonely December (1 Des; contoh montase dengan lagu pengguna lalu scratch: `engine/story-long-lonely-december.js`; contoh kartu KAMUS GAUL salah/benar: `engine/story-bahasa-gaul-2.js`; contoh slide story di atas + subtitle turun ke y 1660: `engine/story-rekap-2026.js`; opsi wajah baru `nobrow` & `browsBold`: `engine/story-bareface.js`; contoh kartu saldo turun: `engine/story-gajian.js`; contoh adegan "kamera HP"+REC dan tokoh jatuh pakai `roll`: `engine/story-ibu-joget.js`; contoh audio pakai bank musik+SFX: `engine/audio-stop-wedding.py`; delman, contoh kartu yang tidak ikut berputar ke kamera: `yaw` di `engine/story-delman.js`) (semua ada versi `-YT.mp4`).
- **Disk server:** frame proyek lama boleh dihapus kalau disk penuh (video jadi sudah ada di `video/`). Frame kosong/hitam (< 30–60 KB) tanda render gagal; render ulang frame tersebut.

## Bank suara (29 Nov 2026)
- `engine/sfx/`: 45 efek suara CC0 dari GitHub wyzowl/sfx-kit (tepuk tangan, gagal/wah, boing, whoosh, impact, petir, bel, uang, telepon). Daftar & cara pakai di `engine/sfx/README.md`. Pakai ini dulu sebelum membuat SFX sintetis.
- `engine/music/`: 8 musik latar SANTAI CC0 (75 dtk, dari GitHub uncle-sheepsky/duru-ai-cc0-bgm). Pengguna menilai musik sintetis lama terlalu cepat: **pakai musik di folder ini sebagai default**, lihat `engine/music/README.md`.
- **Kompilasi panjang:** resep & daftar bab di `engine/kompilasi/README.md`. Kompilasi #1 "Asep di Kondangan" (9:32) selesai 29 Nov. Ide berikutnya: #2 "Pak Darman & Ibu", #3 "Asep Nggak Pernah Beruntung". File >100 MB tidak bisa masuk GitHub: simpan versi ringan di repo.
- **Gaya rambut baru Asep (3 Des):** opsi outfit `hairStyle` (jambul, mohawk, belahTengah, spiky, kuncir, keriting, poniSamping, cepak) di `roman.js`, bisa digabung dengan peci (rambut tertutup; `hairPop: true` = nyembul; `opts.noPeci` = peci dilepas; `peciSize` 1–1.5 = ukuran peci; `peciStyle: "tinggi"` + `peciTall` = peci tinggi beludru); contoh `panduan/contoh-rambut-asep.png`, daftar di `panduan/kostum.md`. Lembar contoh dibuat ulang lewat `web/rambut.html` + `node shot.mjs rambut.html out.png` (di folder proyek).
- Malam Jumat Antre Kamar Mandi (3 Des): tokoh baru **Kunti** (outfit `kunti`, suara Zephyr + gema) dan **Tuyul** (outfit `tuyul`, `s` 0.52, suara Leda dinaikkan nadanya `asetrate*1.18`); kostum `asepKaosTidur`, `ibuDasterSubuh`; FX `fxPintuKM` (pintu KM + cahaya "surga"), `fxSapuLidi`, `fxKasurJemur`, `fxGayung`, `fxCtak`; lorong mimpi = dapur dengan lighting hijau `mimpi`, papan nomor antrean di atas kepala via `proj()`, layar pecah "CUMA MIMPI!", noda "pulau" diproyeksikan ke kasur: `engine/story-malam-jumat.js`, `engine/audio-malam-jumat.py`, akhiran `video/Akhiran-YouTube-Asep-KaosTidur.mp4`.
- Sendal Jumatan: Pelakunya Orang Dalam (3 Des): **set baru "teras masjid"** di `main.js` (x=760: paving, teras keramik + anak tangga, 4 tiang putih, 3 pintu lengkung hijau, jendela lengkung berteralis, atap tajug hijau dua tingkat + mustaka emas, beduk; tanpa tulisan). FX baru `fxRakSendal(p, kosong, chain)` (rak kayu 3 susun, slot kosong bergaris putus, `chain=1` = digembok) dan `fxSendal(p, 'butut'|'baru'|'jepit', putus)` (butut merah-biru tali rafia, `putus>0` = tali lepas). Kostum `asepKokoIslami` (opsi baru `islamic: warna` = motif bintang 8 jarang + bordir di samping kancing), `darmanKokoKrem`, `ibuDasterHijauJumat`. Peci tinggi butuh kamera lebih jauh (±4,5–5 m untuk close-up) dan arah pandang lebih rendah supaya wajah tidak tertutup subtitle: `engine/story-sendal-jumatan.js`, `engine/audio-sendal-jumatan.py`, akhiran `video/Akhiran-YouTube-Asep-KokoIslami.mp4`.
- Bapak Tidur Tapi Lagi Nonton (3 Des): **tokoh "duduk" di sofa** = `fxSofa` di belakang + `fxSofaDepan` (dudukan & sandaran tangan) di depan tokoh, tokoh diturunkan `SINK` 0,2 m. Pak Darman tidur: `blink: 1` terus, `headTilt` 10, perut naik-turun (`bob` sinus), `fxZzz` hanya saat tidak bicara, remote di perut. FX baru `fxTVMalam(p, 'berita'|'kartun'|'off', t)` (berita fiktif + running text), `fxHPTidur`. Kostum `asepPiyamaHijau`, `darmanSingletMerah`, `ibuDasterMasker`; SFX ngorok & klik remote sintetis: `engine/story-bapak-lagi-nonton.js`, `engine/audio-bapak-lagi-nonton.py`, akhiran `video/Akhiran-YouTube-Asep-Piyama.mp4`. **Catatan:** nama outfit di `roman.js` harus unik (nama ganda menimpa kostum lama tanpa error); kostum Ibu video Sendal diganti nama jadi `ibuDasterHijauJumat`.
- Ibu Minta Diajarin HP: Sebentar Aja (4 Des): lencana jam di kanan atas (19.00 → 20.30 → 22.00 → 06.00) + hitungan "TUTORIAL KE-1/12/47", ruangan makin redup tiap lompatan waktu. FX baru `fxHPArisan(p, 'klip'|'selfie'|'resep', t)` (layar grup arisan besar di overlay), `fxKlipRambut`, `fxHPKecil`. Asep rebahan di kasur pakai `roll` -1,45 (bangun setengah = -1,05). Kostum `asepKaosOblongAbu`, `ibuDasterArisan`, `darmanKemejaPagi`: `engine/story-ibu-ajarin-hp.js`, `engine/audio-ibu-ajarin-hp.py`, akhiran `video/Akhiran-YouTube-Asep-KaosAbu.mp4`.
- Tipisin Dikit, Kang (4 Des): **set baru "pangkas rambut"** di `main.js` (x=840, sore hujan: lantai catur, dinding toska + lambris kayu, jendela besar dengan hujan + kaca berembun, tiang spiral merah-putih-biru yang berputar (`poleTex`), papan "PANGKAS RAMBUT", poster "PILIH GAYA" gambar tangan, rak botol tanpa label, neon plafon, 2 kursi cukur merah, bangku tunggu). **Genangan habis hujan** di depan rumah No.17: `worldAt` `wet: 1`. Tokoh duduk di kursi cukur = diturunkan `SINK` 0,2 + `fxKursiCukurDepan` di depan. Rambut berganti per frame lewat `opts.hairStyle` (jambul → spiky → mohawk → cepak), meter "SISA RAMBUT" di overlay, bingkai cermin di overlay untuk shot reveal, gerimis di overlay. Opsi outfit baru `barberCape` (kain cukur bergaris, `opts.clippings` 0–1 = potongan rambut menempel, `opts.noCape` = dilepas) dan `barberVest`. FX `fxMesinCukur(p, t, on)`, `fxRambutJatuh(p, t)`. Audio hujan & dengung mesin cukur sintetis: `engine/story-tipisin-dikit.js`, `engine/audio-tipisin-dikit.py`, akhiran `video/Akhiran-YouTube-Asep-Cepak.mp4`.
- Ibu Demam Drama India: Kucek-Kucek Hota Hai (4 Des): **zoom 3x "DHAN! DHAN! DHAN!"** (fov ×0,78 per hit + teks DHAN + flash merah tipis) di hook dan callback; lighting `bolly` (pink-oranye) + kelopak bunga di overlay; Asep lari slow-motion (siklus jalan C=56) + label "SLOW MOTION 0.25x"; kartu lirik + terjemahan di atas (konstanta `LIRIK`, false = versi tanpa lagu); kipas angin `fxKipasAngin(p, t, on)`, baju dikucek `fxBajuCucian(p, col, t)`; record scratch & tabla sintetis. Audio `LAGU=1/0 python3 audio.py` (potongan lagu dari `songs.json`, lagu di-duck saat Asep bicara). Lagu pengguna (berhak cipta) tidak di-commit: `engine/story-drama-india.js`, `engine/audio-drama-india.py`, akhiran `video/Akhiran-YouTube-Asep-Kurta.mp4`.
- Asep Wearing vs Styling (4 Des): format tren "Wearing vs Styling" (formatnya saja). **Ganti kostum per frame** (`asepOut(f)`: sarung → jubah → turban → ransel, tiap ganti ada `fxSmoke` poof), label tren "WEARING | STYLING" di atas (pil abu/pink + nama gaya), penghitung "OUTFIT KE-n", REC saat Asep merekam Ibu catwalk; Pak Darman pakai gorden bunga sebagai sarung. Opsi outfit baru di `roman.js`: `capePlaid` (motif kotak di jubah/ransel), `ransel`, `sarungFloral` (sarung motif bunga + renda), `shadesUp` (kacamata di atas kepala), `sandalL`/`sandalR` (warna sendal kiri/kanan). **Jendela kamar siang:** `worldAt` `dayWin: 1` (langit biru + awan + atap tetangga, di `main.js`): `engine/story-wearing-styling.js`, `engine/audio-wearing-styling.py`, akhiran `video/Akhiran-YouTube-Asep-Jubah.mp4`.
- Setahun Ngapain Aja? Evaluasi Akhir Tahun (5 Des): episode pertama **aturan rotasi** (bukan rumah, bukan Ibu/Darman). **Set baru "kantor coworking"** di `main.js` (x=920: jendela gedung kota, meja panjang + laptop generik + monitor, galon/dispenser, tanaman, ruang meeting dengan meja bulat + papan "Q4 SINERGI" + sticky notes + jam, pojok colokan dengan AC + stop kontak penuh charger + bean bag, lampu gantung). **Tokoh baru Bos** (`bosMilenial`, suara Orus). Opsi outfit baru `puffer` (rompi puffer) dan `idCard` (lanyard + ID card). Overlay kartu "KPI ASEP/BOS 2026" (baris muncul satu-satu + stempel merah "INI KEGIATAN"), pill "EVALUASI AKHIR TAHUN": `engine/story-setahun-ngapain-aja.js`, `engine/audio-setahun-ngapain-aja.py`, akhiran `video/Akhiran-YouTube-Asep-Magang.mp4`.
- Asep Ketiduran di KRL, Muter Seharian (5 Des): **set baru "gerbong kereta komuter"** di `main.js` (x=1000, fiktif tanpa logo: 3 jendela dengan kota bergulir (`worldAt` `krlMove` 0/1 = diam/jalan, `krlSky` = warna langit sore/malam/pagi), bangku panjang, rak tas berjeruji, peta rute fiktif PONDOK MENTOK–UJUNG BANGET, 3 tiang, palang + 12 gantungan tangan, pintu geser). Lompatan waktu 17.00 → 18.30 → 21.00 → 01.00 → 06.00 lewat lencana jam + teks besar "⏩ ... KEMUDIAN" (tanpa flash). Asep tidur di tiang → gelantungan (y +0,95, kaki ngambang) → **tidur di rak tas** (`roll` -1,45, `AR` y 3,36 z -1,5, kamera sejajar rak y 3,55) + stiker "BARANG HILANG"; kartu "RIWAYAT PERJALANAN" (tap masuk kemarin). Kostum `asepCommuter`, `ucupBatikPagi`; suara pengumuman Erinome + filter PA. Audio: dengung kereta (noise low-pass FFT) + "tak-dug" rel + ding-dong sintetis: `engine/story-ketiduran-krl.js`, `engine/audio-ketiduran-krl.py`, akhiran `video/Akhiran-YouTube-Asep-Commuter.mp4`.
- Asep Pertama Kali Nge-Gym (5 Des): **set baru gym "Otot Jaya"** di `main.js` (x=1100, fiktif tanpa merek: lantai matras karet, dinding gelap + garis kuning, cermin besar, rak dumbel warna-warni, 2 treadmill & 2 sepeda statis latar, samsak merah gantung, papan "DILARANG BAWA GORENGAN" & "NO PAIN NO GAIN", pintu MASUK). **Tokoh baru Coach Bang Otot** (`coachOtot`, suara Alnilam). Properti digambar di story (bisa dipakai ulang): `barbel`, `treadmill(p, t, kecepatan)` (sabuk bergerak + angka km/jam), `sepeda(p, t)` (pedal berputar; Asep di belakangnya pakai siklus jalan = mengayuh), `kantong` (kresek isi 20 gorengan), `keringat`. Gag: Asep yang terangkat (barbel diam), terlempar dari treadmill ke samsak (`roll` -6,28 + lintasan busur + garis cepat + "WUUUSH!") lalu melorot, jam olahraga di kanan atas (durasi/kalori/detak jantung ⚠), layar "KALORI TERBAKAR 3", "+2.000 KKAL". Kostum `asepGymPemula`, `coachOtot`; peluit, dengung treadmill & sepeda sintetis: `engine/story-gym-pertama.js`, `engine/audio-gym-pertama.py`, akhiran `video/Akhiran-YouTube-Asep-Gym.mp4`.
- Asep Naik Mobil Terbang (6 Des): **set baru pasar malam** (x=1200, `rideOn` di `worldAt`). **Tokoh baru Mang Wahana** (`mangWahana`, suara Iapetus) + bocah antre `bocahAntre1/2/3` (skala 0,62). Gag "khayalan vs kenyataan": shot sudut rendah (langit + bianglala) = "terbang", lalu shot lebar = wahana koin 30 cm; HUD live (👁 3, ketinggian 3.000 M → 30 CM), awan = asap sate, burung = ayam yang mendarat di kepala Asep, kartu hitungan Rp5,5 M ÷ Rp5.000. Properti di story: `mobil(p, t, on)` (mobil kapsul + baling-baling berputar + alas koin), `ayam(p, t, flap)`, `awan(p, a)`. Kostum `asepVlogger`: `engine/story-mobil-terbang.js`, `engine/audio-mobil-terbang.py`, akhiran `video/Akhiran-YouTube-Asep-Vlogger.mp4`.
- Teh, Kerupuk Satu (6 Des): **set baru minimarket** (x=1300). **Tokoh baru Teteh Kasir** (`tehKasir`, suara Laomedeia). Gag eskalasi "nggak enak nolak": layar TOTAL BELANJA di kanan atas (angka naik + "+RpXX" melayang tiap barang, bip scanner), lencana "\"IYA\" xN", barang muncul satu-satu di meja (`ITEMS` [frame, jenis, x, y, harga] + `pile()`: pulsa, kantong, member, donasi, sabun, kipas, payung, gelas, boneka, ember, mi 1 dus, galon, ban), struk yang menjuntai dari printer (`strukHang`), menumpuk di lantai (`strukHeap`), melilit Asep (`strukWrap`) dan terseret sampai rumah (`strukLay`); Teteh minggir ngintip dari samping tumpukan (`TEHX`); POOF semua barang hilang; Asep kabur (siklus jalan C=9 + garis cepat). Skala sprite FX: tinggi kanvas 1000 px ≈ 2×`s` meter. Kostum `asepBeliKerupuk`, `tehKasir`, `ibuDasterKerupuk`: `engine/story-kerupuk-satu.js`, `engine/audio-kerupuk-satu.py`, akhiran `video/Akhiran-YouTube-Asep-Kerupuk.mp4`.
- Kiper Paling Sakti Se-RT (6 Des): **set baru lapangan futsal** (x=1400). **Tokoh baru Bang Kapten** (`kaptenFutsal`, suara Sadachbia) + `strikerLawan` (tanpa dialog, ancang-ancang lari 16 frame sebelum tiap tendangan). Bola = sprite `bola(p, t)` (s 0,17) dengan lintasan busur `arc(a, b, u, h)`; daftar tendangan `SHOTB` [frame, awal, tujuan, durasi, tinggi], bola yang masuk jatuh dan menumpuk di jaring. Asep loncat (`roll` 1,35 + busur), kena bola di muka lalu terlempar masuk jaring + `jaringDepan` (jaring melilit di depan tokoh); montase 14 bola (skor 0 : 17); papan skor di atas + "KIPER SAKTI ★★★★★" yang bintangnya mati satu per gol; galon (`galon(p, medali, goyang)`) di bangku dari awal → POOF ke gawang → SAVE + medali MAN OF THE MATCH. Kostum `asepKiper`, `kaptenFutsal`, `strikerLawan`: `engine/story-kiper-sakti.js`, `engine/audio-kiper-sakti.py`, akhiran `video/Akhiran-YouTube-Asep-Kiper.mp4`.
- Bapak Bisa Benerin Sendiri (6 Des): kembali ke rumah (dapur pagi 480 + halaman No.17 sore). Air muncrat digambar di overlay sebagai partikel (`spray()` + `proj()`, kekuatan per frame di `waterAt`); lakban = sprite `strip()`/`tapeX()` yang muncul satu-satu (`TP` [frame, pos, s, jenis]) + penghitung "LAKBAN TERPAKAI n/23" di kanan atas; montase jump cut (Bapak pindah tiap 10 frame) + garis cepat; Asep dilakban ke tembok (`lakbanBadan`), mulut Bapak dilakban (`mulut`, s 0,22 di kepala +1,2 m). Properti `keran`, `pipa`, `kotak` (kotak perkakas isi lakban), `rol`, `stopKran` (roda merah berputar). Kostum `asepBasahKuyup`, `darmanTukangLakban`; audio semprotan air & sobek lakban sintetis: `engine/story-bapak-lakban.js`, `engine/audio-bapak-lakban.py`, akhiran `video/Akhiran-YouTube-Asep-Basah.mp4`.
- Cuma Tambal Ban, Kang (6 Des): **set baru bengkel motor** (x=1500). **Tokoh baru Kang Oli** (`kangOli`, suara Rasalgethi) + Ucup (`ucupKaosOranye`). Motor = sprite `motor(p, T, warna, st, flat)` (pakai `T.fxSkuter`; `flat` = ban kempes, `st 1` = tinggal rangka), `setang(p, pole)`, `onderdil`, `kunci`; Asep mendorong motor masuk (posisi motor `redX(f)`); stetoskop digambar di overlay via `proj()` dari leher Kang ke motor/dada Ucup; "NOTA BENGKEL" di kiri atas (baris muncul satu-satu, TOTAL Rp4.750.000, stempel merah "SALAH MOTOR"); montase jump cut Kang pindah posisi tiap 10 frame (`MSPOT`); penutup jalan pulang magrib (`gx(f)`, kamera ikut): `engine/story-tambal-ban.js`, `engine/audio-tambal-ban.py`, akhiran `video/Akhiran-YouTube-Asep-Ngapel.mp4`.
- Ojol Filosofis (6 Des): **set baru warung kopi + kantor sebelah** (x=1600). **Tokoh baru Bang Ojol** (`bangOjol`, suara Enceladus). **Catatan:** opsi `beard` + `stripes` di outfit membuat wajah tertutup jenggot bergaris; jangan dipakai bareng. Kartu "APLIKASI OJEK" kanan atas (jam berjalan 08.40 → 09.01 merah), lencana ☕ GELAS KE-3, reveal kamera geser dari Ojol ke pintu kantor ("JARAK: 12 LANGKAH"), penghitung "👣 LANGKAH n/12", kartu TAGIHAN; gelas kopi `gelas(p, isi)` pindah dari meja ke mulut saat menyeruput (`SIPS`); dua tokoh duduk di bangku (sore): `engine/story-ojol-filosofis.js`, `engine/audio-ojol-filosofis.py`, akhiran `video/Akhiran-YouTube-Asep-Interview.mp4`.
- Kos Bareng Anak Medan (6 Des): **set baru kos-kosan** (x=1700). **Tokoh baru Bang Togar** (`bangTogar`, suara Algieba). Meteran "🔊 VOLUME TOGAR" di kiri atas (dB per kalimat, 5 dB = MODE MAMAK), kartu "📖 KAMUS MEDAN" kanan atas (tebakan Asep dicoret ❌, arti asli ✅), panggilan masuk "MAMAK ❤️" + HP di telinga, Asep dorong motor (`motPos`), lompatan "⏩ SEMINGGU KEMUDIAN" ke pagi, Asep pakai sarung ala Togar + teriak ke penghuni baru Ucup (`ucupPindahan` bawa kardus). Kostum `asepAnakKos`, `bangTogar`, `ucupPindahan`: `engine/story-kos-medan.js`, `engine/audio-kos-medan.py`, akhiran `video/Akhiran-YouTube-Asep-AnakKos.mp4`.
