<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/header.svg?v=5450b82343af" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/download.svg?v=36fcd33f28d2" width="180" alt="İndir"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/guide.svg?v=45c9d31b3739" width="180" alt="Kılavuzu okuyun"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/issues.svg?v=f6d6c79a1213" width="180" alt="Bir sorun bildirin"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/contribute.svg?v=2d7d7dd87ce2" width="180" alt="Katkıda Bulunun"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tr.svg" width="34" height="26" alt="Türkçe" title="Türkçe"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Diller">🌐</a></p>

<!-- presentation:end -->

# Geliştirme

Node.js 24 ve Python 3'ü kullanın. Tekrarlanabilir yerel kontroller için Docker'ı tercih edin. Modun npm çalışma zamanı bağımlılığı yoktur; sürüm araçları sabitlenmiş geliştirme bağımlılıklarıdır.

## Mimarlık

| Yol | Sorumluluk |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Komut görünürlüğü, uygun süvari ve Keşif Gemisi seçimi ve yerel yerelleştirilmiş araç ipuçları |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministik yönlendirme, ekipler, iptal ve güvenilir GUI durumu sorguları |
| `mod/l10n/` | Yerel gettext katalogları ve şablonu |
| `updater/` | İsteğe bağlı harici Flatpak başlatıcı güncelleyici |
| `tests/` | Birim, paketleme, güncelleyici, yerelleştirme ve Wiki kontrolleri; tek kullanımlık motor sondaları |
| `docs/wiki/` | Desteklenen tüm yerel sürümler de dahil olmak üzere Wiki sayfası kaynakları incelendi |

Yerel hareket API'lerini yeniden kullanın. Süvariler yerel oluşumları kullanır; gemiler sıfır oluşumunu ve yerel dağıtılmış grup hareketini kullanır. Karma seçimleri bağımsız kara ve deniz gruplarına ayırın. Bilinen varış yeri numunelerinde her gemi hareket sınıfı iznini ve en az bir metre su kullanın; Gizli kıyı şeridi örneklerini asla incelemeyin. Yerel yol bulma gerçek rotaları doğrular. Paylaşılan bir oyuncu zamanlayıcısını tutun ve kayıtlı süvari durumunu koruyun.

 Yönlendirmeyi belirleyici, durum serileştirilebilir ve işlemeyi sınırlı tutun. Gizli araziyi incelemeyin, yabancı birimlere komut vermeyin veya indirilen ana bilgisayar kodunun çalıştırılmasını gerçekleştirmeyin.

## Gerekli kontroller

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simülasyon değişiklikleri aynı zamanda mümkün olduğunda gerçek bir 0 A.D. 0.28.0 testine de ihtiyaç duyar. `tests/naval-probe.js`, `scenarios/treasure_islands` üzerinde üç gerçek Keşif Gemisi çalıştırır, su hedeflerini, uyumu, keşif ilerlemesini, süvarilerden ayrılmayı, değiştirilmemiş balıkçılık emirlerini ve kısmi manuel iptali kontrol eder. Çalışma zamanı bileşeninden sonra tek kullanımlık bir test moduna yükleyin ve yalıtılmış bir XDG profili kullanın; Probları asla üretim moduna takmayın. Tek kullanımlık problar gönderilmemelidir. Yerel yerelleştirme entegrasyonunu değiştirirken yerelleştirme araştırmalarını çalıştırın. Neyin geçtiğini ve nelerin koşamadığını kaydedin.

## Her kod değişikliği

Düzeltmeler için regresyon kapsamı da dahil olmak üzere, değişen davranış veya sözleşme için anlamlı otomatik testler ekleyin. Etkilenen mevcut belgeleri ve ilgili İngilizce Wiki sayfalarını aynı değişiklikle güncelleyin. Desteklenen her yerel ayarda çevrilmiş karşılıklarını da güncelleyin. Bu gereklilik aynı zamanda dahili değişiklikler için de geçerlidir: İlgili sözleşmeleri, kısıtlamaları veya doğrulama prosedürlerini belgeleyin. Kod incelemesi testleri, mevcut belgeleri ve Wiki güncellemelerini içermelidir. Wiki yerel ayarı manifestosu oyun kataloglarıyla eşleşmelidir; testler ayrıca teknik örnekleri ve dil navigasyonunu da kontrol eder.

Ana depo, Wiki kaynaklarını incelenmek üzere saklar. Kararlı değişiklikler `master`'ye ulaştıktan sonra, bir bakımcı bu sayfaları Wiki'nin ayrı Git deposunda yayınlar ve yayındaki sayfaları doğrular. Yalnızca kaynak düzenlemelerini tamamlanmış bir Wiki yayını olarak değerlendirmeyin. Yayınlama prosedürü [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md) adresindedir.

## Sürümler

`master` kararlıdır ve `dev` entegrasyondur. Şube değişikliğine izin verilmediği sürece mevcut şubenizde kalın. Conventional Commits'yi kullanın. `master` üzerinde başarılı CI, sürümü belirlemek, meta verileri ve değişiklik günlüğünü güncellemek, bir etiket oluşturmak ve varlıkları yayınlamak için yayın-it'i kullanır. Sürüm sürümlerini veya etiketleri manuel olarak öne çıkarmayın. Yalnızca belgelere dayalı taahhütler, oyunun yayınlanmasını gerektirmez.

Bkz. [depo talimatları](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) ve [katkı yönergeleri](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Kurtarma ve keşif sözleşmeleri

`mod/simulation/components/zz_local_recovery.js`, yerel sağlık bildirimlerini sarar ve senkronize edilmiş ayar komutlarını doğrular. AI oyuncuları, kendi ayar komutları kurtarmayı etkinleştirene kadar etkilenmez. Kurtarma, beklemede veya kurtarılan birimler mevcutken, tur başına en fazla 32 yeni adayla, ayrı bir paylaşılan 500 milisaniyelik oyuncu zamanlayıcısını kullanır. Uyumlu kendi şifacıları, deterministik mesafe bağları için varlık kimliğine göre sıralanır. Kaydedilen yerel sipariş kuyrukları derin kopyalardır; mülkiyet, ölüm, garnizon, manuel iptal ve oluşumun ayrılması kontrol sınırlarını korumalıdır. Tamamen iyileşmiş birimler, yerel sağlık onları iyileştirilemez olarak bildirse bile iyileşmeyi tamamlamaya hak kazanır.

`mod/gui/options/zz_local_autoexplorer_options.js`, yerel seçenekler dondurulmadan önce bir kategori ekler. `mod/gui/session/zz_local_recovery.js`, ağ komutları aracılığıyla tercihleri ​​senkronize eder, mod ve kurtarma durumu kullanıcı arayüzünü ekler ve mesajların tamamını çevirir. Simülasyon kodu hiçbir zaman yerel tercihleri ​​doğrudan okumamalıdır. Tekrar oynatma tercih komutlarını göndermez.

`mod/simulation/components/zz_local_scout_notifications.js` yakındaki kimlikleri sorgular ancak varlık meta verilerini incelemeden önce gerçek görünürlüğü kontrol eder. Kaynak hücreleri ve bildirim sınırları serileştirilebilir oynatıcı durumudur. Bulma bilgi amaçlıdır ve gizli durum yönlendirmesini yönlendiremez. `tests/recovery.test.cjs`, kurtarma, devam ettirme, manuel öncelik, doğrulama, serileştirme, modlar ve keşif gizliliğini kapsar. `tests/recovery-probe.js`, izole bir profilde `random/mainland`'de gerçek şifacı inzivasını, yerel iyileştirmeyi ve otomatik sipariş yeniden başlatılmasını kontrol eder. Probları sürüm arşivlerinin dışında tutun.

## Hazine dolambaçlı yolları

`mod/simulation/components/zz_local_treasures.js`, paylaşılan keşif zamanlayıcısını ve yerel hazine koleksiyonunu yeniden kullanır. Uzamsal sorgular yakındaki hazine kimliklerini döndürür; geçerli görünürlük, tüm hedef bileşen okumalarından önce gelmelidir. Yerel koleksiyoncu uyumluluğu, hareketin ulaşılabilirliği, tarafsız veya kendi mülkiyeti ve bilinen bölge adayları kısıtlamaktadır. Varlık kimlikleri mesafe bağlarını belirleyici bir şekilde koparır. Grup başına rezervasyonlar, kara ve su ekiplerini birleştirmeden kendi görevlerinin yinelenmesini önler.

Hazine durumu ve sınırlı yeniden deneme son tarihleri, düz serileştirilebilir grup alanlarıdır. Oyunun varsayılan yakındaki hazine zincirlemesinin doğrulanmış seçimi atlamasını önlemek için toplama sonrasında yerel bir durağı sıraya koyun. İptal, elle kontrol edilen, yabancı, iyileşen veya kaçan bir toplayıcıyı asla durdurmamalıdır. Eşleşen GUI ayarları, senkronize edilmiş komutlardır ve hazine bayrağı olmayan eski ayarlar, koleksiyonun etkin olmasını sağlar.

`tests/treasures.test.cjs`; seçim, gizlilik, erişilebilirlik, ekip koordinasyonu, rezervasyonlar, kesinti, yeniden denemeler ve kayıtlı durumu kapsar. `tests/treasure-probe.js`, izole bir profilde `scenarios/treasure_islands` üzerinde çalışır, iki süvariyi ve iki Keşif Gemisini kontrol eder, metal, yüzen kargo ve bir enkaz toplar, yerel ödülleri doğrular ve keşiflerin sürdürüldüğünü onaylar. Probları asla göndermeyin.

## Gözlemlenen tehlike ve rota değerlendirmesi

`mod/simulation/components/zz_local_scout_risk.js`, saldırgan varlıkları okumadan yerel sistem durumu değişikliklerini sarar. Yalnızca aktif olarak sahip olunan kaşifler kendi hasar konumlarını kaydeder. Düz oynatıcı kayıtları, alana özgü 32 metrelik hücreleri, simülasyonun sona erme sürelerini, 64 kayıt limitini ve deterministik tahliyeyi kullanır. Ayarlar doğrulanmış senkronize komutlardır; risk alanları olmayan eski ayarlar belgelenen varsayılanları alır.

Paylaşılan keşif zamanlayıcısı, görünür tehdit anlık görüntülerini saniyede bir yeniler. Yerel mekansal sorgular aktif kaşiflerin etrafındaki 192 metrelik alanı kapsar; gerçek görünürlük, tüm düşman bileşeni okumalarından önce gelmelidir. Düşman sahipliği, sağlık, desteklenen hasar verici saldırılar, yerel saldırı uyumluluğu, menzil ve ayak izleri, alan başına en fazla 64 daire tanımlar. Gizli saldırgan konumlarını sorgulamayın veya sisli düşmanları takip etmeyin. Risk anlık görüntüleri ve belleğin serileştirmeden sağ çıkması gerekir.

Saf daire ve segment testleri, her ekip üyesinin önerdiği düz koridoru doğrular. Zaten bir dairenin içindeyken dışarıya doğru kaçışa izin verilir; güvenli olmayan yerler hariç tutulmuştur. Açığa çıkan bir ekip, sınır gerektirmeden keşfedilmiş bir ara kaçış noktası seçebilir. Engellenen ekipler otomasyonu korur ve saniyede bir kez yeniden dener. Hazine seçimi, aktif toplama ve yeniden gruplama, manuel, iyileştirme ve doğal kaçınma önceliğini korurken aynı rota kontrollerini kullanmalıdır. Yerel yol bulma, engellerin etrafından kıvrılabilir; bu, yedek yol bulucudan ziyade ara nokta filtrelemesidir.

`tests/risk.test.cjs` görünürlük sınırlarını, mülkiyeti, saldırı uyumluluğunu, ayak izlerini, rota geçişlerini, kaçışı, beklemeyi, sona ermeyi, durum sınırlarını, serileştirmeyi ve hazine kesintisini kapsar. `tests/risk-probe.js`, yalıtılmış bir MS 0 0.28.0 profilinde `random/mainland` üzerinde çalışır. İki süvari ve gerçek bir düşman savunma kulesi kullanır, yerel tespit, güvenli ekip hedefleri veya bekleme, hasar hafızası, süre sonu ve kısmi manuel iptali kontrol eder. Probları asla göndermeyin.

## Tamamlayıcı rota sözleşmeleri

`mod/simulation/components/zz_local_scout_coordination.js`, sahip olunan diğer ekiplerin aktif sınır varış noktalarından ve mevcut konumlarından etki alanı başına geçici rota tercihleri ​​oluşturur. İyileştirme, kaçınma, yeniden gruplama, hazine, bloke edilmiş, geçersiz ve yabancı üyeler canlı sınır iddialarına sahip olmamalıdır. Kesin varış yeri rezervasyonları kara ve su için bağımsız olarak sayılır. Bir takım yeniden planlama yaptığında mükerrer rezervasyonlar kaybedilmemelidir.

Paylaşılan keşif zamanlayıcısı, gerçek keşif konumlarını saniyede bir kez gruba özel 48 metrelik hücrelere örnekler. Oyuncu durumu en fazla 256 düz kapsam kaydını, deterministik süre sonu ve tahliyeyi ve bir sonraki örnek zamanı içerir. Kaydedilmiş durumu koru; koordinasyon alanları olmayan eski ayarlar, belgelenen varsayılanları kullanır. Koordinasyonun devre dışı bırakılması, kapsamı ve örnek son tarihini temizler.

Sınır planlayıcısı koordinasyonu ancak görünürlük, arazi, mülkiyet, kapalı yol ve risk kontrollerinden sonra uygular. Canlı hedef ve rota baskısı, son zamanlardaki kapsama baskısından daha güçlü. Düz koridorlar ilk 32 metreyi kestikten sonra karşılaştırılır. Tercihler asla tek güvenli adayı uygunsuz kılmaz. Kaçış yolları koordinasyonu atlıyor. Ekstra zamanlayıcılar eklemeden veya aktif hareketi geçersiz kılmadan, yalnızca yeni varış noktaları için tercihleri ​​yeniden hesaplayın.

`tests/coordination.test.cjs`, ayırma, koridorları geçme, sahiplik, etki alanı izolasyonu, gözlemlenen kapsam, süre sonu, serileştirme, sınırlı durum, duraklatılmış talepler, manuel iptal, sınırlı alternatifler ve devre dışı bırakılan ayarları kapsar. `tests/coordination-probe.js`, yalıtılmış bir MS 0 0.28.0 profilinde `scenarios/treasure_islands` üzerinde çalışır. İki kara ve iki deniz ekibini başlatır, farklı grup durumlarını, ayrılmış varış alanlarını, keşif ilerlemesini, kapsama alanını ve talebin manuel olarak serbest bırakılmasını kontrol eder. Probları asla göndermeyin.

<!-- documentation-tooling:start -->

## Dokümantasyon tasarımı

Belge görselleri ve çevrilmiş READMEs, yerel bildirimden, yerelleştirilmiş kopyadan ve Wiki içeriğinden oluşturulur. Bu kaynakları düzenledikten sonra dokümantasyon oluşturucuyu çalıştırın; doğrulama eski çıktıyı reddeder. Kart metnini veya navigasyonu değiştirirken her dili inceleyin.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
