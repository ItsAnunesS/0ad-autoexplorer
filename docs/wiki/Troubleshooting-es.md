<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/download.svg" width="180" alt="Descargar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/guide.svg" width="180" alt="Leer la guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/issues.svg" width="180" alt="Informar un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/es/contribute.svg" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-es"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es.svg" width="34" height="26" alt="Español" title="Español"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

> Traducción automática inicial. Aún es necesaria la revisión por parte de hablantes fluidos.

# Solución de problemas

## Falta el botón AUTO

Comprueba que Auto Explorer esté habilitado después del juego base, reinicia y selecciona la caballería propia. Se excluyen los comerciantes montados y los no pertenecientes a la caballería. Las selecciones mixtas muestran el comando cuando hay caballería elegible presente. La insignia puede traducirse al idioma de tu juego.

## Mod incompatible o faltante

Utilice 0 A.D. 0.28.0. Habilite el juego base y Auto Explorer juntos. Para instalaciones manuales, confirme que `local-autoscout/mod.json` existe directamente en su directorio de modificaciones de usuario. Descargue la versión correspondiente en lugar de cambiar los metadatos de su dependencia.

## Scout hace una pausa o se detiene

Un escuadrón puede esperar a reagruparse, a un miembro bloqueado o a una ruta. Una orden manual cancela la exploración para sus destinatarios. La exploración total o la falta de destinos accesibles pueden detenerlo. No se atraviesan aguas ni zonas aisladas. Consulte [Uso](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-es) para conocer el comportamiento esperado.

Si la exploración se detiene repetidamente a pesar de que hay tierras inexploradas accesibles y sin comandos manuales, informe el mapa, las versiones del juego y mod, las unidades seleccionadas, los pasos de reproducción y los registros relevantes. No asuma que cada parada tiene la misma causa.

## El actualizador omite una versión

Cierra el juego después de guardar, luego ejecuta `--check` o `--update`. Comprueba la conectividad y la compatibilidad del juego. Un actualizador de host v0.2.0 necesita una reinstalación manual antes de poder aceptar catálogos de traducción. Las actualizaciones fallidas conservan el mod instalado. Consulte [Actualizaciones automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-es).

## Posición del mouse o problemas gráficos

Este mod no configura la escala de pantalla, el modo de ventana, los controladores ni la selección de GPU. Estos problemas requieren un diagnóstico separado del juego y del escritorio. Informe su plataforma, versión del juego, modo de visualización, resolución, escala y si el problema también ocurre con Auto Explorer deshabilitado. No reemplace la configuración de gráficos como un atajo para la solución de problemas del mod.

## Registros y soporte

En el perfil estándar Linux Flatpak, los registros suelen estar en `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Las rutas personalizadas pueden diferir. Revise los registros antes de compartirlos y elimine datos personales. Utilice las [plantillas de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) para obtener informes reproducibles.
