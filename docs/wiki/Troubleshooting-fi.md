[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting) | [Suomi](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fi) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting)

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
