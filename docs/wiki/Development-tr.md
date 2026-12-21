<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/download.svg" width="180" alt="İndir"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/guide.svg" width="180" alt="Kılavuzu okuyun"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/issues.svg" width="180" alt="Bir sorun bildirin"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/contribute.svg" width="180" alt="Katkıda Bulunun"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tr.svg" width="34" height="26" alt="Türkçe" title="Türkçe"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Diller">🌐</a></p>

<!-- presentation:end -->

> İlk otomatik çeviri. Akıcı konuşmacıların incelemesine hala ihtiyaç vardır.

# Geliştirme

Node.js 24 ve Python 3'yi kullanın. Tekrarlanabilir yerel kontroller için Docker'yi tercih edin. Modun npm çalışma zamanı bağımlılığı yoktur; sürüm araçları sabitlenmiş geliştirme bağımlılıklarıdır.

## Mimarlık

| Yol | Sorumluluk |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Komut görünürlüğü, süvari seçimi ve yerel yerelleştirilmiş araç ipuçları |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministik yönlendirme, ekipler, iptal ve güvenilir GUI durumu sorguları |
| `mod/l10n/` | Yerel gettext katalogları ve şablonu |
| `updater/` | İsteğe bağlı harici Flatpak başlatıcı güncelleyici |
| `tests/` | Birim, paketleme, güncelleyici, yerelleştirme ve Wiki kontrolleri; tek kullanımlık motor sondaları |
| `docs/wiki/` | Desteklenen tüm yerel sürümler de dahil olmak üzere Wiki sayfası kaynakları incelendi |

Yerel hareket ve oluşum API'lerini yeniden kullanın. Yönlendirmeyi belirleyici, durum serileştirilebilir ve işlemeyi sınırlı tutun. Gizli araziyi incelemeyin, yabancı birimlere komut vermeyin veya indirilen ana bilgisayar kodunun çalıştırılmasını gerçekleştirmeyin.

## Gerekli kontroller

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simülasyon değişiklikleri aynı zamanda mevcut olduğunda gerçek bir 0 A.D. 0.28.0 testine de ihtiyaç duyar. Tek kullanımlık problar gönderilmemelidir. Yerel yerelleştirme entegrasyonunu değiştirirken yerelleştirme araştırmalarını çalıştırın. Neyin geçtiğini ve nelerin koşamadığını kaydedin.

## Her kod değişikliği

Düzeltmeler için regresyon kapsamı da dahil olmak üzere, değişen davranış veya sözleşme için anlamlı otomatik testler ekleyin. Etkilenen mevcut belgeleri ve ilgili İngilizce Wiki sayfalarını aynı değişiklikle güncelleyin. Desteklenen her yerel ayarda çevrilmiş karşılıklarını da güncelleyin. Bu gereklilik aynı zamanda dahili değişiklikler için de geçerlidir: İlgili sözleşmeleri, kısıtlamaları veya doğrulama prosedürlerini belgeleyin. Kod incelemesi testleri, mevcut belgeleri ve Wiki güncellemelerini içermelidir. Wiki yerel ayarı manifestosu oyun kataloglarıyla eşleşmelidir; testler ayrıca teknik örnekleri ve dil navigasyonunu da kontrol eder.

Ana depo, Wiki kaynaklarını incelenmek üzere saklar. Kararlı değişiklikler `master`'ye ulaştıktan sonra, bir bakımcı bu sayfaları Wiki'nin ayrı Git deposunda yayınlar ve yayındaki sayfaları doğrular. Yalnızca kaynak düzenlemelerini tamamlanmış bir Wiki yayını olarak değerlendirmeyin. Yayınlama prosedürü [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md) adresindedir.

## Sürümler

`master` kararlıdır ve `dev` entegrasyondur. Şube değişikliğine izin verilmediği sürece mevcut şubenizde kalın. Geleneksel Taahhütleri kullanın. `master` üzerinde başarılı CI, sürümü belirlemek, meta verileri ve değişiklik günlüğünü güncellemek, bir etiket oluşturmak ve varlıkları yayınlamak için yayın-it'i kullanır. Sürüm sürümlerini veya etiketleri manuel olarak öne çıkarmayın. Yalnızca belgelere dayalı taahhütler, oyunun yayınlanmasını gerektirmez.

Bkz. [depo talimatları](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) ve [katkı yönergeleri](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Dokümantasyon tasarımı

Belge görselleri ve çevrilmiş READMEs, yerel bildirimden, yerelleştirilmiş kopyadan ve Wiki içeriğinden oluşturulur. Bu kaynakları düzenledikten sonra dokümantasyon oluşturucuyu çalıştırın; doğrulama eski çıktıyı reddeder. Kart metnini veya navigasyonu değiştirirken her dili inceleyin.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
