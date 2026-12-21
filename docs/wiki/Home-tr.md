<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/hero.svg?v=dedf7da0c5b4" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/download.svg?v=36fcd33f28d2" width="180" alt="İndir"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/guide.svg?v=45c9d31b3739" width="180" alt="Kılavuzu okuyun"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/issues.svg?v=f6d6c79a1213" width="180" alt="Bir sorun bildirin"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/contribute.svg?v=2d7d7dd87ce2" width="180" alt="Katkıda Bulunun"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tr.svg" width="34" height="26" alt="Türkçe" title="Türkçe"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Diller">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/scout.svg?v=2127c423a90e" width="270" alt="Bir izci"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/squad.svg?v=87826141ad35" width="270" alt="Birlikte hareket edin"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/control.svg?v=50b06d7e1582" width="270" alt="Kontrol sizde kalsın"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer, **0 A.D. 0.28.0**'ye sahip olunan süvariler ve Gözcü Gemileri için otomatik keşif ekler. Birlikte keşfetmek için bir izci gönderin veya birkaçını seçin. Bu bağımsız topluluk modu MIT kapsamında lisanslıdır.

## Buradan başlayın

| Belgeleri | Amaç |
| --- | --- |
| [Kurulum](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-tr) | Modu kurun ve bağımlılıklarını etkinleştirin. |
| [Kullanım](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-tr) | tek başınıza keşfedin, ekipleri kullanın ve manuel kontrolü sürdürün. |
| [Otomatik güncellemeler](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-tr) | isteğe bağlı Linux Flatpak başlatıcı entegrasyonu. |
| [Sorun giderme](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-tr) | eksik komutlar, uyumsuz modlar ve kesintiye uğrayan keşif. |
| [Yerelleştirme](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-tr) | oyun çevirileri ve çevrilmiş Wiki sayfaları. |
| [Geliştirme](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-tr) | mimari, test etme, katkılar ve sürümler. |

## Desteklenen davranış

Yalnızca sahip olunan süvariler ve hem `Ship` hem de `ScoutShip` sınıflarına sahip gemiler keşfedebilir. Atlı tüccarlar, balıkçı tekneleri, ticaret gemileri, diğer savaş gemileri ve yabancı birimler hariçtir. Karışık seçimler ayrı kara ve deniz ekipleri oluşturur ve uygun olmayan birimleri mevcut görevlerinde bırakır. Manuel komutlar, keşfi yalnızca alıcıları için iptal eder.

Kara ekipleri oyunun kapalı sütun dizilişini kullanır. Donanma ekipleri, yerel gemi hareketi aracılığıyla varış noktalarını paylaşır ve birlikte kalmak için bekler veya yeniden toplanır. İzciler, gizli bilgileri açığa çıkarmadan halihazırda keşfedilmiş arazi sınırlarını takip eder. Gemiler, erişilebilir denizler, nehirler ve göller de dahil olmak üzere keşfedilen kıyı şeridi sınırıyla en az bir metre derinliğindeki suyu hedef alır. Yerel yol bulma, rotaları ve engelleri ele alır; engellenen hedefler yeniden denenir. Sahip olunan iyileştirilebilir birlikler ve köylüler, %30 sağlıkla en yakındaki uyumlu şifacıya otomatik olarak geri çekilebilirler ve %85 sağlıkla önceki görevlerine devam edebilirler. Hem sınırlar hem de özellik yapılandırılabilir. Kaşifler iyileşme sırasında keşfi duraklatır ve ardından ekiplerine yeniden katılır. Üç yönlendirme modu, seçim durumu ve görünür keşif bildirimleri, keşif yönetiminin yönetilmesine yardımcı olur. Çok oyunculu oyun doğrulanmadı ve eşleşen modlar gerektiriyor.

Aktif kaşifler için otomatik hazine toplama etkinleştirildi. Bir ekip üyesi yakındaki görünür sandıkları, kargoları ve yerli hareketin ulaşabileceği gemi enkazı hazinelerini toplar ve ardından keşfe yeniden katılır. AutoExplorer seçeneklerinde toplamayı devre dışı bırakın. Dekoratif enkazlar ve sıradan kaynak yatakları hazine değildir.

Hasar hafızası ve görünür düşman risk değerlendirmesi, kaşiflerin tehlikeli alanlardan ve hazine yollarından kaçınmasına yardımcı olur. Her ikisi de AutoExplorer seçeneklerinde yapılandırılabilir. Bilinen güvenli bir varış noktası yoksa ekip, keşfi bitirmek yerine bekler ve yeniden dener.

Tamamlayıcı rotalar, ayrı ekiplerin farklı alanları kapsamasına yardımcı olur. Kara ve su ekipleri, mevcut varış noktalarını, rota koridorlarını ve yakın zamanda gözlemlenen hareketleri kullanarak bağımsız olarak koordinasyon sağlar. Koordinasyon, yapılandırılabilir ayırma ve kapsama belleğiyle varsayılan olarak etkindir; dar geçitler ve sınırlı güvenli sınırlar hâlâ paylaşılabilir.

## Belgeleme dilleri

İngilizce, varsayılan ve kanonik belgelerdir. Dil seçici, aynı yedi belge konusunu ABD İngilizcesinde ve İngiliz İngilizcesi de dahil olmak üzere mod tarafından desteklenen 27 çeviri yerel ayarının tümünde sağlar. Wiki sürümleri, gerçek mod kataloglarıyla karşılaştırılarak kontrol edilen `docs/wiki-locales.json`'deki yerel ayar listesini kullanır. Sayfalar GitHub'unuza veya oyun dilinize göre otomatik olarak değişmez.

Otomatik çeviriyle yeni çevrilmiş basımlar üretildi ve akıcı konuşmacılar tarafından incelenmesi gerekiyor. Kapsam ve gezinme kontrolleri dilsel doğruluğu kanıtlamaz.

[Çıkışlar](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Kaynak kodu](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Sorun bildirin](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
