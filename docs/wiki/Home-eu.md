<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/hero.svg?v=a3c41b381d93" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/download.svg?v=31e30a4113a9" width="180" alt="Deskargatu"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/guide.svg?v=f227778f7f18" width="180" alt="Irakurri gida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/issues.svg?v=89819d315e9d" width="180" alt="Eman arazo bat"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/contribute.svg?v=06adfcb70436" width="180" alt="Egin ekarpena"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-pv.svg" width="34" height="26" alt="Euskara" title="Euskara"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Hizkuntzak">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/scout.svg?v=06ea9b7e4a29" width="270" alt="Scout bat"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/squad.svg?v=b2fe83123c49" width="270" alt="Mugitu elkarrekin"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/control.svg?v=f88004c6638c" width="270" alt="Kontrola izaten jarraitzen duzu"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer-k esplorazio automatikoa gehitzen du **0 A.D. 0.28.0**-n jabegoko zalditeria eta Scout ontzietarako. Bidali esploratzaile bat edo hautatu hainbat elkarrekin arakatzeko. Komunitate independentearen mod honek MITren lizentzia du.

## Hasi hemen

| Dokumentazioa | Xedea |
| --- | --- |
| [Instalazioa](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-eu) | instalatu mod eta gaitu bere menpekotasunak. |
| [Erabilera](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-eu) | arakatu bakarrik, erabili kuadrillak eta berrekin eskuzko kontrolari. |
| [Eguneratze automatikoak](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-eu) | aukerako Linux Flatpak abiarazlearen integrazioa. |
| [Arazoak konpontzea](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-eu) | komandoak falta dira, mod bateraezinak eta esplorazioa eten. |
| [Kokapena](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-eu) | jokoen itzulpenak eta itzulitako Wiki orrialdeak. |
| [Garapena](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-eu) | arkitektura, probak, ekarpenak eta oharra. |

## Onartutako portaera

`Ship` eta `ScoutShip` klaseak dituzten zalditeria eta ontziak soilik arakatu ditzakete. Salbuesten dira mendiko merkatariak, arrantza-ontziak, merkataritza-ontziak, beste gerra-ontzi batzuk eta atzerriko unitateak. Hautapen mistoek lehorreko eta itsas armadako talde bereiziak sortzen dituzte eta hautaezinak diren unitateak uzten dituzte lehendik dauden zereginetan. Eskuzko komandoek esplorazioa bertan behera uzten dute hartzaileek soilik.

Lurreko taldeek jokoaren zutabe itxien eraketa erabiltzen dute. Itsas kuadrillek helmugak partekatzen dituzte bertako ontzien mugimenduaren bidez eta itxaron edo elkartu elkarrekin egoteko. Esploratzaileek dagoeneko esploratutako lur-mugak jarraitzen dituzte ezkutuko informazioa agerian utzi gabe. Itsasontziek gutxienez metro bateko sakonera dute ura aztertzen duten itsasertzeko marjinarekin, itsasoak, ibaiak eta lakuak barne. Native pathfinding ibilbideak eta oztopoak kudeatzen ditu; blokeatutako helmugak berriro saiatzen dira. Jabetza sendagarriak diren tropak eta herrixkak automatikoki erretiratu daitezke hurbilen dagoen sendatzaile bateragarrira %30eko osasunarekin eta aurreko zereginak %85ean ekin diezaiokete. Bi mugak eta funtzioa konfiguragarriak dira. Esploratzaileek esplorazioa pausatzen dute errekuperazioan, eta berriro taldean sartu. Hiru bideratze moduk, hautapen-egoerak eta aurkikuntza-oharrak ikus daitezkeen bilaketa kudeatzen laguntzen dute. Jokalari anitzekoak baliorik gabe jarraitzen du eta bat datozen modak behar ditu.

Altxor bilketa automatikoa gaituta dago esploratzaile aktiboentzat. Taldekide batek hurbileko kutxak, zama eta naufragioen altxorrak biltzen ditu bertako mugimenduak irits ditzaketen eta, ondoren, esplorazioarekin bat egiten du. Desgaitu bilketa AutoExplorer aukeretan. Dekorazio-hondakinak eta baliabide arrunten gordailuak ez dira altxorrak.

Kalteen memoriak eta ikusgai dagoen etsaien arriskuen ebaluazioak esploratzaileei eremu arriskutsuak eta altxorraren saihesbideak saihesten laguntzen die. Biak konfigura daitezke AutoExplorer aukeretan. Ez bada helmuga segururik ezagutzen, taldea itxaron eta berriro saiatuko da esplorazioa amaitu beharrean.

Ibilbide osagarriek talde ezberdinek eremu desberdinak estaltzen laguntzen dute. Lur- eta ur-taldeak modu independentean koordinatzen dira egungo helmugak, ibilbide-korridoreak eta azken ikusitako mugimenduak erabiliz. Koordinazioa lehenespenez gaituta dago, bereizketa eta estaldura memoria konfiguragarriarekin; pasabide estuak eta muga seguru mugatuak partekatu daitezke oraindik.

## Dokumentazio hizkuntzak

Ingelesa dokumentazio lehenetsia eta kanonikoa da. Hizkuntza-hautatzaileak zazpi dokumentazio-gai berberak eskaintzen ditu AEBetako ingelesez eta modak onartzen dituen 27 itzulpen lokaletan, ingeles britainiarra barne. Wiki edizioek `docs/wiki-locales.json`-n tokiko zerrenda erabiltzen dute, benetako mod katalogoekin egiaztatuta. Orriak ez dira automatikoki aldatzen zure GitHub-en edo joko-hizkuntzaren arabera.

Itzulitako edizio berriak itzulpen automatizatuarekin egin dira eta hiztun trebeek berrikusi behar dute. Estaldurak eta nabigazio-kontrolek ez dute hizkuntza-zehaztasuna frogatzen.

[Oharra](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Iturburu kodea](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Eman arazo bat](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
