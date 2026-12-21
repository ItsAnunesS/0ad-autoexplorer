<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/download.svg" width="180" alt="Descargar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/guide.svg" width="180" alt="Leer la guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/issues.svg" width="180" alt="Informar un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/contribute.svg" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es.svg" width="34" height="26" alt="Español" title="Español"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

> Traducción automática inicial. Aún es necesaria la revisión por parte de hablantes fluidos.

# Uso

## Un explorador

Selecciona una unidad de caballería propia y haz clic en **AUTO**. La información sobre herramientas es **Explorar automáticamente**. La unidad explora terrenos accesibles a lo largo de la frontera de terreno conocido y utiliza una postura pasiva. Su postura anterior se restablece cuando se detiene la exploración.

## Un escuadrón

Selecciona varias unidades de caballería propias y haz clic en **AUTO** una vez. La información sobre herramientas es **Explorar automáticamente en grupo**. Comparten destinos y utilizan la formación de columnas cerradas del juego. Los miembros muy separados se reúnen antes de continuar y el escuadrón espera a sus miembros.

Las activaciones separadas crean escuadrones separados. Una selección mixta afecta sólo a la caballería elegible. La infantería, los civiles, los comerciantes y las unidades extranjeras no son enviados a explorar.

## Detener o redirigir

Haz clic en **AUTO** nuevamente cuando la caballería seleccionada ya esté explorando. La información sobre herramientas se convierte en **Detener la exploración automática**. Las órdenes manuales normales también cancelan la exploración automática para sus destinatarios. Comandar a un miembro no cancela al resto del escuadrón.

## Límites

El mod no revela terreno inexplorado, no inspecciona enemigos ocultos ni garantiza la supervivencia de un explorador. Evita territorio hostil conocido, intenta otro destino después de fallas temporales de ruta y se detiene cuando no queda ningún objetivo de exploración adecuado. No embarca unidades ni cruza agua.

Si una exploración se detiene inesperadamente, consulte [Solución de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-es).
