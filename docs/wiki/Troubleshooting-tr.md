<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/header.svg?v=5450b82343af" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/download.svg?v=36fcd33f28d2" width="180" alt="İndir"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/guide.svg?v=45c9d31b3739" width="180" alt="Kılavuzu okuyun"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/issues.svg?v=f6d6c79a1213" width="180" alt="Bir sorun bildirin"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/contribute.svg?v=2d7d7dd87ce2" width="180" alt="Katkıda Bulunun"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tr.svg" width="34" height="26" alt="Türkçe" title="Türkçe"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Diller">🌐</a></p>

<!-- presentation:end -->

# Sorun giderme

## OTO düğmesi eksik

Temel oyundan sonra Auto Explorer'nin etkinleştirildiğini kontrol edin, yeniden başlatın ve sahip olunan süvarileri veya bir İzci Gemisini seçin. Diğer gemiler, atlı tüccarlar ve süvari olmayan kara birimleri hariçtir. Uygun gözcüler mevcut olduğunda karma seçimler komutu görüntüler. Rozet oyun dilinize çevrilebilir.

## Uyumsuz veya eksik mod

0 A.D. 0.28.0'yi kullanın. Temel oyunu ve Auto Explorer'yi birlikte etkinleştirin. Manuel kurulumlar için, `local-autoscout/mod.json`'nin doğrudan kullanıcı modları dizininizin altında bulunduğunu doğrulayın. Bağımlılık meta verilerini değiştirmek yerine eşleşen sürümü indirin.

## Scout duraklar veya durur

Bir takım yeniden gruplanmayı, engellenen bir üyeyi veya bir rotayı bekleyebilir. Manuel sipariş, alıcıları için keşfi iptal eder. Tam keşif veya erişilebilir varış noktalarının eksikliği bunu durdurabilir. Süvariler suyu geçemez. Keşif Gemileri, hedeflerine yakın keşfedilmiş bir kenar boşluğuna sahip, yeterince derin suya ihtiyaç duyar ve bağlantısız denizler veya göller arasında karadan geçemez. Bir deniz ekibi de daha yavaş bir üyeyi bekleyebilir. Beklenen davranış için bkz. [Kullanım](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-tr).

Erişilebilir keşfedilmemiş araziye ve manuel komut olmamasına rağmen keşif sürekli olarak durursa haritayı, oyun ve mod sürümlerini, seçilen birimleri, çoğaltma adımlarını ve ilgili günlükleri rapor edin. Her durağın aynı nedenden kaynaklandığını varsaymayın.

## Güncelleyici bir sürümü atlıyor

Oyunu kaydettikten sonra kapatın ve ardından `--check` veya `--update` komutunu çalıştırın. Bağlantıyı ve oyun uyumluluğunu kontrol edin. Bir v0.2.0 ana bilgisayar güncelleyicisinin çeviri kataloglarını kabul edebilmesi için önce manuel olarak yeniden yüklenmesi gerekir. Başarısız güncellemeler kurulu modu korur. Bkz. [Otomatik güncellemeler](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-tr).

## Fare konumu veya grafik sorunları

Bu mod, ekran ölçeklendirmeyi, pencere modunu, sürücüleri veya GPU seçimini yapılandırmaz. Bu sorunlar ayrı oyun ve masaüstü teşhisi gerektirir. Platformunuzu, oyun sürümünüzü, görüntü modunuzu, çözünürlüğünüzü, ölçeklendirmenizi ve sorunun Auto Explorer devre dışıyken de oluşup oluşmadığını bildirin. Mod sorun giderme kısayolu olarak grafik ayarlarını değiştirmeyin.

## Günlükler ve destek

Standart Linux Flatpak profilinde günlükler genellikle `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/` altındadır. Özel yollar farklılık gösterebilir. Günlükleri paylaşmadan önce inceleyin ve kişisel verileri kaldırın. Tekrarlanabilir raporlar için [sorun şablonlarını](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) kullanın.

## Yaralı bir birim geri çekilmiyor veya devam etmiyor

AutoExplorer seçeneklerini, sağlık eşiklerini ve kendi şifacının bu birimi iyileştirip iyileştiremeyeceğini kontrol edin. Manuel komutlar geri çekilmeyi on saniye boyunca bastırır. Uyumlu bir şifacı olmadan iyileşme başlamaz. Yerel koşma ve yol bulmayı kullanır, böylece ulaşılamayan veya meşgul bir şifacı iyileşmeyi geciktirebilir. İyileşme sırasında tüm şifacılar kaybolursa birim bekler; Derhal kontrolü ele alma emrini verin. Kaydedilen çalışma yalnızca yapılandırılan kurtarma eşiğinden sonra devam eder. Kurtarmanın devre dışı bırakılması kayıtlı görevlerin devam etmesini sağlar.

## Çok fazla bildirim veya beklenmeyen keşif rotaları

AutoExplorer seçeneklerinde keşif bildirimlerini devre dışı bırakın veya farklı bir varsayılan mod seçin. Mod komutu aktif bir takımı birlikte değiştirir; araç ipucu mevcut tercihleri ​​gösterir. Uzun mesafeli yönlendirme, daha uzak bilinen sınırları tercih eder ve yasaklı araziyi geçemez veya gizli bilgileri açığa çıkaramaz.

## Sandık veya enkaz toplanmadı

AutoExplorer seçeneklerinde otomatik hazine toplamayı etkinleştirin ve keşfi etkinleştirin. Yalnızca gerçek yerel hazineler hak kazanır; dekoratif bir gemi enkazı veya sıradan bir kaynak deposu bu şekilde toplanamaz. Hedefin halihazırda görünür, tarafsız veya sahiplenilmiş, arama yarıçapı içinde, düşman bölgesi dışında ve kaşifin yerel hareket sınıfı tarafından ulaşılabilir olması gerekir. Suyun ötesindeki bir sandığın ulaşılabilir bir deniz koleksiyoncusuna ihtiyacı vardır; süvariler denizi geçemez.

Sağlığına kavuşan veya tehlikeden kaçan bir birim toplama yapmaz. Başka bir takım zaten hedefi rezerve etmiş olabilir. Durdurulan yollar zaman aşımına uğrar ve yeniden denemeden önce altmış saniye bekler. Rakip bir oyuncu aynı hazineyi ilk önce toplayabilir; Yerel ödül yönetimi, mükerrer ödülleri önler.

## Kaşifler daha güvenli bir rota bekliyor

Yakınlarda görülebilen silahlı düşmanları veya son kaşif hasarını kontrol edin. Ekip beklerken etkin durumda kalır ve bir tehdit hareket ettiğinde, gizlendiğinde veya hatırlanan alanın süresi dolduktan sonra yeniden dener. Bir sandığa ulaşılabilir ama yolu tehlikeyle kesiştiği için reddedilebilir. Yerel manuel komutlar her zaman kontrolü anında ele alır.

AutoExplorer seçenekleri hasar hafızasını ve görünür düşmandan kaçınmayı bağımsız olarak devre dışı bırakır. Bellek varsayılan olarak 120 saniye ve 48 metredir; görünür düşmanlar, silah menzilinin ötesinde 24 metrelik bir marj artı ayak izi temizliğine sahip olur. İstenirse dar geçişler için bu değerleri düşürün. Belleğin devre dışı bırakılması kayıtları temizler. Bir şifacıya iyileşme önceliklidir ve bu keşif önlemleri tarafından yönlendirilmez.

## Ekipler hâlâ bir rotayı veya bölgeyi paylaşıyor

Ayrı keşif aktivasyonları oluşturun; Birlikte etkinleştirilen birimler, hareket alanı başına aynı mangaya aittir. Kara ve su ekipleri ayrı ayrı koordine oluyor. Daha güçlü alan ayrımı istiyorsanız AutoExplorer seçeneklerinde istenen ayırma veya kapsama belleğini artırın.

Bu özellik, özel bölge ayırmadan tamamlayıcı varış noktalarını ve koridorları tercih eder. Dar geçitler, sınırlı güvenli sınırlar, yerel yol bulma ve güvenli kaçışlar yine de örtüşebilir. Hareket halindeki bir ekip, bir sonraki varış yeri seçiminde güncellenmiş tercihleri ​​benimser. Duraklatılan takımlar canlı iddiaları yayınlarken, halihazırda gözlemlenen pozisyonlar sona erene kadar kapsama belleğinde kalır. Tamamlayıcı rotaların devre dışı bırakılması, bu belleği temizler ve önceki yönlendirme tercihlerini geri yükler.
