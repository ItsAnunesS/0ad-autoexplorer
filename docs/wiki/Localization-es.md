<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/header.svg?v=8f5b482ebdf5" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/download.svg?v=49ab0e756b52" width="180" alt="Descargar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/guide.svg?v=f8c337dac8df" width="180" alt="Leer la guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/issues.svg?v=fde6f3a149e5" width="180" alt="Informar un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/contribute.svg?v=8e287dfda8d7" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es.svg" width="34" height="26" alt="Español" title="Español"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

> Traducción automática inicial. Aún es necesaria la revisión por parte de hablantes fluidos.

# Localización

## En el juego

El texto del comando en tiempo de ejecución utiliza `translateWithContext("Auto Explorer", "Complete English message")`. El juego selecciona la ubicación activa y proporciona el respaldo en inglés. Las acciones individuales, de equipo y de parada son mensajes completos separados; Los fragmentos traducidos no deben unirse para construir oraciones gramaticales.

`mod/l10n/` contiene catálogos para las 27 configuraciones regionales de traducción incluidas en la compilación 0 A.D. 0.28.0 compatible. El inglés estadounidense es la fuente. Las traducciones iniciales necesitan revisión por parte de hablantes fluidos. El nombre del mod y los metadatos permanecen en inglés porque el selector de mod muestra los metadatos palabra por palabra. La salida de la CLI del actualizador de host también permanece en inglés.

Después de cambiar los mensajes de origen:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Actualice todos los archivos PO del idioma de destino antes de la validación. Las comprobaciones rechazan plantillas obsoletas, mensajes faltantes u obsoletos, traducciones vacías, entradas duplicadas y entradas confusas. `msgfmt --check` proporciona una verificación de sintaxis gettext adicional cuando está disponible. La sonda GUI nativa verifica la carga y el respaldo del diccionario real; no prueba calidad lingüística.

## En la Wiki

Las páginas en inglés utilizan nombres sin sufijos, con `Home` como punto de entrada. Todas las demás configuraciones regionales admitidas tienen un conjunto completo de páginas con un sufijo de configuración regional, por ejemplo, `Installation-pt-BR` y `Installation-ja`. El Wiki cubre el inglés estadounidense y todas las configuraciones regionales con un catálogo de pedidos en `mod/l10n/`, incluido el inglés británico. `docs/wiki-locales.json` registra nombres de idiomas nativos y sufijos de páginas estables. La barra lateral compartida presenta primero los temas en inglés, seguidos de los puntos de entrada del idioma.

Cada página de contenido enlaza con su edición en inglés y el selector de idioma del tema en la página Idiomas. Ese selector enlaza directamente al mismo tema en todos los idiomas. GitHub aloja páginas independientes; este proyecto proporciona navegación explícita en lugar de detección automática de ubicación. Las traducciones de wiki se mantienen como Markdown, independientemente del texto del mensaje de orden de compra del juego, mientras que los conjuntos de configuración regional admitidos deben coincidir.

Al agregar una configuración regional mod, actualice el manifiesto de configuración regional Wiki, traduzca los siete temas de la documentación y actualice la navegación de la página, el selector de idioma y la barra lateral. Las pruebas Wiki comparan la cobertura con los catálogos de mods reales, validan destinos y ejemplos técnicos y rechazan las ediciones locales que faltan. Al cambiar una página, actualice todas las traducciones existentes antes de publicarlas. Las traducciones automáticas iniciales necesitan revisión por parte de hablantes fluidos; Los controles automatizados verifican la estructura y la cobertura, no el significado ni la terminología.

Fuente e instrucciones de publicación: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Recuperación, modos y descubrimientos

La categoría de opciones nativas, el estado de exploración, las etiquetas de modo, el estado de recuperación y los avisos de descubrimiento utilizan los mismos catálogos contextuales que el comando de exploración. Conserve los marcadores de posición de coordenadas con nombre exactamente al traducir avisos. Las claves de configuración, los identificadores de comandos de red y los códigos de estado de simulación permanecen en inglés; no son etiquetas orientadas al usuario.
