[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | [Euskara](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-eu) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates)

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
