<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/hero.svg?v=21a292d134db" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/download.svg?v=49ab0e756b52" width="180" alt="Descargar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/guide.svg?v=f8c337dac8df" width="180" alt="Leer la guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/issues.svg?v=fde6f3a149e5" width="180" alt="Informar un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/contribute.svg?v=8e287dfda8d7" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es.svg" width="34" height="26" alt="Español" title="Español"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Idiomas">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/scout.svg?v=103572fb900c" width="270" alt="Un explorador"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/squad.svg?v=6237f9f4211f" width="270" alt="Moverse juntos"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/control.svg?v=75ec0cc60e70" width="270" alt="Tú mantienes el control"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer agrega exploración automática para la caballería propia y los barcos exploradores en **0 A.D. 0.28.0**. Envía un explorador o selecciona varios para explorar juntos. Este mod comunitario independiente tiene licencia del MIT.

## Empieza aquí

| Documentación | Propósito |
| --- | --- |
| [Instalación](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-es) | Instale el mod y habilite sus dependencias. |
| [Uso](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-es) | explora solo, usa escuadrones y retoma el control manual. |
| [Actualizaciones automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-es) | Integración opcional del iniciador Linux Flatpak. |
| [Solución de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-es) | Comandos faltantes, modificaciones incompatibles y exploración interrumpida. |
| [Localización](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-es) | traducciones de juegos y páginas Wiki traducidas. |
| [Desarrollo](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es) | arquitectura, pruebas, contribuciones y lanzamientos. |

## Comportamiento admitido

Solo la caballería propia y los barcos con las clases `Ship` y `ScoutShip` pueden explorar. Quedan excluidos los comerciantes montados, los barcos pesqueros, los buques mercantes, otros buques de guerra y las unidades extranjeras. Las selecciones mixtas crean escuadrones terrestres y navales separados y dejan unidades no elegibles en sus tareas existentes. Los comandos manuales cancelan la exploración solo para sus destinatarios.

Los escuadrones terrestres utilizan la formación de columnas cerradas del juego. Los escuadrones navales comparten destinos a través del movimiento de barcos nativos y esperan o se reagrupan para permanecer juntos. Los exploradores siguen los límites del terreno ya explorados sin revelar información oculta. Los barcos se dirigen a aguas de al menos un metro de profundidad con un margen costero explorado, incluidos mares, ríos y lagos accesibles. La búsqueda de rutas nativa maneja rutas y obstáculos; Se vuelven a intentar los destinos bloqueados. Las tropas y los aldeanos curables de propiedad pueden retirarse automáticamente al sanador propio compatible más cercano con un 30 % de salud y reanudar sus tareas anteriores con un 85 %. Tanto los límites como la función son configurables. Los exploradores pausan la exploración durante la recuperación y luego se reincorporan a su escuadrón. Tres modos de enrutamiento, estado de selección y avisos de descubrimiento visibles ayudan a gestionar la exploración. El modo multijugador no está validado y requiere modificaciones coincidentes.

La recolección automática de tesoros está habilitada para exploradores activos. Un miembro del escuadrón recolecta cofres, cargamentos y tesoros de naufragios visibles cercanos a los que el movimiento nativo puede llegar y luego se reincorpora a la exploración. Deshabilite la recopilación en las opciones de AutoExplorer. Los restos decorativos y los depósitos de recursos ordinarios no son tesoros.

La memoria de daños y la evaluación visible del riesgo del enemigo ayudan a los exploradores a evitar áreas peligrosas y desvíos del tesoro. Ambos son configurables en las opciones de AutoExplorer. Si no existe un destino seguro conocido, el escuadrón espera y vuelve a intentarlo en lugar de finalizar la exploración.

Las rutas complementarias ayudan a que escuadrones separados cubran diferentes áreas. Los escuadrones terrestres y acuáticos se coordinan de forma independiente utilizando sus destinos actuales, corredores de ruta y movimientos observados recientemente. La coordinación está habilitada por defecto, con memoria de separación y cobertura configurable; Todavía se pueden compartir pasajes estrechos y fronteras seguras limitadas.

## Idiomas de la documentación

El inglés es la documentación canónica y predeterminada. El selector de idioma proporciona los mismos siete temas de documentación en inglés de EE. UU. y los 27 idiomas de traducción admitidos por el mod, incluido el inglés británico. Las ediciones Wiki utilizan la lista de configuración regional en `docs/wiki-locales.json`, comparada con los catálogos de mods reales. Las páginas no cambian automáticamente según tu GitHub o el idioma del juego.

Las nuevas ediciones traducidas se produjeron con traducción automática y necesitan revisión por parte de hablantes fluidos. Las comprobaciones de cobertura y navegación no prueban la exactitud lingüística.

[Lanzamientos](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Código fuente](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Informar un problema](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
