[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | [Català](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ca) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates)

> Traducció automàtica inicial. Encara es necessita una revisió per part de parlants fluids.

# Actualitzacions automàtiques

L'actualitzador extern opcional admet **Linux Flatpak** (`com.play0ad.zeroad`) i Python 3. Altres instal·lacions poden utilitzar el paquet `.pyromod` manualment. Instal·leu primer el mod mitjançant [Instal·lació](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ca).

## Activa la integració del llançador

Baixeu `autoexplorer-updater.py` de la [última versió](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) i executeu:

```sh
python3 autoexplorer-updater.py --install-launcher
```

L'entrada normal d'escriptori 0 A.D. comprova les versions estables abans d'iniciar el joc. Les ordres directes `flatpak run` obvien aquest llançador. No hi ha instal·lat cap servei ni tasca programada.

## Comprovacions i recuperació

L'actualitzador comprova la versió del joc instal·lada, la suma de comprovació del llançament, els camins d'arxiu i les metadades. Fa una còpia de seguretat del mod antic abans de l'activació i el restaura si l'activació falla. Posposa les actualitzacions mentre s'executa una instància de joc, inclòs quan s'inicia un joc durant la descàrrega. Un llançament fora de línia manté el mod instal·lat i encara inicia el joc.

No instal·la versions prèvies, no redueix les versions, no substitueix una comprovació de desenvolupament ni actualitza automàticament el codi d'actualització de l'amfitrió. HTTPS i la propietat del dipòsit proporcionen el límit de confiança; els checksums detecten descàrregues danyades.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Còpies de seguretat: `~/.local/share/0ad-autoexplorer/backups/`.

## Actualitza un actualitzador més antic

L'actualitzador v0.2.0 rebutja els paquets que contenen `l10n/` i conserva el mod actual. Baixeu l'actiu actual de l'actualització i torneu a executar `--install-launcher`. L'actualitzador mai executa intencionadament el codi amfitrió descarregat per substituir-se.

## Restaura el llançador original

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Això restaura l'entrada de l'escriptori anterior i no desinstal·la el mod. Vegeu [Resolució de problemes](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ca) per a errors d'actualització.
