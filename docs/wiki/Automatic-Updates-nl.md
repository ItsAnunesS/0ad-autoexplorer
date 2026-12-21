[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | [Nederlands](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-nl) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates)

> Initiële automatische vertaling. Beoordeling door vloeiende sprekers is nog steeds nodig.

# Automatische updates

De optionele externe updater ondersteunt **Linux Flatpak** (`com.play0ad.zeroad`) en Python 3. Andere installaties kunnen het `.pyromod`-pakket handmatig gebruiken. Installeer de mod eerst met [Installatie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-nl).

## Schakel launcher-integratie in

Download `autoexplorer-updater.py` van de [laatste release](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) en voer het volgende uit:

```sh
python3 autoexplorer-updater.py --install-launcher
```

De reguliere 0 A.D.-desktopinvoer controleert stabiele releases voordat het spel wordt gestart. Directe `flatpak run`-opdrachten omzeilen dit opstartprogramma. Er is geen service of geplande taak geïnstalleerd.

## Controles en herstel

De updater controleert de geïnstalleerde gameversie, release-checksum, archiefpaden en metadata. Het maakt een back-up van de oude mod vóór activering en herstelt deze als de activering mislukt. Het stelt updates uit terwijl een game-instantie actief is, ook wanneer een game start tijdens het downloaden. Bij een offline lancering blijft de geïnstalleerde mod behouden en wordt het spel nog steeds gestart.

Er worden geen prereleases geïnstalleerd, versies gedowngrade, een ontwikkelingscheckout vervangen of de hostupdatercode automatisch bijgewerkt. HTTPS en het eigendom van de repository vormen de vertrouwensgrens; checksums detecteren beschadigde downloads.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Back-ups: `~/.local/share/0ad-autoexplorer/backups/`.

## Upgrade een oudere updater

De v0.2.0-updater weigert pakketten die `l10n/` bevatten en behoudt de huidige mod. Download het huidige updateprogramma en voer `--install-launcher` opnieuw uit. De updater voert opzettelijk nooit gedownloade hostcode uit om zichzelf te vervangen.

## Herstel het originele opstartprogramma

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Hiermee wordt het vorige bureaubladitem hersteld en wordt de mod niet verwijderd. Zie [Problemen oplossen](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-nl) voor updatefouten.
