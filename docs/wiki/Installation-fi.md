<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/download.svg" width="180" alt="Lataa"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/guide.svg" width="180" alt="Lue opas"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/issues.svg" width="180" alt="Ilmoita ongelmasta"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/contribute.svg" width="180" alt="Osallistu"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fi.svg" width="34" height="26" alt="Suomi" title="Suomi"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Kielet">🌐</a></p>

<!-- presentation:end -->

> Ensimmäinen automaattinen käännös. Sujuvien puhujien arvostelua tarvitaan edelleen.

# Asennus

Käytä **0 A.D. 0.28.0**. Julkaisut kiinnittävät tämän tarkan peliriippuvuuden; Älä muokkaa riippuvuutta ohittaaksesi yhteensopivuustarkistukset.

1. Lataa `.pyromod`-paketti [uusimmasta julkaisusta](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Asenna paketti avaamalla se 0 A.D.:lla.
3. Ota mod managerissa käyttöön **0 A.D. Empires Ascendant** ja sitten **Auto Explorer**.
4. Tallenna asetukset ja käynnistä peli uudelleen.
5. Aloita yksinpeli, valitse ratsuväki ja etsi komento **AUTO**. Etiketti ja työkaluvihje noudattavat pelin kieltä.

## Manuaalinen asennus

Pura paketti käyttäjän modihakemistoon `local-autoscout`. Kansion on sisällettävä `mod.json` suoraan ilman toista sisäkkäistä kansiota.

| Alusta | Tyypillinen hakemisto |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Mukautetut XDG-polut ja kannettavat asennukset voivat vaihdella. Älä kopioi tiedostoja pelin järjestelmäasennukseen. Tallenna ottelu ja sulje peli ennen kuin vaihdat asennetun modin.

Jos haluat poistaa modin käytöstä, poista Auto Explorer-valinta modinhallinnassa ja tallenna ja käynnistä uudelleen. Modilla luodut tallennukset ja toistot tulee avata yhteensopivan version ollessa käytössä.

Seuraavaksi: [Käyttö](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fi) tai [Automaattiset päivitykset](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-fi).
