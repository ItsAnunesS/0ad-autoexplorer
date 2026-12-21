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

## Recuperación automática

Abra las opciones del juego nativo y seleccione la categoría AutoExplorer. La recuperación está habilitada de forma predeterminada para las tropas y los aldeanos curables de propiedad, incluidas las unidades que no están explorando. Con un 30 % de salud o menos, una unidad corre hacia el sanador compatible más cercano y espera dentro del rango de curación. El sanador mantiene su comportamiento normal; el mod nunca roba un sanador aliado ni reemplaza las órdenes manuales de un sanador.

Con un 85% de salud, la unidad reanuda su cola de órdenes guardadas, como reunión, construcción, movimiento o combate. En su lugar, un explorador se reincorpora a su escuadrón original. Cambia ambos porcentajes o desactiva la recuperación en las opciones. El límite de currículum debe exceder el límite de retiro; las combinaciones no válidas utilizan 30% y 85%.

Sin un sanador cuando ocurre daño, la unidad mantiene sus órdenes actuales. Si su sanador desaparece después de que comienza la retirada, busca otro; si no queda ninguno, espera hasta que haya uno disponible o usted dé una orden manual. Un comando manual cancela la recuperación y tiene prioridad durante diez segundos. La recuperación reacciona ante eventos de daño y habilita la función; no escanea continuamente a los ejércitos inactivos. La búsqueda de caminos nativos todavía determina si se puede localizar a un sanador. La recuperación no puede garantizar la supervivencia.

## Modos y estado de exploración

El botón de modo recorre todo el escuadrón activo seleccionado a través de estos modos. Seleccionar un miembro del escuadrón cambia ese escuadrón; Los escuadrones terrestres y navales separados permanecen separados. La categoría de opciones establece el valor predeterminado para los nuevos equipos.

| Modo | Preferencia de ruta |
| --- | --- |
| Equilibrado | fronteras cercanas ponderadas por el espacio circundante inexplorado. |
| Cercano | frontera conocida más cercana para cubrir primero el área circundante. |
| Larga distancia | fronteras más lejanas y conocidas para expandir el escultismo más pronto. |

Los modos cambian la preferencia de destino, no la velocidad de movimiento, la visibilidad o la elegibilidad del terreno. La caballería todavía permanece en tierra y los barcos de exploración en el agua. La información sobre herramientas AUTO informa sobre exploración, reagrupación, evasión de peligro, espera de otra ruta o ninguna frontera accesible. Un ícono de curación informa que las unidades seleccionadas en recuperación se están retirando, recuperando salud o esperando a un sanador.

## Avisos de descubrimiento

Los exploradores activos pueden informar sobre alimentos, peces, madera, piedras, metales y centros cívicos enemigos visibles en el chat local, con coordenadas del mapa. Deshabilite estos avisos en las opciones de AutoExplorer. Sólo califican las entidades actualmente visibles dentro de la visión de un explorador; Las entidades empañadas y ocultas no se inspeccionan. Los avisos son locales para el jugador, no mensajes enviados a los oponentes.

La primera exploración establece una línea de base. Los escaneos posteriores se ejecutan cada dos segundos de simulación, fusionan recursos del mismo tipo dentro de celdas de cuadrícula de 128 metros, priorizan los centros enemigos y emiten como máximo un aviso cada quince segundos. Los descubrimientos durante el tiempo de reutilización se fusionan sin una inundación retrasada. El récord tiene un límite de 1.024 áreas por jugador. Los avisos significan la primera observación por parte de exploradores activos, no necesariamente un recurso que el jugador nunca haya visto antes.

## Colección de tesoros

Los exploradores activos recolectan automáticamente tesoros visibles cercanos, incluidos cofres de recursos, carga flotante y naufragios coleccionables. Esto está habilitado de forma predeterminada y se puede deshabilitar en las opciones de AutoExplorer. Los objetos deben tener el componente de tesoro nativo; Los restos de naufragios decorativos, las minas, los bosques y los recursos recolectables ordinarios no califican.

Un miembro elegible recoge mientras el resto del equipo espera. El tesoro y el coleccionista más cercanos se seleccionan juntos, con vínculos deterministas de identificación de entidad. Los escuadrones de caballería y navales mantienen objetivos separados y reservan tesoros para evitar enviar varios escuadrones propios a la misma recompensa. La colección utiliza la habilidad, el tiempo y la recompensa nativos del juego. El mod no crea recursos directamente.

Solo califican los tesoros neutrales o propios actualmente visibles dentro de la visión de un explorador, a una distancia máxima de 64 metros. El territorio enemigo está excluido. La accesibilidad del movimiento nativo mantiene a la caballería en tierra y a los barcos en aguas navegables, incluida la recolección desde el borde de un gran naufragio cuando sea accesible. La visibilidad se comprueba antes que los metadatos de destino. La información sobre herramientas AUTO muestra el estado de la colección.

Después de la recolección, de un objetivo capturado o desaparecido, o de la cancelación, el escuadrón reanuda la exploración y se reagrupa si es necesario. Los comandos manuales, la recuperación del sanador y la evasión nativa tienen prioridad. La desactivación de la recogida finaliza los desvíos activos. Las búsquedas se ejecutan una vez por segundo de simulación por escuadrón activo utilizando el temporizador de exploración existente. Un desvío estancado se abandona después de diez segundos sin avance, o treinta segundos en total; Los objetivos fallidos esperan sesenta segundos antes de volver a intentarlo, con un máximo de 128 reintentos por escuadrón.

## Memoria de peligros y amenazas visibles.

Abra las opciones de AutoExplorer para configurar las dos protecciones independientes. Ambos están habilitados de forma predeterminada. La memoria de daños registra dónde resultó herido un explorador activo, incluso si el atacante estaba oculto; nunca localiza a ese atacante. Los recuerdos de la tierra y del agua están separados. Nuevos daños refrescan el área. Al desactivar la memoria se borran sus registros.

| Configuración | Predeterminado | Valores permitidos |
| --- | --- | --- |
| Duración de la memoria de daños | 120 segundos | 15 a 600 segundos |
| Radio del área de daño | 48 metros | 16 a 128 metros |
| Margen de rango de ataque enemigo adicional | 24 metros | 8 a 64 metros |

La evaluación de riesgos visibles considera unidades enemigas y estructuras armadas que pueden dañar a ese explorador, incluidos soldados, grupos, torres y fortalezas individuales. Las habilidades de solo captura y de solo matanza no cuentan. El radio de evitación incluye el alcance del arma, el tamaño de las unidades y estructuras, y el margen configurado. Las amenazas en movimiento o recientemente ocultas se reevalúan cada segundo de simulación; Nunca se siguen las posiciones enemigas ocultas.

Los exploradores rechazan destinos y segmentos de puntos de referencia rectos que cruzan círculos peligrosos. Si ya está expuesto, el escuadrón primero busca una ruta de ida hacia el terreno explorado. Si no hay una ruta conocida segura disponible, la información sobre herramientas AUTO informa que está esperando una ruta más segura. La exploración permanece habilitada y se reintenta una vez por segundo a medida que las amenazas se mueven o los recuerdos caducan. Los desvíos del tesoro y la reagrupación utilizan los mismos controles de riesgo.

Los comandos manuales y la recuperación del sanador conservan la prioridad y su comportamiento de movimiento nativo. Las salvaguardas se aplican a la exploración, no a las órdenes que das manualmente ni a la ruta de retirada del sanador. Cambie los umbrales o desactive cualquiera de las salvaguardas si un pasaje estrecho permanece bloqueado. Cambiar la duración de la memoria afecta los nuevos registros de daño; el radio también se aplica a los registros existentes.

Las comprobaciones de riesgo utilizan enemigos actualmente visibles dentro de 192 metros de los exploradores activos, hasta 64 áreas de amenaza por dominio de movimiento y como máximo 64 áreas de daño recordadas por jugador. Los lugares de daño se fusionan en celdas de 32 metros. Las comprobaciones son heurísticas conservadoras para la selección de puntos de referencia. La búsqueda de caminos nativa todavía maneja el terreno y los obstáculos y puede doblar una ruta; Estos controles no garantizan la supervivencia ni predicen refuerzos invisibles.

## Rutas de escuadrón complementarias

Comienza la exploración por separado para cada escuadrón que quieras coordinar. Las unidades activadas juntas siguen siendo un escuadrón por dominio de movimiento. Diferentes escuadrones terrestres prefieren diferentes áreas; Los escuadrones navales se coordinan con otros escuadrones navales de forma independiente. La función está habilitada de forma predeterminada en las opciones de AutoExplorer.

| Configuración | Predeterminado | Valores permitidos |
| --- | --- | --- |
| Separación de exploración deseada | 96 metros | 48 a 240 metros |
| Memoria de cobertura reciente | 90 segundos | 15 a 300 segundos |

Los nuevos destinos prefieren áreas alejadas de las porterías de otros equipos y corredores de ruta recta. Las posiciones recientes visitadas por otros escuadrones reciben una menor preferencia de evasión. Una escuadra no penaliza su propio recorrido. Los primeros 32 metros de cada corredor planificado se excluyen de la comparación de corredores, lo que permite a los grupos salir de la misma base. Allí los objetivos todavía influyen en la selección del área.

Se trata de preferencias más que de territorios exclusivos. Si sólo hay disponible una frontera segura o un paso estrecho, los escuadrones pueden compartirlo en lugar de detenerse. Los modos de enrutamiento existentes aún se aplican. La coordinación no divide un escuadrón, ni fusiona escuadrones, no revela terreno oculto ni garantiza cero superposiciones. La búsqueda de caminos nativa puede sortear obstáculos y utilizar pasajes compartidos.

Las comprobaciones de peligro, la evasión nativa, la recuperación del sanador y los comandos manuales mantienen la prioridad. Los escuadrones expuestos ignoran la coordinación mientras escapan. Los escuadrones que hacen una pausa para curarse, reagruparse, estar en peligro o recolectar tesoros liberan sus reclamos de frontera viva; la cobertura observada recientemente se mantiene hasta su vencimiento. Las reservas de propiedad y colección de tesoros mantienen su comportamiento actual.

Desactive rutas complementarias para eliminar preferencias de áreas y corredores y borrar la memoria de cobertura. La antigua evitación del destino exacto persiste. Los cambios se aplican cuando se planifica el próximo destino, sin interrumpir constantemente a los escuadrones en movimiento. Los cambios en la duración de la cobertura afectan a las muestras nuevas o actualizadas. Los cambios de separación afectan la elección del próximo destino.

La cobertura muestra las posiciones reales de los exploradores una vez por segundo de simulación en celdas de 48 metros, con un máximo de 256 registros por jugador y una identidad de grupo separada en cada registro. Los registros caducados desaparecen automáticamente. La memoria de cobertura registra las posiciones observadas, no los destinos no visitados. La coordinación nunca lee metadatos enemigos o terreno oculto.
