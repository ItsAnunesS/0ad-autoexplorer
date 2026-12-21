<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/header.svg?v=8f5b482ebdf5" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/download.svg?v=49ab0e756b52" width="180" alt="Descargar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/guide.svg?v=f8c337dac8df" width="180" alt="Leer la guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/issues.svg?v=fde6f3a149e5" width="180" alt="Informar un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/contribute.svg?v=8e287dfda8d7" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es.svg" width="34" height="26" alt="Español" title="Español"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Uso

## Un explorador

Selecciona una unidad de caballería propia o un barco explorador y haz clic en **AUTO**. La información sobre herramientas es **Explorar automáticamente**. La caballería explora la tierra; Los barcos exploradores exploran el agua. Se excluyen otras clases de barcos. Los exploradores utilizan una postura pasiva y su postura anterior se recupera cuando se detiene la exploración.

## Un escuadrón

Seleccione varias unidades elegibles y haga clic en **AUTO** una vez. La información sobre herramientas es **Explorar automáticamente en grupo**. Una activación crea un escuadrón de caballería y un escuadrón naval separado cuando se seleccionan ambos tipos. Cada escuadrón comparte sus propios destinos, se reagrupa cuando están muy separados y espera a sus miembros.

La caballería utiliza la formación de columnas cerradas del juego. Los barcos no pueden utilizar formaciones terrestres, por lo que los escuadrones navales utilizan el movimiento de grupos de barcos nativos hacia destinos comunes. Las activaciones separadas crean escuadrones independientes. La infantería, los civiles, los comerciantes a caballo, los barcos pesqueros, los buques mercantes, otros buques de guerra y las unidades extranjeras mantienen sus tareas actuales.

## Detener o redirigir

Haga clic en **AUTO** nuevamente cuando las unidades elegibles seleccionadas ya estén explorando. La información sobre herramientas se convierte en **Detener la exploración automática**. Los comandos manuales normales también cancelan la exploración de sus destinatarios. Comandar a un miembro deja activo al resto de ese escuadrón y a otros escuadrones.

## Límites

El mod nunca revela terreno oculto ni lee profundidades de agua ocultas o propiedad del enemigo. Los destinos navales necesitan al menos un metro de agua y un margen ya explorado que coincida con la autorización de movimiento de los barcos. Los mares, los ríos accesibles y los lagos califican; Este es un filtro de agua, no un detector de agua salada. Los barcos nunca exploran la tierra y la caballería nunca explora el agua.

La búsqueda de caminos nativa maneja costas, obstáculos y rutas conectadas. Los destinos inalcanzables se bloquean temporalmente y se intenta con otro objetivo. El mod no embarca, descarga, pesca ni comercia automáticamente, no garantiza una cobertura completa ni garantiza la supervivencia de un explorador. Un barco explorador ya puede transportar pasajeros; la exploración no los cambia.

Si una exploración se detiene inesperadamente, consulte [Solución de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-es).
