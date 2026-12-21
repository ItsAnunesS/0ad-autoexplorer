<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/header.svg?v=169b2e0ba448" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/download.svg?v=3bbf873cc18e" width="180" alt="Lataa"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/guide.svg?v=1ed5fdb1978f" width="180" alt="Lue opas"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/issues.svg?v=627aa8abf729" width="180" alt="Ilmoita ongelmasta"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/contribute.svg?v=fbf49d3dfa9d" width="180" alt="Osallistu"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fi.svg" width="34" height="26" alt="Suomi" title="Suomi"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Kielet">🌐</a></p>

<!-- presentation:end -->

> Ensimmäinen automaattinen käännös. Sujuvien puhujien arvostelua tarvitaan edelleen.

# Automaattiset päivitykset

Valinnainen ulkoinen päivityslaite tukee **Linux Flatpak** (`com.play0ad.zeroad`) ja Python 3. Muut asennukset voivat käyttää `.pyromod`-pakettia manuaalisesti. Asenna modi ensin [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-fi)-toiminnolla.

## Ota käynnistysohjelman integrointi käyttöön

Lataa `autoexplorer-updater.py` [uusimmasta julkaisusta](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) ja suorita:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Tavallinen 0 A.D.-työpöytämerkintä tarkistaa vakaat julkaisut ennen pelin aloittamista. Suorat `flatpak run`-komennot ohittavat tämän kantoraketin. Palvelua tai ajoitettua tehtävää ei ole asennettu.

## Tarkistukset ja palautus

Päivitysohjelma tarkistaa asennetun peliversion, julkaisun tarkistussumman, arkistointipolut ja metatiedot. Se varmuuskopioi vanhan modin ennen aktivointia ja palauttaa sen, jos aktivointi epäonnistuu. Se lykkää päivitykset peliinstanssin ollessa käynnissä, mukaan lukien pelin alkaessa latauksen aikana. Offline-käynnistys säilyttää asennetun modin ja aloittaa pelin silti.

Se ei asenna esijulkaisuja, alentaa versioita, korvaa kehitystarkistusta tai päivitä isännän päivityskoodia automaattisesti. HTTPS ja arkiston omistus muodostavat luottamusrajan; tarkistussummat havaitsevat vahingoittuneet lataukset.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Varmuuskopiot: `~/.local/share/0ad-autoexplorer/backups/`.

## Päivitä vanhempi päivitysohjelma

V0.2.0-päivitysohjelma hylkää paketit, jotka sisältävät `l10n/`:n ja säilyttää nykyisen modin. Lataa nykyinen päivitysresurssi ja suorita `--install-launcher` uudelleen. Päivitysohjelma ei tarkoituksella koskaan suorita ladattua isäntäkoodia korvatakseen itsensä.

## Palauta alkuperäinen käynnistysohjelma

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Tämä palauttaa edellisen työpöydän merkinnän eikä poista modin asennusta. Katso [Troubleshooting](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fi) päivitysvirheistä.
