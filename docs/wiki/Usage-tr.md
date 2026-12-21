<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/header.svg?v=5450b82343af" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/download.svg?v=36fcd33f28d2" width="180" alt="İndir"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/guide.svg?v=45c9d31b3739" width="180" alt="Kılavuzu okuyun"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/issues.svg?v=f6d6c79a1213" width="180" alt="Bir sorun bildirin"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/contribute.svg?v=2d7d7dd87ce2" width="180" alt="Katkıda Bulunun"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tr.svg" width="34" height="26" alt="Türkçe" title="Türkçe"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Diller">🌐</a></p>

<!-- presentation:end -->

# Kullanım

## Bir izci

Sahip olduğunuz bir süvari birimini veya Gözcü Gemisini seçin ve **OTO**'ye tıklayın. İpucu **Otomatik keşfet**'dir. Süvari araziyi araştırıyor; İzci Gemileri suyu keşfeder. Diğer gemi sınıfları hariçtir. İzciler pasif bir duruş kullanır ve keşif durduğunda önceki duruşları geri yüklenir.

## Bir takım

Birkaç uygun birim seçin ve **OTO**'ye bir kez tıklayın. İpucu **Birlik olarak otomatik keşfet**'dir. Bir etkinleştirme, her iki tür de seçildiğinde bir süvari takımı ve ayrı bir deniz takımı oluşturur. Her takım kendi varış noktalarını paylaşır, geniş bir alana dağıldığında yeniden toplanır ve üyelerini bekler.

Süvari, oyunun kapalı sütun dizilişini kullanır. Gemiler kara düzenlerini kullanamaz, bu nedenle deniz kuvvetleri ekipleri ortak varış noktalarına doğru yerel gemi grubu hareketini kullanır. Ayrı aktivasyonlar bağımsız ekipler oluşturur. Piyadeler, siviller, atlı tüccarlar, balıkçı tekneleri, ticaret gemileri, diğer savaş gemileri ve yabancı birimler mevcut görevlerini sürdürüyorlar.

## Durdurun veya yönlendirin

Seçilen uygun birimler halihazırda araştırılıyorken **OTO**'yi tekrar tıklayın. Araç ipucu **Otomatik keşfi durdur** olur. Normal manuel komutlar aynı zamanda alıcıları için keşfi de iptal eder. Bir üyeye komuta etmek, o takımın geri kalanını ve diğer takımları aktif bırakır.

## Sınırlar

Mod asla gizli araziyi açığa çıkarmaz veya gizli su derinliklerini veya düşman sahipliğini okumaz. Donanma destinasyonları en az bir metre suya ve gemilerin hareket açıklığına uygun önceden keşfedilmiş bir kenar boşluğuna ihtiyaç duyar. Denizler, erişilebilir nehirler ve göller bu kapsamdadır; bu bir su filtresidir, tuzlu su dedektörü değil. Gemiler asla karayı keşfetmez ve süvariler asla suyu keşfetmez.

Yerel yol bulma kıyı şeritlerini, engelleri ve bağlantılı rotaları yönetir. Ulaşılamayan hedefler geçici olarak engellenir ve başka bir hedef denenir. Mod, otomatik olarak gemiye binmez, boşaltmaz, balık tutmaz veya ticaret yapmaz, tam kapsamayı garanti etmez veya bir izcinin hayatta kalmasını garanti etmez. Bir Keşif Gemisi halihazırda yolcu taşıyabilir; keşif onları değiştirmez.

Gözcü beklenmedik bir şekilde durursa, bkz. [Sorun Giderme](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-tr).

## Otomatik kurtarma

Yerel oyun seçeneklerini açın ve AutoExplorer kategorisini seçin. Kurtarma, keşif yapmayan birimler de dahil olmak üzere, sahip olunan iyileştirilebilen birlikler ve köylüler için varsayılan olarak etkindir. Sağlığı %30 veya altında olan bir birim, en yakın uyumlu şifacıya doğru koşar ve iyileştirme menzili içinde bekler. Şifacı normal davranışını korur; Mod asla müttefik bir şifacıyı çalmaz veya bir şifacının manuel emirlerinin yerine geçmez.

Sağlığı %85 olduğunda birim, toplama, inşa etme, hareket etme veya savaşma gibi kayıtlı sipariş kuyruğuna devam eder. Bir kaşif bunun yerine orijinal ekibine yeniden katılır. Seçeneklerde her iki yüzdeyi de değiştirin veya kurtarmayı devre dışı bırakın. Devam etme limiti geri çekilme limitini aşmalıdır; geçersiz kombinasyonlar %30 ve %85'i kullanır.

Şifacı olmadan hasar meydana geldiğinde birim mevcut emirlerini korur. Eğer şifacı geri çekilme başladıktan sonra kaybolursa, başka birini arar; eğer hiç kalmazsa, bir tane mevcut olana kadar veya siz manuel sipariş verene kadar bekler. Manuel bir komut kurtarma işlemini iptal eder ve on saniye boyunca öncelik alır. Kurtarma, hasar olaylarına tepki verir ve özelliği etkinleştirir; sürekli olarak boştaki orduları taramaz. Yerel yol bulma hâlâ bir şifacının ulaşılabilir olup olmadığını belirliyor. İyileşme hayatta kalmayı garanti edemez.

## Keşif modları ve durumu

Mod düğmesi seçilen tüm aktif kadroyu bu modlar arasında dolaştırır. Bir takım üyesinin seçilmesi o kadroyu değiştirir; ayrı kara ve deniz birlikleri ayrı kalır. Seçenekler kategorisi yeni takımlar için varsayılanı ayarlar.

| Modu | Yönlendirme tercihi |
| --- | --- |
| Dengeli | yakındaki keşfedilmemiş alanın ağırlığını taşıyan sınırlar. |
| Yakınlarda | çevreyi ilk önce kapsayacak şekilde bilinen en yakın sınır. |
| Uzun mesafe | İzciliği daha erken genişletmek için daha uzak bilinen sınırlar. |

Modlar hareket hızını, görünürlüğü veya arazi uygunluğunu değil, hedef tercihini değiştirir. Süvariler hâlâ karada, İzci Gemileri ise suda kalıyor. OTO ipucu, keşfetmeyi, yeniden gruplanmayı, tehlikeden kaçmayı, başka bir rota beklemeyi veya ulaşılabilir bir sınırın olmadığını bildirir. İyileştirme simgesi, seçilmiş iyileşen birimler için geri çekilmeyi, sağlığın iyileşmesini veya bir şifacının beklendiğini bildirir.

## Keşif bildirimleri

Aktif kaşifler yerel sohbette yiyecek, balık, tahta, taş, metal ve görünür düşman sivil merkezlerini harita koordinatlarıyla bildirebilirler. AutoExplorer seçeneklerinde bu bildirimleri devre dışı bırakın. Yalnızca bir kaşifin görüşünde halihazırda görülebilen varlıklar bu haklara sahiptir; sisli ve gizli varlıklar denetlenmez. Bildirimler rakiplere gönderilen mesajlar değil, oyuncuya özeldir.

İlk tarama bir temel oluşturur. Sonraki taramalar her iki simülasyon saniyesinde bir gerçekleştirilir, 128 metrelik ızgara hücreleri içindeki aynı türden kaynaklar birleştirilir, düşman merkezlerine öncelik verilir ve her on beş saniyede bir en fazla bir bildirim gönderilir. Bekleme süresi sırasındaki keşifler gecikmeli bir baskın olmadan birleştirilir. Rekor oyuncu başına 1.024 alanla sınırlıdır. Bildirimler, aktif kaşiflerin ilk gözlemi anlamına gelir; oyuncunun daha önce hiç görmediği bir kaynak olması gerekmez.

## Hazine koleksiyonu

Aktif kaşifler, kaynak sandıkları, yüzen kargolar ve toplanabilir gemi enkazları dahil yakındaki görünür hazineleri otomatik olarak toplar. Bu, varsayılan olarak etkindir ve AutoExplorer seçeneklerinde devre dışı bırakılabilir. Nesnelerin yerel hazine bileşenine sahip olması gerekir; dekoratif enkazlar, madenler, ormanlar ve sıradan toplanabilir kaynaklar bu kapsamda değildir.

Takımın geri kalanı beklerken uygun bir üye toplar. Ulaşılabilecek en yakın hazine ve koleksiyoncu, deterministik varlık-kimlik bağlarıyla birlikte seçilir. Süvari ve deniz mangaları, aynı ödüle birden fazla manga gönderilmesini önlemek için ayrı hedefler tutar ve hazineleri ayırır. Koleksiyon, oyunun yerel yeteneğini, zamanını ve ödülünü kullanır. Hiçbir kaynak doğrudan mod tarafından oluşturulmaz.

Yalnızca bir kaşifin görüş alanında, en fazla 64 metre uzaklıkta görülebilen tarafsız veya kendi hazineleri bu haklara hak kazanır. Düşman bölgesi hariçtir. Yerel hareketin ulaşılabilirliği, ulaşılabilir olduğunda büyük bir enkazın kenarından toplama da dahil olmak üzere, süvarileri karada ve gemileri seyrüsefere uygun sularda tutar. Görünürlük, hedef meta verilerden önce kontrol edilir. AUTO araç ipucu toplama durumunu gösterir.

Toplandıktan, alınan veya kaybolan bir hedeften veya iptal edildikten sonra ekip, araştırmaya devam eder ve gerekirse yeniden toplanır. Manuel komutlar, şifacı kurtarma ve yerel kaçınma önceliklidir. Koleksiyonun devre dışı bırakılması etkin sapmaları sona erdirir. Aramalar, mevcut keşif zamanlayıcısı kullanılarak aktif takım başına simülasyon saniyesi başına bir kez gerçekleştirilir. Durmuş bir dolambaçlı yol, ilerleme olmadan on saniye veya genel olarak otuz saniye sonra terk edilir; Başarısız olan hedefler, takım başına en fazla 128 yeniden deneme girişiyle, yeniden denemeden önce altmış saniye bekler.
