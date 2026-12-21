<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/download.svg" width="180" alt="Unduh"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/guide.svg" width="180" alt="Baca panduannya"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/issues.svg" width="180" alt="Laporkan masalah"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/contribute.svg" width="180" alt="Berkontribusi"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/id.svg" width="34" height="26" alt="Bahasa Indonesia" title="Bahasa Indonesia"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Bahasa">🌐</a></p>

<!-- presentation:end -->

> Terjemahan otomatis awal. Review oleh pembicara yang fasih tetap diperlukan.

# Pemecahan masalah

## Tombol AUTO tidak ada

Periksa apakah Auto Explorer diaktifkan setelah permainan dasar, mulai ulang, dan pilih kavaleri yang dimiliki. Pedagang berkuda dan non-kavaleri tidak termasuk. Pilihan campuran menampilkan perintah ketika ada kavaleri yang memenuhi syarat. Lencana dapat diterjemahkan ke dalam bahasa game Anda.

## Mod tidak kompatibel atau hilang

Gunakan 0 A.D. 0.28.0. Aktifkan game dasar dan Auto Explorer secara bersamaan. Untuk instalasi manual, pastikan `local-autoscout/mod.json` ada langsung di bawah direktori mods pengguna Anda. Unduh rilis yang cocok alih-alih mengubah metadata ketergantungannya.

## Pramuka berhenti atau berhenti

Skuad dapat menunggu pengelompokan ulang, anggota yang diblokir, atau rute. Pesanan manual membatalkan eksplorasi bagi penerimanya. Eksplorasi penuh atau kurangnya destinasi yang dapat diakses dapat menghentikannya. Perairan dan daerah terpencil tidak dilalui. Lihat [Penggunaan](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-id) untuk perilaku yang diharapkan.

Jika eksplorasi berulang kali berhenti meskipun terdapat lahan yang belum dijelajahi dan tidak ada perintah manual, laporkan peta, versi game dan mod, unit yang dipilih, langkah reproduksi, dan log yang relevan. Jangan berasumsi setiap pemberhentian mempunyai penyebab yang sama.

## Updater melewatkan rilis

Tutup game setelah disimpan, lalu jalankan `--check` atau `--update`. Periksa konektivitas dan kompatibilitas game. Pembaru host v0.2.0 memerlukan instalasi ulang manual sebelum dapat menerima katalog terjemahan. Pembaruan yang gagal mempertahankan mod yang diinstal. Lihat [Pembaruan otomatis](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-id).

## Posisi mouse atau masalah grafis

Mod ini tidak mengonfigurasi penskalaan tampilan, mode jendela, driver, atau pemilihan GPU. Masalah ini memerlukan diagnosis game dan desktop yang terpisah. Laporkan platform Anda, versi game, mode tampilan, resolusi, penskalaan, dan apakah masalah juga terjadi dengan Auto Explorer dinonaktifkan. Jangan ganti pengaturan grafis sebagai pintasan pemecahan masalah mod.

## Log dan dukungan

Pada profil standar Linux Flatpak, log biasanya berada di bawah `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Jalur khusus dapat berbeda. Tinjau log sebelum membagikannya dan hapus data pribadi. Gunakan [template terbitan](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) untuk laporan yang dapat direproduksi.
