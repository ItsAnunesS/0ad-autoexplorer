<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/header.svg?v=169b2e0ba448" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/download.svg?v=3bbf873cc18e" width="180" alt="Lataa"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/guide.svg?v=1ed5fdb1978f" width="180" alt="Lue opas"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/issues.svg?v=627aa8abf729" width="180" alt="Ilmoita ongelmasta"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/contribute.svg?v=fbf49d3dfa9d" width="180" alt="Osallistu"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fi.svg" width="34" height="26" alt="Suomi" title="Suomi"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Kielet">🌐</a></p>

<!-- presentation:end -->

# Vianetsintä

## AUTO-painike puuttuu

Tarkista, että Auto Explorer on käytössä peruspelin jälkeen, käynnistä uudelleen ja valitse omistama ratsuväki tai partiolaiva. Muut alukset, ratsumiehet ja muut kuin ratsuväen maayksiköt eivät sisälly tähän. Sekavalinnat näyttävät komennon, kun kelvollisia partiolaisia ​​on paikalla. Merkki voidaan kääntää pelikielellesi.

## Yhteensopimaton tai puuttuu mod

Käytä 0 A.D. 0.28.0. Ota peruspeli ja Auto Explorer käyttöön yhdessä. Varmista manuaalisessa asennuksessa, että `local-autoscout/mod.json` on olemassa suoraan käyttäjän modihakemistossa. Lataa vastaava julkaisu sen riippuvuuden metatietojen muuttamisen sijaan.

## Scout pysähtyy tai pysähtyy

Ryhmä voi odottaa uudelleenryhmittymistä, estettyä jäsentä tai reittiä. Manuaalinen tilaus peruuttaa vastaanottajiensa tutkimisen. Täysi tutkiminen tai saatavilla olevien kohteiden puute voi pysäyttää sen. Ratsuväki ei voi ylittää vettä. Scout-alukset tarvitsevat riittävän syvää vettä, jossa on tutkittu marginaali lähellä kohteitaan, eivätkä ne voi ylittää maata irrotettujen merien tai järvien välillä. Laivastoryhmä voi myös odottaa hitaampaa jäsentä. Katso [Käyttö](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fi) odotetusta käytöstä.

Jos etsintä pysähtyy toistuvasti huolimatta käytettävissä olevasta tutkimattomasta maasta ja ilman manuaalisia komentoja, ilmoita kartta-, peli- ja modiversiot, valitut yksiköt, lisääntymisvaiheet ja asiaankuuluvat lokit. Älä oleta, että jokaisella pysäkillä on sama syy.

## Updater ohittaa julkaisun

Sulje peli tallennuksen jälkeen ja suorita sitten `--check` tai `--update`. Tarkista liitettävyys ja pelien yhteensopivuus. V0.2.0-isäntäpäivitysohjelma on asennettava manuaalisesti uudelleen, ennen kuin se voi hyväksyä käännösluetteloita. Epäonnistuneet päivitykset säilyttävät asennetun modin. Katso [Automaattiset päivitykset](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-fi).

## Hiiren sijainti- tai grafiikkaongelmat

Tämä modi ei määritä näytön skaalausta, ikkunatilaa, ohjaimia tai GPU-valintaa. Nämä ongelmat vaativat erillisen peli- ja työpöytädiagnoosin. Ilmoita alustasta, peliversiosta, näyttötilasta, resoluutiosta, skaalauksesta ja siitä, esiintyykö ongelma myös silloin, kun Auto Explorer on poistettu käytöstä. Älä vaihda grafiikka-asetuksia modin vianmäärityksen pikakuvakkeeksi.

## Lokit ja tuki

Tavallisessa Linux Flatpak -profiilissa lokit ovat yleensä alla `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Mukautetut polut voivat vaihdella. Tarkista lokit ennen niiden jakamista ja poista henkilötiedot. Käytä [ongelmamallit](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) toistettavia raportteja varten.

## Haavoittunut yksikkö ei peräänny tai jatka toimintaansa

Tarkista AutoExplorerin asetukset, terveyskynnykset ja voiko oma parantaja parantaa kyseisen yksikön. Manuaaliset komennot estävät vetäytymisen kymmeneksi sekunniksi. Toipuminen ei ala ilman yhteensopivaa parantajaa. Se käyttää alkuperäistä juoksua ja polunhakua, joten tavoittamaton tai kiireinen parantaja voi viivyttää paranemista. Jos kaikki parantajat katoavat toipumisen aikana, yksikkö odottaa; antaa käskyn ottaa hallinta välittömästi. Tallennettua työtä jatketaan vasta määritetyn palautusrajan jälkeen. Palautuksen poistaminen käytöstä jatkaa tallennettuja tehtäviä.

## Liikaa ilmoituksia tai odottamattomia tutkimusreittejä

Poista etsintäilmoitukset käytöstä tai valitse jokin muu oletustila AutoExplorerin asetuksista. Mode-komento muuttaa aktiivisen ryhmän yhdessä; sen työkaluvihje näyttää nykyiset asetukset. Pitkän matkan reititys suosii kauempana tunnettuja rajoja, eikä se voi ylittää kiellettyä maastoa tai paljastaa piilotettua tietoa.

## Arkkua tai hylkyä ei kerätä

Ota automaattinen aarrekeräys käyttöön AutoExplorerin asetuksissa ja aktivoi tutkiminen. Vain todelliset alkuperäiset aarteet kelpaavat; koristehaaksirikkoa tai tavallista luonnonvaravarastoa ei voida kerätä tällä tavalla. Kohteen on oltava tällä hetkellä näkyvissä, neutraali tai omistettu, hakusäteellä, vihollisen alueen ulkopuolella ja kyseisen tutkimusmatkailijan alkuperäisen liikeluokan tavoitettavissa. Veden poikki kulkeva arkku tarvitsee tavoitettavissa olevan merivoimien keräilijän; ratsuväki ei voi ylittää merta.

Terveyttä toipuva tai vaaraa välttävä yksikkö ei kerää. Toinen oma joukkue voi jo varata kohteen. Pysähtyneiden polkujen aikakatkaisu ja odota kuusikymmentä sekuntia ennen kuin yrität uudelleen. Kilpaileva pelaaja voi kerätä saman aarteen ensin; natiivi palkkioiden käsittely estää päällekkäiset palkinnot.

## Tutkijat odottavat turvallisempaa reittiä

Tarkista, onko lähellä näkyviä aseellisia vihollisia tai äskettäisiä tutkimusmatkailijoiden vaurioita. Ryhmä pysyy käytössä odottaessaan ja yrittää uudelleen, kun uhka liikkuu, piiloutuu tai muistettu alue vanhenee. Arkku voidaan saavuttaa, mutta se voidaan hylätä, koska sen reitti ylittää vaaran. Natiivit manuaaliset komennot ottavat aina hallinnan välittömästi.

AutoExplorerin asetukset poistavat itsenäisesti vauriomuistin ja näkyvän vihollisen välttämisen käytöstä. Muistin oletusarvo on 120 sekuntia ja 48 metriä; näkyvät viholliset saavat 24 metrin marginaalin asealueen ulkopuolelle sekä jalanjäljen etäisyyden. Pienennä näitä arvoja kapeiden kanavien kohdalla, jos haluat. Muistin poistaminen käytöstä tyhjentää sen tietueet. Toipuminen parantajaksi on etusijalla, eikä sitä ohjata uudelleen näiden etsintävartioiden avulla.

## Joukkueet jakavat edelleen reitin tai alueen

Luo erilliset tutkimusaktivoinnit; yhdessä aktivoidut yksiköt kuuluvat samaan joukkueeseen liikealueittain. Maa- ja vesijoukot koordinoivat erikseen. Lisää haluttua erotus- tai peittomuistia AutoExplorerin asetuksissa, jos haluat vahvemman alueen erottelun.

Ominaisuus suosii toisiaan täydentäviä kohteita ja käytäviä varaamatta yksinomaista aluetta. Kapeat käytävät, rajoitetut turvalliset rajat, alkuperäiset polut ja turvaväylät voivat silti mennä päällekkäin. Liikkuva joukkue ottaa käyttöön päivitetyt asetukset seuraavassa määränpäävalintassaan. Keskeytetyt ryhmät vapauttavat live-vaatimuksia, kun taas jo havaitut paikat säilyvät peittomuistissa vanhenemiseen asti. Täydentävien reittien poistaminen käytöstä tyhjentää muistin ja palauttaa aiemmat reititysasetukset.
