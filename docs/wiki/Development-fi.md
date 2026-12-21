[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Suomi](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fi) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

> Ensimmäinen automaattinen käännös. Sujuvien puhujien arvostelua tarvitaan edelleen.

# Kehitys

Käytä Node.js 24 ja Python 3. Valitse Docker toistettavia paikallisia tarkastuksia varten. Modilla ei ole npm-ajonaikaisia ​​riippuvuuksia; julkaisutyökalut ovat kiinnitettyjä kehitysriippuvuuksia.

## Arkkitehtuuri

| Polku | Vastuu |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Komentojen näkyvyys, ratsuväen valinta ja paikalliset työkaluvinkit |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministinen reititys, ryhmät, peruutus ja luotetun graafisen käyttöliittymän tilakyselyt |
| `mod/l10n/` | Alkuperäiset gettext-luettelot ja -malli |
| `updater/` | Valinnainen ulkoinen Flatpak-kantorakettipäivitys |
| `tests/` | Yksikkö-, pakkaus-, päivitys-, lokalisointi- ja Wiki-tarkistukset; kertakäyttöiset moottorin anturit |
| `docs/wiki/` | Arvostellut Wiki-sivujen lähteet, mukaan lukien kaikki tuetut kieliversiot |

Käytä uudelleen alkuperäisiä liike- ja muodostussovellusliittymiä. Pidä reititys deterministisenä, tila serialoitavissa ja käsittely rajoitettuna. Älä tarkasta piilotettua maastoa, anna komentoja vieraille yksiköille tai käytä ladattua isäntäkoodin suorittamista.

## Pakolliset tarkistukset

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simulaatiomuutokset vaativat myös todellisen 0 A.D. 0.28.0-testin, kun se on saatavilla. Kertakäyttöisiä antureita ei saa lähettää. Suorita lokalisointiselvityksiä, kun muutat alkuperäistä lokalisoinnin integraatiota. Kirjaa ylös, mikä meni läpi ja mikä ei.

## Jokainen koodin muutos

Lisää merkityksellisiä automaattisia testejä muuttuneelle toiminnalle tai sopimukselle, mukaan lukien korjausten regressiokattavuus. Päivitä voimassa oleva dokumentaatio ja asiaankuuluvat englanninkieliset Wiki-sivut samassa muutoksessa. Päivitä myös heidän käännetyt vastineensa kaikilla tuetuilla kielillä. Tämä vaatimus koskee myös sisäisiä muutoksia: dokumentoi asiaankuuluvat sopimukset, rajoitukset tai todentamismenettelyt. Kooditarkistuksen tulee sisältää testejä, olemassa olevaa dokumentaatiota ja Wikipäivityksiä. Wikin alueluettelon on vastattava peliluetteloita; testeissä tarkistetaan myös tekniset esimerkit ja kielinavigointi.

Päätietovarasto tallentaa Wiki-lähteet tarkastettavaksi. Kun vakaat muutokset saavuttavat `master`, ylläpitäjä julkaisee nämä sivut Wikin erilliseen Git-tietovarastoon ja tarkistaa elävät sivut. Älä käsittele vain lähteitä sisältäviä muokkauksia valmiina Wiki-julkaisuna. Julkaisumenettely on julkaisussa [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Julkaisuja

`master` on vakaa ja `dev` on integraatio. Pysy nykyisessä haaratoimistossasi, ellei sivukonttorin muutoksille ole lupaa. Käytä perinteisiä sitoumuksia. Onnistunut CI `master`:ssä käyttää release-itiä version määrittämiseen, metatietojen ja muutoslokin päivittämiseen, tunnisteen luomiseen ja resurssien julkaisemiseen. Älä kosketa julkaisuversioita tai -tageja manuaalisesti. Vain dokumentaatiota koskevat sitoumukset eivät vaadi pelin julkaisua.

Katso [arkiston ohjeet](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) ja [sisältöohjeet](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
