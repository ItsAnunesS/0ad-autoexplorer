[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | [Slovenčina](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-sk) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates)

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
