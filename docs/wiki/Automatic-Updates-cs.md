<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/header.svg?v=25f76994f641" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/download.svg?v=4eed2a6cafae" width="180" alt="Stáhnout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/guide.svg?v=2b5f4d352587" width="180" alt="Přečtěte si příručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/issues.svg?v=d07e82f07406" width="180" alt="Nahlásit problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/contribute.svg?v=eb58d7974d14" width="180" alt="Přispějte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cz.svg" width="34" height="26" alt="Čeština" title="Čeština"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

> Počáteční automatický překlad. Stále je zapotřebí kontrola plynulými řečníky.

# Automatické aktualizace

Volitelný externí aktualizátor podporuje **Linux Flatpak** (`com.play0ad.zeroad`) a Python 3. Jiné instalace mohou balíček `.pyromod` použít ručně. Nejprve nainstalujte mod pomocí [Instalace](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-cs).

## Povolit integraci spouštěče

Stáhněte si `autoexplorer-updater.py` z [poslední verze](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) a spusťte:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Běžná 0 A.D. desktopová položka kontroluje stabilní vydání před spuštěním hry. Přímé příkazy `flatpak run` tento spouštěč obcházejí. Není nainstalována žádná služba ani naplánovaná úloha.

## Kontroly a obnova

Aktualizátor zkontroluje nainstalovanou verzi hry, kontrolní součet vydání, cesty k archivu a metadata. Před aktivací zálohuje starý mod a v případě selhání aktivace jej obnoví. Odkládá aktualizace, když je spuštěna instance hry, včetně spuštění hry během stahování. Spuštění offline zachová nainstalovaný mod a přesto spustí hru.

Neinstaluje předběžná vydání, neprovádí downgrade verze, nenahrazuje vývojovou pokladnu ani automaticky neaktualizuje kód aktualizace hostitele. HTTPS a vlastnictví úložiště poskytují hranici důvěryhodnosti; kontrolní součty detekují poškozené stahování.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Zálohy: `~/.local/share/0ad-autoexplorer/backups/`.

## Upgradujte starší aktualizátor

Aktualizátor v0.2.0 odmítá balíčky obsahující `l10n/` a zachovává aktuální mod. Stáhněte si aktuální aktivum aktualizačního programu a znovu spusťte `--install-launcher`. Aktualizátor záměrně nikdy nespustí stažený hostitelský kód, aby se nahradil.

## Obnovte původní spouštěč

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Tím se obnoví předchozí položka na ploše a mod se neodinstaluje. Chyby aktualizace viz [Odstraňování problémů](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-cs).
