<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/hero.svg?v=0a335e329357" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/download.svg?v=3bbf873cc18e" width="180" alt="Lataa"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/guide.svg?v=1ed5fdb1978f" width="180" alt="Lue opas"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/issues.svg?v=627aa8abf729" width="180" alt="Ilmoita ongelmasta"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/contribute.svg?v=fbf49d3dfa9d" width="180" alt="Osallistu"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fi.svg" width="34" height="26" alt="Suomi" title="Suomi"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Kielet">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/scout.svg?v=96cdec43c532" width="270" alt="Yksi tiedustelija"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/squad.svg?v=85861d48870f" width="270" alt="Liiku yhdessä"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/control.svg?v=4e5c9aae820d" width="270" alt="Pysyt hallinnassa"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer lisää **0 A.D. 0.28.0**:ssa omistetun ratsuväen ja partiolaivojen automaattisen tutkimisen. Lähetä yksi tiedustelija tai valitse useita tutkittavaksi yhdessä. Tämä itsenäinen yhteisömodi on lisensoitu MIT:n alaisuudessa.

## Aloita tästä

| Dokumentaatio | Tarkoitus |
| --- | --- |
| [Asennus](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-fi) | asenna mod ja ota sen riippuvuudet käyttöön. |
| [Käyttö](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fi) | tutkia yksin, käyttää ryhmiä ja jatkaa manuaalista ohjausta. |
| [Automaattiset päivitykset](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-fi) | valinnainen Linux Flatpak -käynnistysohjelman integrointi. |
| [Vianetsintä](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fi) | puuttuvat komennot, yhteensopimattomat modit ja keskeytetty tutkiminen. |
| [Lokalisointi](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-fi) | pelien käännökset ja käännetyt Wiki-sivut. |
| [Kehitys](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fi) | arkkitehtuuri, testaus, panokset ja julkaisut. |

## Tuettu käyttäytyminen

Vain omistama ratsuväki ja alukset, joilla on sekä `Ship`- että `ScoutShip`-luokat, voivat tutkia. Ratsastaneet kauppiaat, kalastusalukset, kauppa-alukset, muut sota-alukset ja ulkomaiset yksiköt eivät sisälly tähän. Sekavalinnat luovat erilliset maa- ja laivastoryhmät ja jättävät kelpaamattomia yksiköitä olemassa oleviin tehtäviinsä. Manuaaliset komennot peruuttavat tutkimisen vain niiden vastaanottajien osalta.

Maajoukkueet käyttävät pelin suljetun sarakkeen kokoonpanoa. Merivoimien joukot jakavat määränpäät alkuperäisten alusten liikkeen kautta ja odottavat tai ryhmittyvät uudelleen pysyäkseen yhdessä. Partiolaiset seuraavat jo tutkittuja maastorajoja paljastamatta piilotettua tietoa. Laivat kohdistavat veteen vähintään metrin syvyyteen tutkitulla rantamarginaalilla, mukaan lukien saavutettavat meret, joet ja järvet. Alkuperäinen polunhaku käsittelee reittejä ja esteitä; estettyjä kohteita yritetään uudelleen. Omat parannettavat joukot ja kyläläiset voivat automaattisesti vetäytyä lähimmän yhteensopivan oman parantajan luokse 30 % terveydellä ja jatkaa aiempia tehtäviään 85 %:lla. Sekä rajat että ominaisuus ovat konfiguroitavissa. Tutkijat keskeyttävät tutkimisen toipumisen aikana ja liittyvät sitten takaisin joukkoonsa. Kolme reititystilaa, valinnan tila ja näkyvät etsintäilmoitukset auttavat hallitsemaan etsintää. Moninpeli pysyy validoimattomana ja vaatii vastaavat modit.

Automaattinen aarteenkeruu on käytössä aktiivisille tutkimusmatkailijoille. Ryhmän jäsen kerää lähellä olevia näkyviä arkkuja, lastia ja haaksirikkoutuneita aarteita, jotka syntyperäiset liikkeet voivat saavuttaa, ja liittyy sitten uudelleen etsintään. Poista kerääminen käytöstä AutoExplorerin asetuksista. Koristehylkyt ja tavalliset luonnonvaraesiintymät eivät ole aarteita.

Vahinkomuisti ja näkyvä vihollisen riskinarviointi auttavat tutkijoita välttämään vaarallisia alueita ja aarrekiertoteitä. Molemmat ovat määritettävissä AutoExplorerin asetuksissa. Jos turvallista tunnettua määränpäätä ei ole, ryhmä odottaa ja yrittää uudelleen sen sijaan, että lopettaisi tutkimisen.

Täydentävät reitit auttavat erillisiä ryhmiä kattamaan eri alueita. Maa- ja vesijoukot koordinoivat itsenäisesti nykyisiä määränpäitään, reittikäytäviä ja viimeaikaista havaittua liikettä. Koordinointi on oletusarvoisesti käytössä konfiguroitavalla erotus- ja peittomuistilla; kapeita käytäviä ja rajoitettuja turvarajoja voidaan edelleen jakaa.

## Dokumentaatiokielet

Englanti on oletus- ja kanoninen dokumentaatio. Kielenvalitsin tarjoaa samat seitsemän dokumentaatioaihetta Yhdysvaltain englanniksi ja kaikki modin tukemat 27 käännösaluetta, mukaan lukien brittienglanti. Wikiversiot käyttävät `docs/wiki-locales.json`:n alueluetteloa, joka on verrattu todellisiin mod-luetteloihin. Sivut eivät vaihdu automaattisesti GitHubin tai pelin kielen perusteella.

Uudet käännetyt painokset tuotettiin automaattisella käännöksellä, ja ne tarvitsevat sujuvan puhujan tarkistamisen. Kattavuus- ja navigointitarkastukset eivät todista kielellistä tarkkuutta.

[Julkaisut](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Lähdekoodi](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Ilmoita ongelmasta](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
