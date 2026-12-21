<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/header.svg?v=097ce6afd6d9" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/download.svg?v=31e30a4113a9" width="180" alt="Deskargatu"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/guide.svg?v=f227778f7f18" width="180" alt="Irakurri gida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/issues.svg?v=89819d315e9d" width="180" alt="Eman arazo bat"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/contribute.svg?v=06adfcb70436" width="180" alt="Egin ekarpena"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-pv.svg" width="34" height="26" alt="Euskara" title="Euskara"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Hizkuntzak">🌐</a></p>

<!-- presentation:end -->

# Garapena

Erabili Node.js 24 eta Python 3. Hobestu Docker tokiko egiaztapen erreproduzigarriak egiteko. Modak ez du npm exekuzio-denboraren menpekotasunik; kaleratzeko tresnak garapen-menpekotasun ainguratuak dira.

## Arkitektura

| Bidea | Erantzukizuna |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Komandoen ikusgarritasuna, zalditeria eta eskautontzien hautaketa eta bertako lokalizatutako tresna-aholkuak |
| `mod/simulation/components/zz_local_autoscout.js` | Bideratze deterministikoa, koadrilak, baliogabetzea eta GUI egoera-kontsulta fidagarriak |
| `mod/l10n/` | Gettext katalogo natiboak eta txantiloiak |
| `updater/` | Aukerako kanpoko Flatpak abiarazlearen eguneratzailea |
| `tests/` | Unitatea, ontziratzea, eguneratzailea, lokalizazioa eta Wiki egiaztapenak; botatzeko motorraren zundak |
| `docs/wiki/` | Wiki orrien iturriak berrikusi, onartzen diren tokiko edizio guztiak barne |

Berrerabili jatorrizko mugimenduaren APIak. Zalditeria bertako formazioak erabiltzen ditu; ontziek eraketa nulua eta jatorrizko talde banatuaren mugimendua erabiltzen dute. Banatu hautapen mistoak lurreko eta itsas talde independenteetan. Erabili ontzien mugimendu-klaseko baimen bakoitza eta gutxienez metro bat ur helmuga ezagutzen diren laginetan; inoiz ezkutuko itsasertzeko laginak ikuskatu. Bertako bideen bilaketak benetako ibilbideak balioztatzen ditu. Mantendu partekatutako jokalarien tenporizadorea eta gorde gordetako zalditeria-egoera.

 Mantendu bideratze determinista, egoera serializagarria eta prozesatzeko mugatuta. Ez ikuskatu ezkutuko lur-eremua, ez eman komandorik atzerriko unitateei edo ez sartu deskargatutako ostalari-kodeen exekuzioa.

## Beharrezko egiaztapenak

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simulazio aldaketek benetako 0 A.D. 0.28.0 proba bat ere behar dute eskuragarri daudenean. `tests/naval-probe.js`-k benetako hiru Scout-ontzi exekutatzen ditu `scenarios/treasure_islands`-n, ur-helburuak, kohesioa, esplorazioaren aurrerapena, zalditeriatik bereiztea, aldaketarik gabeko arrantza-aginduak eta eskuzko baliogabetze partziala egiaztatzen ditu. Kargatu exekuzio-denbora osagaiaren ondoren botatzeko proba-modu batean eta erabili XDG profil isolatu bat; inoiz ez instalatu zundak ekoizpen-moduan. Bota eta botatzeko zundak ez dira bidali behar. Exekutatu lokalizazio-zundaketak jatorrizko lokalizazio-integrazioa aldatzean. Grabatu zer pasatu den eta zer ezin izan den exekutatu.

## Kode aldaketa bakoitza

Gehitu proba automatizatu esanguratsuak aldatutako portaera edo kontraturako, konponketetarako erregresio estaldura barne. Eguneratu kaltetutako dokumentazioa eta dagozkion ingelesezko Wiki orriak aldaketa berean. Eguneratu itzulitako kideak onartzen diren toki guztietan ere. Baldintza hau barne-aldaketei ere aplikatzen zaie: dokumentu garrantzitsuak diren kontratuak, mugak edo egiaztapen-prozedurak. Kodearen berrikuspenak probak, lehendik dagoen dokumentazioa eta Wiki eguneraketak izan behar ditu. Wiki lokalaren manifestuak joko-katalogoekin bat etorri behar du; probek adibide teknikoak eta hizkuntza-nabigazioa ere egiaztatzen dituzte.

Biltegi nagusiak Wiki iturriak gordetzen ditu berrikusteko. Aldaketa egonkorrak `master`-ra iritsi ondoren, zaintzaile batek orrialde horiek Wikiaren Git biltegi bereizi batean argitaratzen ditu eta zuzeneko orriak egiaztatzen ditu. Ez tratatu iturburuko soilik egindako aldaketak Wiki argitalpen osatu gisa. Argitalpen prozedura [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md) helbidean dago.

## Argitalpenak

`master` egonkorra da eta `dev` integrazioa da. Egon zure egungo sukurtsalean sukurtsalen aldaketak baimendu ezean. Erabili Conventional Commits. `master`-n CI arrakastatsuak release-it erabiltzen du bertsioa zehazteko, metadatuak eta aldaketa-erregistroa eguneratzeko, etiketa bat sortzeko eta aktiboak argitaratzeko. Ez kolpatu eskuz kaleratzeko bertsioak edo etiketak. Dokumentaziorako soilik konpromisoak ez du jokoaren kaleratzea behar.

Ikusi [biltegiaren argibideak](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) eta [ekarpen jarraibideak](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Berreskuratze eta aurkikuntza kontratuak

`mod/simulation/components/zz_local_recovery.js` jatorrizko osasun jakinarazpenak biltzen ditu eta sinkronizatutako ezarpenen komandoak balioztatzen ditu. AI jokalariek ez dute eraginik beren ezarpenen komandoak berreskuratzea ahalbidetzen duen arte. Berreskuratzeak 500 milisegundoko jokalarien tenporizadore partekatu bat erabiltzen du zain dauden edo berreskuratzen diren unitateak dauden bitartean, gehienez 32 hautagai berrirekin txanda bakoitzeko. Berezko sendatzaile bateragarriak entitate IDaren arabera ordenatzen dira distantzia-lotura deterministikoetarako. Gordetako jatorrizko eskaera ilarak kopia sakonak dira; jabetzak, heriotzak, goarnizioak, eskuzko baliogabetzeak eta formazio-irteerak kontrol-mugak gorde behar ditu. Erabat sendatutako unitateek errekuperazioa amaitzeko eskubidea izaten jarraitzen dute, nahiz eta bertako osasunak sendaezinak direla jakinarazi.

`mod/gui/options/zz_local_autoexplorer_options.js`k kategoria bat eransten du jatorrizko aukerak izoztu aurretik. `mod/gui/session/zz_local_recovery.js`-k sareko komandoen bidez hobespenak sinkronizatzen ditu, modua eta berreskuratze-egoera UI gehitzen ditu eta mezu osoak itzultzen ditu. Simulazio-kodeak ez ditu inoiz tokiko hobespenak zuzenean irakurri behar. Erreprodukzio-erreprodukzioak ez ditu hobespen komandoak argitaratzen.

`mod/simulation/components/zz_local_scout_notifications.js`-k inguruko identitateak galdetzen ditu, baina benetako ikusgarritasuna egiaztatzen du entitatearen metadatuak ikuskatu aurretik. Baliabide-gelaxkak eta jakinarazpen-mugak jokalari serializagarriak dira. Aurkikuntza informatiboa da eta ezin du ezkutuko egoera-bideraketa gidatu. `tests/recovery.test.cjs`-k berreskuratzea, berrerabiltzea, eskuzko lehentasuna, baliozkotzea, serializazioa, moduak eta aurkikuntzaren pribatutasuna hartzen ditu. `tests/recovery-probe.js`-k egiaztatzen ditu sendatzaileen benetako erretiroa, jatorrizko sendaketa eta eskaera automatikoa berrezartzea `random/mainland`-n profil isolatu batean. Mantendu zundak kaleratze artxiboetatik kanpo.

## Altxorraren saihesbideak

`mod/simulation/components/zz_local_treasures.js` partekatutako bilaketa-tenporizadorea eta jatorrizko altxor bilduma berrerabiltzen ditu. Kontsulta espazialek inguruko altxor IDak itzultzen dituzte; uneko ikusgarritasunak helburuko osagaien irakurketa guztien aurretik behar du. Jatorrizko bildumagileen bateragarritasuna, mugimenduaren irisgarritasuna, jabetza neutroa edo propioa eta lurralde ezagunak mugatzen dituzte hautagaiak. Entitate IDek distantzia-loturak hausten dituzte modu deterministikoan. Talde bakoitzeko erreserbak esleipen propioak bikoiztuak saihesten ditu lur- eta ur-taldeak batu gabe.

Altxorraren egoera eta mugatutako berrien saiakera-epeak serializa daitezkeen talde-eremu arruntak dira. Jarri ilaran jatorrizko geldialdi bat bildu ondoren, jokoaren inguruko altxorraren kate lehenetsiak baliozkotutako hautaketa saihesteko. Baliogabetzeak ez du inoiz eskuz kontrolatutako, atzerriko, sendatzen edo ihes egiten duen biltzaile bat gelditu behar. Bat datozen GUI ezarpenak komando sinkronizatuak eta altxor banderarik gabeko ezarpen zaharrak dira bilketa gaituta.

`tests/treasures.test.cjs` aukeraketa, pribatutasuna, irisgarritasuna, taldeen koordinazioa, erreserbak, etenak, berriro saiakera eta gordetako egoera hartzen ditu. `tests/treasure-probe.js` `scenarios/treasure_islands` profil isolatu batean exekutatzen da, bi zalditeria eta bi Scout-ontzi egiaztatzen ditu, metala, flotatzen duten zama eta naufragio bat biltzen ditu, bertako sariak egiaztatzen ditu eta esplorazioa berriro hasi dela berresten du. Inoiz ez bidali zundak.

## Behatutako arriskua eta ibilbidearen balorazioa

`mod/simulation/components/zz_local_scout_risk.js` jatorrizko osasun-aldaketak biltzen ditu erasotzaileen entitateak irakurri gabe. Jabetza aktiboko esploratzaileek bakarrik erregistratzen dute beren kalte-posizioa. Jokalari arrunten erregistroek 32 metroko zelulak, simulazioko iraungitze denborak, 64 erregistroko muga eta desalojo deterministikoa erabiltzen dituzte. Ezarpenak baliozkotutako komando sinkronizatuak dira; Arrisku-eremurik gabeko ezarpen zaharrek dokumentatutako lehenetsiak jasotzen dituzte.

Partekatutako esplorazio-tenporizadoreak mehatxuen argazkiak segundoan behin freskatzen ditu. Natiboko kontsulta espazialek 192 metro hartzen dituzte esploratzaile aktiboen inguruan; benetako ikusgarritasunak etsaiaren osagaien irakurketa guztien aurretiko behar du. Etsaien jabetzak, osasunak, onartzen diren eraso kaltegarriak, jatorrizko erasoen bateragarritasuna, irismena eta oinatzak gehienez 64 zirkulu definitzen dituzte domeinu bakoitzeko. Ez galdetu ezkutuko erasotzaileen posizioak edo jarraitu lainotutako etsaiei. Arriskuen argazkiek eta memoriak serializazioari eutsi behar diote.

Zirkulu eta segmentu proba hutsak taldekide bakoitzak proposatutako korridore zuzena balioztatzen du. Kanpora ihes egiteko baimena dago jada zirkulu baten barruan dagoenean; helmuga arriskutsuak kanpoan geratzen dira. Agerian dagoen talde batek esploratutako tarteko ihes-puntu bat aukeratu dezake mugarik behar izan gabe. Blokeatutako taldeek automatizazioa mantentzen dute eta berriro saiatzen dira segundoan behin. Altxor hautaketak, bilketa aktiboa eta birtaldekatzeak ibilbide berberak erabili behar ditu eskuzko, sendatzeko eta jatorrizko ihesaren lehentasuna mantenduz. Bertako bide-bilaketak oztopoen inguruan bihur daitezke; hau bide-puntuaren iragazketa da ordezko bide-bilatzailea baino.

`tests/risk.test.cjs`-k ikusgarritasun-mugak, jabetza, erasoen bateragarritasuna, aztarnak, bide-gurutzeak, ihesa, itxarotea, iraungitzea, egoera-mugak, serializazioa eta altxorraren etenaldia biltzen ditu. `tests/risk-probe.js` `random/mainland` 0 A.D. 0.28.0 profil isolatu batean exekutatzen da. Bi zalditeria eta benetako etsaien defentsa-dorre bat erabiltzen ditu, bertako detekzioa, talde-helmuga seguruak edo itxarotea egiaztatzen ditu, memoria kaltetu, iraungipena eta eskuzko baliogabetze partziala. Inoiz ez bidali zundak.

## Ibilbide-kontratu osagarriak

`mod/simulation/components/zz_local_scout_coordination.js` domeinu bakoitzeko ibilbide-hobespen iragankorrak eraikitzen ditu jabetzako beste taldeen muga-helmuga aktiboetatik eta uneko posizioetatik. Sendatzea, saihestea, birtaldekatzea, altxorra, blokeatuta, baliogabea eta atzerriko kideek ez dute zuzeneko muga-erreklamaziorik izan behar. Helmuga zehatzeko erreserbak lur eta uretarako independenteki zenbatzen dira. Erreserba bikoiztuak ez dira galdu behar talde batek berriro planifikatzen duenean.

Partekatutako esplorazio-tenporizadoreak benetako esplorazio-posizioak lagintzen ditu segundoan behin talderako 48 metroko zeluletan. Jokalari-egoerak gehienez 256 estaldura-erregistro arrunt ditu, iraungitze deterministikoa eta desalojoa eta hurrengo lagin-denbora. Gorde egoera gorde; koordinazio-eremurik gabeko ezarpen zaharrek dokumentatutako lehenetsiak erabiltzen dituzte. Koordinazioa desgaituz gero, estaldura eta bere lagin-epea garbitzen dira.

Muga-planifikatzaileak koordinazioa aplikatzen du ikusgarritasuna, lursaila, jabetza, blokeatutako bideak eta arrisku-kontrolak egin ondoren. Zuzeneko helburuen eta ibilbideen presioa indartsuagoa da azken estalduraren presioa baino. Korridore zuzenak lehen 32 metro moztu ondoren konparatzen dira. Hobespenek ez dute inoiz hautagai seguru bakarra hautagarri bihurtzen. Ihes-bideak saihestu egiten dira koordinazioa. Kalkulatu hobespenak helmuga berrietarako soilik, tenporizadore gehigarririk sartu gabe edo mugimendu aktiboa gainditu gabe.

`tests/coordination.test.cjs`-k bereizketa, korridoreak zeharkatzea, jabetza, domeinuaren isolamendua, behatutako estaldura, iraungitzea, serializazioa, mugatutako egoera, pausatutako erreklamazioak, eskuzko ezeztapena, alternatiba mugatuak eta desgaitutako ezarpenak biltzen ditu. `tests/coordination-probe.js` `scenarios/treasure_islands` 0 A.D. 0.28.0 profil isolatu batean exekutatzen da. Lehorreko bi eta bi itsas kuadrilla abiarazten ditu, talde-egoera desberdinak, helmuga-eremu bereiziak, esplorazioaren aurrerapena, estaldura eta eskuzko erreklamazio-oharra egiaztatzen ditu. Inoiz ez bidali zundak.

<!-- documentation-tooling:start -->

## Dokumentazio diseinua

Dokumentazio bisualak eta itzulitako READMEs tokiko manifestutik, kopia lokalizatutik eta Wiki edukitik sortzen dira. Exekutatu dokumentazio-sorgailua iturri hauek editatu ondoren; baliozkotzeak irteera zaharkitua baztertzen du. Berrikusi hizkuntza guztiak txartelaren testua edo nabigazioa aldatzean.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
