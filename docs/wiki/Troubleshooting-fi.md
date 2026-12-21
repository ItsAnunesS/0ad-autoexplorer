<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/download.svg" width="180" alt="Lataa"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/guide.svg" width="180" alt="Lue opas"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/issues.svg" width="180" alt="Ilmoita ongelmasta"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/contribute.svg" width="180" alt="Osallistu"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fi.svg" width="34" height="26" alt="Suomi" title="Suomi"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Kielet">🌐</a></p>

<!-- presentation:end -->

> Ensimmäinen automaattinen käännös. Sujuvien puhujien arvostelua tarvitaan edelleen.

# Vianetsintä

## AUTO-painike puuttuu

Tarkista, että Auto Explorer on käytössä peruspelin jälkeen, käynnistä uudelleen ja valitse omistama ratsuväki. Ratsukauppiaat ja ei-ratsuväki eivät sisälly. Sekavalinnat näyttävät komennon, kun kelvollinen ratsuväki on läsnä. Merkki voidaan kääntää pelikielellesi.

## Yhteensopimaton tai puuttuu mod

Käytä 0 A.D. 0.28.0. Ota peruspeli ja Auto Explorer käyttöön yhdessä. Varmista manuaalisessa asennuksessa, että `local-autoscout/mod.json` on olemassa suoraan käyttäjän modihakemistossa. Lataa vastaava julkaisu sen riippuvuuden metatietojen muuttamisen sijaan.

## Scout pysähtyy tai pysähtyy

Ryhmä voi odottaa uudelleenryhmittymistä, estettyä jäsentä tai reittiä. Manuaalinen tilaus peruuttaa vastaanottajiensa tutkimisen. Täysi tutkiminen tai saatavilla olevien kohteiden puute voi pysäyttää sen. Vettä ja eristyneitä alueita ei kuljeta. Katso [Käyttö](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fi) odotetusta käytöstä.

Jos etsintä pysähtyy toistuvasti huolimatta käytettävissä olevasta tutkimattomasta maasta ja ilman manuaalisia komentoja, ilmoita kartta-, peli- ja modiversiot, valitut yksiköt, lisääntymisvaiheet ja asiaankuuluvat lokit. Älä oleta, että jokaisella pysäkillä on sama syy.

## Updater ohittaa julkaisun

Sulje peli tallennuksen jälkeen ja suorita sitten `--check` tai `--update`. Tarkista liitettävyys ja pelien yhteensopivuus. V0.2.0-isäntäpäivitysohjelma on asennettava manuaalisesti uudelleen, ennen kuin se voi hyväksyä käännösluetteloita. Epäonnistuneet päivitykset säilyttävät asennetun modin. Katso [Automaattiset päivitykset](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-fi).

## Hiiren sijainti- tai grafiikkaongelmat

Tämä modi ei määritä näytön skaalausta, ikkunatilaa, ohjaimia tai GPU-valintaa. Nämä ongelmat vaativat erillisen peli- ja työpöytädiagnoosin. Ilmoita alustasta, peliversiosta, näyttötilasta, resoluutiosta, skaalauksesta ja siitä, ilmeneekö ongelma myös silloin, kun Auto Explorer on poistettu käytöstä. Älä vaihda grafiikka-asetuksia modin vianmäärityksen pikakuvakkeeksi.

## Lokit ja tuki

Normaalissa Linux Flatpak -profiilissa tukit ovat yleensä `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`:n alla. Mukautetut polut voivat vaihdella. Tarkista lokit ennen niiden jakamista ja poista henkilötiedot. Käytä [ongelmamallit](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) toistettavia raportteja varten.
