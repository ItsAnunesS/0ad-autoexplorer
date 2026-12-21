<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/header.svg?v=a6c923de3bc0" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/download.svg?v=282073d54773" width="180" alt="Unduh"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/guide.svg?v=59e49f96ae65" width="180" alt="Baca panduannya"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/issues.svg?v=7188f003dfab" width="180" alt="Laporkan masalah"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/contribute.svg?v=fa194e53151f" width="180" alt="Berkontribusi"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/id.svg" width="34" height="26" alt="Bahasa Indonesia" title="Bahasa Indonesia"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Bahasa">🌐</a></p>

<!-- presentation:end -->

# Pemecahan masalah

## Tombol AUTO tidak ada

Periksa apakah Auto Explorer diaktifkan setelah permainan dasar, mulai ulang, dan pilih kavaleri milik atau Kapal Pramuka. Kapal lain, pedagang berkuda, dan unit darat non-kavaleri tidak termasuk. Pilihan campuran menampilkan perintah ketika pramuka yang memenuhi syarat hadir. Lencana dapat diterjemahkan ke dalam bahasa game Anda.

## Mod tidak kompatibel atau hilang

Gunakan 0 A.D. 0.28.0. Aktifkan game dasar dan Auto Explorer secara bersamaan. Untuk instalasi manual, pastikan `local-autoscout/mod.json` ada langsung di bawah direktori mods pengguna Anda. Unduh rilis yang cocok alih-alih mengubah metadata ketergantungannya.

## Pramuka berhenti atau berhenti

Skuad dapat menunggu pengelompokan ulang, anggota yang diblokir, atau rute. Pesanan manual membatalkan eksplorasi bagi penerimanya. Eksplorasi penuh atau kurangnya destinasi yang dapat diakses dapat menghentikannya. Kavaleri tidak bisa menyeberangi air. Kapal Pengintai membutuhkan perairan yang cukup dalam dengan margin eksplorasi di dekat targetnya, dan tidak dapat melintasi daratan di antara laut atau danau yang tidak terhubung. Pasukan angkatan laut juga mungkin menunggu anggota yang lebih lambat. Lihat [Penggunaan](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-id) untuk perilaku yang diharapkan.

Jika eksplorasi berulang kali berhenti meskipun terdapat lahan yang belum dijelajahi dan tidak ada perintah manual, laporkan peta, versi game dan mod, unit yang dipilih, langkah reproduksi, dan log yang relevan. Jangan berasumsi setiap pemberhentian mempunyai penyebab yang sama.

## Updater melewatkan rilis

Tutup game setelah disimpan, lalu jalankan `--check` atau `--update`. Periksa konektivitas dan kompatibilitas game. Pembaru host v0.2.0 memerlukan instalasi ulang manual sebelum dapat menerima katalog terjemahan. Pembaruan yang gagal mempertahankan mod yang diinstal. Lihat [Pembaruan otomatis](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-id).

## Posisi mouse atau masalah grafis

Mod ini tidak mengonfigurasi penskalaan tampilan, mode jendela, driver, atau pemilihan GPU. Masalah ini memerlukan diagnosis game dan desktop yang terpisah. Laporkan platform Anda, versi game, mode tampilan, resolusi, penskalaan, dan apakah masalah juga terjadi dengan Auto Explorer dinonaktifkan. Jangan ganti pengaturan grafis sebagai pintasan pemecahan masalah mod.

## Log dan dukungan

Pada profil Linux Flatpak standar, log biasanya berada di bawah `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Jalur khusus dapat berbeda. Tinjau log sebelum membagikannya dan hapus data pribadi. Gunakan [template terbitan](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) untuk laporan yang dapat direproduksi.

## Unit yang terluka tidak mundur atau melanjutkan

Periksa opsi AutoExplorer, ambang batas kesehatan, dan apakah penyembuh sendiri dapat menyembuhkan unit tersebut. Perintah manual menekan mundur selama sepuluh detik. Pemulihan tidak dimulai tanpa penyembuh yang kompatibel. Ini menggunakan lari asli dan pencarian jalan, sehingga penyembuh yang tidak dapat dijangkau atau sibuk dapat menunda penyembuhan. Jika semua penyembuh hilang selama pemulihan, unit menunggu; mengeluarkan perintah untuk segera mengambil kendali. Pekerjaan yang disimpan dilanjutkan hanya setelah ambang batas pemulihan yang dikonfigurasi. Menonaktifkan pemulihan akan melanjutkan tugas yang disimpan.

## Terlalu banyak pemberitahuan atau rute eksplorasi yang tidak terduga

Nonaktifkan pemberitahuan penemuan atau pilih mode default lain di opsi AutoExplorer. Perintah mode mengubah skuad aktif bersama-sama; tooltipnya menunjukkan preferensi saat ini. Perutean jarak jauh lebih mengutamakan batas yang diketahui lebih jauh dan tidak dapat melintasi medan terlarang atau mengungkapkan informasi tersembunyi.

## Peti atau bangkai kapal tidak dikumpulkan

Aktifkan pengumpulan harta karun otomatis di opsi AutoExplorer dan aktifkan eksplorasi. Hanya harta asli asli yang memenuhi syarat; bangkai kapal dekoratif atau simpanan sumber daya biasa tidak dapat dikumpulkan dengan cara ini. Target harus terlihat saat ini, netral atau dimiliki, dalam radius pencarian, di luar wilayah musuh, dan dapat dijangkau oleh kelas pergerakan asli penjelajah tersebut. Sebuah peti di seberang air membutuhkan kolektor angkatan laut yang dapat dijangkau; kavaleri tidak bisa menyeberangi laut.

Unit yang memulihkan kesehatan atau menghindari bahaya tidak akan dikumpulkan. Skuad lain mungkin sudah mencadangkan targetnya. Waktu tunggu jalur terhenti dan tunggu enam puluh detik sebelum mencoba lagi. Pemain yang bersaing boleh mengumpulkan harta yang sama terlebih dahulu; penanganan hadiah asli mencegah duplikat hadiah.

## Penjelajah sedang menunggu rute yang lebih aman

Periksa musuh bersenjata di sekitar yang terlihat atau kerusakan terkini pada penjelajah. Pasukan tetap aktif sambil menunggu dan mencoba lagi setelah ancaman bergerak, disembunyikan, atau area yang diingat telah habis masa berlakunya. Sebuah peti dapat dijangkau tetapi ditolak karena rutenya melintasi bahaya. Perintah manual asli selalu mengambil kendali dengan segera.

Opsi AutoExplorer secara mandiri menonaktifkan memori kerusakan dan penghindaran musuh yang terlihat. Memori defaultnya adalah 120 detik dan 48 meter; musuh yang terlihat mendapat jarak 24 meter di luar jangkauan senjata ditambah jarak tapak kaki. Turunkan nilai ini untuk jalur sempit jika diinginkan. Menonaktifkan memori akan menghapus catatannya. Pemulihan menjadi penyembuh tetap menjadi prioritas dan tidak dialihkan oleh upaya perlindungan eksplorasi ini.

## Pasukan masih berbagi rute atau area

Buat aktivasi eksplorasi terpisah; unit yang diaktifkan bersama-sama termasuk dalam regu yang sama per domain pergerakan. Pasukan darat dan air berkoordinasi secara terpisah. Tingkatkan pemisahan atau cakupan memori yang diinginkan dalam opsi AutoExplorer jika Anda menginginkan pemisahan area yang lebih kuat.

Fitur ini lebih memilih tujuan dan koridor yang saling melengkapi tanpa mencadangkan wilayah eksklusif. Jalan yang sempit, batas aman yang terbatas, pencarian jalan asli, dan jalan keluar yang aman masih bisa tumpang tindih. Pasukan yang bergerak mengadopsi preferensi terbaru pada pilihan tujuan berikutnya. Pasukan yang dijeda melepaskan klaim langsung, sementara posisi yang sudah diamati tetap berada dalam memori cakupan hingga habis masa berlakunya. Menonaktifkan rute pelengkap akan menghapus memori tersebut dan memulihkan preferensi perutean sebelumnya.
