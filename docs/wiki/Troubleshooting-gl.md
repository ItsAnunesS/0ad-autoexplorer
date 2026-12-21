[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting) | [Galego](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-gl) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting)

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
