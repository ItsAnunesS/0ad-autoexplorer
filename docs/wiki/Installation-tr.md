[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation) | [Türkçe](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-tr) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation)

> İlk otomatik çeviri. Akıcı konuşmacıların incelemesine hala ihtiyaç vardır.

# Kurulum

**0 A.D. 0.28.0**'yi kullanın. Sürümler tam olarak bu oyun bağımlılığını sabitliyor; uyumluluk kontrollerini atlamak için bağımlılığı düzenlemeyin.

1. `.pyromod` paketini [en son sürümden](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) indirin.
2. Paketi yüklemek için 0 A.D. ile açın.
3. Mod yöneticisinde **0 A.D. Empires Ascendant** ve ardından **Auto Explorer**'yi etkinleştirin.
4. Yapılandırmayı kaydedin ve oyunu yeniden başlatın.
5. Tek oyunculu bir maç başlatın, süvarilerinizi seçin ve **OTO** komutunu arayın. Etiket ve ipucu oyunun dilini takip ediyor.

## Manuel kurulum

Paketi kullanıcı modları dizininizin altındaki `local-autoscout`'ye çıkarın. Bu klasör, iç içe başka bir klasör olmadan doğrudan `mod.json`'yi içermelidir.

| Platformu | Tipik dizin |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Özel XDG yolları ve taşınabilir kurulumlar farklılık gösterebilir. Dosyaları oyunun sistem kurulumuna kopyalamayın. Yüklü bir modu değiştirmeden önce maçınızı kaydedin ve oyunu kapatın.

Modu devre dışı bırakmak için mod yöneticisinde Auto Explorer seçimini kaldırın ve kaydedip yeniden başlatın. Modla oluşturulan kayıtlar ve tekrarlar, uyumlu bir sürüm etkinken açılmalıdır.

Sonraki: [Kullanım](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-tr) veya [Otomatik güncellemeler](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-tr).
