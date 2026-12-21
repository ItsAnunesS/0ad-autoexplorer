[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | [Bahasa Indonesia](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-id) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates)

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
