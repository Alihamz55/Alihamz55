# Aturan kostum: ganti kostum di setiap video baru

**Tujuan:** penonton tidak bosan. Setiap video baru, tokoh utama memakai kostum yang **baru dan cocok dengan cerita**.

## Aturan

1. **Setiap video baru, buat minimal 1 outfit baru** di `engine/pipeline-template/web/roman.js` (objek `OUTFITS`) untuk tokoh utama, biasanya Asep, dan kalau bisa juga untuk tokoh kedua.
   - Nama outfit: `<tokoh><Tema>`, misalnya `asepKuis` atau `darmanHost`.
   - Setelah menambah outfit, jalankan `cat toonbase.js roman.js zfx.js > toon.js`.
2. **Kostum harus nyambung dengan cerita**, misalnya:
   - kuis → jas
   - pantai → kemeja bunga
   - ronda → jaket dan sarung
   - kondangan → batik
   - olahraga → kaos dan ikat kepala
3. **Ciri wajah dan identitas tidak boleh berubah.** Bentuk kepala, warna kulit, wajah, dan suara tetap sama, supaya penonton langsung mengenali tokohnya. Peci Asep boleh diganti topi yang cocok dengan tema.
4. **Jangan mengulang kostum** yang dipakai dalam 5 video terakhir. Cek dulu daftar di bawah.
5. **Tanpa logo atau merek asli** di kostum, misalnya klub bola, merek baju, atau logo acara TV.
6. **Catat** setiap kostum baru di daftar di bawah, lalu commit.

## Daftar kostum yang sudah dipakai (terbaru di atas)

| Video | Asep | Pak Darman | Ibu | Lainnya |
|---|---|---|---|---|
| Malam Jumat Antre Kamar Mandi | `asepKaosTidur` (kaos kuning pudar, celana pendek merah, rambut bangun tidur) **baru** | | `ibuDasterSubuh` (daster cokelat bunga oranye, rol rambut pink) **baru** | tokoh baru **Kunti** `kunti` (gaun putih, rambut hitam panjang, kulit pucat; suara Zephyr + gema) dan **Tuyul** `tuyul` (botak, celana kolor putih, skala 0.52; suara Leda dinaikkan nadanya); Pocong `fxPocong` + `fxGayung`; FX baru `fxPintuKM`, `fxPulau`, `fxKasurJemur`, `fxSapuLidi`, `fxCtak` |
| Doa Jomblo Malam Minggu | `asepNgapel` (batik navy motif emas, rambut klimis, bunga mawar) **baru** | | | Ucup `ucupJomblo` (kaos hitam, sarung diselempang, payung hijau) **baru** |
| Ku Duduk di Muka | `asepMinggu` (kemeja putih, celana pendek biru, topi pet kuning, dasi merah) **baru** | `darmanKokoMinggu` (koko krem, peci) + `darmanKokoMasker` **baru** | | Pak Kusir `kusir` / `kusirMasker` (lurik coklat, peci coklat, kumis putih) **baru**; opsi baru `masker` (masker medis setengah wajah); FX `fxKuda`, `fxDelmanBelakang`, `fxDelmanDepan` |
| Stop The Wedding | `asepKondangan` (batik kondangan oranye motif coklat, peci) **baru** | `darmanPenghulu` (jas hitam, dasi putih, peci, kacamata) **baru** | `ibuKondangan` (kebaya ungu) **baru** | Ucup `ucupPengantin` (beskap putih, selempang emas), Rina `rinaPengantin` (kebaya putih, mahkota) **baru**; FX `fxMejaAkad` |
| Ibu Ikut Tren Joget | `asepTraining` (kaos abu, celana training biru bergaris, rambut acak) **baru** | `darmanOblong` (kaos oblong putih, sarung hijau kotak) **baru** | `ibuJoget` (daster pink motif bunga kuning, bandana tosca) **baru** | adegan joget dari "kamera HP" (overlay REC), Pak Darman jatuh pakai `roll` kartu |
| Gajian Cuma Mampir | `asepGajian` (kemeja kerja biru muda, dasi navy, rambut klimis) **baru** | `darmanPoloMerah` (polo merah, kacamata) **baru** | `ibuTagih` (daster kuning motif bunga pink) **baru** | Ucup `ucupOranye` (kaos oranye, topi biru), tokoh baru **Tukang Parkir** `tukangParkir` (rompi oranye, peluit, topi; suara Enceladus) **baru**; kartu saldo "DOMPET ASEP" di overlay. Catatan: nama `darmanPolo` sudah dipakai, cek nama dulu sebelum menambah outfit! |
| Ibu Ikut Tren Bareface | `asepKreator` (kaos hitam garis kuning, topi kuning) **baru** | `darmanKokoHijau` (koko hijau, sarung coklat, peci) → `darmanBareHead` (tanpa peci, kepala kinclong) **baru** | `ibuBareface` (daster biru muda bunga putih, opsi baru `browsBold` = alis lukis tebal) → `ibuBarefaceNB` (opsi baru `nobrow` = tanpa alis) **baru** | opsi `nobrow` lewat `globalThis.__NOBROW` di `toonbase.js` |
| Rekap Tahunan Asep 2026 | `asepHoodieUngu` (hoodie ungu) **baru** | `darmanPiyamaGaris` (piyama biru garis putih, kacamata) **baru** | `ibuDasterHijau` (daster hijau motif bunga kuning) **baru** | slide "REKAP 2026" gaya story HP (generik, tanpa merek) di overlay; nama `darmanPiyama` sudah ada |
| Bahasa Gaul #2 | `asepVarsity` (jaket varsity merah lengan putih, rambut klimis) **baru** | `darmanKaosBiru` (kaos biru) → `darmanTani` (kaos kusam, caping = `hardhat` warna jerami, handuk leher) **baru** | `ibuDasterMerah` (daster merah bunga putih) **baru** | Ucup `ucupGaris` (kemeja garis biru) **baru**; FX `fxCangkul`; kartu "KAMUS GAUL" di overlay |
| Long Lonely December | `asepSweterDes` (sweter marun garis krem, kupluk merah) **baru** | | `ibuDasterJemuran` (daster tosca bunga kuning, rol rambut pink) **baru** | FX `fxGuling` (guling motif titik pink), `fxEmber`; montase dengan lagu dari pengguna |
| Satu Love, Satu RT Heboh | `asepFlanelHijau` (kemeja flanel hijau kotak-kotak, rambut klimis) **baru** | `darmanBatikMerah` (batik merah motif kuning) **baru** | `ibuDasterNavy` (daster navy bunga pink) **baru** | Neng Rina `rinaKue` (baju pink, celemek, bando) **baru**; FX `fxMejaKue` (meja kue PO); kartu postingan/grup RT/notif di overlay |
| Gombal Pakai Earphone | `asepIntel` (baju army + rompi, helm hijau dengan daun kamuflase `leaves`, earphone) **baru** | | `ibuHandukLimau` (daster hijau limau, handuk pink di kepala) **baru** | Ucup `ucupRapi` (kemeja biru muda, dasi merah, klimis, earphone) **baru**; Neng Rina `rinaLilac` **baru**; FX `fxSemak`; opsi kepala baru `leaves` |
| Demi Gratis Ongkir | `asepPiyamaNavy` (piyama navy garis kuning, kupluk tidur kuning) **baru** | `darmanKaosKuning` (kaos kuning, sarung marun, peci, kacamata) **baru** | `ibuPromo` (daster oranye bunga kuning, rol rambut tosca) **baru** | Ucup `ucupKurir` (jaket merah, topi hitam, tas selempang) **baru**; FX `fxPanciMini` |
| Asep Belajar Prompt AI | `asepGeek` (kemeja kotak biru, kacamata, earphone) **baru** | | `ibuDasterBata` (daster merah bata bunga krem, bando kuning) **baru** | AI di laptop: FX `fxLaptopAI` (mode guru/ibu/tolak/asep/sedih) |
| Ngedate In This Economy | `asepDasiKupu` (kemeja putih, dasi kupu-kupu merah, rambut klimis) **baru** | | | Ucup `ucupRajut` (rompi rajut cokelat, kacamata) **baru**; Neng Rina `rinaMint` (gaun mint bunga putih, bando pink) **baru** |
| Asep Kenalan Nona Ambon | `asepPantai` (kemeja pantai tosca bunga kuning, celana krem, kacamata di kepala) **baru** | | | Ucup `ucupGaris` (kemeja garis biru-putih, kacamata) **baru**; Nona `nonaAmbon` (blus putih, rok biru laut, rambut panjang, anting mutiara, jepit bunga) **baru**, opsi baru `longHair`, `earrings`, `flowerClip` |
| Voice Note Bapak 7 Menit | `asepRebahan` (kaos abu belel, celana training, rambut bangun tidur) **baru** | `darmanSinglet` (singlet putih, sarung kotak biru, handuk kuning di leher, kacamata di kepala) **baru** | `ibuDapurHijau` (daster hijau, celemek krem) **baru** | FX `fxAyam` (ayam mematuk/berkokok) |
| Tamu Mau Datang: Rumah Mode Darurat | `asepBeberes` (kaos kuning, sarung ungu diikat di pinggang, ikat kepala biru, berkeringat) **baru** | `darmanPolo` (polo krem, celana cokelat, kacamata di kepala) **baru** | `ibuDasterRol` (daster salem bunga krem, rol rambut biru) **baru** → `ibuKebayaTosca` (kebaya tosca, rok marun, anting, jepit bunga kuning) **baru** | Mang Ujang `ujang`; FX `fxKaleng`, `fxGelasLebaran` |
| Mati Lampu, Ternyata Token Habis | `asepPiyama` (piyama biru motif kuning, rambut bangun tidur) **baru** | `darmanSarungIjo` (kaos oblong krem, sarung hijau kotak, peci) **baru** | `ibuHandukKepala` (daster batik ungu, handuk putih di kepala) **baru** | Mang Ujang `ujang`; FX `fxLilin` (lilin bengkok/patah) |
| Asep vs Tukang Bully | `asepRompi` (rompi cokelat berkancing, lengan kemeja putih) **baru** | | | Bang Jali `jali` (tokoh baru: jaket jeans, rambut jabrik, kalung rantai) **baru**, Ucup `ucupHijau` (kaos hijau) **baru** |
| Asep Kena Hihu Seharian | `asepTieDye` (kaos ungu motif oranye, celana training abu) **baru** | `darmanGaris` (kaos garis biru-putih, sarung abu) **baru** | `ibuBungaCoklat` (daster cokelat bunga kuning) **baru** | Ucup `ucupMerah` (kaos merah) **baru** |
| Asep Nabung Beli PS | `asepKolor` (kaos kuning, kolor merah, topi biru) **baru** | `darmanKalkulator` (kemeja kotak hijau, kacamata) **baru** | `ibuArisan` (gamis mustard, tas selempang) **baru** | Neng `nengOverall` (kaos putih, overall jeans, jepit pink) **baru** |
| Solo Gitar di Atas Genteng | `asepRocker` (jaket kulit hitam, bandana merah, kacamata hitam, gitar listrik merah polos) **baru** | `darmanHujan` (kaos krem, sarung biru, peci, payung) **baru** | `ibuEmber` (daster hijau, kerah putih, ember) **baru** | |
| Tebak-tebakan Pos Ronda | `asepParka` (parka hijau army, sarung ungu di leher) **baru** | | | Ucup `ucupHoodie` (hoodie kuning bertudung, senter) **baru**, Pocong (efek gema) |
| Begadang Nonton Bola | `asepJersey` (jersey hijau-putih garis polos, sarung di bahu, rambut acak) **baru** | `darmanJersey` (jersey merah polos, syal kuning) **baru** | `ibuRolUngu` (daster ungu muda, rol rambut pink) **baru** | |
| Asep Disuruh Daftar CPNS | `asepTesCPNS` (kemeja putih, celana hitam, rambut klimis) **baru** | `darmanKrem` (kaos krem, kacamata, map berkas) **baru** | `ibuMint` (daster mint, kerudung instan hijau) **baru** | |
| Asep Anak Jaksun (stand up) | `asepJaksel` (kemeja linen krem, chino hijau zaitun, kacamata bulat, tote bag "SLOW LIVING") **baru** | `darmanKotak` (kemeja kotak cokelat, di kursi penonton) **baru** | `ibuPenonton` (kerudung ungu, baju krem, di kursi penonton) **baru** | MC (suara saja) |
| Hidup Sekadar Hidup | `asepSenja` (flanel kotak abu, kupluk cokelat, "anak senja") **baru** | `darmanKaosAbu` (kaos abu, celana training biru, kacamata, koran) **baru** | `ibuKuning` (daster kuning, handuk kecil di bahu) **baru** | |
| Kuis Survei Keluarga | `asepTim` (kaos seragam hijau, ikat kepala merah) **baru** | `darmanTim` (kaos seragam hijau, kacamata) **baru** | `ibuTim` (seragam hijau, kebaya kuning) **baru** | Mang Ujang `ujangTim` & Ucup `ucupTim` (seragam oranye) **baru**, Host `hostKuis` (jas kuning, dasi merah, rambut klimis) **baru** |
| Wakil Presiden Rumah Tangga | `asepWapres` (jas hitam, dasi merah, peci, selempang merah) dan `asepPiyama` (piyama garis biru, rambut acak) **baru** | `darmanAjudan` (kemeja putih, topi, tali emas, bawa galon) **baru** | `ibuPresiden` (kebaya hijau tua, selempang putih, centong) **baru** | |
| Ibu Kecanduan Sinetron | `asepKaosMi` (kaos kuning polos, celana pendek biru) **baru** | `darmanSarungBiru` (kaos putih, sarung kotak biru, peci) **baru** | `ibuSinetron` (daster batik ungu tua, rambut dicepol, memeluk remote) **baru** | |
| Oyen Lepas di Pesawat | `asepTerbang` (jaket bomber hijau, bantal leher biru) **baru** | `darmanMudik` (batik biru, kacamata di dahi) **baru** | `ibuMudik` (gamis merah, kerudung kuning) **baru** | Pramugari `pramugari` (seragam biru tua, syal merah) **baru**, Pilot `pilot` (kemeja putih, dasi, topi) **baru**, kucing `fxOyen` |
| Asep Masuk Dunia GTB 6 (parodi) | `asepOpenWorld` (kemeja bunga merah, celana pendek krem, kacamata di dahi) **baru** | `darmanPolo` (polo kuning, topi hijau) **baru** | `ibuSapu` (daster ungu bunga kuning, sapu lidi) **baru** | Mang Ujang `ujangGorengan` |
| Asep Mau Dipindah dari Kamar Ujung | `asepKaosCula` (kaos abu sablon siluet cula, training biru) **baru** | `darmanKoran` (singlet, sarung hijau, kacamata) **baru** | `ibuHanduk` (daster toska, handuk di kepala) **baru** | Juragan Kilau `juragan` (helm proyek, rompi, kalung rantai) **tokoh fiktif baru**, suara Algieba |
| Asep Antre Jumat Berkah (gaya baru) | `asepKoko` (koko hijau muda, sarung kotak, peci) + penyamaran kacamata hitam / helm kurir / kumis + peci putih **baru** | `darmanPanitia` (rompi panitia oranye, peci putih) **baru** | `ibuCelemek` (gamis biru, kerudung krem, celemek bunga) **baru** | |
| Battle Gombal Asep vs Ucup | `asepKlimis` (kemeja batik biru, rambut klimis) **baru** | `darmanHansip` (jaket hansip hijau, peci) **baru** | | Ucup `ucupRonda` (flanel hijau, sarung selempang) **baru**; Neng `nengDress` (dress kuning, bando, earphone) **baru** |
| Asep Minta Wish Hujan Meteor | `asepKupluk` (kaos abu, sarung diselempangkan, kupluk rajut merah) **baru** | `darmanPiyama` (piyama garis biru, rambut berantakan) **baru** | `ibuMukena` (mukena putih) **baru** | Neng `nengBomber` (jaket bomber pink, syal putih) **baru** |
| Asep Maksain Game Berat (GTB 6) | `asepGamer` (kaos hitam garis hijau neon, headset di leher), lalu kribo + cemong (`afro`, `soot`) **baru** | `darmanSarung` (kaos oblong putih, sarung kotak cokelat, peci) **baru** | `ibuRoll` (daster oranye, roll rambut pink) **baru** | |
| Akhiran YouTube baru (`Akhiran-YouTube-Asep-Host.mp4`) | `asepHost` (jas ungu, dasi merah, peci) **baru**, khusus akhiran | | | |
| Keluarga Joget (tren dansa) | `asepJoget` (jaket cokelat, celana olive, kacamata hitam) **baru** | `darmanJoget` (kaos hitam, celana putih, kacamata hitam) **baru** | `ibuJoget` (sweater krem, celana jeans) **baru** | Neng (pacar Asep) `nengJoget` **tokoh baru** (kaos hitam, celana putih, bando pink), tidak bicara |
| Bule Belajar Bahasa Gaul | `asepPemandu` (rompi pemandu, topi rimba) **baru** | `darmanPantai` (kemeja bunga biru) **baru** | `ibuPantai` (daster kuning bunga) **baru** | Mister Mike `buleTuris` **tokoh baru**, suara Iapetus logat Inggris |
| Akali Bagasi | `asepMudik` lalu `asepLapis` (7 lapis jaket, gemuk) **baru** | `darmanPetugas` (petugas bandara) **baru** | `ibuKardigan asepPemandu buleTuris darmanPantai ibuPantai` (gamis marun, kardigan krem) **baru** | |
| Promo 12.12 | `asepKurir asepMudik asepLapis darmanPetugas ibuKardigan asepPemandu buleTuris darmanPantai ibuPantai` (jaket hijau tua, topi kuning, tas selempang) **baru** | `darmanSantai` (singlet, celana pendek) **baru** | `ibuMasker` (daster oranye, masker wajah hijau) **baru** | |
| Diundang Mantan 2 (Aqiqah) | `asepJas` (jas biru tua, dasi merah, tanpa peci) **baru** | `darmanBatikUngu` **baru** | `ibuKebayaHijau` **baru** | Rina (mantan) `rina` **tokoh baru**, suara Aoede |
| Ibu Ngambek Dibonceng | `asepMartabak asepJas darmanBatikUngu ibuKebayaHijau rina ibuMasker darmanSantai asepKurir asepMudik asepLapis darmanPetugas ibuKardigan asepPemandu buleTuris darmanPantai ibuPantai` (kaos merah, celemek, ikat kepala) **baru** | `darmanJeans` (jaket jeans, helm putih) **baru** | `ibuGamis` (gamis hijau, helm pink) **baru** | |
| HP Baru Gaptek 2 (Asisten AI) | `asepHoodie` (hoodie abu) **baru** | `darmanKoko` (koko putih, kacamata di dahi) **baru** | `ibuDasterUngu darmanJeans ibuGamis asepMartabak asepJas darmanBatikUngu ibuKebayaHijau rina ibuMasker darmanSantai asepKurir asepMudik asepLapis darmanPetugas ibuKardigan asepPemandu buleTuris darmanPantai ibuPantai` (daster ungu bunga) **baru** | |
| Parkir Rp35 Ribu | `asepParkir` (rompi oranye, topi pet, peluit) **baru** | `darmanMotor` (jaket kulit, helm merah) **baru** | | Mang Ujang `ujangGorengan darmanKoko asepHoodie ibuDasterUngu darmanJeans ibuGamis asepMartabak asepJas darmanBatikUngu ibuKebayaHijau rina ibuMasker darmanSantai asepKurir asepMudik asepLapis darmanPetugas ibuKardigan asepPemandu buleTuris darmanPantai ibuPantai` **baru** |
| Kuis Satu Miliar | `sarung` | `darman` | `ibuDaster` | |
| Galau Dijogetin | `sarung` | `darman` | `ibuDaster` | |
| Ibu Live Jualan | `sarung` | | `ibuDaster` | Pocong |
| Brownies Viral | `asepKoki` | `darman` | `ibuDaster` | |
| Cabai Rp80 Ribu | | | `ibuPasar` | `ujang` |
| Naik Gunung v3 | `gunungA` | | | Ucup `gunungU` |
| Adik Nggak Mau Tidur | `sarung` | `darman` | `tante` | `bayi` |
| Sendal Jumatan (3 Des) | `asepKokoIslami` (koko biru motif islami, peci beludru super tinggi 1.4, rambut belah tengah) | `darmanKokoKrem` (koko krem + selempang hijau, peci 1.2) | `ibuDasterHijau` (daster hijau bunga kuning) | |

> `sarung` dan `darman` sudah terlalu sering dipakai. Hindari kedua kostum ini sampai 5 video ke depan.

**Pose tangan bebas:** `L`/`R` boleh berupa array `[sikuX, sikuY, tanganX, tanganY, depan?, 'f']` untuk gerakan joget (contoh `engine/story-joget.js`).

**Fitur aksesori baru di `roman.js`** (bisa dipakai di outfit lain): `vest` (rompi dengan garis reflektor), `zipJacket` (kerah dan resleting), `whistle` (peluit dengan tali), `motoHelm` (helm motor dengan warna sesuai isian), `koko` (kerah dan kancing koko), `hoodie` (tudung, tali, dan kantong), `floral` (motif bunga di baju), `shades` (kacamata hitam), `neon` (garis neon di kaos), `headset`, `rollers` (roll rambut), `beanie` (kupluk rajut + pompom), `scarf` (syal), `mukena` (kerudung mukena di sekeliling wajah), `earbuds` (earphone putih; opsi `noEar: 1` saat dilepas), `slick` (rambut klimis mengilap), `peciCol` (warna peci), `bib` (celemek bunga); ekspresi baru `smug` (senyum licik), `horn` (sablon cula), `chain` (kalung rantai), `turban` (handuk di kepala), `hardhat` (helm proyek); opsi tokoh `afro: 1` (rambut kribo habis ledakan) dan `soot: 1` (muka cemong), `glassesUp` (kacamata di dahi), `headband` (ikat kepala satu warna), `tie` (dasi dan kerah jas), `faceMask` (masker wajah), `layers` (daftar warna jaket berlapis; gabungkan dengan `stout`).

**Properti tambahan:** `fxHUD(g, stars, money, hp, t)` (HUD game parodi tanpa merek), `fxGagal`, `fxSapu`, `fxPiring`, `fxBerita` (layar berita HP), `fxKasur(p, rolled)`, `fxDetektor(p, t, on)`, `fxGameHP(p, mode, t, k)` (layar HP penuh: load/full/dl/lag/snake), `fxKulkas(p, open, smell, t)`, `fxKardus(p, label, big)` (kardus paket polos dengan label tanpa merek), `fxKoper`, `fxNampan(p, n)`, `fxKelapa` (meja es kelapa), `fxOyen(p, pose, t, dir)` (kucing oren gendut berkalung lonceng; pose `sit`, `run`, `smug`, `cap` topi pilot), `fxKokpit` (kartu latar kokpit pesawat), `fxKandang` (kandang kucing jumbo, digambar di depan tokoh), `fxTVSinetron(p, mode, t)` (TV + bufet; `drama` = sinetron fiktif "TERIKAT CICILAN" dengan siluet generik, `off`), `fxSofa(p, warna)`, `fxRemote`, `fxSpandukTeks(p, baris1, baris2, bg, fg)` (spanduk 2 baris, teks otomatis muat), `fxPodium(p, label)` (podium dengan lambang bintang fiktif + mic), `fxGalon`, `fxCentong`, `fxPapanSurvei(p, rows, rev, flash, t)` (papan jawaban kuis survei fiktif, baris bisa dibalik), `fxMejaTim(p, label, warna, lit)` (meja tim + tombol bel), `fxSilangBesar` (tanda X merah besar untuk jawaban salah), `fxDompet(p, buka, t)` (dompet kosong + ngengat terbang), `fxHPSaldo(p, t)` (layar saldo Rp12.500 tanpa merek bank), `fxKoran` (koran "HARGA CABAI NAIK LAGI"), `fxTote` (tote bag kanvas polos "SLOW LIVING"), `fxHPCpns(p, mode, t, k)` (layar HP pendaftaran CPNS generik: `buka`, `loading`, `foto` pas foto filter kucing + stempel DITOLAK, `formasi`), `fxMapBerkas` (map cokelat), `fxTVIklan(p, t)` (TV iklan kopi generik "GOOOL!"; pasangan `fxTV` bola BIRU vs MERAH), `fxSenter(p, rot, on)` (senter dengan sorot cahaya), `fxGitar(p, mode, t)` (gitar listrik merah polos: `play`/`hug`/`over`), `fxPayung`, `fxEmber`, `fxPisang(p, gosong, t)` (pohon pisang, bisa gosong berasap), `fxCelengan(p, state, t, label, k)` (celengan ayam: `utuh`/`slip` kertas utang masuk/`pecah`), `fxKalkulator(p, teks)`, `fxMejaRendang(p, kosong, t)` (meja makan + piring rendang beruap / kosong), `fxSendalBeda` (sendal jepit merah & biru), `fxEsTeh` (es teh plastik), `fxBunga(p, layu)` (buket mawar, bisa layu kena hujan).

**Berdiri di atas genteng rumah No. 17:** posisi `[240, 4.78, -2.25]` (lereng depan atap); kamera dari halaman menghadap ke atas. Contoh `engine/story-solo-genteng.js`. Hujan dan kilat digambar di overlay.

**Adegan penonton panggung (x=0):** tokoh yang duduk di barisan depan ditaruh di z≈2.45–2.5, `y: -0.32`, `s: 0.86`; kamera dari panggung menghadap +z (`aud()` di `engine/story-jaksun.js`). Penonton ikut bergoyang saat tawa lewat `worldAt(f).laugh`. Tawa penonton realistis: `crowd_laugh()` di `engine/audio-standup-jaksun.py`.

**Latar baru:** terminal bandara di `main.js` (x=560), berisi meja check-in, timbangan, mesin pemeriksaan, gerbang detektor, dan kursi tunggu. **Kabin pesawat** (x=660): lorong, 7 baris kursi biru, jendela, bagasi kabin, pintu KOKPIT, tanda kursi 17A; kamera dari depan menghadap +z supaya penumpang terlihat. **Kokpit** (x=680): lantai + dinding, dipakai bersama kartu `fxKokpit`.

**Properti baru di `zfx.js`:** `fxSkuter(p, warna)`, `fxTiang`, `fxGerobak(p, label)`, `fxLampuJalan`. Contoh adegan naik motor ada di `engine/story-ngambek.js`: pengendara diletakkan di belakang skuter dengan skala 1.9, kamera ikut bergerak.

## Outfit yang sudah ada di `roman.js` (bisa jadi dasar varian baru)

`civA civB civC workA workB komik handuk rapi batik batikRun pengantin tante istri pejuang kartini bayi galau santai zainuddin santaiSweat hrd genit bule darman flanel sarung gunungA gunungU ujang ibuPasar asepKoki ibuDaster teman asepParkir darmanMotor ujangGorengan darmanKoko asepHoodie ibuDasterUngu darmanJeans ibuGamis asepMartabak asepJas darmanBatikUngu ibuKebayaHijau rina ibuMasker darmanSantai asepKurir asepMudik asepLapis darmanPetugas ibuKardigan asepPemandu buleTuris darmanPantai ibuPantai`

## Gaya rambut Asep (opsi `hairStyle`, 3 Des 2026)
Tambahkan `hairStyle: "<nama>"` di outfit (atau `opts.hairStyle`). Contoh gambar: `panduan/contoh-rambut-asep.png`.
- **Dengan peci** (`peci: true` + `hairStyle`): bawaannya rambut tertutup peci, hanya pinggirnya yang kelihatan. Tambah `hairPop: true` supaya rambut nyembul dari peci (buat lucu). Lepas peci di tengah adegan: `opts.noPeci = 1`. Ukuran peci: `peciSize` (1 = lama, 1.2 sedang, 1.35 besar, 1.5 jumbo), contoh `panduan/contoh-ukuran-peci.png`. **Peci tinggi beludru:** `peciStyle: "tinggi"` + `peciTall` (0.8 / 1 / 1.4), contoh `panduan/contoh-peci-tinggi.png`. Contoh: `panduan/contoh-rambut-asep-peci.png`.
- `jambul`: jambul tinggi melengkung (gaya rockabilly/sok keren)
- `mohawk`: sirip di tengah kepala (anak band/punk)
- `belahTengah`: belah tengah ala oppa Korea
- `spiky`: duri-duri ala anime (cocok untuk adegan "mode serius")
- `kuncir`: kuncir atas/man bun dengan karet merah (anak senja, seniman)
- `keriting`: keriting kecil-kecil
- `poniSamping`: poni lempar ke samping (galau/emo)
- `cepak`: potongan pendek rata (tentara, habis potong rambut)
Rambut boleh dipakai bergantian, tapi tetap ganti kostum tiap video.
