<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/header.svg?v=097ce6afd6d9" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/download.svg?v=31e30a4113a9" width="180" alt="Deskargatu"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/guide.svg?v=f227778f7f18" width="180" alt="Irakurri gida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/issues.svg?v=89819d315e9d" width="180" alt="Eman arazo bat"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/eu/contribute.svg?v=06adfcb70436" width="180" alt="Egin ekarpena"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-eu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-pv.svg" width="34" height="26" alt="Euskara" title="Euskara"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Hizkuntzak">🌐</a></p>

<!-- presentation:end -->

> Hasierako itzulpen automatikoa. Hiztun trebeen berrikuspena behar da oraindik.

# Eguneratze automatikoak

Aukerako kanpoko eguneratzaileak **Linux Flatpak** (`com.play0ad.zeroad`) eta Python 3 onartzen ditu. Beste instalazio batzuek `.pyromod` paketea eskuz erabil dezakete. Instalatu mod lehenik [Instalazioa](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-eu) erabiliz.

## Gaitu abiarazlearen integrazioa

Deskargatu `autoexplorer-updater.py` [azken bertsiotik](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) eta exekutatu:

```sh
python3 autoexplorer-updater.py --install-launcher
```

0 A.D. mahaigaineko sarrera arruntak bertsio egonkorrak egiaztatzen ditu jokoa hasi aurretik. Zuzeneko `flatpak run` komandoek abiarazle hau saihesten dute. Ez dago zerbitzurik edo programatutako zereginik instalatuta.

## Egiaztapenak eta berreskurapena

Eguneratzaileak instalatutako jokoaren bertsioa, kaleratzeko checksum, artxibo-bideak eta metadatuak egiaztatzen ditu. Aktibatu aurretik mod zaharraren babeskopia egiten du eta aktibazioa huts egiten badu leheneratzen du. Eguneratzeak atzeratzen ditu joko-instantzia bat exekutatzen ari den bitartean, deskargatzean joko bat hasten denean barne. Lineaz kanpoko abiarazte batek instalatutako mod mantentzen du eta oraindik jokoa hasten du.

Ez du aurre-argitalpenak instalatzen, bertsioak beherantz, garapen-kontrola ordezkatzen edo ostalariaren eguneratze-kodea automatikoki eguneratzen. HTTPS eta biltegiaren jabetzak konfiantza-muga ematen dute; checksumek kaltetutako deskargak hautematen dituzte.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Babeskopia: `~/.local/share/0ad-autoexplorer/backups/`.

## Berritu eguneratzaile zaharrago bat

v0.2.0 eguneratzaileak `l10n/` duten paketeak baztertzen ditu eta uneko mod-a gordetzen du. Deskargatu uneko eguneratzailearen aktiboa eta exekutatu `--install-launcher` berriro. Eguneratzaileak nahita ez du inoiz deskargatutako ostalari-koderik exekutatzen bere burua ordezkatzeko.

## Berrezarri jatorrizko abiarazlea

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Honek aurreko mahaigaineko sarrera berrezartzen du eta ez du mod-a desinstalatzen. Ikusi [Arazoak konpontzea](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-eu) eguneratze-hutsak ikusteko.
