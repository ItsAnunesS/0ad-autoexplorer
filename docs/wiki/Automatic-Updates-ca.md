<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/header.svg?v=41291a81a72c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/download.svg?v=e831eae00f8c" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/guide.svg?v=2bee14cbb124" width="180" alt="Llegiu la guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/issues.svg?v=c5c685eb0bcf" width="180" alt="Informa d&#x27;un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/contribute.svg?v=452924283511" width="180" alt="Contribueix"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ct.svg" width="34" height="26" alt="Català" title="Català"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Idiomes">🌐</a></p>

<!-- presentation:end -->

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
