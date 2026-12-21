<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/header.svg?v=a7d670f84b34" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/download.svg?v=e74f2df87d29" width="180" alt="Descarga"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/guide.svg?v=dedfed507226" width="180" alt="Le a guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/issues.svg?v=e599c07bdb68" width="180" alt="Informar dun problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/contribute.svg?v=e6369b6cbbce" width="180" alt="Contribuír"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ga.svg" width="34" height="26" alt="Galego" title="Galego"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

> Tradución automática inicial. Aínda é necesario a revisión por parte de falantes fluídos.

# Actualizacións automáticas

O actualizador externo opcional admite **Linux Flatpak** (`com.play0ad.zeroad`) e Python 3. Outras instalacións poden usar o paquete `.pyromod` manualmente. Instala o mod primeiro usando [Instalación](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-gl).

## Activa a integración do iniciador

Descarga `autoexplorer-updater.py` da [última versión](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) e executa:

```sh
python3 autoexplorer-updater.py --install-launcher
```

A entrada normal de escritorio 0 A.D. comproba as versións estables antes de comezar o xogo. Os comandos directos `flatpak run` ignoran este iniciador. Non hai ningún servizo nin tarefa programada instalado.

## Comprobacións e recuperación

O actualizador comproba a versión do xogo instalada, a suma de verificación do lanzamento, as rutas de arquivo e os metadatos. Fai unha copia de seguranza do mod antigo antes da activación e restaúrao se falla a activación. Aprázase as actualizacións mentres se executa unha instancia de xogo, incluso cando se inicia un xogo durante a descarga. Un lanzamento sen conexión mantén o mod instalado e aínda inicia o xogo.

Non instala versións previas, baixa versións, non substitúe unha verificación de desenvolvemento nin actualiza o código do actualizador do host automaticamente. HTTPS e a propiedade do repositorio proporcionan o límite de confianza; as sumas de comprobación detectan descargas danadas.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Copias de seguridade: `~/.local/share/0ad-autoexplorer/backups/`.

## Actualiza unha actualización máis antiga

O actualizador v0.2.0 rexeita os paquetes que conteñan `l10n/` e conserva o mod actual. Descarga o activo da actualización actual e executa de novo `--install-launcher`. O actualizador nunca executa intencionadamente o código de host descargado para substituírse.

## Restaura o iniciador orixinal

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Isto restablece a entrada do escritorio anterior e non desinstala o mod. Consulte [Solución de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-gl) para obter erros de actualización.
