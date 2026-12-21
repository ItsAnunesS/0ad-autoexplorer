[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization) | [Türkçe](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-tr) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization)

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
