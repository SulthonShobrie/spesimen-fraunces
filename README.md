# Fraunces — spesimen dua sumbu

Halaman spesimen untuk keluarga huruf **Fraunces** (Undercase Type, SIL Open Font
License 1.1). Dibuat sebagai proyek portofolio keempat: bukan template satu
halaman, bukan kalkulator, bukan mesin spreadsheet — kali ini halaman yang
bergerak saat digulir dan berubah bentuk saat satu angka diubah.

Live: https://sulthonshobrie.github.io/spesimen-fraunces/

Halaman ini bukan situs resmi Fraunces. Isi teknisnya (rentang sumbu, sumbu WONK
nonaktif di bawah 18 px, rujukan Windsor/Souvenir/Cooper, lisensi) diambil dari
[README repositori Fraunces](https://github.com/undercasetype/Fraunces).

## Yang bisa dilakukan pengunjung

- **Gulir** menjalankan enam bagian dengan perilaku berbeda, bukan satu efek
  diulang enam kali.
- **Penggeser berat** di bawah (langkah 1, bukan 10) menulis satu variabel
  (`--berat`) ke akar dokumen; seluruh huruf judul di halaman ikut berubah, dari
  100 sampai 900. Nilainya tidak melompat: `page.js` mengantar angka ke target
  tiap frame.
- **Sumbu optik** di bagian kelima digerakkan oleh posisi gulir: `opsz` berjalan
  9 → 144 dan angka live-nya terbaca. x-height turun, spasi menutup, kontras naik.

## Struktur

| Bagian | Device | Alasan |
|---|---|---|
| 1 Pembuka | `pin` + `cue` + `kinetic` + `parallax` + settle | satu kata sebesar layar, mengecil dan terangkat selama bagian ditahan |
| 2 Ketegangan | `flow` + `in` + `stagger` | tiga kalimat, halaman berhenti bergerak |
| 3 Balik | `pin` + `cue` + `parallax` + settle | dua potongan optik disandingkan, bergeser saling menjauh |
| 4 Bukti | `flow` + `in` | tabel sumbu yang bisa diperiksa, bukan klaim |
| 5 Puncak | `pin` + `--sc-p` | satu-satunya bagian yang mengubah hurufnya sambil digulir |
| 6 Penutup | `flow` + `spotlight` + `magnet` | kertas menjadi tinta, satu tautan |

Empat keluarga device, tidak ada yang berurutan sama. Total 9,5 viewport-tinggi.
Bagian yang dipin tidak berdiri diam: isinya mengecil (`scale` 1 → 0,86 / 0,9 /
0,93), terangkat 68–77 px, dan dua kolom di bagian 3 bergeser saling menjauh
sepanjang tahanannya. Itu juga alasan setiap `cue` di bagian pin berhenti di
p = 1 dengan `rampOut` 0,04–0,05, bukan memudar di 0,9 dan meninggalkan layar
kosong hampir satu viewport.

## Keputusan

- **Palet kertas, bukan hitam.** Rekomendasi sistem desain dari skill
  `ui-ux-pro-max` untuk "typeface specimen" keluar sebagai hitam murni + aksen
  putih, persis tiga situs sebelumnya. Ditolak: halaman tentang huruf cetak
  lebih jujur di atas kertas, dan satu lagi situs gelap akan terlihat seperti
  template yang sama. Yang diambil dari rekomendasi itu: pola *scroll-triggered
  storytelling* (indikator progres, tiap bab punya CTA, urutan DOM tetap utuh)
  dan radar aksesibilitasnya.
- **Fraunces sendiri sebagai wajah halaman.** Rekomendasi tipografi skill
  menunjuk Plus Jakarta Sans; untuk spesimen huruf, huruf yang dipertanyakan
  harus jadi wajahnya. Archivo hanya untuk teks antarmuka.
- **Tanpa `scrub`, tanpa `pan`.** Tidak ada footage, dan ini bukan katalog.
  Memaksakan salah satunya akan menghasilkan efek yang tidak dibutuhkan isinya.
- **Tanpa aset hasil generasi.** Tidak ada kunci KIE, dan delapan foto hasil
  generasi untuk brand fiktif akan terlihat bagus tapi bisa ditukar dengan brand
  apa pun. Tipografi sebagai citra adalah satu-satunya jawaban jujur.
- **Satu aksi, satu label.** "Unduh Fraunces" di bar atas dan di penutup, menuju
  repositori aslinya.

## Verifikasi

Semua angka di bawah ini keluar dari skrip, bukan dari perkiraan.

```bash
# pratinjau tiap posisi gulir + deteksi bagian mati
node ../scroll-craft/scripts/shoot.mjs --url http://localhost:4500 --out lab/desktop --steps 3
node ../scroll-craft/scripts/shoot.mjs --url http://localhost:4500 --out lab/mobile --steps 3 --width 390 --height 844
node ../scroll-craft/scripts/shoot.mjs --url http://localhost:4500 --out lab/reduced --steps 3 --reduced-motion

# perilaku + aksesibilitas dasar (butuh `npm i playwright-core` sekali)
node lab/check.mjs
node lab/smooth.mjs
node lab/motion.mjs
```

Hasil yang dicek:

- 9,5 viewport-tinggi, 6 bagian, **tidak ada bagian mati** saat digulir.
- `lab/motion.mjs` membandingkan tiap bagian pada p = 0,02 dan p = 0,95: ketiga
  bagian pin melaporkan geseran (`hero__center` naik 77 px, skala 1 → 0,867;
  `cuts__pair` skala 1 → 0,905; `axis__word` naik 68 px, skala 1 → 0,934),
  dan dengan `prefers-reduced-motion` ketiganya melaporkan 0 px / skala 1,000.
- Tidak ada overflow horizontal di 390, 768, dan 1440 px.
- Tidak ada error konsol; kedua berkas huruf berstatus `loaded`.
- Penggeser 400 → 900 benar-benar mengubah `font-variation-settings` pada `h1`
  dan `h2`, bukan hanya pada contoh di sebelahnya.
- `lab/smooth.mjs` mengukur perjalanannya, bukan hanya titik akhirnya:
  berat melewati 510 → 756 → 847 → 880 → 900 dalam ±320 ms, dan `opsz` menyusul
  gulir (97 → 120 → 127 → 130) lalu berhenti di 130,49 pada p = 0,9. Di
  `prefers-reduced-motion` keduanya langsung ke nilai akhir.
- `opsz` terbaca 9 di awal bagian kelima dan 144 di akhir.
- Teks sekunder 6,1:1 dan aksen 5,5:1 di atas kertas; teks penutup 6,7:1 di atas
  tinta.
- Reduced motion: tidak ada parallax, tidak ada animasi cue posisi, `opsz`
  langsung 144, seluruh isi tetap terbaca.

## Batasan

- Diuji di Brave (Chromium) saja, desktop dan headless. Firefox/Safari belum.
- Berkas huruf yang disertakan adalah subset latin **dua sumbu** (opsz, wght),
  jadi SOFT dan WONK tidak bisa dimainkan di halaman ini walau ada di keluarga
  aslinya. Ini disebutkan juga di dalam halaman.
- Penggeser berat tidak disimpan antar kunjungan.
- `font-variation-settings` tidak diinterpolasi Chrome, jadi kehalusan berat dan
  opsz dikerjakan di JS (bukan transisi CSS). Ongkosnya satu rAF loop yang
  membaca `--sc-p` selama halaman terbuka.
- Di bawah 640 px, angka latar "144" di pembuka disembunyikan supaya tidak
  bertabrakan dengan kata utama.
- Grafik dan isi tidak memakai data pengguna; tidak ada analytics.

## Lisensi

Kode halaman: MIT (lihat `LICENSE`).
Fraunces: SIL OFL 1.1, `assets/fonts/OFL.txt`.
Archivo: SIL OFL 1.1, `assets/fonts/OFL-Archivo.txt`.

Mesin gerak gulir: `scrollcraft.css` dan `scrollcraft.js` disertakan apa adanya.
