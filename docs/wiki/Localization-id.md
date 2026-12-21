<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/header.svg?v=a6c923de3bc0" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/download.svg?v=282073d54773" width="180" alt="Unduh"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/guide.svg?v=59e49f96ae65" width="180" alt="Baca panduannya"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/issues.svg?v=7188f003dfab" width="180" alt="Laporkan masalah"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/contribute.svg?v=fa194e53151f" width="180" alt="Berkontribusi"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/id.svg" width="34" height="26" alt="Bahasa Indonesia" title="Bahasa Indonesia"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Bahasa">🌐</a></p>

<!-- presentation:end -->

> Terjemahan otomatis awal. Review oleh pembicara yang fasih tetap diperlukan.

# Lokalisasi

## Dalam permainan

Teks perintah runtime menggunakan `translateWithContext("Auto Explorer", "Complete English message")`. Permainan memilih lokal aktif dan menyediakan fallback bahasa Inggris. Tindakan individu, regu, dan penghentian adalah pesan lengkap yang terpisah; fragmen yang diterjemahkan tidak boleh digabungkan untuk membentuk kalimat tata bahasa.

`mod/l10n/` berisi katalog untuk 27 lokal terjemahan yang dikirimkan dalam build 0 A.D. 0.28.0 yang didukung. Bahasa Inggris AS adalah sumbernya. Terjemahan awal perlu ditinjau oleh pembicara yang fasih. Nama mod dan metadata tetap dalam bahasa Inggris karena pemilih mod menampilkan metadata kata demi kata. Output CLI pembaru host juga tetap dalam bahasa Inggris.

Setelah mengubah pesan sumber:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Perbarui setiap file PO bahasa target sebelum validasi. Memeriksa penolakan templat yang basi, pesan yang hilang atau usang, terjemahan kosong, entri duplikat, dan entri tidak jelas. `msgfmt --check` menyediakan pemeriksaan sintaks gettext tambahan bila tersedia. Pemeriksaan GUI asli memeriksa pemuatan dan penggantian kamus yang sebenarnya; itu tidak membuktikan kualitas linguistik.

## Di Wiki

Halaman berbahasa Inggris menggunakan nama tanpa akhiran, dengan `Home` sebagai titik masuk. Setiap lokal lain yang didukung memiliki kumpulan halaman lengkap dengan akhiran lokal, misalnya `Installation-pt-BR` dan `Installation-ja`. Wiki mencakup bahasa Inggris AS dan setiap bahasa lokal dengan katalog PO dalam `mod/l10n/`, termasuk bahasa Inggris British. `docs/wiki-locales.json` mencatat nama bahasa asli dan akhiran halaman stabil. Sidebar bersama menyajikan topik bahasa Inggris terlebih dahulu, diikuti dengan titik masuk bahasa.

Setiap halaman konten tertaut ke edisi bahasa Inggrisnya dan pemilih bahasa topik di halaman Bahasa. Pemilih tersebut tertaut langsung ke topik yang sama dalam setiap bahasa. GitHub menghosting halaman terpisah; proyek ini menyediakan navigasi eksplisit, bukan deteksi lokal otomatis. Terjemahan Wiki dipertahankan sebagai Markdown, terlepas dari teks pesan PO game, sedangkan kumpulan lokal yang didukung harus cocok.

Saat menambahkan mod lokal, perbarui manifes lokal Wiki, terjemahkan ketujuh topik dokumentasi, dan perbarui navigasi halaman, pemilih bahasa, dan sidebar. Tes Wiki membandingkan cakupan dengan katalog mod sebenarnya, memvalidasi tujuan dan contoh teknis, dan menolak edisi lokal yang hilang. Saat mengubah halaman, perbarui setiap terjemahan yang ada sebelum dipublikasikan. Terjemahan otomatis awal perlu ditinjau oleh pembicara yang fasih; pemeriksaan otomatis memverifikasi struktur dan cakupan, bukan makna atau terminologi.

Sumber dan instruksi publikasi: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Pemulihan, mode, dan penemuan

Kategori opsi asli, status eksplorasi, label mode, status pemulihan, dan pemberitahuan penemuan menggunakan katalog kontekstual yang sama dengan perintah eksplorasi. Pertahankan placeholder koordinat bernama persis saat menerjemahkan pemberitahuan. Kunci konfigurasi, pengidentifikasi perintah jaringan, dan kode status simulasi tetap dalam bahasa Inggris; itu bukan label yang terlihat oleh pengguna.
