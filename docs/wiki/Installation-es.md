[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation) | [Español](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-es) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation)

> Traducción automática inicial. Aún es necesaria la revisión por parte de hablantes fluidos.

# Instalación

Utilice **0 A.D. 0.28.0**. Los lanzamientos fijan esta dependencia exacta del juego; no edite la dependencia para evitar las comprobaciones de compatibilidad.

1. Descargue el paquete `.pyromod` de la [última versión](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Ábralo con 0 A.D. para instalar el paquete.
3. En el administrador de mods, habilite **0 A.D. Empires Ascendant** y luego **Auto Explorer**.
4. Guarda la configuración y reinicia el juego.
5. Comienza una partida para un jugador, selecciona tu caballería y busca el comando **AUTO**. La etiqueta y la información sobre herramientas siguen el idioma del juego.

## Instalación manual

Extraiga el paquete en `local-autoscout` en el directorio de modificaciones de su usuario. Esa carpeta debe contener `mod.json` directamente, sin otra carpeta anidada.

| Plataforma | Directorio típico |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Las rutas XDG personalizadas y las instalaciones portátiles pueden diferir. No copie archivos en la instalación del sistema del juego. Guarda tu partida y cierra el juego antes de reemplazar un mod instalado.

Para deshabilitar el mod, anule la selección de Auto Explorer en el administrador de mods, guarde y reinicie. Las partidas guardadas y repeticiones creadas con el mod deben abrirse con una versión compatible habilitada.

Siguiente: [Uso](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-es) o [Actualizaciones automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-es).
