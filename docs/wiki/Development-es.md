<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/download.svg" width="180" alt="Descargar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/guide.svg" width="180" alt="Leer la guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/issues.svg" width="180" alt="Informar un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/contribute.svg" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es.svg" width="34" height="26" alt="Español" title="Español"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

> Traducción automática inicial. Aún es necesaria la revisión por parte de hablantes fluidos.

# Desarrollo

Utilice Node.js 24 y Python 3. Prefiera Docker para verificaciones locales reproducibles. El mod no tiene dependencias de tiempo de ejecución de npm; Las herramientas de lanzamiento son dependencias de desarrollo ancladas.

## Arquitectura

| Camino | Responsabilidad |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilidad de comando, selección de caballería e información sobre herramientas localizada nativa |
| `mod/simulation/components/zz_local_autoscout.js` | Enrutamiento determinista, escuadrones, cancelación y consultas de estado de GUI confiables |
| `mod/l10n/` | Plantilla y catálogos nativos de gettext |
| `updater/` | Actualizador de lanzador externo opcional Flatpak |
| `tests/` | Comprobaciones de unidad, empaquetado, actualizador, localización y wiki; sondas de motor desechables |
| `docs/wiki/` | Fuentes de páginas Wiki revisadas, incluidas todas las ediciones locales compatibles |

Reutilice las API nativas de movimiento y formación. Mantenga el enrutamiento determinista, el estado serializable y el procesamiento limitado. No inspeccione terrenos ocultos, no dé órdenes a unidades extranjeras ni introduzca la ejecución de código host descargado.

## Controles requeridos

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Los cambios de simulación también necesitan una prueba 0 A.D. 0.28.0 real cuando esté disponible. Las sondas desechables no deben enviarse. Ejecute sondas de localización al cambiar la integración de localización nativa. Registre lo que pasó y lo que no pudo ejecutar.

## Cada cambio de código

Agregue pruebas automatizadas significativas para el comportamiento o contrato modificado, incluida la cobertura de regresión para correcciones. Actualice la documentación existente afectada y las páginas Wiki en inglés relevantes en el mismo cambio. Actualice también sus homólogos traducidos en todas las ubicaciones compatibles. Este requisito también se aplica a los cambios internos: documentar contratos, restricciones o procedimientos de verificación relevantes. La revisión del código debe incluir pruebas, documentación existente y actualizaciones de Wiki. El manifiesto de configuración regional de Wiki debe coincidir con los catálogos de juegos; Las pruebas también verifican ejemplos técnicos y navegación de idiomas.

El repositorio principal almacena fuentes Wiki para su revisión. Después de que los cambios estables lleguen a `master`, un mantenedor publica esas páginas en el repositorio Git separado del Wiki y verifica las páginas activas. No trate las ediciones de fuente únicamente como una publicación Wiki completa. El procedimiento de publicación se encuentra en [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Lanzamientos

`master` es estable y `dev` es integración. Permanezca en su rama actual a menos que se autoricen cambios de rama. Utilice Conventional Commits. La CI exitosa en `master` utiliza Release-it para determinar la versión, actualizar los metadatos y el registro de cambios, crear una etiqueta y publicar activos. No modifique manualmente las versiones o etiquetas de lanzamiento. Las confirmaciones de solo documentación no requieren el lanzamiento del juego.

Consulte [instrucciones del repositorio](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) y [directrices de contribución](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Diseño de documentación

Los elementos visuales de la documentación y el READMEs traducido se generan a partir del manifiesto local, la copia localizada y el contenido de Wiki. Ejecute el generador de documentación después de editar estas fuentes; la validación rechaza la salida obsoleta. Revise todos los idiomas al cambiar el texto de la tarjeta o la navegación.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
