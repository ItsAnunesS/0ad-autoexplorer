[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Euskara](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-eu) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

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
