<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/download.svg" width="180" alt="Descarga"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/guide.svg" width="180" alt="Le a guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/issues.svg" width="180" alt="Informar dun problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/contribute.svg" width="180" alt="Contribuír"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ga.svg" width="34" height="26" alt="Galego" title="Galego"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

> Tradución automática inicial. Aínda é necesario a revisión por parte de falantes fluídos.

# Solución de problemas

## Falta o botón AUTO

Comproba que Auto Explorer estea activado despois do xogo base, reinicia e selecciona a cabalería da súa propiedade. Quedan excluídos os comerciantes montados e os que non sexan de cabalería. As seleccións mixtas mostran o comando cando hai cabalería elixible. É posible que a insignia se traduza ao idioma do teu xogo.

## Mod incompatible ou faltante

Use 0 A.D. 0.28.0. Activa o xogo base e Auto Explorer xuntos. Para instalacións manuais, confirme que `local-autoscout/mod.json` existe directamente no directorio de modificacións de usuario. Descarga a versión correspondente en lugar de cambiar os seus metadatos de dependencia.

## O explorador fai pausas ou para

Un escuadrón pode esperar a que se reagrupe, un membro bloqueado ou unha ruta. Unha orde manual cancela a exploración para os seus destinatarios. A exploración completa ou a falta de destinos accesibles pode impedilo. Non se atravesan augas e zonas illadas. Consulte [Uso](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-gl) para coñecer o comportamento esperado.

Se a exploración se detén repetidamente a pesar de ter acceso a terras inexploradas e sen ordes manuais, informa do mapa, das versións do xogo e do mod, das unidades seleccionadas, dos pasos de reprodución e dos rexistros pertinentes. Non asumas que todas as paradas teñen a mesma causa.

## Updater omite unha versión

Pecha o xogo despois de gardar e despois executa `--check` ou `--update`. Comproba a conectividade e a compatibilidade dos xogos. Un actualizador de host v0.2.0 necesita unha reinstalación manual antes de poder aceptar catálogos de tradución. As actualizacións erradas conservan o mod instalado. Consulte [Actualizacións automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-gl).

## Problemas de posición ou gráficos do rato

Este mod non configura a escala de visualización, o modo de xanela, os controladores ou a selección da GPU. Estes problemas requiren un diagnóstico separado do xogo e do escritorio. Informa da túa plataforma, versión do xogo, modo de visualización, resolución, escalado e se o problema tamén se produce con Auto Explorer desactivado. Non substitúa a configuración de gráficos como atallo de solución de problemas de modificación.

## Rexistros e soporte

No perfil estándar Linux Flatpak, os rexistros adoitan estar baixo `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Os camiños personalizados poden diferir. Revisa os rexistros antes de compartilos e elimina os datos persoais. Use os [modelos de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) para informes reproducibles.
