<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/header.svg?v=40b3b6c05935" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/download.svg?v=0057611fe125" width="180" alt="Stiahnite si"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/guide.svg?v=efbe23cf646a" width="180" alt="Prečítajte si príručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/issues.svg?v=72c38f5d6695" width="180" alt="Nahláste problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/contribute.svg?v=0779f4edcaa8" width="180" alt="Prispejte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/sk.svg" width="34" height="26" alt="Slovenčina" title="Slovenčina"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

> Počiatočný automatický preklad. Stále je potrebná kontrola plynule rečníkom.

# Automatické aktualizácie

Voliteľný externý aktualizátor podporuje **Linux Flatpak** (`com.play0ad.zeroad`) a Python 3. Ostatné inštalácie môžu balík `.pyromod` použiť manuálne. Najprv nainštalujte mod pomocou [Inštalácia](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-sk).

## Povoliť integráciu spúšťača

Stiahnite si `autoexplorer-updater.py` z [najnovšie vydanie](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) a spustite:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Bežná položka 0 A.D. na pracovnej ploche kontroluje stabilné vydania pred spustením hry. Priame príkazy `flatpak run` obchádzajú tento spúšťač. Nie je nainštalovaná žiadna služba ani plánovaná úloha.

## Kontroly a obnovenie

Aktualizátor skontroluje nainštalovanú verziu hry, kontrolný súčet vydania, cesty k archívu a metadáta. Pred aktiváciou zálohuje starý mod a obnoví ho, ak aktivácia zlyhá. Odkladá aktualizácie, keď je spustená inštancia hry, vrátane spustenia hry počas sťahovania. Spustenie offline zachová nainštalovaný mod a stále spustí hru.

Neinštaluje predbežné vydania, neupgraduje verzie, nenahrádza vývojovú pokladňu ani automaticky neaktualizuje kód aktualizácie hostiteľa. HTTPS a vlastníctvo úložiska poskytujú hranicu dôvery; kontrolné súčty zisťujú poškodené stiahnuté súbory.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Zálohy: `~/.local/share/0ad-autoexplorer/backups/`.

## Inovujte starší aktualizátor

Aktualizátor v0.2.0 odmieta balíčky obsahujúce `l10n/` a zachováva aktuálny mod. Stiahnite si aktuálny prostriedok aktualizácie a znova spustite `--install-launcher`. Aktualizátor zámerne nikdy nespustí stiahnutý kód hostiteľa, aby sa nahradil.

## Obnovte pôvodný spúšťač

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Toto obnoví predchádzajúcu položku pracovnej plochy a neodinštaluje mod. Zlyhania aktualizácie nájdete v časti [Riešenie problémov](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-sk).
