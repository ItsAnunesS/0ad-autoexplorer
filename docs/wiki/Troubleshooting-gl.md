<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/header.svg?v=a7d670f84b34" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/download.svg?v=e74f2df87d29" width="180" alt="Descarga"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/guide.svg?v=dedfed507226" width="180" alt="Le a guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/issues.svg?v=e599c07bdb68" width="180" alt="Informar dun problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/contribute.svg?v=e6369b6cbbce" width="180" alt="Contribuír"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ga.svg" width="34" height="26" alt="Galego" title="Galego"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Solución de problemas

## Falta o botón AUTO

Comproba que Auto Explorer está activado despois do xogo base, reinicia e selecciona a cabalería da súa propiedade ou un barco explorador. Quedan excluídos outros buques, comerciantes montados e unidades terrestres non de cabalería. As seleccións mixtas mostran o comando cando os exploradores elixibles están presentes. É posible que a insignia se traduza ao idioma do teu xogo.

## Mod incompatible ou faltante

Use 0 A.D. 0.28.0. Activa o xogo base e Auto Explorer xuntos. Para instalacións manuais, confirme que `local-autoscout/mod.json` existe directamente no directorio de modificacións de usuario. Descarga a versión correspondente en lugar de cambiar os seus metadatos de dependencia.

## O explorador fai pausas ou para

Un escuadrón pode esperar a que se reagrupe, un membro bloqueado ou unha ruta. Unha orde manual cancela a exploración para os seus destinatarios. A exploración completa ou a falta de destinos accesibles pode impedilo. A cabalería non pode cruzar a auga. Os barcos exploradores requiren augas suficientemente profundas cunha marxe explorada preto dos seus obxectivos e non poden cruzar terra entre mares ou lagos desconectados. Un escuadrón naval tamén pode esperar a un membro máis lento. Consulte [Uso](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-gl) para coñecer o comportamento esperado.

Se a exploración se detén repetidamente a pesar de ter acceso a terras inexploradas e sen ordes manuais, informa do mapa, das versións do xogo e do mod, das unidades seleccionadas, dos pasos de reprodución e dos rexistros pertinentes. Non asumas que todas as paradas teñen a mesma causa.

## Updater omite unha versión

Pecha o xogo despois de gardar e despois executa `--check` ou `--update`. Comproba a conectividade e a compatibilidade dos xogos. Un actualizador de host v0.2.0 necesita unha reinstalación manual antes de poder aceptar catálogos de tradución. As actualizacións erradas conservan o mod instalado. Consulte [Actualizacións automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-gl).

## Problemas de posición ou gráficos do rato

Este mod non configura a escala de visualización, o modo de xanela, os controladores ou a selección da GPU. Estes problemas requiren un diagnóstico separado do xogo e do escritorio. Informa da túa plataforma, versión do xogo, modo de visualización, resolución, escalado e se o problema tamén se produce con Auto Explorer desactivado. Non substitúa a configuración de gráficos como atallo de solución de problemas de modificación.

## Rexistros e soporte

No perfil estándar de Linux Flatpak, os rexistros adoitan estar baixo `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Os camiños personalizados poden diferir. Revisa os rexistros antes de compartilos e elimina os datos persoais. Use os [modelos de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) para informes reproducibles.

## Unha unidade ferida non se retira nin se retoma

Comprobe as opcións de AutoExplorer, os limiares de saúde e se un curador propio pode curar esa unidade. Os comandos manuais suprimen a retirada durante dez segundos. A recuperación non comeza sen un curador compatible. Usa a carreira nativa e a busca de camiños, polo que un curandeiro inalcanzable ou ocupado pode atrasar a curación. Se todos os curandeiros desaparecen durante a recuperación, a unidade agarda; emitir unha orde para tomar o control inmediatamente. O traballo gardado retomarase só despois do limiar de recuperación configurado. Ao desactivar a recuperación retomanse as tarefas gardadas.

## Demasiados avisos ou rutas de exploración inesperadas

Desactive os avisos de descubrimento ou escolle un modo predeterminado diferente nas opcións de AutoExplorer. O comando de modo cambia un escuadrón activo xuntos; a súa información sobre ferramentas mostra as preferencias actuais. As rutas de longa distancia favorecen fronteiras máis afastadas e non poden cruzar terreos prohibidos nin revelar información oculta.

## Non se recolle un cofre nin un pecio

Activa a recollida automática de tesouros nas opcións de AutoExplorer e activa a exploración. Só os tesouros autóctonos reais cualifican; non se pode recoller deste xeito un naufraxio decorativo ou un depósito de recursos ordinarios. O obxectivo debe ser visible actualmente, neutral ou propiedade, dentro do radio de busca, fóra do territorio inimigo e accesible pola clase de movemento nativa dese explorador. Un cofre sobre a auga necesita un colector naval accesible; a cabalería non pode cruzar o mar.

Unha unidade que recupera a saúde ou evita o perigo non recolle. Outro equipo propio xa pode reservar o obxectivo. Os camiños atascados tempo de espera e espera sesenta segundos antes de tentalo de novo. Un xogador competidor pode recoller primeiro o mesmo tesouro; O manexo nativo de recompensas evita recompensas duplicadas.

## Os exploradores están á espera dunha ruta máis segura

Busca inimigos armados visibles nas proximidades ou danos recentes ao explorador. O escuadrón permanece activado mentres espera e reinténtao despois de que unha ameaza se mova, se oculte ou caduque unha área lembrada. Pódese acceder a un cofre pero rexeitado porque o seu percorrido atravesa perigo. Os comandos manuais nativos sempre toman o control inmediatamente.

As opcións de AutoExplorer desactivan de forma independente a memoria de danos e a evitación visible dos inimigos. A memoria predeterminada é de 120 segundos e 48 metros; os inimigos visibles obteñen unha marxe de 24 metros máis aló do alcance das armas máis o espazo libre de pegada. Baixa estes valores para pasaxes estreitas se o desexa. Ao desactivar a memoria borra os seus rexistros. A recuperación para un curandeiro mantén a prioridade e non se desvía por estas garantías de exploración.

## Os equipos aínda comparten unha ruta ou zona

Crea activacións de exploración separadas; as unidades activadas xuntas pertencen ao mesmo escuadrón por dominio de movemento. Os escuadróns terrestres e acuáticos coordenan por separado. Aumente a separación desexada ou a memoria de cobertura nas opcións de AutoExplorer se quere unha separación de área máis forte.

A función prefire destinos e corredores complementarios sen reservar territorio exclusivo. Os pasaxes estreitos, as fronteiras seguras limitadas, a busca de camiños nativos e as fugas de seguridade aínda poden solaparse. Un escuadrón en movemento adopta preferencias actualizadas na súa próxima elección de destino. Os escuadróns en pausa liberan reclamacións en directo, mentres que as posicións xa observadas permanecen na memoria de cobertura ata o seu vencemento. A desactivación de rutas complementarias borra esa memoria e restablece as preferencias de enrutamento anteriores.
