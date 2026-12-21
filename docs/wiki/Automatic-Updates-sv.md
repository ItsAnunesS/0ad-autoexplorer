<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/header.svg?v=6aec27a2baf9" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/download.svg?v=9ad5b48a76b1" width="180" alt="Ladda ner"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/guide.svg?v=fa7784eedbcb" width="180" alt="Läs guiden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/issues.svg?v=4f8d63a188c4" width="180" alt="Rapportera ett problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/contribute.svg?v=abccaccf0789" width="180" alt="Bidra"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/se.svg" width="34" height="26" alt="Svenska" title="Svenska"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Språk">🌐</a></p>

<!-- presentation:end -->

> Initial automatisk översättning. Granskning av flytande talare behövs fortfarande.

# Automatiska uppdateringar

Den valfria externa uppdateringen stöder **Linux Flatpak** (`com.play0ad.zeroad`) och Python 3. Andra installationer kan använda `.pyromod`-paketet manuellt. Installera moden först med [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-sv).

## Aktivera launcher integration

Ladda ner `autoexplorer-updater.py` från den [senaste utgåvan](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) och kör:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Den vanliga 0 A.D.-skrivbordsposten kontrollerar stabila utgåvor innan spelet startas. Direkta `flatpak run`-kommandon förbigår denna startprogram. Ingen tjänst eller schemalagd uppgift är installerad.

## Kontroller och återhämtning

Uppdateraren kontrollerar den installerade spelversionen, släppkontrollsumman, arkivsökvägar och metadata. Den säkerhetskopierar den gamla modden före aktivering och återställer den om aktiveringen misslyckas. Det skjuter upp uppdateringar medan en spelinstans körs, inklusive när ett spel startar under nedladdning. En offlinelansering behåller den installerade moden och startar fortfarande spelet.

Den installerar inte förutgåvor, nedgraderar versioner, ersätter inte en utvecklingsutcheckning eller uppdaterar värduppdateringskoden automatiskt. HTTPS och förvarsägande ger förtroendegränsen; kontrollsummor upptäcker skadade nedladdningar.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Säkerhetskopiering: `~/.local/share/0ad-autoexplorer/backups/`.

## Uppgradera en äldre uppdaterar

Uppdateraren v0.2.0 avvisar paket som innehåller `l10n/` och bevarar den aktuella moden. Ladda ner den aktuella uppdateringstillgången och kör `--install-launcher` igen. Uppdateraren kör avsiktligt aldrig nedladdad värdkod för att ersätta sig själv.

## Återställ den ursprungliga startprogrammet

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Detta återställer den tidigare skrivbordsposten och avinstallerar inte moden. Se [Felsökning](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-sv) för uppdateringsfel.
