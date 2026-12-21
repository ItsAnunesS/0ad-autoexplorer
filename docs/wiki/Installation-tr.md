<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/header.svg?v=5450b82343af" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/download.svg?v=36fcd33f28d2" width="180" alt="İndir"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/guide.svg?v=45c9d31b3739" width="180" alt="Kılavuzu okuyun"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/issues.svg?v=f6d6c79a1213" width="180" alt="Bir sorun bildirin"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/contribute.svg?v=2d7d7dd87ce2" width="180" alt="Katkıda Bulunun"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tr.svg" width="34" height="26" alt="Türkçe" title="Türkçe"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Diller">🌐</a></p>

<!-- presentation:end -->

# Kurulum

**0 A.D. 0.28.0** kullanın. Sürümler tam olarak bu oyun bağımlılığını sabitliyor; uyumluluk kontrollerini atlamak için bağımlılığı düzenlemeyin.

1. `.pyromod` paketini [en son sürümden](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) indirin.
2. Paketi yüklemek için 0 A.D. ile açın.
3. Mod yöneticisinde **0 A.D. Empires Ascendant**'ı ve ardından **Auto Explorer**'yi etkinleştirin.
4. Yapılandırmayı kaydedin ve oyunu yeniden başlatın.
5. Tek oyunculu bir maç başlatın, sahip olunan süvarileri veya bir İzci Gemisini seçin ve **OTO** komutunu arayın. Etiket ve ipucu oyunun dilini takip ediyor.

Keşif Gemileri Köy aşamasında iskeleden edinilebilir; onların özel isimleri uygarlığa bağlıdır. Diğer gemi sınıfları otomatik keşif alamıyor.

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
