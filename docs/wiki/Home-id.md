<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/hero.svg?v=1e9422ef1f09" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/download.svg?v=282073d54773" width="180" alt="Unduh"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/guide.svg?v=59e49f96ae65" width="180" alt="Baca panduannya"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/issues.svg?v=7188f003dfab" width="180" alt="Laporkan masalah"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/contribute.svg?v=fa194e53151f" width="180" alt="Berkontribusi"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/id.svg" width="34" height="26" alt="Bahasa Indonesia" title="Bahasa Indonesia"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Bahasa">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/scout.svg?v=5a50b66971a0" width="270" alt="Satu pramuka"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/squad.svg?v=7b081d8a2e3c" width="270" alt="Bergerak bersama"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/control.svg?v=ef55d082d2c7" width="270" alt="Anda tetap memegang kendali"></a>
</p>

<!-- presentation:end -->

# Wiki Auto Explorer

Auto Explorer menambahkan eksplorasi otomatis untuk kapal kavaleri dan Pramuka milik di **0 A.D. 0.28.0**. Kirim satu pramuka atau pilih beberapa untuk dijelajahi bersama. Mod komunitas independen ini dilisensikan di bawah MIT.

## Mulai di sini

| Dokumentasi | Tujuan |
| --- | --- |
| [Instalasi](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-id) | instal mod dan aktifkan dependensinya. |
| [Penggunaan](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-id) | jelajahi sendiri, gunakan regu, dan lanjutkan kontrol manual. |
| [Pembaruan otomatis](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-id) | integrasi peluncur Linux Flatpak opsional. |
| [Pemecahan Masalah](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-id) | perintah hilang, mod tidak kompatibel, dan eksplorasi terputus. |
| [Lokalisasi](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-id) | terjemahan permainan dan halaman Wiki yang diterjemahkan. |
| [Pengembangan](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-id) | arsitektur, pengujian, kontribusi, dan rilis. |

## Perilaku yang didukung

Hanya kavaleri dan kapal milik dengan kelas `Ship` dan `ScoutShip` yang dapat menjelajah. Pedagang berkuda, kapal penangkap ikan, kapal dagang, kapal perang lainnya, dan unit asing tidak termasuk. Seleksi campuran menciptakan regu darat dan angkatan laut yang terpisah dan membiarkan unit yang tidak memenuhi syarat menjalankan tugas mereka saat ini. Perintah manual membatalkan eksplorasi hanya untuk penerimanya.

Pasukan darat menggunakan formasi kolom tertutup dalam permainan. Pasukan angkatan laut berbagi tujuan melalui pergerakan kapal asli dan menunggu atau berkumpul kembali untuk tetap bersama. Pramuka mengikuti batas medan yang sudah dijelajahi tanpa mengungkapkan informasi tersembunyi. Kapal menargetkan perairan dengan kedalaman setidaknya satu meter dengan batas garis pantai yang telah dieksplorasi, termasuk laut, sungai, dan danau yang dapat diakses. Pencarian jalan asli menangani rute dan hambatan; tujuan yang diblokir dicoba lagi. Pasukan dan penduduk desa yang dapat disembuhkan dapat secara otomatis mundur ke penyembuh terdekat yang kompatibel dengan kesehatan 30% dan melanjutkan tugas mereka sebelumnya dengan kesehatan 85%. Batasan dan fiturnya dapat dikonfigurasi. Penjelajah menghentikan sementara eksplorasi selama pemulihan, lalu bergabung kembali dengan pasukannya. Tiga mode perutean, status pemilihan, dan pemberitahuan penemuan yang terlihat membantu mengelola kepanduan. Multipemain tetap tidak divalidasi dan memerlukan mod yang cocok.

Pengumpulan harta karun otomatis diaktifkan untuk penjelajah aktif. Seorang anggota regu mengumpulkan peti, kargo, dan harta karun kapal karam di dekatnya yang dapat dijangkau oleh pergerakan penduduk asli, lalu bergabung kembali dalam penjelajahan. Nonaktifkan koleksi dalam opsi AutoExplorer. Bangkai kapal dekoratif dan simpanan sumber daya biasa bukanlah harta karun.

Memori kerusakan dan penilaian risiko musuh yang terlihat membantu penjelajah menghindari area berbahaya dan jalan memutar harta karun. Keduanya dapat dikonfigurasi dalam opsi AutoExplorer. Jika tidak ada tujuan aman yang diketahui, regu menunggu dan mencoba lagi alih-alih mengakhiri eksplorasi.

Rute pelengkap membantu regu terpisah mencakup area yang berbeda. Pasukan darat dan air berkoordinasi secara independen menggunakan tujuan mereka saat ini, koridor rute, dan pergerakan yang baru-baru ini diamati. Koordinasi diaktifkan secara default, dengan pemisahan dan cakupan memori yang dapat dikonfigurasi; jalur sempit dan batas aman yang terbatas masih dapat dibagi.

## Bahasa dokumentasi

Bahasa Inggris adalah dokumentasi default dan kanonik. Pemilih bahasa menyediakan tujuh topik dokumentasi yang sama dalam bahasa Inggris AS dan 27 terjemahan lokal yang didukung oleh mod, termasuk bahasa Inggris British. Edisi Wiki menggunakan daftar lokal di `docs/wiki-locales.json`, diperiksa berdasarkan katalog mod sebenarnya. Halaman tidak otomatis berpindah berdasarkan GitHub atau bahasa game Anda.

Edisi terjemahan baru diproduksi dengan terjemahan otomatis dan perlu ditinjau oleh pembicara yang fasih. Pemeriksaan cakupan dan navigasi tidak membuktikan keakuratan linguistik.

[Rilis](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Kode sumber](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Laporkan masalah](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
