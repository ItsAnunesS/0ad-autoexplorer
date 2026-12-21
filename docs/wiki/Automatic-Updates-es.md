<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/header.svg?v=8f5b482ebdf5" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/download.svg?v=49ab0e756b52" width="180" alt="Descargar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/guide.svg?v=f8c337dac8df" width="180" alt="Leer la guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/issues.svg?v=fde6f3a149e5" width="180" alt="Informar un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/contribute.svg?v=8e287dfda8d7" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es.svg" width="34" height="26" alt="Español" title="Español"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

> Traducción automática inicial. Aún es necesaria la revisión por parte de hablantes fluidos.

# Actualizaciones automáticas

El actualizador externo opcional admite **Linux Flatpak** (`com.play0ad.zeroad`) y Python 3. Otras instalaciones pueden utilizar el paquete `.pyromod` manualmente. Instale el mod primero usando [Instalación](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-es).

## Habilitar la integración del iniciador

Descargue `autoexplorer-updater.py` de la [última versión](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) y ejecute:

```sh
python3 autoexplorer-updater.py --install-launcher
```

La entrada normal de escritorio 0 A.D. comprueba las versiones estables antes de iniciar el juego. Los comandos directos `flatpak run` omiten este iniciador. No hay ningún servicio ni tarea programada instalada.

## Comprobaciones y recuperación

El actualizador verifica la versión instalada del juego, la suma de verificación de la versión, las rutas de archivo y los metadatos. Realiza una copia de seguridad del mod anterior antes de la activación y lo restaura si la activación falla. Pospone las actualizaciones mientras se ejecuta una instancia de juego, incluso cuando se inicia un juego durante la descarga. Un inicio sin conexión mantiene el mod instalado y aún inicia el juego.

No instala versiones preliminares, no degrada versiones, no reemplaza una versión de desarrollo ni actualiza el código del actualizador del host automáticamente. HTTPS y la propiedad del repositorio proporcionan el límite de confianza; Las sumas de comprobación detectan descargas dañadas.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Copias de seguridad: `~/.local/share/0ad-autoexplorer/backups/`.

## Actualizar un actualizador anterior

El actualizador v0.2.0 rechaza los paquetes que contienen `l10n/` y conserva el mod actual. Descargue el recurso de actualización actual y ejecute `--install-launcher` nuevamente. El actualizador nunca ejecuta intencionalmente el código de host descargado para reemplazarse a sí mismo.

## Restaurar el lanzador original

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Esto restaura la entrada anterior del escritorio y no desinstala el mod. Consulte [Solución de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-es) para conocer los errores de actualización.
