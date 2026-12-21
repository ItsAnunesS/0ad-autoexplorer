<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/header.svg?v=169b2e0ba448" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/download.svg?v=3bbf873cc18e" width="180" alt="Lataa"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/guide.svg?v=1ed5fdb1978f" width="180" alt="Lue opas"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/issues.svg?v=627aa8abf729" width="180" alt="Ilmoita ongelmasta"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/contribute.svg?v=fbf49d3dfa9d" width="180" alt="Osallistu"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fi.svg" width="34" height="26" alt="Suomi" title="Suomi"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Kielet">🌐</a></p>

<!-- presentation:end -->

> Ensimmäinen automaattinen käännös. Sujuvien puhujien arvostelua tarvitaan edelleen.

# Lokalisointi

## Pelissä

Ajonaikaisen komennon teksti käyttää `translateWithContext("Auto Explorer", "Complete English message")`. Peli valitsee aktiivisen kielen ja toimittaa englanninkielisen varavaihtoehdon. Yksittäiset, ryhmä- ja pysäytystoiminnot ovat erillisiä täydellisiä viestejä; käännettyjä fragmentteja ei saa yhdistää kieliopillisten lauseiden muodostamiseksi.

`mod/l10n/` sisältää luettelot kaikille 27 käännösalueelle, jotka toimitetaan tuettuun 0 A.D. 0.28.0-koontiversioon. Yhdysvaltain englanti on lähde. Alkukäännökset tarvitsevat sujuvan puhujan tarkistamisen. Modin nimi ja metatiedot pysyvät englanninkielisinä, koska modin valitsin näyttää metatiedot sanatarkasti. Isäntäpäivityksen CLI-lähtö pysyy myös englanninkielisenä.

Lähdeviestien muuttamisen jälkeen:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Päivitä jokainen kohdekielinen PO-tiedosto ennen vahvistusta. Tarkistukset hylkäävät vanhentuneet mallit, puuttuvat tai vanhentuneet viestit, tyhjät käännökset, kaksoismerkinnät ja sumeat merkinnät. `msgfmt --check` tarjoaa ylimääräisen gettext-syntaksin tarkistuksen, kun se on saatavilla. Alkuperäinen GUI-anturi tarkistaa sanaston todellisen latauksen ja palautuksen; se ei osoita kielellistä laatua.

## Wikissä

Englanninkielisillä sivuilla käytetään liitteitä sisältämättömiä nimiä, ja aloituskohtana on `Home`. Kaikilla muilla tuetuilla kieliasetuksilla on täydellinen joukko sivuja, joissa on maa-asetusliite, esimerkiksi `Installation-pt-BR` ja `Installation-ja`. Wiki kattaa amerikkalaisen englannin ja kaikki kielialueet, ja sen tilausluettelo on `mod/l10n/`-kielellä, mukaan lukien brittienglanti. `docs/wiki-locales.json` tallentaa äidinkieliset nimet ja vakaat sivuliitteet. Jaettu sivupalkki esittelee ensin englanninkieliset aiheet ja sen jälkeen kielen aloituskohdat.

Jokaisella sisältösivulla on linkki sen englanninkieliseen painokseen ja aiheen kielenvalitsimeen Kielet-sivulla. Valitsin linkittää suoraan samaan aiheeseen kaikilla kielillä. GitHub isännöi erillisiä sivuja; tämä projekti tarjoaa nimenomaisen navigoinnin automaattisen aluetunnistuksen sijaan. Wikikäännökset säilytetään Markdown-muodossa riippumatta pelin PO-viestin tekstistä, kun taas tuettujen kieliasetusten on vastattava toisiaan.

Kun lisäät mod-kieltä, päivitä Wikin kieliasetusluettelo, käännä kaikki seitsemän dokumentaation aihetta ja päivitä sivun navigointi, kielen valitsin ja sivupalkki. Wiki-testeissä verrataan kattavuutta todellisiin mod-luetteloihin, vahvistetaan kohteet ja tekniset esimerkit sekä hylätään puuttuvat kieliversiot. Kun vaihdat sivua, päivitä jokainen olemassa oleva käännös ennen julkaisua. Alkuperäiset automaattiset käännökset tarvitsevat sujuvan puhujan tarkastelun. automaattiset tarkastukset varmistavat rakenteen ja kattavuuden, eivät merkityksen tai terminologian.

Lähde- ja julkaisuohjeet: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Palautus, tilat ja löydöt

Alkuperäisten asetusten luokka, tutkimisen tila, tilatunnisteet, palautuksen tila ja etsintäilmoitukset käyttävät samoja kontekstuaalisia luetteloita kuin tutkimuskomento. Säilytä nimetyt koordinaattipaikkamerkit tarkasti, kun käännät ilmoituksia. Konfigurointiavaimet, verkkokomentotunnisteet ja simuloinnin tilakoodit pysyvät englanninkielisinä; ne eivät ole käyttäjälle suunnattuja tarroja.
