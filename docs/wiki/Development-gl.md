<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/header.svg?v=a7d670f84b34" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/download.svg?v=e74f2df87d29" width="180" alt="Descarga"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/guide.svg?v=dedfed507226" width="180" alt="Le a guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/issues.svg?v=e599c07bdb68" width="180" alt="Informar dun problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/contribute.svg?v=e6369b6cbbce" width="180" alt="Contribuír"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ga.svg" width="34" height="26" alt="Galego" title="Galego"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Desenvolvemento

Use Node.js 24 e Python 3. Prefire Docker para verificacións locais reproducibles. O mod non ten dependencias de tempo de execución de npm; as ferramentas de lanzamento son dependencias de desenvolvemento fixadas.

## Arquitectura

| Camiño | Responsabilidade |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilidade do mando, selección de cabalerías e naves de exploración elegibles e consellos de ferramentas localizados nativos |
| `mod/simulation/components/zz_local_autoscout.js` | Enrutamento determinista, escuadróns, cancelación e consultas de estado da GUI de confianza |
| `mod/l10n/` | Catálogos e modelos nativos de gettext |
| `updater/` | Actualizador externo opcional do lanzador de Flatpak |
| `tests/` | Comprobacións de unidades, empaquetado, actualización, localización e Wiki; sondas de motor desbotables |
| `docs/wiki/` | As fontes das páxinas Wiki revisadas, incluídas todas as edicións locais admitidas |

Reutiliza as API de movemento nativas. A cabalería utiliza formacións nativas; os barcos utilizan a formación nula e o movemento de grupo distribuído nativo. Dividir as seleccións mixtas en grupos independentes terrestres e navais. Utilizar cada autorización de clase de movemento de buques e polo menos un metro de auga en mostras de destino coñecidos; nunca inspeccione mostras de costas ocultas. A busca nativa de rutas valida as rutas reais. Mantén un temporizador de xogador compartido e mantén o estado de cabalería gardado.

 Mantén o enrutamento determinista, serializable por estado e limitado polo procesamento. Non inspecciones terreos ocultos, emitas ordes a unidades estranxeiras nin introduzas a execución do código de host descargado.

## Verificacións obrigatorias

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Os cambios de simulación tamén precisan dunha proba real 0 A.D. 0.28.0 cando estean dispoñibles. `tests/naval-probe.js` executa tres barcos exploradores reais en `scenarios/treasure_islands`, comproba os obxectivos de auga, a cohesión, o progreso da exploración, a separación da cabalería, as ordes de pesca sen cambios e a cancelación manual parcial. Cargueo despois do compoñente de execución nun mod de proba desbotable e use un perfil XDG illado; nunca instale sondas no mod de produción. As sondas desbotables non deben enviarse. Executar sondas de localización ao cambiar a integración de localización nativa. Grava o que pasou e o que non se puido executar.

## Cada cambio de código

Engade probas automatizadas significativas para o comportamento ou contrato modificado, incluída a cobertura de regresión para as correccións. Actualiza a documentación existente afectada e as páxinas da Wiki en inglés relevantes no mesmo cambio. Actualiza tamén as súas contrapartes traducidas en todas as rexións admitidas. Este requisito tamén se aplica aos cambios internos: documentos de contratos, restricións ou procedementos de verificación relevantes. A revisión do código debe incluír probas, documentación existente e actualizacións de Wiki. O manifesto da rexión da Wiki debe coincidir cos catálogos de xogos; as probas tamén comproban exemplos técnicos e navegación lingüística.

O repositorio principal almacena as fontes Wiki para a súa revisión. Despois de que os cambios estables chegan a `master`, un mantedor publica esas páxinas no repositorio Git separado do Wiki e verifica as páxinas activas. Non trates as edicións de orixe só como unha publicación Wiki completa. O procedemento de publicación está en [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Lanzamentos

`master` é estable e `dev` é integración. Permanece na túa sucursal actual a menos que se autoricen cambios de sucursal. Use Conventional Commits. O CI exitoso en `master` usa release-it para determinar a versión, actualizar metadatos e rexistro de cambios, crear unha etiqueta e publicar recursos. Non superes manualmente as versións ou as etiquetas. Os compromisos de só documentación non requiren un lanzamento do xogo.

Consulte [instrucións do repositorio](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) e [directrices de contribución](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Contratos de recuperación e descubrimento

`mod/simulation/components/zz_local_recovery.js` envolve as notificacións de saúde nativas e valida os comandos de configuración sincronizados. Os xogadores de IA non se ven afectados ata que o seu propio comando de configuración permita a recuperación. A recuperación usa un temporizador de reprodutor compartido separado de 500 milisegundos mentres existen unidades pendentes ou en recuperación, con como máximo 32 novos candidatos por turno. Os propios curandeiros compatibles ordénanse por ID de entidade para os lazos de distancia deterministas. As filas de pedidos nativas gardadas son copias profundas; a propiedade, a morte, a guarnición, a cancelación manual e a saída da formación deben preservar os límites de control. As unidades totalmente curadas seguen sendo aptas para rematar a recuperación aínda que a saúde nativa as informe como non curables.

`mod/gui/options/zz_local_autoexplorer_options.js` engade unha categoría antes de que se conxelen as opcións nativas. `mod/gui/session/zz_local_recovery.js` sincroniza preferencias a través de comandos de rede, engade modo e IU de estado de recuperación e traduce mensaxes completas. O código de simulación nunca debe ler as preferencias locais directamente. A reprodución de repetición non publica comandos de preferencias.

`mod/simulation/components/zz_local_scout_notifications.js` consulta as identidades próximas pero comproba a visibilidade real antes de inspeccionar os metadatos da entidade. As celas de recursos e os límites de notificación son estado do xogador serializable. O descubrimento é informativo e non pode dirixir o enrutamento de estado oculto. `tests/recovery.test.cjs` abrangue a recuperación, reanudación, prioridade manual, validación, serialización, modos e privacidade de descubrimento. `tests/recovery-probe.js` comproba a retirada do curador real, a cura nativa e a reanudación automática da orde en `random/mainland` nun perfil illado. Mantén as sondas fóra dos arquivos de versións.

## Desvíos do tesouro

`mod/simulation/components/zz_local_treasures.js` reutiliza o temporizador de exploración compartido e a colección de tesouros nativos. As consultas espaciais devolven ID de tesouros próximos; a visibilidade actual debe preceder a todas as lecturas dos compoñentes de destino. A compatibilidade do colector nativo, a accesibilidade ao movemento, a propiedade neutra ou propia e o territorio coñecido limitan aos candidatos. Os ID de entidades rompen de forma determinista os lazos de distancia. As reservas por grupo evitan asignacións propias duplicadas sen fusionar escuadróns de terra e auga.

O estado do tesouro e os prazos de reintento limitados son campos de grupo simples serializables. Poñer en cola unha parada nativa despois da recollida para evitar que o encadeamento de tesouros próximos predeterminado do xogo pase por alto a selección validada. A cancelación nunca debe deter a un colector controlado manualmente, estranxeiro, curativo ou en fuga. As configuracións da GUI coincidentes son comandos sincronizados e configuracións antigas sen unha bandeira do tesouro que mantén activada a colección.

`tests/treasures.test.cjs` abrangue a selección, a privacidade, a accesibilidade, a coordinación do escuadrón, as reservas, a interrupción, os reintentos e o estado gardado. `tests/treasure-probe.js` funciona en `scenarios/treasure_islands` nun perfil illado, revisa dúas cabalerías e dous barcos exploradores, recolle metal, carga flotante e un naufraxio, verifica as recompensas nativas e confirma a continuación da exploración. Nunca envíe sondas.

## Perigo observado e avaliación da ruta

`mod/simulation/components/zz_local_scout_risk.js` envolve os cambios nativos de saúde sen ler as entidades atacantes. Só os exploradores activos rexistran a súa propia posición de dano. Os rexistros de reprodutores simples usan celas de 32 metros específicas de dominio, tempos de caducidade de simulación, un límite de 64 rexistros e desaloxo determinista. As configuracións son comandos sincronizados validados; as configuracións antigas sen campos de risco reciben os valores predeterminados documentados.

O temporizador de exploración compartido actualiza as instantáneas das ameazas visibles unha vez por segundo. As consultas espaciais nativas cobren 192 metros ao redor de exploradores activos; a visibilidade real debe preceder a todas as lecturas dos compoñentes inimigos. A propiedade do inimigo, a saúde, os ataques daniños admitidos, a compatibilidade dos ataques nativos, o alcance e as pegadas definen como máximo 64 círculos por dominio. Non consulte as posicións ocultas dos atacantes nin siga os inimigos empañados. As instantáneas de risco e a memoria deben sobrevivir á serialización.

As probas de círculos e segmentos puros validan o corredor recto proposto por cada membro do escuadrón. Permítese a fuga cara ao exterior cando xa está dentro dun círculo; os destinos inseguros seguen excluídos. Un escuadrón exposto pode escoller un punto de escape intermedio explorado sen precisar unha fronteira. Os escuadróns bloqueados conservan a automatización e reinténtanos unha vez por segundo. A selección de tesouros, a recollida activa e o reagrupamento deben utilizar as mesmas comprobacións de ruta mentres se conservan a prioridade de evasión manual, curativa e nativa. O camiño nativo pode virar arredor dos obstáculos; este é un filtrado de waypoints máis que un buscador de rutas de substitución.

`tests/risk.test.cjs` abrangue límites de visibilidade, propiedade, compatibilidade de ataque, pegadas, cruces de rutas, escape, espera, caducidade, límites de estado, serialización e interrupción do tesouro. `tests/risk-probe.js` execútase en `random/mainland` nun perfil illado 0 A.D. 0.28.0. Usa dúas cabalerías e unha torre de defensa inimiga real, comproba a detección nativa, os destinos seguros dos escuadróns ou a espera, danos a memoria, a caducidade e a cancelación manual parcial. Nunca envíe sondas.

## Contratos complementarios de ruta

`mod/simulation/components/zz_local_scout_coordination.js` constrúe preferencias de ruta transitorias por dominio desde os destinos fronteirizos activos e as posicións actuais doutros escuadróns de propiedade. Os membros de curación, evasión, reagrupamento, tesouro, bloqueados, inválidos e estranxeiros non deben ter reclamacións fronteira en directo. As reservas de destino exacto cóntanse independentemente para a terra e a auga. As reservas duplicadas non se deben perder cando un escuadrón replanifica.

O temporizador de exploración compartido mostra as posicións reais de exploración unha vez por segundo en celas de 48 metros específicas do grupo. O estado do xogador contén como máximo 256 rexistros de cobertura simple, caducidade e desafiuzamento deterministas e a seguinte hora de mostra. Conservar o estado gardado; as configuracións antigas sen campos de coordinación usan os valores predeterminados documentados. A desactivación da coordinación borra a cobertura e o seu prazo de mostra.

O planificador de fronteiras aplica a coordinación só despois das comprobacións de visibilidade, terreo, propiedade, camiños bloqueados e riscos. A presión de gol e ruta en directo é máis forte que a presión de cobertura recente. Compáranse os corredores rectos despois de recortar os seus primeiros 32 metros. As preferencias nunca fan que o único candidato seguro non sexa elixible. Coordinación de derivación das vías de escape. Recalcular preferencias só para novos destinos, sen introducir temporizadores adicionais nin anular o movemento activo.

`tests/coordination.test.cjs` abrangue a separación, cruzamento de corredores, propiedade, illamento de dominios, cobertura observada, caducidade, serialización, estado limitado, reclamacións en pausa, cancelación manual, alternativas limitadas e configuración desactivada. `tests/coordination-probe.js` execútase en `scenarios/treasure_islands` nun perfil illado 0 A.D. 0.28.0. Comeza dous escuadróns terrestres e dous navais, verifica o estado do grupo distinto, as áreas de destino separadas, o progreso da exploración, a cobertura e a liberación manual da reclamación. Nunca envíe sondas.

<!-- documentation-tooling:start -->

## Deseño de documentación

Os elementos visuais da documentación e o READMEs traducido xéranse a partir do manifesto da rexión, a copia localizada e o contido Wiki. Execute o xerador de documentación despois de editar estas fontes; a validación rexeita a saída obsoleta. Revisa todos os idiomas ao cambiar o texto da tarxeta ou a navegación.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
