<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/header.svg?v=169b2e0ba448" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/download.svg?v=3bbf873cc18e" width="180" alt="Lataa"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/guide.svg?v=1ed5fdb1978f" width="180" alt="Lue opas"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/issues.svg?v=627aa8abf729" width="180" alt="Ilmoita ongelmasta"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/contribute.svg?v=fbf49d3dfa9d" width="180" alt="Osallistu"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fi.svg" width="34" height="26" alt="Suomi" title="Suomi"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Kielet">🌐</a></p>

<!-- presentation:end -->

# Kehitys

Käytä Node.js 24:ää ja Python 3:a. Suosi Dockeria toistettaviin paikallisiin tarkistuksiin. Modilla ei ole npm-ajonaikaisia ​​riippuvuuksia; julkaisutyökalut ovat kiinnitettyjä kehitysriippuvuuksia.

## Arkkitehtuuri

| Polku | Vastuu |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Komentojen näkyvyys, kelvollisen ratsuväen ja partiolaivan valinta sekä paikalliset työkaluvinkit |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministinen reititys, ryhmät, peruutus ja luotetun graafisen käyttöliittymän tilakyselyt |
| `mod/l10n/` | Alkuperäiset gettext-luettelot ja -malli |
| `updater/` | Valinnainen ulkoinen Flatpak-käynnistinpäivitys |
| `tests/` | Yksikkö-, pakkaus-, päivitys-, lokalisointi- ja Wiki-tarkistukset; kertakäyttöiset moottorin anturit |
| `docs/wiki/` | Arvostellut Wiki-sivujen lähteet, mukaan lukien kaikki tuetut kieliversiot |

Käytä natiiviliikesovellusliittymiä uudelleen. Ratsuväki käyttää alkuperäisiä kokoonpanoja; alukset käyttävät nollamuodostusta ja alkuperäistä hajautettua ryhmäliikettä. Erota yhdistetyt valinnat itsenäisiin maa- ja laivastoryhmiin. Käytä jokaista aluksen liikeluokkaa ja vähintään yhtä metriä vettä tunnetuissa kohdenäytteissä; Älä koskaan tarkasta piilotettuja rantaviivanäytteitä. Alkuperäinen polunhaku vahvistaa todelliset reitit. Pidä yksi jaettu pelaajaajastin ja säilytä tallennettu ratsuväen tila.

 Pidä reititys deterministisenä, tila serialoitavissa ja käsittely rajoitettuna. Älä tarkasta piilotettua maastoa, anna komentoja vieraille yksiköille tai käytä ladattua isäntäkoodin suorittamista.

## Pakolliset tarkistukset

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simulaatiomuutokset vaativat myös todellisen 0 A.D. 0.28.0-testin, kun se on saatavilla. `tests/naval-probe.js` ajaa kolmea todellista partiolaivaa `scenarios/treasure_islands`-aluksella, tarkastaa vesikohteet, koheesion, tutkimusten edistymisen, erottamisen ratsuväestä, muuttumattomia kalastuskäskyjä ja osittaisen manuaalisen peruutuksen. Lataa se ajonaikaisen komponentin jälkeen kertakäyttöiseen testimoodiin ja käytä eristettyä XDG-profiilia; älä koskaan asenna antureita tuotantomoodiin. Kertakäyttöisiä antureita ei saa lähettää. Suorita lokalisointiselvityksiä, kun muutat alkuperäistä lokalisoinnin integraatiota. Kirjaa ylös, mikä meni läpi ja mikä ei.

## Jokainen koodin muutos

Lisää merkityksellisiä automaattisia testejä muuttuneelle toiminnalle tai sopimukselle, mukaan lukien korjausten regressiokattavuus. Päivitä voimassa oleva dokumentaatio ja asiaankuuluvat englanninkieliset Wiki-sivut samassa muutoksessa. Päivitä myös heidän käännetyt vastineensa kaikilla tuetuilla kielillä. Tämä vaatimus koskee myös sisäisiä muutoksia: dokumentoi asiaankuuluvat sopimukset, rajoitukset tai todentamismenettelyt. Kooditarkistuksen tulee sisältää testejä, olemassa olevaa dokumentaatiota ja Wikipäivityksiä. Wikin alueluettelon on vastattava peliluetteloita; testeissä tarkistetaan myös tekniset esimerkit ja kielinavigointi.

Päätietovarasto tallentaa Wiki-lähteet tarkastettavaksi. Kun vakaat muutokset saavuttavat `master`, ylläpitäjä julkaisee nämä sivut Wikin erilliseen Git-tietovarastoon ja tarkistaa elävät sivut. Älä käsittele vain lähteitä sisältäviä muokkauksia valmiina Wiki-julkaisuna. Julkaisumenettely on julkaisussa [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Julkaisuja

`master` on vakaa ja `dev` on integraatio. Pysy nykyisessä haaratoimistossasi, ellei sivukonttorin muutoksille ole lupaa. Käytä Conventional Commits. Onnistunut CI `master`:ssä käyttää release-itiä version määrittämiseen, metatietojen ja muutoslokin päivittämiseen, tunnisteen luomiseen ja resurssien julkaisemiseen. Älä kosketa julkaisuversioita tai -tageja manuaalisesti. Vain dokumentaatiota koskevat sitoumukset eivät vaadi pelin julkaisua.

Katso [arkiston ohjeet](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) ja [toimitusohjeet](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Palautus- ja löytösopimukset

`mod/simulation/components/zz_local_recovery.js` käärii alkuperäiset terveysilmoitukset ja vahvistaa synkronoidut asetuskomennot. Tekoälypeleihin ei vaikuta, kunnes heidän oma asetuskomentonsa mahdollistaa palautuksen. Recovery käyttää erillistä jaettua 500 millisekunnin pelaajaajastinta, kun odottavia tai palautuvia yksiköitä on olemassa, enintään 32 uutta ehdokasta vuoroa kohden. Yhteensopivat omat parantajat lajitellaan entiteettitunnuksen mukaan determinististen etäisyyksien perusteella. Tallennetut alkuperäiset tilausjonot ovat syväkopioita; omistuksen, kuoleman, varuskunnan, manuaalisen peruutuksen ja muodostelman poistumisen on säilytettävä valvontarajat. Täysin parantuneet yksiköt ovat edelleen oikeutettuja toipumaan loppuun, vaikka natiivi terveys ilmoittaa ne parantumattomiksi.

`mod/gui/options/zz_local_autoexplorer_options.js` lisää yhden luokan ennen kuin alkuperäiset vaihtoehdot jäädytetään. `mod/gui/session/zz_local_recovery.js` synkronoi asetukset verkkokomentojen avulla, lisää tilan ja palautustilan käyttöliittymän ja kääntää täydelliset viestit. Simulaatiokoodi ei saa koskaan lukea paikallisia asetuksia suoraan. Toistotoisto ei lähetä asetuskomentoja.

`mod/simulation/components/zz_local_scout_notifications.js` kyselee lähellä olevia identiteettejä, mutta tarkistaa todellisen näkyvyyden ennen entiteetin metatietojen tarkastelua. Resurssisolut ja ilmoitusrajat ovat sarjoitavissa soittimen tilassa. Discovery on informatiivinen, eikä se voi ohjata piilotilan reititystä. `tests/recovery.test.cjs` kattaa palautuksen, jatkamisen, manuaalisen tärkeysjärjestyksen, validoinnin, serialisoinnin, tilat ja etsinnän yksityisyyden. `tests/recovery-probe.js` tarkistaa todellisen parantajan vetäytymisen, alkuperäisen paranemisen ja automaattisen tilauksen jatkamisen `random/mainland`:ssä eristetyssä profiilissa. Pidä anturit poissa julkaisuarkistoista.

## Treasure kiertoteitä

`mod/simulation/components/zz_local_treasures.js` käyttää uudelleen yhteistä tutkimusajastinta ja alkuperäisiä aarrekokoelmaa. Tilakyselyt palauttavat lähellä olevia aarretunnuksia; nykyisen näkyvyyden tulee edeltää kaikkia kohdekomponenttien lukuja. Natiivikeräilijöiden yhteensopivuus, liikkeen tavoitettavuus, neutraali tai oma omistusoikeus ja tunnettu alue rajoittavat ehdokkaita. Entiteettitunnukset katkaisevat etäisyyssiteet deterministisesti. Ryhmäkohtaiset varaukset estävät omien toimeksiantojen päällekkäisyyden yhdistämättä maa- ja vesiryhmiä.

Treasure-tila ja rajatut uudelleenyritysten määräajat ovat tavallisia sarjoitettavia ryhmäkenttiä. Aseta natiivi pysähdys jonoon keräämisen jälkeen, jotta pelin oletusarvoinen lähellä olevien aarteiden ketjutus ei ohita vahvistettua valintaa. Peruutus ei saa koskaan pysäyttää käsin ohjattua, vierasta, paranevaa tai pakenevaa keräilijää. Vastaavat GUI-asetukset ovat synkronoituja komentoja ja vanhoja asetuksia ilman aarrelippua, pidä keräys käytössä.

`tests/treasures.test.cjs` kattaa valinnan, yksityisyyden, saavutettavuuden, joukkueen koordinoinnin, varaukset, keskeytykset, uudelleenyritykset ja tallennetun tilan. `tests/treasure-probe.js` toimii `scenarios/treasure_islands`:llä eristetyssä profiilissa, tarkastaa kaksi ratsuväkeä ja kaksi partiolaivaa, kerää metallia, kelluvaa lastia ja hylyn, vahvistaa alkuperäiset palkinnot ja vahvistaa tutkimusten jatkamisen. Älä koskaan lähetä antureita.

## Havaittu vaara ja reitin arviointi

`mod/simulation/components/zz_local_scout_risk.js` käärii alkuperäiset kuntomuutokset lukematta hyökkääjäkokonaisuuksia. Vain aktiiviset omistamat tutkimusmatkailijat tallentavat oman vahinkopaikkansa. Pelkät pelaajatietueet käyttävät verkkotunnuskohtaisia ​​32 metrin soluja, simulaation vanhenemisaikoja, 64 tietueen rajaa ja determinististä häätöä. Asetukset ovat vahvistettuja synkronoituja komentoja; vanhat asetukset ilman riskikenttiä saavat dokumentoidut oletusasetukset.

Jaettu etsintäajastin päivittää näkyvät uhkakuvat kerran sekunnissa. Natiivit tilakyselyt kattavat 192 metriä aktiivisten tutkimusmatkailijoiden ympäriltä; todellisen näkyvyyden tulee edeltää kaikkia vihollisen komponenttien lukuja. Vihollisen omistus, terveys, tuetut vahingolliset hyökkäykset, natiivi hyökkäysyhteensopivuus, kantama ja jalanjäljet ​​määrittävät enintään 64 ympyrää verkkotunnusta kohden. Älä kysele piilotettuja hyökkääjän paikkoja tai seuraa hämärtyneitä vihollisia. Riskin tilannekuvien ja muistin on säilyttävä sarjoituksessa.

Puhtaat ympyrä- ja segmenttitestit vahvistavat jokaisen ryhmän jäsenen ehdottaman suoran käytävän. Ulospäin poistuminen on sallittu, kun se on jo ympyrän sisällä; vaaralliset kohteet jäävät ulkopuolelle. Paljastunut ryhmä voi valita tutkitun välipakopaikan ilman rajaa. Estetyt ryhmät säilyttävät automaation ja yrittävät uudelleen kerran sekunnissa. Aarteen valinnassa, aktiivisessa keräämisessä ja uudelleenryhmittelyssä on käytettävä samoja reitin tarkistuksia säilyttäen samalla manuaalinen, parantava ja natiivi väistöprioriteetti. Alkuperäinen polunhaku voi kaartua esteiden ympäri; tämä on reittipisteiden suodatusta eikä korvaavaa polun etsintä.

`tests/risk.test.cjs` kattaa näkyvyysrajat, omistajuuden, hyökkäysyhteensopivuuden, jalanjäljet, reitin ylitykset, pakenemisen, odottamisen, vanhenemisen, tilarajat, sarjoituksen ja aarteen keskeytyksen. `tests/risk-probe.js` toimii `random/mainland`:llä eristetyssä 0 A.D. 0.28.0 -profiilissa. Se käyttää kahta ratsuväkeä ja todellista vihollisen puolustustornia, tarkistaa alkuperäisen havaitsemisen, turvalliset ryhmän kohteet tai odottamisen, vahingoittaa muistia, vanhenemista ja osittaisen manuaalisen peruutuksen. Älä koskaan lähetä antureita.

## Täydentävät reittisopimukset

`mod/simulation/components/zz_local_scout_coordination.js` rakentaa ohimeneviä verkkotunnuskohtaisia ​​reittiasetuksia muiden omistamien ryhmien aktiivisista rajakohteista ja nykyisistä paikoista. Parantuminen, kiertäminen, uudelleenryhmittäminen, aarre, estetty, virheellinen ja ulkomaalainen jäsen ei saa esittää eläviä rajavaatimuksia. Tarkan määränpään varaukset lasketaan erikseen maalle ja vedelle. Päällekkäisiä varauksia ei saa menettää, kun yksi joukkue suunnittelee uudelleen.

Jaettu etsintäajastin ottaa näytteitä todellisista tutkimuspaikoista kerran sekunnissa ryhmäkohtaisiin 48 metrin soluihin. Pelaajan tila sisältää enintään 256 tavallista peittotietuetta, deterministisen vanhenemisen ja häädön sekä seuraavan näyteajan. Säilytä tallennettu tila; vanhat asetukset ilman koordinointikenttiä käyttävät dokumentoituja oletusasetuksia. Koordinoinnin poistaminen käytöstä tyhjentää kattavuuden ja sen näytemääräajan.

Rajasuunnittelija soveltaa koordinointia vasta näkyvyyden, maaston, omistajuuden, esteen ja riskien tarkistusten jälkeen. Reaaliaikainen tavoite- ja reittipaine on vahvempi kuin viimeaikainen peittopaine. Suoria käytäviä verrataan niiden ensimmäisten 32 metrin trimmauksen jälkeen. Asetukset eivät koskaan tee ainoasta turvallisesta ehdokkaasta kelpaamattomia. Pakoreitit ohittavat koordinoinnin. Laske asetukset uudelleen vain uusille kohteille ottamatta käyttöön ylimääräisiä ajastimia tai ohittamatta aktiivista liikettä.

`tests/coordination.test.cjs` kattaa erottamisen, risteyskäytävien, omistajuuden, verkkotunnuksen eristämisen, havaitun kattavuuden, vanhenemisen, serialisoinnin, rajoitetun tilan, keskeytetyt vaatimukset, manuaalisen peruutuksen, rajoitetut vaihtoehdot ja käytöstä poistetut asetukset. `tests/coordination-probe.js` toimii `scenarios/treasure_islands`:llä eristetyssä 0 A.D. 0.28.0 -profiilissa. Se käynnistää kaksi maa- ja kaksi laivastoryhmää, tarkistaa erillisen ryhmän tilan, erilliset kohdealueet, etsintäprosessin, kattavuuden ja manuaalisen vaatimuksen vapauttamisen. Älä koskaan lähetä antureita.

<!-- documentation-tooling:start -->

## Dokumentaatiosuunnittelu

Dokumentaatiovisuaalit ja käännetty READMEs luodaan alueluettelosta, lokalisoidusta kopiosta ja Wiki-sisällöstä. Suorita dokumentaatiogeneraattori näiden lähteiden muokkauksen jälkeen; validointi hylkää vanhentuneen tulosteen. Tarkista kaikki kielet, kun vaihdat kortin tekstiä tai navigointia.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
