<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/header.svg?v=a6c923de3bc0" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/download.svg?v=282073d54773" width="180" alt="Unduh"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/guide.svg?v=59e49f96ae65" width="180" alt="Baca panduannya"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/issues.svg?v=7188f003dfab" width="180" alt="Laporkan masalah"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/id/contribute.svg?v=fa194e53151f" width="180" alt="Berkontribusi"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-id"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/id.svg" width="34" height="26" alt="Bahasa Indonesia" title="Bahasa Indonesia"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Bahasa">🌐</a></p>

<!-- presentation:end -->

> Terjemahan otomatis awal. Review oleh pembicara yang fasih tetap diperlukan.

# Pembaruan otomatis

Pembaru eksternal opsional mendukung **Linux Flatpak** (`com.play0ad.zeroad`) dan Python 3. Instalasi lainnya dapat menggunakan paket `.pyromod` secara manual. Instal mod terlebih dahulu menggunakan [Instalasi](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-id).

## Aktifkan integrasi peluncur

Unduh `autoexplorer-updater.py` dari [rilis terbaru](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) dan jalankan:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Entri desktop 0 A.D. biasa memeriksa rilis stabil sebelum memulai permainan. Perintah `flatpak run` langsung melewati peluncur ini. Tidak ada layanan atau tugas terjadwal yang diinstal.

## Pemeriksaan dan pemulihan

Pembaru memeriksa versi game yang diinstal, checksum rilis, jalur arsip, dan metadata. Ini mencadangkan mod lama sebelum aktivasi dan memulihkannya jika aktivasi gagal. Ini menunda pembaruan saat instance game sedang berjalan, termasuk saat game dimulai saat pengunduhan. Peluncuran offline mempertahankan mod yang terinstal dan tetap memulai permainan.

Itu tidak menginstal prarilis, menurunkan versi, mengganti checkout pengembangan, atau memperbarui kode pembaru host secara otomatis. HTTPS dan kepemilikan repositori memberikan batas kepercayaan; checksum mendeteksi unduhan yang rusak.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Cadangan: `~/.local/share/0ad-autoexplorer/backups/`.

## Tingkatkan pembaruan yang lebih lama

Pembaru v0.2.0 menolak paket yang berisi `l10n/` dan mempertahankan mod saat ini. Unduh aset pembaru saat ini dan jalankan `--install-launcher` lagi. Pembaru sengaja tidak pernah mengeksekusi kode host yang diunduh untuk menggantikan dirinya sendiri.

## Kembalikan peluncur asli

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Ini memulihkan entri desktop sebelumnya dan tidak menghapus instalasi mod. Lihat [Pemecahan Masalah](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-id) untuk kegagalan pembaruan.
