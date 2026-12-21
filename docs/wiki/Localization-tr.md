<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/header.svg?v=5450b82343af" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/download.svg?v=36fcd33f28d2" width="180" alt="İndir"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/guide.svg?v=45c9d31b3739" width="180" alt="Kılavuzu okuyun"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/issues.svg?v=f6d6c79a1213" width="180" alt="Bir sorun bildirin"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/tr/contribute.svg?v=2d7d7dd87ce2" width="180" alt="Katkıda Bulunun"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-tr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tr.svg" width="34" height="26" alt="Türkçe" title="Türkçe"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Diller">🌐</a></p>

<!-- presentation:end -->

> İlk otomatik çeviri. Akıcı konuşmacıların incelemesine hala ihtiyaç vardır.

# Yerelleştirme

## Oyunda

Çalışma zamanı komut metninde `translateWithContext("Auto Explorer", "Complete English message")` kullanılır. Oyun, aktif yerel ayarı seçer ve İngilizce geri dönüşünü sağlar. Bireysel, takım ve durdurma eylemleri ayrı tam mesajlardır; çevrilmiş parçalar gramer cümleleri oluşturmak için birleştirilmemelidir.

`mod/l10n/`, desteklenen 0 A.D. 0.28.0 yapısında gönderilen 27 çeviri yerel ayarının tümüne ilişkin katalogları içerir. Kaynak ABD İngilizcesidir. İlk çevirilerin akıcı konuşmacılar tarafından incelenmesi gerekir. Mod seçici meta verileri kelimesi kelimesine görüntülediğinden mod adı ve meta veriler İngilizce kalır. Ana bilgisayar güncelleyici CLI çıkışı da İngilizce olarak kalır.

Kaynak mesajları değiştirdikten sonra:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Doğrulamadan önce her hedef dil PO dosyasını güncelleyin. Eski şablonları, eksik veya eski mesajları, boş çevirileri, mükerrer girişleri ve bulanık girişleri reddeder. `msgfmt --check`, mevcut olduğunda ek bir gettext sözdizimi denetimi sağlar. Yerel GUI araştırması, gerçek sözlük yüklemesini ve geri dönüşü kontrol eder; dilsel kaliteyi kanıtlamaz.

## Wiki'de

İngilizce sayfalar, giriş noktası olarak `Home` ile eksiz adlar kullanır. Desteklenen her yerel ayar, yerel ayar son ekine sahip tam bir sayfa kümesine sahiptir; örneğin `Installation-pt-BR` ve `Installation-ja`. Wiki, ABD İngilizcesinin yanı sıra İngiliz İngilizcesi de dahil olmak üzere `mod/l10n/`'de PO kataloğu bulunan tüm yerel ayarları kapsar. `docs/wiki-locales.json`, ana dil adlarını ve sabit sayfa son eklerini kaydeder. Paylaşılan kenar çubuğu önce İngilizce konuları, ardından dil giriş noktalarını sunar.

Her içerik sayfası, kendi İngilizce sürümüne ve Diller sayfasındaki konunun dil seçicisine bağlantı verir. Bu seçici her dilde aynı konuya doğrudan bağlantı verir. GitHub ayrı sayfaları barındırır; bu proje, otomatik yerel ayar tespiti yerine açık gezinme sağlar. Wiki çevirileri, oyunun PO mesaj metninden bağımsız olarak Markdown olarak korunurken, desteklenen yerel ayar kümelerinin eşleşmesi gerekir.

Mod yerel ayarı eklerken Wiki yerel ayar bildirimini güncelleyin, yedi belge konusunun tamamını çevirin ve sayfa gezintisini, dil seçiciyi ve kenar çubuğunu güncelleyin. Wiki testleri, kapsamı gerçek mod kataloglarıyla karşılaştırır, hedefleri ve teknik örnekleri doğrular ve eksik yerel ayar sürümlerini reddeder. Bir sayfayı değiştirirken, mevcut tüm çevirileri yayınlamadan önce güncelleyin. İlk otomatik çevirilerin akıcı konuşmacılar tarafından incelenmesi gerekir; Otomatik kontroller anlam veya terminolojiyi değil, yapıyı ve kapsamı doğrular.

Kaynak ve yayın talimatları: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Kurtarma, modlar ve keşifler

Yerel seçenekler kategorisi, keşif durumu, mod etiketleri, kurtarma durumu ve keşif bildirimleri, keşif komutuyla aynı bağlamsal katalogları kullanır. Bildirimleri çevirirken adlandırılmış koordinat yer tutucularını tam olarak koruyun. Yapılandırma anahtarları, ağ komut tanımlayıcıları ve simülasyon durum kodları İngilizce olarak kalır; kullanıcıya yönelik etiketler değildir.
