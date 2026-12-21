<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/header.svg?v=8f5b482ebdf5" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/download.svg?v=49ab0e756b52" width="180" alt="Descargar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/guide.svg?v=f8c337dac8df" width="180" alt="Leer la guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/issues.svg?v=fde6f3a149e5" width="180" alt="Informar un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/contribute.svg?v=8e287dfda8d7" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es.svg" width="34" height="26" alt="Español" title="Español"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Solución de problemas

## Falta el botón AUTO

Comprueba que Auto Explorer esté habilitado después del juego base, reinicia y selecciona la caballería propia o un barco explorador. Se excluyen otros barcos, comerciantes montados y unidades terrestres que no sean de caballería. Las selecciones mixtas muestran el comando cuando hay exploradores elegibles presentes. La insignia puede traducirse al idioma de tu juego.

## Mod incompatible o faltante

Utilice 0 A.D. 0.28.0. Habilite el juego base y Auto Explorer juntos. Para instalaciones manuales, confirme que `local-autoscout/mod.json` existe directamente en su directorio de modificaciones de usuario. Descargue la versión correspondiente en lugar de cambiar los metadatos de su dependencia.

## Scout hace una pausa o se detiene

Un escuadrón puede esperar a reagruparse, a un miembro bloqueado o a una ruta. Una orden manual cancela la exploración para sus destinatarios. La exploración total o la falta de destinos accesibles pueden detenerlo. La caballería no puede cruzar el agua. Los barcos de exploración requieren aguas suficientemente profundas con un margen explorado cerca de sus objetivos y no pueden cruzar tierra entre mares o lagos desconectados. Un escuadrón naval también puede esperar a un miembro más lento. Consulte [Uso](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-es) para conocer el comportamiento esperado.

Si la exploración se detiene repetidamente a pesar de que hay tierras inexploradas accesibles y sin comandos manuales, informe el mapa, las versiones del juego y mod, las unidades seleccionadas, los pasos de reproducción y los registros relevantes. No asuma que cada parada tiene la misma causa.

## El actualizador omite una versión

Cierra el juego después de guardar, luego ejecuta `--check` o `--update`. Comprueba la conectividad y la compatibilidad del juego. Un actualizador de host v0.2.0 necesita una reinstalación manual antes de poder aceptar catálogos de traducción. Las actualizaciones fallidas conservan el mod instalado. Consulte [Actualizaciones automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-es).

## Posición del mouse o problemas gráficos

Este mod no configura la escala de pantalla, el modo de ventana, los controladores ni la selección de GPU. Estos problemas requieren un diagnóstico separado del juego y del escritorio. Informe su plataforma, versión del juego, modo de visualización, resolución, escala y si el problema también ocurre con Auto Explorer deshabilitado. No reemplace la configuración de gráficos como un atajo para la solución de problemas del mod.

## Registros y soporte

En el perfil estándar de Linux Flatpak, los registros suelen estar en `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Las rutas personalizadas pueden diferir. Revise los registros antes de compartirlos y elimine datos personales. Utilice las [plantillas de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) para obtener informes reproducibles.

## Una unidad herida no se retira ni reanuda

Verifica las opciones del AutoExplorer, los umbrales de salud y si un sanador propio puede curar esa unidad. Los comandos manuales suprimen la retirada durante diez segundos. La recuperación no comienza sin un sanador compatible. Utiliza carrera y búsqueda de caminos nativos, por lo que un sanador inalcanzable u ocupado puede retrasar la curación. Si todos los sanadores desaparecen durante la recuperación, la unidad espera; emitir una orden para tomar el control de inmediato. El trabajo guardado se reanuda solo después del umbral de recuperación configurado. Al desactivar la recuperación se reanudan las tareas guardadas.

## Demasiados avisos o rutas de exploración inesperadas

Deshabilite los avisos de descubrimiento o elija un modo predeterminado diferente en las opciones de AutoExplorer. El comando de modo cambia un escuadrón activo en conjunto; su información sobre herramientas muestra las preferencias actuales. Las rutas de larga distancia favorecen fronteras conocidas más lejanas y no pueden cruzar terrenos prohibidos ni revelar información oculta.

## No se recoge un cofre o un naufragio

Habilite la recolección automática de tesoros en las opciones de AutoExplorer y active la exploración. Sólo califican los tesoros nativos reales; De esta manera no se puede recolectar un naufragio decorativo o un depósito de recursos ordinarios. El objetivo debe ser actualmente visible, neutral o propio, dentro del radio de búsqueda, fuera del territorio enemigo y accesible para la clase de movimiento nativa de ese explorador. Un cofre a través del agua necesita un recolector naval accesible; La caballería no puede cruzar el mar.

Una unidad que recupera salud o evade un peligro no recolecta. Es posible que otro equipo propio ya reserve el objetivo. Las rutas detenidas expiran y esperan sesenta segundos antes de volver a intentarlo. Un jugador competidor puede recoger primero el mismo tesoro; El manejo nativo de recompensas evita recompensas duplicadas.

## Los exploradores esperan una ruta más segura

Comprueba si hay enemigos armados visibles cercanos o daños recientes del explorador. El escuadrón permanece habilitado mientras espera y vuelve a intentarlo después de que una amenaza se mueve, se oculta o un área recordada expira. Se puede acceder a un cofre pero rechazarlo porque su ruta cruza peligro. Los comandos manuales nativos siempre toman el control de inmediato.

Las opciones de AutoExplorer desactivan de forma independiente la memoria de daños y la evitación visible de enemigos. La memoria tiene por defecto 120 segundos y 48 metros; Los enemigos visibles obtienen un margen de 24 metros más allá del alcance del arma más el espacio libre para pisar. Si lo desea, reduzca estos valores para pasajes estrechos. Al desactivar la memoria se borran sus registros. La recuperación a un sanador mantiene la prioridad y estas salvaguardas de exploración no la desvían.

## Los escuadrones aún comparten una ruta o área

Crear activaciones de exploración independientes; Las unidades activadas juntas pertenecen al mismo escuadrón por dominio de movimiento. Los escuadrones terrestres y acuáticos se coordinan por separado. Aumente la memoria de separación o cobertura deseada en las opciones de AutoExplorer si desea una separación de áreas más fuerte.

La característica prefiere destinos y corredores complementarios sin reservar territorio exclusivo. Los pasajes estrechos, las fronteras seguras limitadas, la búsqueda de caminos nativos y las salidas seguras aún pueden superponerse. Un escuadrón en movimiento adopta preferencias actualizadas en su próxima elección de destino. Los equipos detenidos liberan siniestros en vivo, mientras que las posiciones ya observadas permanecen en la memoria de cobertura hasta su vencimiento. La desactivación de rutas complementarias borra esa memoria y restaura las preferencias de ruta anteriores.
