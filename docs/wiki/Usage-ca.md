<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/header.svg?v=41291a81a72c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/download.svg?v=e831eae00f8c" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/guide.svg?v=2bee14cbb124" width="180" alt="Llegiu la guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/issues.svg?v=c5c685eb0bcf" width="180" alt="Informa d&#x27;un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/contribute.svg?v=452924283511" width="180" alt="Contribueix"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ct.svg" width="34" height="26" alt="Català" title="Català"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Idiomes">🌐</a></p>

<!-- presentation:end -->

# Ús

## Un explorador

Seleccioneu una unitat de cavalleria o un vaixell d'exploració i feu clic a **AUTO**. La informació sobre eines és **Explora automàticament**. La cavalleria explora la terra; Els vaixells escoltes exploren l'aigua. Queden excloses altres classes de vaixells. Els exploradors utilitzen una posició passiva i la seva posició anterior es restaura quan s'atura l'exploració.

## Un equip

Seleccioneu diverses unitats aptes i feu clic a **AUTO** una vegada. La informació sobre eines és **Explora automàticament en grup**. Una activació crea un equip de cavalleria i un equip naval separat quan se seleccionen ambdós tipus. Cada equip comparteix les seves pròpies destinacions, es reagrupa quan està molt separat i espera els seus membres.

La cavalleria utilitza la formació de columna tancada del joc. Els vaixells no poden utilitzar formacions terrestres, de manera que els escamots navals utilitzen el moviment dels grups de vaixells natius cap a destinacions comunes. Les activacions per separat creen equips independents. Infanteria, civils, comerciants muntats, vaixells de pesca, vaixells comercials, altres vaixells de guerra i unitats estrangeres mantenen les seves tasques existents.

## Atura o redirigeix

Feu clic a **AUTO** de nou quan les unitats elegibles seleccionades ja s'estan explorant. La informació sobre eines es converteix en **Atura l’exploració automàtica**. Les ordres manuals normals també cancel·len l'exploració dels seus destinataris. El comandament d'un membre deixa actius la resta d'aquest equip i altres equips.

## Límits

El mod mai revela el terreny ocult ni llegeix les profunditats d'aigua ocultes ni la propietat de l'enemic. Les destinacions navals necessiten almenys un metre d'aigua i un marge ja explorat que coincideixi amb l'autorització de moviment dels vaixells. Mars, rius accessibles i llacs es qualifiquen; aquest és un filtre d'aigua, no un detector d'aigua salada. Els vaixells mai exploren la terra i la cavalleria mai explora l'aigua.

La cerca nativa gestiona les costes, els obstacles i les rutes connectades. Les destinacions inaccessibles es bloquegen temporalment i es prova un altre objectiu. El mod no s'embarca, descarrega, pesca o comercialitza automàticament, garanteix una cobertura completa ni garanteix la supervivència d'un explorador. Un vaixell escolta ja pot portar passatgers; l'exploració no els canvia.

Si un explorador s'atura de manera inesperada, consulteu [Resolució de problemes](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ca).

## Recuperació automàtica

Obriu les opcions del joc nadiu i seleccioneu la categoria AutoExplorer. La recuperació està activada de manera predeterminada per a les tropes curables i els habitants del poble, incloses les unitats que no estan explorant. Amb un 30% de salut o per sota, una unitat corre cap al propi sanador compatible més proper i espera dins del rang de curació. El sanador manté el seu comportament normal; el mod mai roba un curandero aliat ni substitueix les ordres manuals d'un sanador.

Amb un 85% de salut, la unitat reprèn la seva cua d'ordres desades, com ara reunir, construir, moure's o combatre. En canvi, un explorador es torna a unir al seu equip original. Canvieu els dos percentatges o desactiveu la recuperació a les opcions. El límit del currículum ha de superar el límit de retirada; les combinacions no vàlides utilitzen el 30% i el 85%.

Sense un sanador quan es produeix un dany, la unitat manté les seves ordres actuals. Si el seu curador desapareix després de començar la retirada, en busca un altre; si no n'hi ha cap, s'espera fins que n'hi hagi un o que faci una comanda manual. Una ordre manual cancel·la la recuperació i té prioritat durant deu segons. La recuperació reacciona als esdeveniments de dany i activa la funció; no explora contínuament els exèrcits ociosos. La recerca nativa encara determina si es pot arribar a un sanador. La recuperació no pot garantir la supervivència.

## Modes d'exploració i estat

El botó de mode fa que tot l'equip actiu seleccionat recorre aquests modes. Seleccionar un membre de l'equip canvia aquest equip; els escamots terrestres i navals separats romanen separats. La categoria d'opcions estableix el valor predeterminat per als equips nous.

| Mode | Preferència d'encaminament |
| --- | --- |
| Equilibrat | fronteres properes ponderades per l'espai inexplorat circumdant. |
| A prop | frontera més propera coneguda per cobrir primer la zona circumdant. |
| Llarga distància | fronteres més conegudes per ampliar més aviat l'escoltisme. |

Els modes canvien la preferència de destinació, no la velocitat de moviment, la visibilitat o l'elegibilitat del terreny. La cavalleria encara es queda a terra i els vaixells escoltes a l'aigua. La informació sobre eines AUTO informa d'exploració, reagrupament, evasió del perill, esperant una altra ruta o cap frontera accessible. Una icona de curació informa de la retirada, la recuperació de la salut o l'espera d'un sanador per a les unitats de recuperació seleccionades.

## Avisos de descoberta

Els exploradors actius poden informar de menjar, peix, fusta, pedra, metall i centres cívics enemics visibles al xat local, amb les coordenades del mapa. Desactiveu aquests avisos a les opcions de l'Explorer automàtic. Només les entitats visibles actualment dins de la visió d'un explorador es qualifiquen; no s'inspeccionen les entitats enfosquides i ocultes. Els avisos són locals per al jugador, no missatges enviats als oponents.

La primera exploració estableix una línia de base. Les exploracions posteriors s'executen cada dos segons de simulació, fusionen recursos del mateix tipus dins de cel·les de quadrícula de 128 metres, prioritzen els centres enemics i emeten com a màxim un avís cada quinze segons. Els descobriments durant el refredament es fusionen sense una inundació retardada. El rècord està limitat a 1.024 àrees per jugador. Els avisos signifiquen la primera observació per part dels exploradors actius, no necessàriament un recurs que el jugador no hagi vist mai abans.

## Col·lecció de tresors

Els exploradors actius recullen automàticament tresors visibles propers, com ara cofres de recursos, càrrega flotant i naufragis col·leccionables. Això està activat per defecte i es pot desactivar a les opcions d'Explorer automàtic. Els objectes han de tenir el component de tresor natiu; els derelictes decoratius, les mines, els boscos i els recursos ordinaris recol·lectables no són qualificats.

Un membre elegible recull mentre la resta de l'equip espera. El tresor i el col·leccionista més propers accessibles es seleccionen conjuntament, amb llaços deterministes d'identitat d'entitat. Els esquadrons de cavalleria i navals mantenen objectius separats i reserven tresors per evitar enviar diversos esquadrons propis a la mateixa recompensa. La col·lecció utilitza l'habilitat, el temps i la recompensa natius del joc. No es crea cap recurs directament pel mod.

Només els tresors neutres o propis visibles actualment dins la visió d'un explorador, com a màxim a 64 metres de distància, es classifiquen. El territori enemic està exclòs. L'accessibilitat dels moviments natius manté la cavalleria a terra i els vaixells en aigües navegables, inclosa la recollida des de la vora d'un gran naufragi quan es pot arribar. La visibilitat es comprova abans de les metadades de destinació. La descripció d'eina AUTO mostra l'estat de la col·lecció.

Després de la recollida, un objectiu pres o desaparegut, o la cancel·lació, l'equip reprèn l'exploració i es reagrupa si cal. Les ordres manuals, la recuperació del sanador i l'evasió nativa tenen prioritat. La desactivació de la recollida finalitza els desviaments actius. Les cerques s'executen una vegada per segon de simulació per equip actiu mitjançant el temporitzador d'exploració existent. Un desviament aturat s'abandona després de deu segons sense progressar, o trenta segons en total; Els objectius fallits esperen seixanta segons abans de tornar a intentar-ho, amb un màxim de 128 entrades de reintent per equip.

## Memòria de perill i amenaces visibles

Obriu les opcions de l'Explorer automàtic per configurar les dues garanties independents. Tots dos estan activats per defecte. La memòria de danys registra on es va ferir un explorador actiu, fins i tot si l'atacant estava amagat; mai localitza aquest atacant. Els records de la terra i de l'aigua estan separats. Nous danys refresquen la zona. La desactivació de la memòria esborra els seus registres.

| Configuració | Per defecte | Valors permesos |
| --- | --- | --- |
| Durada de la memòria de danys | 120 segons | 15 a 600 segons |
| Radi de l'àrea de dany | 48 metres | 16 a 128 metres |
| Marge de rang d'atac extra enemic | 24 metres | 8 a 64 metres |

L'avaluació del risc visible té en compte les unitats enemigues i les estructures armades que poden danyar aquest explorador, inclosos soldats, grups, torres i fortaleses individuals. Les habilitats només de captura i només de matança no compten. El radi d'evitació inclou l'abast de l'arma, les mides d'unitat i estructura i el marge configurat. Les amenaces en moviment o recentment ocultes es reavaluen cada segon de simulació; mai se segueixen les posicions de l'enemic ocult.

Els exploradors rebutgen les destinacions i els segments de waypoint rectes que creuen cercles perillosos. Si ja està exposat, l'equip busca primer una ruta cap a l'exterior al terreny explorat. Si no hi ha cap ruta segura coneguda disponible, la informació sobre eines AUTO informa que està esperant una ruta més segura. L'exploració es manté activada i es torna a intentar una vegada per segon a mesura que les amenaces es mouen o els records caduquen. Els desviaments del tresor i el reagrupament utilitzen els mateixos controls de risc.

Les ordres manuals i la recuperació del curandero conserven la prioritat i el seu comportament de moviment natiu. Les garanties s'apliquen a l'exploració, no a les ordres que doneu manualment o a la ruta de retirada del curandero. Canvieu els llindars o desactiveu qualsevol salvaguarda si un pas estret roman bloquejat. Canviar la durada de la memòria afecta nous registres de danys; el radi també s'aplica als registres existents.

Les comprovacions de risc utilitzen enemics visibles actualment a 192 metres dels exploradors actius, fins a 64 àrees d'amenaça per domini de moviment i com a màxim 64 àrees de dany recordades per jugador. Les ubicacions dels danys es fusionen en cel·les de 32 metres. Les comprovacions són heurístiques conservadores per a la selecció de waypoints. La recerca nativa encara gestiona el terreny i els obstacles i pot doblegar una ruta; aquests controls no garanteixen la supervivència ni prediuen reforços invisibles.

## Rutes complementàries de la plantilla

Comença l'exploració per separat per a cada equip que vulguis coordinar. Les unitats activades juntes continuen sent un equip per domini de moviment. Diferents esquadres de terra prefereixen diferents zones; els esquadrons navals es coordinen amb altres esquadres navals de manera independent. La funció està activada de manera predeterminada a les opcions d'Explorer automàtic.

| Configuració | Per defecte | Valors permesos |
| --- | --- | --- |
| Separació d'exploració desitjada | 96 metres | 48 a 240 metres |
| Memòria de cobertura recent | 90 segons | 15 a 300 segons |

Les noves destinacions prefereixen zones allunyades dels gols d'altres equips i passadissos de ruta recta. Les posicions recents visitades per altres equips reben una preferència d'evitació menor. Un equip no penalitza el seu propi rastre. Els primers 32 metres de cada corredor previst queden exclosos de la comparació de corredors, la qual cosa permet als grups sortir de la mateixa base. Els objectius encara influeixen en la selecció de l'àrea allà.

Es tracta de preferències més que de territoris exclusius. Si només hi ha una frontera segura o un pas estret disponible, els equips poden compartir-lo en lloc d'aturar-se. Els modes d'encaminament existents encara s'apliquen. La coordinació no divideix un equip, fusiona equips, revela un terreny ocult ni garanteix una superposició zero. La recerca nativa de camins pot girar al voltant d'obstacles i utilitzar passatges compartits.

Les comprovacions de perill, l'evasió nativa, la recuperació del sanador i les ordres manuals mantenen la prioritat. Els equips exposats ignoren la coordinació mentre escapen. Els equips que s'aturen per a la curació, el reagrupament, el perill o la recollida de tresors alliberen les seves reivindicacions frontereres en directe; la cobertura observada recentment roman fins al seu venciment. La propietat del tresor i les reserves de recollida mantenen el seu comportament actual.

Desactiveu les rutes complementàries per eliminar les preferències d'àrea i corredor i esborrar la memòria de cobertura. Es manté l'antiga evitació de la destinació exacta. Els canvis s'apliquen quan es planifica la propera destinació, sense interrompre constantment els equips en moviment. Els canvis de durada de la cobertura afecten les mostres noves o actualitzades. Els canvis de separació afecten la següent elecció de destinació.

La cobertura mostra les posicions reals de l'explorador de propietat una vegada per segon de simulació en cel·les de 48 metres, amb un màxim de 256 registres per jugador i una identitat de grup independent a cada registre. Els registres caducats desapareixen automàticament. La memòria de cobertura registra les posicions observades, no les destinacions no visitades. La coordinació no llegeix mai les metadades de l'enemic ni el terreny ocult.
