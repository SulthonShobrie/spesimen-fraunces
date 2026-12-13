# BRIEF — Fraunces, satu huruf dua jarak baca

**Status:** ditulis sendiri di bawah delegasi kreatif ("pakai skill yang ada, saya
ingin lihat hasilnya"). Tidak ada wawancara; setiap keputusan di bawah ini
keputusan saya, bukan kutipan pengguna.

## 1. Subjek dan audiens

Spesimen huruf untuk **Fraunces**, keluarga display Old Style karya Undercase
Type (dirilis 2020, SIL Open Font License 1.1). Audiens: desainer yang memilih
huruf untuk teks 9 pt dan untuk judul 144 pt, dan yang sudah muak memilih dua
potongan untuk dua kebutuhan.

Halaman ini bukan situs resmi Fraunces dan tidak menjual apa pun. Ia contoh
kerja: satu-satunya tautan keluar adalah berkas aslinya.

## 2. Yang harus dipercaya pengunjung

"Yang berubah antara 9 pt dan 144 pt bukan hurufnya, hanya satu angka: opsz."

## 3. Tindakan berikutnya

Satu aksi, satu label di seluruh halaman: **Unduh Fraunces** (repositori
Undercase Type).

## 4. Aset

Tidak ada footage, tidak ada kunci KIE, tidak ada fotografi. Karena itu grammar
dipilih yang memang tidak butuh gambar: tipografi sebagai citra. Dua huruf nyata
dipakai dan disertakan di `assets/fonts/` (keduanya OFL, lisensi ikut disalin):
Fraunces (sumbu `opsz` 9–144, `wght` 100–900) dan Archivo (teks antarmuka).

## 5. Nada

Kering, tenang, sedikit keras. Rujukan: spesimen cetak, label specimen huruf,
halaman katalog penerbit independen. Energi: tenang, menajam di act opsz, lalu
turun dan berbalik ke tinta.

## 6. Grammar

**Typographic poster.** Enam grammar lain kalah: filmic one-shot dan continuous
world butuh footage yang mahal dan justru dilarang tanpa aset; chaptered
editorial dan split stage butuh dua sisi setara, sementara argumen halaman ini
satu arah; live surface butuh produk perangkat lunak yang benar-benar jalan;
gallery butuh objek untuk dipajang; rhythmic cutlist butuh energi tinggi.

Tipografi sebagai citra juga satu-satunya jawaban jujur ketika tidak ada aset:
gambar yang dihasilkan akan masuk akal tetapi bisa ditukar dengan brand apa pun.

## 7. Signature move

**Satu penggeser berat yang mengubah seluruh halaman.** Kontrol tetap di tepi
bawah menulis `--berat` (100–900) ke akar dokumen; judul hero, tiga kalimat,
dua spesimen, tabel, dan penutup semuanya memakai `"wght" var(--berat)` pada
sumbu variabel yang sama. Bukan penggeser yang mengubah satu contoh.

Ditambah satu gerak yang tidak bisa ditiru gambar: di act 5, **opsz digerakkan
oleh gulir** dari 9 ke 144, dengan angka yang terbaca. Dua sumbu, dua cara
menggerakkannya.

## Journey

1. **Pengenalan** — satu kata sebesar layar; angka 144 mengambang di belakang.
2. **Ketegangan** — tiga kalimat: 9 pt butuh ketahanan, 144 pt butuh watak,
   satu file menyelesaikan keduanya.
3. **Balik** — dua spesimen, teks dan ukuran render sama, hanya opsz berbeda.
4. **Bukti** — angka yang bisa diperiksa: tabel empat sumbu dari README aslinya.
5. **Puncak** — layar berhenti, opsz naik sambil digulir, kontras menajam.
6. **Penutup** — kertas menjadi tinta, huruf mengecil, satu tautan.

## Feeling curve

| Act | Perasaan | Penyebab di layar |
|---|---|---|
| 1 | Tertegun | Satu kata mengisi layar, 144 hantu bergerak lebih lambat |
| 2 | Sedikit tidak nyaman | Kalimat muncul sendiri di jangkar berbeda, tidak ada yang bisa dipegang |
| 3 | Lega | Dua potongan akhirnya terlihat berdampingan |
| 4 | Fokus | Halaman berhenti bergerak, angkanya terbuka untuk diperiksa |
| 5 | Hampir khidmat | Hurufnya sendiri yang berubah, angka naik di depan mata |
| 6 | Tenang | Halaman berbalik ke tinta, huruf mengecil sampai ukuran catatan |

**Puncak:** act 5. Span terbesar (3.6 viewport) dan satu-satunya act yang
menggerakkan bentuk huruf, bukan posisinya.

**Ceritakan ke orang:** "Itu spesimen huruf yang bisa kamu beratkan sendiri, dan
yang menaikkan opsz-nya sambil kamu gulir."

## Score

| Beat | Device | Kenapa ini |
|---|---|---|
| 1 Pengenalan | `pin` + `cue` + `kinetic` + `parallax` | Satu kata mengendur saat digulir; tiga bidang bergerak berbeda |
| 2 Ketegangan | `flow` + `in` + stagger | Frame diam; yang bergerak hanya masuknya kalimat |
| 3 Balik | `pin` + `cue` + `parallax` | Dua bidang bergerak beda kecepatan; garis penutup digambar `--sc-p` |
| 4 Bukti | `flow` + `in` | Act yang paling mirip dokumen, dan itu memang maksudnya |
| 5 Puncak | `pin` + CSS `--sc-p` | Opsz digerakkan gulir; satu-satunya gerak di act ini |
| 6 Penutup | `flow` + spotlight + magnet | Halaman berhenti bergerak dan berbalik ke tinta |

Empat keluarga device (pin, flow/in, reveal/cue, pointer), tidak ada yang
berurutan sama (pin > flow > pin > flow > pin > flow). Total 9,5 viewport-tinggi.

Satu gerak tambahan yang tidak datang dari engine: tiap bagian pin memakai
`--sc-p` untuk mengecilkan dan mengangkat isinya (skala 1 → 0,86 / 0,9 / 0,93,
geser 68–77 px), dan dua kolom di act 3 bergeser saling menjauh. Tanpa itu
tahanan pin terbaca sebagai halaman yang rusak. `cue` di bagian pin juga
berhenti di p = 1, bukan memudar di 0,9.

## Yang sengaja tidak ada

Tanpa `scrub` dan `pan` (tidak ada klip, tidak ada katalog), tanpa `count`
(tidak ada angka yang perlu dihitung naik), tanpa fotografi, tanpa kartu, tanpa
scrim. Tanpa menu: halaman ini satu argumen dan satu aksi.

## Yang diambil dan ditolak dari `ui-ux-pro-max`

Diterima: pola **Scroll-Triggered Storytelling** (indikator progres, CTA di
akhir, DOM urut baca, animasi disederhanakan di mobile) dan gaya
**Motion-Driven** (durasi 160–420 ms, easing kustom, reduced-motion).

Ditolak: palet rekomendasinya (`#000000` + `#FFFFFF` + `#F8FAFC`) karena itu
akan jadi situs gelap keempat di portofolio ini, persis kegagalan yang
diperingatkan `scroll-craft/references/uniqueness.md`; dan tipografinya
(Plus Jakarta Sans) karena halaman spesimen huruf tidak boleh memakai huruf
selain yang dispesimenkan.
