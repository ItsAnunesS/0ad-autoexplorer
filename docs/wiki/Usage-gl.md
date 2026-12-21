<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/header.svg?v=a7d670f84b34" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/download.svg?v=e74f2df87d29" width="180" alt="Descarga"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/guide.svg?v=dedfed507226" width="180" alt="Le a guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/issues.svg?v=e599c07bdb68" width="180" alt="Informar dun problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/contribute.svg?v=e6369b6cbbce" width="180" alt="Contribuír"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ga.svg" width="34" height="26" alt="Galego" title="Galego"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Uso

## Un explorador

Selecciona unha unidade de cabalería ou un barco explorador e fai clic en **AUTO**. A información sobre ferramentas é **Explorar automaticamente**. A cabalería explora terras; Os barcos exploradores exploran a auga. Quedan excluídas outras clases de buques. Os exploradores usan unha postura pasiva e a súa posición anterior restablece cando se detén a exploración.

## Un escuadrón

Selecciona varias unidades aptas e fai clic en **AUTO** unha vez. A información sobre ferramentas é **Explorar automaticamente en grupo**. Unha activación crea un escuadrón de cabalería e un escuadrón naval separado cando se seleccionan ambos os tipos. Cada escuadrón comparte os seus propios destinos, reagrupa cando está moi separado e agarda polos seus membros.

A cabalería usa a formación de columnas pechadas do xogo. Os barcos non poden usar formacións terrestres, polo que os escuadróns navais usan o movemento de grupos de barcos nativos cara a destinos comúns. As activacións separadas crean escuadróns independentes. A infantería, os civís, os comerciantes montados, os barcos pesqueiros, os buques comerciais, outros buques de guerra e as unidades estranxeiras manteñen as súas tarefas existentes.

## Detén ou redirixe

Fai clic de novo en **AUTO** cando as unidades seleccionadas xa estean explorando. A información sobre ferramentas pasa a ser **Deter a exploración automática**. Os comandos manuais normais tamén cancelan a exploración dos seus destinatarios. Comando a un membro deixa o resto dese escuadrón e outros escuadróns activos.

## Límites

O mod nunca revela terreos ocultos nin le as profundidades de auga ocultas nin a propiedade do inimigo. Os destinos navais necesitan polo menos un metro de auga e unha marxe xa explorada que coincida coa autorización de movemento dos buques. Os mares, os ríos accesibles e os lagos cualifican; este é un filtro de auga, non un detector de auga salgada. Os barcos nunca exploran a terra e a cabalería nunca explora a auga.

O buscador nativo xestiona as costas, os obstáculos e as rutas conectadas. Os destinos inalcanzables están bloqueados temporalmente e téntase outro obxectivo. O mod non se embarca, descarga, pesca nin comercializa automaticamente, nin garante unha cobertura completa nin garante a supervivencia dun explorador. Un barco scout xa pode levar pasaxeiros; a exploración non os cambia.

Se un explorador se detén de forma inesperada, consulte [Solución de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-gl).

## Recuperación automática

Abre as opcións do xogo nativo e selecciona a categoría Explorador automático. A recuperación está habilitada de forma predeterminada para as tropas curables e os veciños da aldea, incluídas as unidades que non están explorando. Cun 30 % de saúde ou por debaixo, unha unidade corre cara ao propio curador compatible máis próximo e agarda dentro do rango de curación. O curandeiro mantén o seu comportamento normal; o mod nunca rouba a un cura aliado nin substitúe as ordes manuais dun curador.

Cun 85 % de saúde, a unidade retoma a súa cola de pedidos gardadas, como a reunión, a construción, o movemento ou o combate. No seu lugar, un explorador reúnese ao seu escuadrón orixinal. Cambia ambas as porcentaxes ou desactiva a recuperación nas opcións. O límite de currículo debe exceder o límite de retirada; combinacións non válidas usan 30% e 85%.

Sen un cura cando se producen danos, a unidade mantén as súas ordes actuais. Se o seu cura desaparece despois de comezar a retirada, busca outro; se non queda ningún, agarda ata que estea dispoñible un ou deas unha orde manual. Un comando manual cancela a recuperación e ten prioridade durante dez segundos. A recuperación reacciona aos eventos de dano e activa a función; non explora continuamente exércitos ociosos. A busca nativa aínda determina se se pode acceder a un curador. A recuperación non pode garantir a supervivencia.

## Modos de exploración e estado

O botón de modo fai circular todo o equipo activo seleccionado a través destes modos. A selección dun membro do equipo cambia ese equipo; os escuadróns terrestres e navais separados permanecen separados. A categoría de opcións establece o valor predeterminado para os novos equipos.

| Modo | Preferencia de enrutamento |
| --- | --- |
| Equilibrado | fronteiras próximas ponderadas polo espazo circundante inexplorado. |
| Preto | fronteira coñecida máis próxima para cubrir primeiro a zona circundante. |
| Longa distancia | fronteiras máis coñecidas para ampliar antes o escultismo. |

Os modos cambian a preferencia do destino, non a velocidade de movemento, a visibilidade ou a elegibilidade do terreo. A cabalería aínda permanece en terra e os barcos exploradores na auga. A información sobre ferramentas AUTO informa de exploración, reagrupación, evasión do perigo, esperando por outra ruta ou ningunha fronteira accesible. Unha icona de curación indica a retirada, a recuperación da saúde ou a espera dun sanador para as unidades de recuperación seleccionadas.

## Avisos de descubrimento

Os exploradores activos poden informar de alimentos, peixes, madeira, pedra, metal e centros cívicos inimigos visibles no chat local, coas coordenadas do mapa. Desactive estes avisos nas opcións de AutoExplorer. Só as entidades visibles actualmente dentro da visión dun explorador son cualificadas; non se inspeccionan as entidades neboadas e ocultas. Os avisos son locais para o xogador, non as mensaxes enviadas aos opoñentes.

A primeira exploración establece unha liña de base. Os escaneos posteriores realízanse cada dous segundos de simulación, fusionan recursos do mesmo tipo dentro de celas de cuadrícula de 128 metros, priorizan os centros inimigos e emiten como máximo un aviso cada quince segundos. Os descubrimentos durante o enfriamento únense sen unha inundación atrasada. O récord está limitado a 1.024 áreas por xogador. Os avisos significan a primeira observación dos exploradores activos, non necesariamente un recurso que o xogador nunca viu antes.

## Colección de tesouros

Os exploradores activos recollen automaticamente tesouros visibles nas proximidades, incluídos cofres de recursos, carga flotante e naufraxios coleccionables. Isto está activado de forma predeterminada e pódese desactivar nas opcións de AutoExplorer. Os obxectos deben ter o compoñente de tesouro nativo; os pecios decorativos, as minas, os bosques e os recursos ordinarios recolectables non se califican.

Un membro elixible recolle mentres o resto do equipo espera. O tesouro e o coleccionista máis próximos accesibles son seleccionados xuntos, con vínculos deterministas de entidade e ID. Os escuadróns de cabalería e naval manteñen obxectivos separados e reservan tesouros para evitar enviar varios escuadróns propios á mesma recompensa. A colección usa a habilidade, o tempo e a recompensa nativas do xogo. O mod non crea recursos directamente.

Só os tesouros neutros ou propios visibles actualmente dentro da visión dun explorador, como máximo a 64 metros de distancia, cualifican. Exclúese o territorio inimigo. A accesibilidade do movemento nativo mantén a cabalería en terra e os barcos en augas navegables, incluíndo a recollida do bordo dun gran pecio cando se pode alcanzar. A visibilidade compróbase antes dos metadatos de destino. A información sobre ferramentas AUTO mostra o estado da colección.

Despois da recollida, un obxectivo tomado ou desaparecido ou a cancelación, o escuadrón retoma a exploración e reagrupa-se se é necesario. Os comandos manuais, a recuperación do curador e a evasión nativa teñen prioridade. A desactivación da recollida pon fin aos desvíos activos. As buscas realízanse unha vez por segundo de simulación por escuadrón activo utilizando o temporizador de exploración existente. Un desvío atascado abórdase despois de dez segundos sen avance, ou trinta segundos en total; os obxectivos errados esperan sesenta segundos antes de reintento, con como máximo 128 entradas de reintento por escuadrón.

## Memoria de perigo e ameazas visibles

Abre as opcións de AutoExplorer para configurar as dúas salvagardas independentes. Ambos están activados por defecto. A memoria de danos rexistra onde un explorador activo resultou ferido, aínda que o atacante estivese oculto; nunca localiza ese atacante. Os recordos da terra e da auga están separados. Novos danos refresca a zona. Ao desactivar a memoria borra os seus rexistros.

| Configuración | Predeterminado | Valores permitidos |
| --- | --- | --- |
| Duración da memoria de danos | 120 segundos | 15 a 600 segundos |
| Raio da área de danos | 48 metros | 16 a 128 metros |
| Marxe de alcance de ataque extra do inimigo | 24 metros | 8 a 64 metros |

A avaliación do risco visible considera as unidades inimigas e as estruturas armadas que poden danar a ese explorador, incluídos soldados individuais, grupos, torres e fortalezas. As habilidades de só captura e de matanza non contan. O raio de evitación inclúe o alcance das armas, os tamaños das unidades e estruturas e a marxe configurada. As ameazas en movemento ou recentemente ocultas revalorízanse cada segundo de simulación; As posicións inimigas ocultas nunca son seguidas.

Os exploradores rexeitan destinos e segmentos de waypoint rectos que atravesan círculos perigosos. Se xa está exposto, o equipo busca primeiro unha ruta cara ao terreo explorado. Se non hai ningunha ruta segura dispoñible dispoñible, a información sobre ferramentas AUTO indica que está á espera dunha ruta máis segura. A exploración permanece activada e téntao de novo unha vez por segundo mentres se moven as ameazas ou caducan os recordos. Os desvíos do tesouro e o reagrupamento utilizan as mesmas comprobacións de risco.

Os comandos manuais e a recuperación do cura conservan a prioridade e o seu comportamento de movemento nativo. As garantías aplícanse á exploración, non ás ordes que dás manualmente nin á ruta de retirada do curador. Cambia os limiares ou desactiva calquera salvagarda se un paso estreito permanece bloqueado. Cambiar a duración da memoria afecta aos novos rexistros de danos; o raio tamén se aplica aos rexistros existentes.

As comprobacións de risco usan inimigos visibles actualmente a menos de 192 metros dos exploradores activos, ata 64 áreas de ameaza por dominio de movemento e, como máximo, 64 áreas de dano recordadas por xogador. As localizacións de danos únense en celas de 32 metros. As comprobacións son heurísticas conservadoras para a selección de waypoints. O buscador nativo aínda manexa o terreo e os obstáculos e pode dobrar unha ruta; estas comprobacións non garanten a supervivencia nin prevén reforzos invisibles.

## Rutas de escuadrón complementarias

Comeza a exploración por separado para cada equipo que queiras coordinar. As unidades activadas xuntas seguen sendo un escuadrón por dominio de movemento. Distintos escuadróns terrestres prefiren diferentes áreas; os escuadróns navais coordínanse con outros escuadróns navais de forma independente. A función está habilitada por defecto nas opcións de AutoExplorer.

| Configuración | Predeterminado | Valores permitidos |
| --- | --- | --- |
| Separación de exploración desexada | 96 metros | 48 a 240 metros |
| Memoria de cobertura recente | 90 segundos | 15 a 300 segundos |

Os novos destinos prefiren zonas afastadas das metas doutras escuadras e corredores de ruta recta. As posicións recentes visitadas por outros equipos reciben unha menor preferencia de evitación. Un escuadrón non penaliza o seu propio rastro. Os primeiros 32 metros de cada corredor planificado quedan excluídos da comparación de corredores, o que permite que os grupos abandonen a mesma base. Os goles aínda inflúen na selección da área alí.

Trátase de preferencias máis que de territorios exclusivos. Se só hai unha fronteira segura ou un paso estreito dispoñible, os escuadróns poden compartilo en lugar de parar. Aínda aplícanse os modos de enrutamento existentes. A coordinación non divide un escuadrón, fusiona escuadróns, revela terreos ocultos nin garante a superposición cero. O buscador nativo pode dar voltas ao redor de obstáculos e utilizar pasaxes compartidas.

As comprobacións de perigo, a evasión nativa, a recuperación do curador e os comandos manuais conservan a prioridade. Os escuadróns expostos ignoran a coordinación mentres escapan. Os escuadróns que fan unha pausa para curar, reagrupar, perigo ou recoller tesouros liberan as súas reivindicacións fronteira en directo; a cobertura observada recentemente permanece ata o seu vencemento. A propiedade do tesouro e as reservas de recollida manteñen o seu comportamento existente.

Desactiva as rutas complementarias para eliminar as preferencias de áreas e corredores e borrar a memoria de cobertura. A evitación de destino exacto máis antiga permanece. Os cambios aplícanse cando se planifica o próximo destino, sen interromper constantemente os equipos en movemento. Os cambios na duración da cobertura afectan ás mostras novas ou actualizadas. Os cambios de separación afectan á seguinte elección de destino.

A cobertura mostra as posicións reais dos exploradores de propiedade unha vez por segundo de simulación en celas de 48 metros, con como máximo 256 rexistros por xogador e unha identidade de grupo separada en cada rexistro. Os rexistros caducados desaparecen automaticamente. A memoria de cobertura rexistra as posicións observadas, non os destinos non visitados. A coordinación nunca le os metadatos do inimigo nin o terreo oculto.
