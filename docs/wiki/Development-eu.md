<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/download.svg" width="180" alt="Deskargatu"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/guide.svg" width="180" alt="Irakurri gida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/issues.svg" width="180" alt="Eman arazo bat"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/contribute.svg" width="180" alt="Egin ekarpena"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-pv.svg" width="34" height="26" alt="Euskara" title="Euskara"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Hizkuntzak">🌐</a></p>

<!-- presentation:end -->

> Hasierako itzulpen automatikoa. Hiztun trebeen berrikuspena behar da oraindik.

# Garapena

Erabili Node.js 24 eta Python 3. Nahiago Docker tokiko egiaztapen erreproduzigarriak egiteko. Modak ez du npm exekuzio-denboraren menpekotasunik; kaleratzeko tresnak garapen-menpekotasun ainguratuak dira.

## Arkitektura

| Bidea | Erantzukizuna |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Komandoen ikusgarritasuna, zalditeria hautatzea eta bertako lokalizatutako tresna-aholkuak |
| `mod/simulation/components/zz_local_autoscout.js` | Bideratze deterministikoa, koadrilak, baliogabetzea eta GUI egoera-kontsulta fidagarriak |
| `mod/l10n/` | Gettext katalogo natiboak eta txantiloiak |
| `updater/` | Aukerako kanpoko Flatpak abiarazlearen eguneratzailea |
| `tests/` | Unitatea, ontziratzea, eguneratzailea, lokalizazioa eta Wiki egiaztapenak; botatzeko motorraren zundak |
| `docs/wiki/` | Wiki orrien iturriak berrikusi, onartzen diren tokiko edizio guztiak barne |

Berrerabili jatorrizko mugimendu eta eraketa APIak. Mantendu bideratze determinista, egoera serializagarria eta prozesatzeko mugatuta. Ez ikuskatu ezkutuko lur-eremua, ez eman komandorik atzerriko unitateei edo ez sartu deskargatutako ostalari-kodeen exekuzioa.

## Beharrezko egiaztapenak

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simulazio aldaketek benetako 0 A.D. 0.28.0 proba ere behar dute eskuragarri daudenean. Bota eta botatzeko zundak ez dira bidali behar. Exekutatu lokalizazio-zundaketak jatorrizko lokalizazio-integrazioa aldatzean. Grabatu zer pasatu den eta zer ezin izan den exekutatu.

## Kode aldaketa bakoitza

Gehitu proba automatizatu esanguratsuak aldatutako portaera edo kontraturako, konponketetarako erregresio estaldura barne. Eguneratu kaltetutako dokumentazioa eta dagozkion ingelesezko Wiki orriak aldaketa berean. Eguneratu itzulitako kideak onartzen diren toki guztietan ere. Baldintza hau barne-aldaketei ere aplikatzen zaie: dokumentu garrantzitsuak diren kontratuak, mugak edo egiaztapen-prozedurak. Kodearen berrikuspenak probak, lehendik dagoen dokumentazioa eta Wiki eguneraketak izan behar ditu. Wiki lokalaren manifestuak joko-katalogoekin bat etorri behar du; probek adibide teknikoak eta hizkuntza-nabigazioa ere egiaztatzen dituzte.

Biltegi nagusiak Wiki iturriak gordetzen ditu berrikusteko. Aldaketa egonkorrak `master`-ra iritsi ondoren, zaintzaile batek orrialde horiek Wikiaren Git biltegi bereizi batean argitaratzen ditu eta zuzeneko orriak egiaztatzen ditu. Ez tratatu iturburuko soilik egindako aldaketak Wiki argitalpen osatu gisa. Argitalpen prozedura [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md) helbidean dago.

## Argitalpenak

`master` egonkorra da eta `dev` integrazioa da. Egon zure egungo sukurtsalean sukurtsalen aldaketak baimendu ezean. Erabili ohiko konpromisoak. `master`-n CI arrakastatsuak release-it erabiltzen du bertsioa zehazteko, metadatuak eta aldaketen erregistroa eguneratzeko, etiketa bat sortzeko eta aktiboak argitaratzeko. Ez kolpatu eskuz kaleratzeko bertsioak edo etiketak. Dokumentaziorako soilik konpromisoak ez du jokoaren kaleratzea behar.

Ikusi [biltegiko argibideak](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) eta [ekarpen jarraibideak](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Dokumentazio diseinua

Dokumentazio bisualak eta itzulitako READMEs tokiko manifestutik, kopia lokalizatutik eta Wiki edukitik sortzen dira. Exekutatu dokumentazio-sorgailua iturri hauek editatu ondoren; baliozkotzeak irteera zaharkitua baztertzen du. Berrikusi hizkuntza guztiak txartelaren testua edo nabigazioa aldatzean.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
