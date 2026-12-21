<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/header.svg?v=097ce6afd6d9" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/download.svg?v=31e30a4113a9" width="180" alt="Deskargatu"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/guide.svg?v=f227778f7f18" width="180" alt="Irakurri gida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/issues.svg?v=89819d315e9d" width="180" alt="Eman arazo bat"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/contribute.svg?v=06adfcb70436" width="180" alt="Egin ekarpena"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-pv.svg" width="34" height="26" alt="Euskara" title="Euskara"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Hizkuntzak">🌐</a></p>

<!-- presentation:end -->

# Arazoak konpontzea

## AUTO botoia falta da

Egiaztatu oinarrizko jokoaren ondoren Auto Explorer gaituta dagoela, berrabiarazi eta hautatu jabetzako zalditeria edo Scout-ontzi bat. Beste ontzi batzuk, mendiko merkatariak eta zalditeriakoak ez diren lurreko unitateak kanpoan geratzen dira. Hautapen mistoek komandoa bistaratzen dute esploratzaile egokiak daudenean. Baliteke txapa zure joko hizkuntzara itzultzea.

## Bateraezina edo falta den mod

Erabili 0 A.D. 0.28.0. Gaitu oinarrizko jokoa eta Auto Explorer elkarrekin. Eskuzko instalazioetarako, berretsi `local-autoscout/mod.json` zuzenean zure erabiltzailearen mods direktorioan dagoela. Deskargatu bat datorren bertsioa bere menpekotasun metadatuak aldatu beharrean.

## Scout pausatu edo gelditzen da

Talde batek birtaldekatzea, blokeatutako kide bat edo ibilbide bat itxaron dezake. Eskuzko eskaera batek esplorazioa bertan behera uzten du hartzaileek. Esplorazio osoa edo helmuga irisgarririk ez egoteak geldiarazi dezake. Zalditeria ezin da ura zeharkatu. Scout-ontziek ura nahiko sakona behar dute beren helburuetatik gertu esploratutako marjinarekin, eta ezin dute lurra zeharkatu deskonektatutako itsaso edo lakuen artean. Itsas talde batek ere kide motelago baten zain egon daiteke. Ikusi [Erabilera](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-eu) espero den portaera ikusteko.

Esplorazioa behin eta berriz gelditzen bada esploratu gabeko lurrak eta eskuzko komandoak ez izan arren, jakinarazi mapa, joko eta mod bertsioak, hautatutako unitateak, erreprodukzio urratsak eta erregistro garrantzitsuak. Ez pentsa geldialdi guztiek kausa bera dutela.

## Eguneratzaileak bertsio bat saltatzen du

Itxi jokoa gorde ondoren, exekutatu `--check` edo `--update`. Egiaztatu konektibitatea eta jokoen bateragarritasuna. v0.2.0 ostalariaren eguneratzaile batek eskuz berriro instalatu behar du itzulpen-katalogoak onartu aurretik. Eguneratze hutsek instalatutako mod mantentzen dute. Ikusi [Eguneratze automatikoak](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-eu).

## Saguaren posizioa edo grafiko arazoak

Mod honek ez du pantailaren eskalatzea, leiho modua, kontrolatzaileak edo GPU aukeraketa konfiguratzen. Arazo hauek jokoen eta mahaigaineko diagnostikoa behar dute. Jakin ezazu zure plataforma, jokoaren bertsioa, bistaratzeko modua, bereizmena, eskalatzea eta arazoa Auto Explorer desgaituta dagoen ala ez. Ez ordezkatu grafikoen ezarpenak mod arazoak konpontzeko lasterbide gisa.

## Erregistroak eta laguntza

Linux Flatpak profil estandarrean, erregistroak normalean `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/` azpian daude. Ibilbide pertsonalizatuak desberdinak izan daitezke. Berrikusi erregistroak partekatu aurretik eta kendu datu pertsonalak. Erabili [arazo txantiloiak](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) txosten erreproduzigarriak egiteko.

## Zauritutako unitate batek ez du atzera egiten edo ez da berriro egiten

Egiaztatu AutoExplorer aukerak, osasun atalaseak eta sendatzaile batek unitate hori senda dezakeen. Eskuzko komandoek erretiroa kentzen dute hamar segundoz. Berreskuratzea ez da sendatzaile bateragarririk gabe hasten. Bertako korrika eta bide-bilaketak erabiltzen ditu, beraz, sendatzaile heldu ezinik edo lanpetuta batek sendatzea atzeratu dezake. Errekuperazioan sendatzaile guztiak desagertzen badira, unitateak itxaron egiten du; berehala kontrola hartzeko agindua eman. Gordetako lana konfiguratutako berreskuratze-atalasea igaro ondoren bakarrik hasiko da. Berreskuratzea desgaituz gero, gordetako zereginak hasiko dira.

## Jakinarazpen gehiegi edo ustekabeko esplorazio-bide

Desgaitu aurkikuntza-oharrak edo aukeratu beste modu lehenetsi bat AutoExplorer aukeretan. Modu komandoak talde aktibo bat elkarrekin aldatzen du; bere tresna-informazioa uneko hobespenak erakusten ditu. Distantzia luzeko bideratzeak urrunago dauden mugak hobesten ditu eta ezin du debekatutako lurrik zeharkatu edo ezkutuko informazioa agerian utzi.

## Kutxa edo hondarra ez da biltzen

Gaitu altxor bilketa automatikoa AutoExplorer aukeretan eta aktibatu esplorazioa. Benetako jatorrizko altxorrak bakarrik sailkatzen dira; apaingarrizko naufragioa edo baliabide arrunten gordailua ezin da horrela bildu. Helburuak une honetan ikusgai egon behar du, neutrala edo jabetzakoa, bilaketa-erradioaren barruan, etsaien lurraldetik kanpo eta esploratzaile horren jatorrizko mugimendu-klasearen eskura egon behar du. Ur gaineko kutxa batek itsas-biltzaile irisgarri bat behar du; zalditeria ezin da itsasoa zeharkatu.

Osasuna berreskuratzen edo arriskua saihesten duen unitate batek ez du biltzen. Beste talde batek dagoeneko erreserbatu dezake helburua. Gelditu diren bideek denbora iraungi eta hirurogei segundo itxaron berriro saiatu aurretik. Lehiatzen ari den jokalari batek altxor bera bil dezake lehenik; Sarien jatorrizko kudeaketak sari bikoiztuak saihesten ditu.

## Esploratzaileak ibilbide seguruago baten zain daude

Begiratu gertuko etsai armatuak ikusgai dauden edo azken esploratzaileen kalteak. Taldea gaituta egongo da zain dagoen bitartean eta berriro saiatzen da mehatxu bat mugitzen denean, ezkutatu egin denean edo gogoratutako eremu bat iraungi ondoren. Kutxa bat eskura daiteke baina baztertu egin daiteke bere ibilbideak arriskua zeharkatzen duelako. Eskuzko komando natiboek beti hartzen dute kontrola berehala.

AutoExplorer aukerak modu independentean desgaitzen ditu kalteen memoria eta etsaien saihestea ikusgai. Memoria lehenetsia 120 segundo eta 48 metrokoa da; ikusgai dauden etsaiek 24 metroko marjina lortzen dute arma-eremutik haratago, baita aztarnaren sakea ere. Jaitsi balio hauek pasabide estuetarako, nahi izanez gero. Memoria desgaitzeak bere erregistroak garbitzen ditu. Sendatzaile batengana berreskuratzeak lehentasuna izaten du eta esplorazio-berme hauek ez dute desbideratzen.

## Taldeek ibilbide edo eremu bat partekatzen dute oraindik

Sortu esplorazio-aktibazio bereiziak; elkarrekin aktibatzen diren unitateak mugimendu-domeinu bakoitzeko talde berekoak dira. Lehorreko eta uretako eskuadroiak banan-banan koordinatzen dira. Handitu nahi duzun bereizketa edo estaldura memoria AutoExplorer aukeretan eremu bereizketa sendoagoa nahi baduzu.

Ezaugarriak helmuga eta korridore osagarriak nahiago ditu lurralde esklusiboa erreserbatu gabe. Pasabide estuak, muga seguru mugatuak, bertako bide-bilaketak eta segurtasun-ihesak gainjar daitezke oraindik. Mugitzen ari den talde batek hobespen eguneratuak hartzen ditu hurrengo helmuga aukeratzerakoan. Pausatutako taldeek zuzeneko erreklamazioak kaleratzen dituzte, eta dagoeneko ikusitako posizioak estaldura memorian geratzen dira iraungi arte. Ibilbide osagarriak desgaitzeak memoria hori garbitzen du eta aurreko bideratze-hobespenak berrezartzen ditu.
