<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/download.svg" width="180" alt="İndir"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/guide.svg" width="180" alt="Kılavuzu okuyun"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/issues.svg" width="180" alt="Bir sorun bildirin"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/contribute.svg" width="180" alt="Katkıda Bulunun"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tr.svg" width="34" height="26" alt="Türkçe" title="Türkçe"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Diller">🌐</a></p>

<!-- presentation:end -->

> İlk otomatik çeviri. Akıcı konuşmacıların incelemesine hala ihtiyaç vardır.

# Sorun giderme

## OTO düğmesi eksik

Temel oyundan sonra Auto Explorer'nin etkinleştirildiğini kontrol edin, yeniden başlatın ve sahip olunan süvarileri seçin. Atlı tüccarlar ve süvari olmayanlar hariçtir. Karışık seçimler, uygun süvariler mevcut olduğunda komutu görüntüler. Rozet oyun dilinize çevrilebilir.

## Uyumsuz veya eksik mod

0 A.D. 0.28.0'yi kullanın. Temel oyunu ve Auto Explorer'yi birlikte etkinleştirin. Manuel kurulumlar için, `local-autoscout/mod.json`'nin doğrudan kullanıcı modları dizininizin altında bulunduğunu doğrulayın. Bağımlılık meta verilerini değiştirmek yerine eşleşen sürümü indirin.

## Scout duraklar veya durur

Bir takım yeniden gruplanmayı, engellenen bir üyeyi veya bir rotayı bekleyebilir. Manuel emir, alıcıları için keşfi iptal eder. Tam keşif veya erişilebilir varış noktalarının eksikliği bunu durdurabilir. Su ve izole alanlar geçilmez. Beklenen davranış için bkz. [Kullanım](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-tr).

Erişilebilir keşfedilmemiş araziye ve manuel komut olmamasına rağmen keşif sürekli olarak durursa haritayı, oyun ve mod sürümlerini, seçilen birimleri, çoğaltma adımlarını ve ilgili günlükleri rapor edin. Her durağın aynı nedenden kaynaklandığını varsaymayın.

## Güncelleyici bir sürümü atlıyor

Oyunu kaydettikten sonra kapatın ve ardından `--check` veya `--update` komutunu çalıştırın. Bağlantıyı ve oyun uyumluluğunu kontrol edin. Bir v0.2.0 ana bilgisayar güncelleyicisinin çeviri kataloglarını kabul edebilmesi için önce manuel olarak yeniden yüklenmesi gerekir. Başarısız güncellemeler kurulu modu korur. Bkz. [Otomatik güncellemeler](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-tr).

## Fare konumu veya grafik sorunları

Bu mod, ekran ölçeklendirmeyi, pencere modunu, sürücüleri veya GPU seçimini yapılandırmaz. Bu sorunlar ayrı oyun ve masaüstü teşhisi gerektirir. Platformunuzu, oyun sürümünüzü, görüntü modunuzu, çözünürlüğünüzü, ölçeklendirmenizi ve sorunun Auto Explorer devre dışıyken de oluşup oluşmadığını bildirin. Mod sorun giderme kısayolu olarak grafik ayarlarını değiştirmeyin.

## Günlükler ve destek

Standart Linux Flatpak profilinde günlükler genellikle `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/` altındadır. Özel yollar farklılık gösterebilir. Günlükleri paylaşmadan önce inceleyin ve kişisel verileri kaldırın. Tekrarlanabilir raporlar için [sorun şablonlarını](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) kullanın.
