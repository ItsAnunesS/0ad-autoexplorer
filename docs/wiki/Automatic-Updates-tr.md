[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | [Türkçe](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-tr) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates)

> İlk otomatik çeviri. Akıcı konuşmacıların incelemesine hala ihtiyaç vardır.

# Otomatik güncellemeler

İsteğe bağlı harici güncelleyici **Linux Flatpak** (`com.play0ad.zeroad`) ve Python 3'yi destekler. Diğer kurulumlar `.pyromod` paketini manuel olarak kullanabilir. İlk önce [Kurulum](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-tr) kullanarak modu yükleyin.

## Başlatıcı entegrasyonunu etkinleştir

[En son sürümden](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) `autoexplorer-updater.py`'yi indirin ve çalıştırın:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Normal 0 A.D. masaüstü girişi, oyuna başlamadan önce kararlı sürümleri kontrol eder. Doğrudan `flatpak run` komutları bu başlatıcıyı atlar. Hiçbir hizmet veya zamanlanmış görev yüklü değil.

## Kontroller ve kurtarma

Güncelleyici, yüklü oyun sürümünü, sürüm sağlama toplamını, arşiv yollarını ve meta verileri kontrol eder. Etkinleştirmeden önce eski modu yedekler ve etkinleştirme başarısız olursa geri yükler. Bir oyunun indirme sırasında başlaması da dahil olmak üzere, bir oyun örneği çalışırken güncellemeleri erteler. Çevrimdışı başlatma, yüklü modu korur ve oyunu başlatmaya devam eder.

Ön sürümleri yüklemez, sürümleri düşürmez, geliştirme ödemesini değiştirmez veya ana bilgisayar güncelleyici kodunu otomatik olarak güncellemez. HTTPS ve veri havuzu sahipliği güven sınırını sağlar; Sağlama toplamları hasarlı indirmeleri tespit eder.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Yedeklemeler: `~/.local/share/0ad-autoexplorer/backups/`.

## Eski bir güncelleyiciyi yükseltin

v0.2.0 güncelleyicisi, `l10n/` içeren paketleri reddeder ve mevcut modu korur. Mevcut güncelleyici varlığını indirin ve `--install-launcher`'yi tekrar çalıştırın. Güncelleyici, indirilen ana bilgisayar kodunu asla kendisini değiştirmek için kasıtlı olarak yürütmez.

## Orijinal başlatıcıyı geri yükleyin

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Bu, önceki masaüstü girişini geri yükler ve modu kaldırmaz. Güncelleme hataları için [Sorun Giderme](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-tr) bölümüne bakın.
