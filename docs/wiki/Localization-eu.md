<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/header.svg?v=097ce6afd6d9" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/download.svg?v=31e30a4113a9" width="180" alt="Deskargatu"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/guide.svg?v=f227778f7f18" width="180" alt="Irakurri gida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/issues.svg?v=89819d315e9d" width="180" alt="Eman arazo bat"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/contribute.svg?v=06adfcb70436" width="180" alt="Egin ekarpena"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-pv.svg" width="34" height="26" alt="Euskara" title="Euskara"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Hizkuntzak">🌐</a></p>

<!-- presentation:end -->

> Hasierako itzulpen automatikoa. Hiztun trebeen berrikuspena behar da oraindik.

# Lokalizazioa

## Jokoan

Exekutatzeko komandoaren testuak `translateWithContext("Auto Explorer", "Complete English message")` erabiltzen du. Jokoak lokal aktiboa hautatzen du eta ingelesezko babesa eskaintzen du. Banakako, taldekako eta gelditzeko ekintzak mezu oso bereiziak dira; itzulitako zatiak ez dira elkartu behar esaldi gramatikalak eraikitzeko.

`mod/l10n/` onartzen den 0 A.D. 0.28.0 eraikuntzan bidaltzen diren 27 itzulpen lokalentzako katalogoak ditu. AEBetako ingelesa da iturria. Hasierako itzulpenek hiztun trebeek berrikusi behar dute. Mod izenak eta metadatuak ingelesez jarraitzen dute, mod-hautatzaileak metadatuak hitzez hitz bistaratzen dituelako. Ostalari eguneratzailea CLI irteera ere ingelesez geratzen da.

Iturburuko mezuak aldatu ondoren:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Eguneratu xede-hizkuntzako PO fitxategi guztiak baliozkotu aurretik. Txantiloi zaharkituak, falta diren edo zaharkitutako mezuak, itzulpen hutsak, sarrera bikoiztuak eta sarrera lausoak baztertzen dituzte txekeek. `msgfmt --check` gettext sintaxi egiaztapen gehigarria eskaintzen du eskuragarri dagoenean. GUI natiboko zundaketak benetako hiztegia kargatzea eta ordezkapena egiaztatzen du; ez du kalitate linguistikoa frogatzen.

## Wikian

Ingelesezko orrialdeek atzizkirik gabeko izenak erabiltzen dituzte, `Home` sarrera puntu gisa. Onartutako beste toki guztietan orrialde multzo osoa dute tokiko atzizkiarekin, adibidez `Installation-pt-BR` eta `Installation-ja`. Wikiak `mod/l10n/`ko PO katalogo batekin AEBetako ingelesa eta toki guztiak biltzen ditu, ingeles britainiarra barne. `docs/wiki-locales.json` jatorrizko hizkuntzaren izenak eta orri egonkorrak atzizkiak erregistratzen ditu. Partekatutako alboko barrak ingeleseko gaiak aurkezten ditu lehenik, eta ondoren hizkuntzaren sarrera puntuak.

Eduki-orri bakoitzak bere ingelesezko edizioarekin eta gaiaren hizkuntza-hautatzailearekin lotzen du Hizkuntzak orrian. Hautatzaile horrek zuzenean lotzen du gai bera hizkuntza guztietan. GitHub-k orrialde bereiziak ditu; proiektu honek nabigazio esplizitua eskaintzen du tokiko detekzio automatikoaren ordez. Wikiaren itzulpenak Markdown gisa mantentzen dira, jokoaren PO mezuaren testuaren arabera independenteki, onartzen diren lokalizazio multzoek bat etorri behar duten bitartean.

Mod lokal bat gehitzean, eguneratu Wiki lokalaren manifestua, itzuli zazpi dokumentazio-gaiak eta eguneratu orrialdeko nabigazioa, hizkuntza-hautatzailea eta alboko barra. Wiki probek estaldura benetako mod katalogoekin alderatzen dute, helmugak eta adibide teknikoak balioztatzen dituzte eta falta diren tokiko edizioak baztertzen dituzte. Orrialde bat aldatzean, eguneratu lehendik dauden itzulpen guztiak argitaratu aurretik. Hasierako itzulpen automatikoek hiztun trebeek berrikusi behar dute; egiaztapen automatizatuek egitura eta estaldura egiaztatzen dute, ez esanahia edo terminologia.

Iturria eta argitalpen argibideak: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Berreskuratzea, moduak eta aurkikuntzak

Jatorrizko aukeren kategoria, esplorazio egoera, modu etiketak, berreskuratze egoera eta aurkikuntza oharrak esplorazio komandoaren testuinguru-katalogo berberak erabiltzen dituzte. Gorde koordenatuen leku-markak zehatz-mehatz oharrak itzultzean. Konfigurazio-gakoak, sareko komando-identifikatzaileak eta simulazio-egoera kodeak ingelesez geratzen dira; ez dira erabiltzaileari begira dauden etiketak.
