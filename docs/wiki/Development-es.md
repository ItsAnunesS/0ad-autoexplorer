<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/header.svg?v=8f5b482ebdf5" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/download.svg?v=49ab0e756b52" width="180" alt="Descargar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/guide.svg?v=f8c337dac8df" width="180" alt="Leer la guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/issues.svg?v=fde6f3a149e5" width="180" alt="Informar un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/contribute.svg?v=8e287dfda8d7" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es.svg" width="34" height="26" alt="Español" title="Español"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Desarrollo

Utilice Node.js 24 y Python 3. Prefiera Docker para realizar comprobaciones locales reproducibles. El mod no tiene dependencias de tiempo de ejecución de npm; Las herramientas de lanzamiento son dependencias de desarrollo ancladas.

## Arquitectura

| Camino | Responsabilidad |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilidad del comando, selección de caballería y barco de exploración elegibles e información sobre herramientas localizada de forma nativa |
| `mod/simulation/components/zz_local_autoscout.js` | Enrutamiento determinista, escuadrones, cancelación y consultas de estado de GUI confiables |
| `mod/l10n/` | Plantilla y catálogos nativos de gettext |
| `updater/` | Actualizador de lanzador Flatpak externo opcional |
| `tests/` | Comprobaciones de unidad, empaquetado, actualizador, localización y wiki; sondas de motor desechables |
| `docs/wiki/` | Fuentes de páginas Wiki revisadas, incluidas todas las ediciones locales compatibles |

Reutilice las API de movimiento nativas. La caballería utiliza formaciones nativas; Los barcos utilizan la formación nula y el movimiento de grupo distribuido nativo. Dividir selecciones mixtas en grupos terrestres y navales independientes. Utilice la autorización de clase de movimiento de cada barco y al menos un metro de agua en muestras de destino conocidas; nunca inspeccione muestras costeras ocultas. La búsqueda de rutas nativa valida las rutas reales. Mantenga un cronómetro de jugador compartido y conserve el estado de caballería guardado.

 Mantenga el enrutamiento determinista, el estado serializable y el procesamiento limitado. No inspeccione terrenos ocultos, no dé órdenes a unidades extranjeras ni introduzca la ejecución de código host descargado.

## Controles requeridos

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Los cambios de simulación también necesitan una prueba 0 A.D. 0.28.0 real cuando esté disponible. `tests/naval-probe.js` opera tres barcos exploradores reales en `scenarios/treasure_islands`, verifica los objetivos de agua, la cohesión, el progreso de la exploración, la separación de la caballería, las órdenes de pesca sin cambios y la cancelación manual parcial. Cárguelo después del componente de tiempo de ejecución en un mod de prueba desechable y use un perfil XDG aislado; Nunca instale sondas en el mod de producción. Las sondas desechables no deben enviarse. Ejecute sondas de localización al cambiar la integración de localización nativa. Registre lo que pasó y lo que no pudo ejecutar.

## Cada cambio de código

Agregue pruebas automatizadas significativas para el comportamiento o contrato modificado, incluida la cobertura de regresión para correcciones. Actualice la documentación existente afectada y las páginas Wiki en inglés relevantes en el mismo cambio. Actualice también sus homólogos traducidos en todas las ubicaciones compatibles. Este requisito también se aplica a los cambios internos: documentar contratos, restricciones o procedimientos de verificación relevantes. La revisión del código debe incluir pruebas, documentación existente y actualizaciones de Wiki. El manifiesto de configuración regional de Wiki debe coincidir con los catálogos de juegos; Las pruebas también verifican ejemplos técnicos y navegación de idiomas.

El repositorio principal almacena fuentes Wiki para su revisión. Después de que los cambios estables lleguen a `master`, un mantenedor publica esas páginas en el repositorio Git separado del Wiki y verifica las páginas activas. No trate las ediciones de fuente únicamente como una publicación Wiki completa. El procedimiento de publicación se encuentra en [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Lanzamientos

`master` es estable y `dev` es integración. Permanezca en su sucursal actual a menos que se autoricen cambios de sucursal. Utilice Conventional Commits. La CI exitosa en `master` utiliza Release-it para determinar la versión, actualizar los metadatos y el registro de cambios, crear una etiqueta y publicar activos. No modifique manualmente las versiones o etiquetas de lanzamiento. Las confirmaciones de solo documentación no requieren el lanzamiento del juego.

Consulte [instrucciones del repositorio](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) y [directrices de contribución](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Contratos de recuperación y descubrimiento

`mod/simulation/components/zz_local_recovery.js` envuelve notificaciones de estado nativas y valida comandos de configuración sincronizados. Los jugadores de IA no se ven afectados hasta que su propio comando de configuración permita la recuperación. La recuperación utiliza un temporizador de jugador compartido separado de 500 milisegundos mientras existen unidades pendientes o en recuperación, con un máximo de 32 nuevos candidatos por turno. Los sanadores propios compatibles se clasifican por ID de entidad para vínculos de distancia deterministas. Las colas de pedidos nativos guardadas son copias profundas; la propiedad, la muerte, la guarnición, la cancelación manual y la salida de la formación deben preservar los límites de control. Las unidades completamente curadas siguen siendo elegibles para finalizar la recuperación aunque la salud nativa las informe como no curables.

`mod/gui/options/zz_local_autoexplorer_options.js` agrega una categoría antes de que se congelen las opciones nativas. `mod/gui/session/zz_local_recovery.js` sincroniza las preferencias a través de comandos de red, agrega la interfaz de usuario de modo y estado de recuperación y traduce mensajes completos. El código de simulación nunca debe leer las preferencias locales directamente. La reproducción repetida no publica comandos de preferencias.

`mod/simulation/components/zz_local_scout_notifications.js` consulta identidades cercanas pero verifica la visibilidad real antes de inspeccionar los metadatos de la entidad. Las celdas de recursos y los límites de notificación son estados del jugador serializables. El descubrimiento es informativo y no puede impulsar el enrutamiento de estado oculto. `tests/recovery.test.cjs` cubre recuperación, reanudación, prioridad manual, validación, serialización, modos y privacidad de descubrimiento. `tests/recovery-probe.js` verifica la retirada del sanador real, la curación nativa y la reanudación automática de pedidos en `random/mainland` en un perfil aislado. Mantenga las sondas fuera de los archivos de lanzamiento.

## Desvíos del tesoro

`mod/simulation/components/zz_local_treasures.js` reutiliza el temporizador de exploración compartido y la colección de tesoros nativos. Las consultas espaciales devuelven ID de tesoros cercanos; La visibilidad actual debe preceder a todas las lecturas del componente de destino. La compatibilidad con los coleccionistas nativos, la accesibilidad al movimiento, la propiedad neutral o propia y el territorio conocido limitan a los candidatos. Los ID de entidad rompen los vínculos de distancia de forma determinista. Las reservas por grupo evitan la duplicación de asignaciones propias sin fusionar escuadrones terrestres y acuáticos.

El estado del tesoro y las fechas límite de reintento limitadas son campos de grupo serializables simples. Ponga en cola una parada nativa después de la recolección para evitar que el encadenamiento de tesoros cercanos predeterminado del juego omita la selección validada. La cancelación nunca debe detener a un recolector controlado manualmente, extraño, en curación o que huye. Las configuraciones de GUI coincidentes son comandos sincronizados y las configuraciones antiguas sin una bandera del tesoro mantienen la colección habilitada.

`tests/treasures.test.cjs` cubre selección, privacidad, accesibilidad, coordinación de escuadrón, reservas, interrupción, reintentos y estado guardado. `tests/treasure-probe.js` se ejecuta en `scenarios/treasure_islands` en un perfil aislado, verifica dos barcos de caballería y dos barcos de exploración, recolecta metal, carga flotante y un naufragio, verifica las recompensas nativas y confirma la reanudación de la exploración. Nunca envíe sondas.

## Peligro observado y evaluación de ruta.

`mod/simulation/components/zz_local_scout_risk.js` envuelve los cambios de estado nativos sin leer las entidades del atacante. Sólo los exploradores de propiedad activa registran su propia posición de daño. Los registros de reproductor simple utilizan celdas de 32 metros específicas del dominio, tiempos de vencimiento de simulación, un límite de 64 registros y desalojo determinista. Las configuraciones son comandos sincronizados validados; Las configuraciones antiguas sin campos de riesgo reciben los valores predeterminados documentados.

El temporizador de exploración compartido actualiza las instantáneas de amenazas visibles una vez por segundo. Las consultas espaciales nativas cubren 192 metros alrededor de exploradores activos; La visibilidad real debe preceder a todas las lecturas de componentes enemigos. La propiedad del enemigo, la salud, los ataques dañinos admitidos, la compatibilidad con los ataques nativos, el alcance y las huellas definen como máximo 64 círculos por dominio. No consultes las posiciones ocultas de los atacantes ni sigas a enemigos empañados. Las instantáneas de riesgo y la memoria deben sobrevivir a la serialización.

Las pruebas puras de círculos y segmentos validan el corredor recto propuesto por cada miembro del escuadrón. Se permite escapar hacia afuera cuando ya se está dentro de un círculo; Los destinos inseguros siguen excluidos. Un escuadrón expuesto puede elegir un punto de escape intermedio explorado sin necesidad de una frontera. Los escuadrones bloqueados mantienen la automatización y lo reintentan una vez por segundo. La selección de tesoros, la recolección activa y el reagrupamiento deben utilizar las mismas comprobaciones de ruta, preservando al mismo tiempo la prioridad de evasión manual, de curación y nativa. La búsqueda de caminos nativa puede rodear obstáculos; se trata de un filtrado de puntos de ruta en lugar de un buscador de ruta de reemplazo.

`tests/risk.test.cjs` cubre límites de visibilidad, propiedad, compatibilidad de ataques, huellas, cruces de rutas, escape, espera, vencimiento, límites de estado, serialización e interrupción del tesoro. `tests/risk-probe.js` se ejecuta en `random/mainland` en un perfil aislado 0 A.D. 0.28.0. Utiliza dos caballería y una torre de defensa enemiga real, verifica la detección nativa, los destinos seguros del escuadrón o la espera, la memoria de daños, la caducidad y la cancelación manual parcial. Nunca envíe sondas.

## Contratos de ruta complementaria

`mod/simulation/components/zz_local_scout_coordination.js` crea preferencias de ruta transitorias por dominio a partir de los destinos fronterizos activos y las posiciones actuales de otros escuadrones de propiedad. Los miembros que se curan, evaden, reagrupan, atesoran, bloquean, inválidos y extranjeros no deben tener reclamos fronterizos vivos. Las reservas de destino exacto se cuentan de forma independiente para tierra y agua. Las reservas duplicadas no se deben perder cuando un escuadrón vuelve a planificar.

El cronómetro de exploración compartido toma muestras de las posiciones de exploración reales una vez por segundo en celdas de 48 metros específicas del grupo. El estado del jugador contiene como máximo 256 registros de cobertura simple, vencimiento y desalojo deterministas y el siguiente tiempo de muestra. Preservar el estado guardado; Las configuraciones antiguas sin campos de coordinación utilizan los valores predeterminados documentados. Al desactivar la coordinación se borra la cobertura y su fecha límite de muestra.

El planificador de fronteras aplica la coordinación sólo después de verificar la visibilidad, el terreno, la propiedad, el camino bloqueado y los riesgos. La presión de gol y ruta en vivo es más fuerte que la presión de cobertura reciente. Se comparan pasillos rectos tras recortar sus primeros 32 metros. Las preferencias nunca hacen que el único candidato seguro no sea elegible. Las rutas de escape evitan la coordinación. Vuelva a calcular las preferencias solo para nuevos destinos, sin introducir temporizadores adicionales ni anular el movimiento activo.

`tests/coordination.test.cjs` cubre separación, cruce de corredores, propiedad, aislamiento de dominio, cobertura observada, vencimiento, serialización, estado delimitado, reclamos en pausa, cancelación manual, alternativas limitadas y configuraciones deshabilitadas. `tests/coordination-probe.js` se ejecuta en `scenarios/treasure_islands` en un perfil aislado 0 A.D. 0.28.0. Inicia dos escuadrones terrestres y dos navales, verifica el estado del grupo distinto, las áreas de destino separadas, el progreso de la exploración, la cobertura y la liberación manual de reclamos. Nunca envíe sondas.

<!-- documentation-tooling:start -->

## Diseño de documentación

Los elementos visuales de la documentación y el READMEs traducido se generan a partir del manifiesto local, la copia localizada y el contenido de Wiki. Ejecute el generador de documentación después de editar estas fuentes; la validación rechaza la salida obsoleta. Revise todos los idiomas al cambiar el texto de la tarjeta o la navegación.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
