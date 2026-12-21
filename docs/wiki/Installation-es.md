<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/header.svg?v=8f5b482ebdf5" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/download.svg?v=49ab0e756b52" width="180" alt="Descargar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/guide.svg?v=f8c337dac8df" width="180" alt="Leer la guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/issues.svg?v=fde6f3a149e5" width="180" alt="Informar un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/contribute.svg?v=8e287dfda8d7" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es.svg" width="34" height="26" alt="Español" title="Español"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Instalación

Utilice **0 A.D. 0.28.0**. Los lanzamientos fijan esta dependencia exacta del juego; no edite la dependencia para evitar las comprobaciones de compatibilidad.

1. Descargue el paquete `.pyromod` de la [última versión](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Ábralo con 0 A.D. para instalar el paquete.
3. En el administrador de modificaciones, habilite **0 A.D. Empires Ascendente** y luego **Auto Explorer**.
4. Guarda la configuración y reinicia el juego.
5. Comienza una partida para un jugador, selecciona la caballería de tu propiedad o un barco explorador y busca el comando **AUTO**. La etiqueta y la información sobre herramientas siguen el idioma del juego.

Los barcos exploradores están disponibles en el muelle en la fase de aldea; sus nombres específicos dependen de la civilización. Otras clases de barcos no reciben exploración automática.

## Instalación manual

Extraiga el paquete en `local-autoscout` en el directorio de modificaciones de su usuario. Esa carpeta debe contener `mod.json` directamente, sin otra carpeta anidada.

| Plataforma | Directorio típico |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Paquete plano de Linux | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Ventanas | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| MacOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Las rutas XDG personalizadas y las instalaciones portátiles pueden diferir. No copie archivos en la instalación del sistema del juego. Guarda tu partida y cierra el juego antes de reemplazar un mod instalado.

Para deshabilitar el mod, anule la selección de Auto Explorer en el administrador de mods, guarde y reinicie. Las partidas guardadas y repeticiones creadas con el mod deben abrirse con una versión compatible habilitada.

Siguiente: [Uso](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-es) o [Actualizaciones automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-es).
