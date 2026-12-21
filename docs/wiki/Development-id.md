<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/header.svg?v=a6c923de3bc0" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/download.svg?v=282073d54773" width="180" alt="Unduh"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/guide.svg?v=59e49f96ae65" width="180" alt="Baca panduannya"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/issues.svg?v=7188f003dfab" width="180" alt="Laporkan masalah"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/contribute.svg?v=fa194e53151f" width="180" alt="Berkontribusi"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/id.svg" width="34" height="26" alt="Bahasa Indonesia" title="Bahasa Indonesia"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Bahasa">🌐</a></p>

<!-- presentation:end -->

# Perkembangan

Gunakan Node.js 24 dan Python 3. Pilih Docker untuk pemeriksaan lokal yang dapat direproduksi. Mod tidak memiliki ketergantungan waktu proses npm; alat rilis adalah dependensi pengembangan yang disematkan.

## Arsitektur

| Jalur | Tanggung jawab |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilitas perintah, pemilihan kavaleri dan Kapal Pramuka yang memenuhi syarat, dan keterangan alat asli yang dilokalkan |
| `mod/simulation/components/zz_local_autoscout.js` | Perutean deterministik, regu, pembatalan, dan kueri status GUI tepercaya |
| `mod/l10n/` | Katalog dan templat gettext asli |
| `updater/` | Pembaruan peluncur Flatpak eksternal opsional |
| `tests/` | Unit, pengemasan, pembaru, lokalisasi, dan pemeriksaan Wiki; probe mesin sekali pakai |
| `docs/wiki/` | Sumber halaman Wiki yang ditinjau, termasuk semua edisi lokal yang didukung |

Gunakan kembali API gerakan asli. Kavaleri menggunakan formasi asli; kapal menggunakan formasi nol dan pergerakan kelompok terdistribusi asli. Partisi pilihan campuran menjadi kelompok darat dan laut yang independen. Gunakan izin kelas pergerakan setiap kapal dan setidaknya satu meter air pada sampel tujuan yang diketahui; jangan pernah memeriksa sampel garis pantai yang tersembunyi. Pencarian jalur asli memvalidasi rute sebenarnya. Pertahankan satu pengatur waktu pemain bersama dan pertahankan status kavaleri yang disimpan.

 Jaga agar perutean tetap deterministik, status dapat diserialkan, dan pemrosesan dibatasi. Jangan memeriksa medan tersembunyi, mengeluarkan perintah ke unit asing, atau memasukkan eksekusi kode host yang diunduh.

## Pemeriksaan yang diperlukan

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Perubahan simulasi juga memerlukan tes 0 A.D. 0.28.0 yang sebenarnya bila tersedia. `tests/naval-probe.js` menjalankan tiga Kapal Pramuka sebenarnya di `scenarios/treasure_islands`, memeriksa target air, kohesi, kemajuan eksplorasi, pemisahan dari kavaleri, perintah penangkapan ikan yang tidak berubah, dan pembatalan manual sebagian. Muat setelah komponen runtime dalam mod pengujian sekali pakai dan gunakan profil XDG yang terisolasi; jangan pernah memasang probe ke dalam mod produksi. Probe sekali pakai tidak boleh dikirimkan. Jalankan pemeriksaan pelokalan saat mengubah integrasi pelokalan asli. Catat apa yang lulus dan apa yang tidak bisa dijalankan.

## Setiap kode berubah

Tambahkan pengujian otomatis yang bermakna untuk perubahan perilaku atau kontrak, termasuk cakupan regresi untuk perbaikan. Perbarui dokumentasi yang ada dan halaman Wiki berbahasa Inggris yang relevan dalam perubahan yang sama. Perbarui juga terjemahan terjemahannya di setiap lokal yang didukung. Persyaratan ini juga berlaku untuk perubahan internal: mendokumentasikan kontrak, batasan, atau prosedur verifikasi yang relevan. Peninjauan kode harus mencakup pengujian, dokumentasi yang ada, dan pembaruan Wiki. Manifes lokal Wiki harus cocok dengan katalog permainan; tes juga memeriksa contoh teknis dan navigasi bahasa.

Repositori utama menyimpan sumber Wiki untuk ditinjau. Setelah perubahan stabil mencapai `master`, pengelola menerbitkan halaman tersebut ke repositori Git terpisah di Wiki dan memverifikasi halaman aktif. Jangan perlakukan pengeditan sumber saja sebagai publikasi Wiki yang telah selesai. Tata cara publikasinya ada di [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Rilis

`master` stabil dan `dev` adalah integrasi. Tetap di cabang Anda saat ini kecuali perubahan cabang diizinkan. Gunakan Conventional Commits. CI yang berhasil di `master` menggunakan rilis-itu untuk menentukan versi, memperbarui metadata dan log perubahan, membuat tag, dan menerbitkan aset. Jangan mengubah versi atau tag rilis secara manual. Komitmen hanya dokumentasi tidak memerlukan rilis game.

Lihat [petunjuk repositori](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) dan [pedoman kontribusi](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Kontrak pemulihan dan penemuan

`mod/simulation/components/zz_local_recovery.js` menggabungkan pemberitahuan kesehatan asli dan memvalidasi perintah pengaturan yang disinkronkan. Pemain AI tidak terpengaruh sampai perintah pengaturannya memungkinkan pemulihan. Pemulihan menggunakan pengatur waktu pemain 500 milidetik bersama yang terpisah saat ada unit yang menunggu atau memulihkan, dengan maksimal 32 kandidat baru per giliran. Penyembuh yang kompatibel diurutkan berdasarkan ID entitas untuk hubungan jarak deterministik. Antrean pesanan asli yang disimpan adalah salinan dalam; kepemilikan, kematian, penempatan pasukan, pembatalan manual, dan pemberangkatan formasi harus menjaga batas kendali. Unit yang telah sembuh total tetap memenuhi syarat untuk menyelesaikan pemulihan meskipun petugas kesehatan setempat melaporkan bahwa unit tersebut tidak dapat disembuhkan.

`mod/gui/options/zz_local_autoexplorer_options.js` menambahkan satu kategori sebelum opsi asli dibekukan. `mod/gui/session/zz_local_recovery.js` menyinkronkan preferensi melalui perintah jaringan, menambahkan UI mode dan status pemulihan, dan menerjemahkan pesan lengkap. Kode simulasi tidak boleh membaca preferensi lokal secara langsung. Pemutaran ulang tidak mengirimkan perintah preferensi.

`mod/simulation/components/zz_local_scout_notifications.js` menanyakan identitas terdekat tetapi memeriksa visibilitas aktual sebelum memeriksa metadata entitas. Sel sumber daya dan batas notifikasi adalah status pemain yang dapat diserialkan. Penemuan bersifat informatif dan tidak dapat mengarahkan perutean keadaan tersembunyi. `tests/recovery.test.cjs` mencakup pemulihan, dimulainya kembali, prioritas manual, validasi, serialisasi, mode, dan privasi penemuan. `tests/recovery-probe.js` memeriksa retret penyembuh nyata, penyembuhan asli, dan dimulainya kembali pesanan otomatis di `random/mainland` dalam profil terisolasi. Jauhkan probe dari arsip rilis.

## Jalan memutar harta karun

`mod/simulation/components/zz_local_treasures.js` menggunakan kembali pengatur waktu kepanduan bersama dan pengumpulan harta karun asli. Kueri spasial mengembalikan ID harta karun terdekat; visibilitas saat ini harus mendahului semua pembacaan komponen target. Kompatibilitas kolektor asli, jangkauan perpindahan, kepemilikan netral atau milik sendiri, dan wilayah yang diketahui membatasi kandidat. ID Entitas memutuskan hubungan jarak secara deterministik. Reservasi per kelompok mencegah duplikat penugasan sendiri tanpa menggabungkan regu darat dan air.

Batas waktu status harta karun dan percobaan ulang terbatas adalah bidang grup biasa yang dapat diserialkan. Antri perhentian asli setelah pengumpulan untuk mencegah rangkaian harta karun terdekat default game melewati pilihan yang divalidasi. Pembatalan tidak boleh menghentikan kolektor yang dikontrol secara manual, asing, sedang menyembuhkan, atau melarikan diri. Pengaturan GUI yang cocok adalah perintah yang disinkronkan dan pengaturan lama tanpa bendera harta karun tetap mengaktifkan pengumpulan.

`tests/treasures.test.cjs` mencakup seleksi, privasi, jangkauan, koordinasi pasukan, reservasi, interupsi, percobaan ulang, dan status tersimpan. `tests/treasure-probe.js` berjalan di `scenarios/treasure_islands` dalam profil terisolasi, memeriksa dua kavaleri dan dua Kapal Pramuka, mengumpulkan logam, kargo terapung, dan bangkai kapal, memverifikasi hadiah asli, dan mengonfirmasi eksplorasi yang dilanjutkan. Jangan pernah mengirimkan probe.

## Mengamati bahaya dan penilaian rute

`mod/simulation/components/zz_local_scout_risk.js` menggabungkan perubahan kesehatan asli tanpa membaca entitas penyerang. Hanya penjelajah yang dimiliki secara aktif yang mencatat posisi kerusakannya sendiri. Catatan pemain biasa menggunakan sel 32 meter khusus domain, waktu kedaluwarsa simulasi, batas 64 catatan, dan penggusuran deterministik. Pengaturan adalah perintah tersinkronisasi yang divalidasi; pengaturan lama tanpa bidang risiko menerima default yang terdokumentasi.

Pengatur waktu eksplorasi bersama menyegarkan cuplikan ancaman yang terlihat satu kali per detik. Kueri spasial asli mencakup 192 meter di sekitar penjelajah aktif; visibilitas aktual harus mendahului semua pembacaan komponen musuh. Kepemilikan musuh, kesehatan, serangan merusak yang didukung, kompatibilitas serangan asli, jangkauan, dan jejak kaki menentukan maksimal 64 lingkaran per domain. Jangan menanyakan posisi penyerang yang tersembunyi atau mengikuti musuh yang berkabut. Snapshot dan memori risiko harus bertahan dalam serialisasi.

Tes lingkaran dan segmen murni memvalidasi koridor lurus yang diusulkan setiap anggota regu. Pelarian keluar diperbolehkan ketika sudah berada di dalam lingkaran; tujuan yang tidak aman tetap dikecualikan. Skuad yang terekspos dapat memilih titik pelarian perantara yang telah dijelajahi tanpa memerlukan perbatasan. Pasukan yang diblokir mempertahankan otomatisasi dan mencoba lagi satu kali per detik. Pemilihan harta karun, pengumpulan aktif, dan pengelompokan ulang harus menggunakan pemeriksaan rute yang sama dengan tetap menjaga prioritas manual, penyembuhan, dan penghindaran asli. Pencarian jalan secara asli mungkin membelok di sekitar rintangan; ini adalah pemfilteran titik jalan, bukan pencari jalur pengganti.

`tests/risk.test.cjs` mencakup batas visibilitas, kepemilikan, kompatibilitas serangan, jejak kaki, penyeberangan rute, pelarian, menunggu, kedaluwarsa, batas negara, serialisasi, dan gangguan harta karun. `tests/risk-probe.js` berjalan pada `random/mainland` dalam profil 0 A.D. 0.28.0 yang terisolasi. Ia menggunakan dua kavaleri dan menara pertahanan musuh yang sebenarnya, memeriksa deteksi asli, tujuan pasukan yang aman atau menunggu, merusak memori, kedaluwarsa, dan pembatalan manual sebagian. Jangan pernah mengirimkan probe.

## Kontrak rute pelengkap

`mod/simulation/components/zz_local_scout_coordination.js` membangun preferensi rute sementara per domain dari tujuan perbatasan aktif regu milik lain dan posisi saat ini. Menyembuhkan, menghindari, mengelompokkan kembali, harta karun, diblokir, tidak valid, dan anggota asing tidak boleh memegang klaim perbatasan langsung. Reservasi tujuan pasti dihitung secara terpisah untuk tanah dan air. Reservasi duplikat tidak boleh hilang ketika satu regu melakukan replan.

Pengatur waktu eksplorasi bersama mengambil sampel posisi pengintaian aktual satu kali per detik ke dalam sel 48 meter khusus grup. Status pemain berisi paling banyak 256 catatan cakupan biasa, masa berlaku dan penggusuran deterministik, dan waktu sampel berikutnya. Pertahankan status tersimpan; pengaturan lama tanpa bidang koordinasi menggunakan default yang terdokumentasi. Menonaktifkan koordinasi akan menghapus cakupan dan tenggat waktu sampelnya.

Perencana perbatasan menerapkan koordinasi hanya setelah visibilitas, medan, kepemilikan, jalur yang diblokir, dan pemeriksaan risiko. Tekanan sasaran dan rute langsung lebih kuat dibandingkan tekanan cakupan baru-baru ini. Koridor lurus dibandingkan setelah pemangkasan 32 meter pertama. Preferensi tidak pernah membuat satu-satunya kandidat yang aman tidak memenuhi syarat. Rute pelarian melewati koordinasi. Hitung ulang preferensi hanya untuk tujuan baru, tanpa memasukkan pengatur waktu tambahan atau mengesampingkan pergerakan aktif.

`tests/coordination.test.cjs` mencakup pemisahan, penyeberangan koridor, kepemilikan, isolasi domain, cakupan yang diamati, kedaluwarsa, serialisasi, status terikat, klaim yang dijeda, pembatalan manual, alternatif terbatas, dan pengaturan yang dinonaktifkan. `tests/coordination-probe.js` berjalan pada `scenarios/treasure_islands` dalam profil 0 A.D. 0.28.0 yang terisolasi. Ini memulai dua regu darat dan dua regu angkatan laut, memeriksa negara kelompok yang berbeda, wilayah tujuan yang terpisah, kemajuan eksplorasi, cakupan, dan pelepasan klaim manual. Jangan pernah mengirimkan probe.

<!-- documentation-tooling:start -->

## Desain dokumentasi

Visual dokumentasi dan terjemahan READMEs dihasilkan dari manifes lokal, salinan yang dilokalkan, dan konten Wiki. Jalankan generator dokumentasi setelah mengedit sumber-sumber ini; validasi menolak keluaran lama. Tinjau setiap bahasa saat mengubah teks kartu atau navigasi.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
