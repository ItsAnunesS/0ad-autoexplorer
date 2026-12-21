<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/hero.svg?v=fe20521bbc29" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/download.svg?v=e74f2df87d29" width="180" alt="Descarga"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/guide.svg?v=dedfed507226" width="180" alt="Le a guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/issues.svg?v=e599c07bdb68" width="180" alt="Informar dun problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/contribute.svg?v=e6369b6cbbce" width="180" alt="Contribuír"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ga.svg" width="34" height="26" alt="Galego" title="Galego"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Idiomas">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/scout.svg?v=a2e3d93a2c00" width="270" alt="Un explorador"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/squad.svg?v=55be9d4a90df" width="270" alt="Moverse xuntos"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/control.svg?v=4f1b35137656" width="270" alt="Mantéñase o control"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer engade exploración automática para a cabalería propia e os buques exploradores en **0 A.D. 0.28.0**. Envía un explorador ou selecciona varios para explorar xuntos. Este mod da comunidade independente ten licenza MIT.

## Comeza aquí

| Documentación | Finalidade |
| --- | --- |
| [Instalación](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-gl) | instala o mod e activa as súas dependencias. |
| [Uso](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-gl) | explora só, usa escuadróns e retoma o control manual. |
| [Actualizacións automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-gl) | integración opcional do lanzador de Linux Flatpak. |
| [Solución de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-gl) | comandos que faltan, modificacións incompatibles e exploración interrompida. |
| [Localización](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-gl) | traducións de xogos e páxinas Wiki traducidas. |
| [Desenvolvemento](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-gl) | arquitectura, probas, contribucións e lanzamentos. |

## Comportamento compatible

Só se poden explorar a cabalería e os barcos que posúan as clases `Ship` e `ScoutShip`. Quedan excluídos os comerciantes montados, os barcos de pesca, os buques comerciais, outros buques de guerra e as unidades estranxeiras. As seleccións mixtas crean escuadróns terrestres e navais separados e deixan unidades non elixibles nas súas tarefas existentes. Os comandos manuais cancelan a exploración só para os seus destinatarios.

Os escuadróns terrestres usan a formación de columnas pechadas do xogo. Os escuadróns navais comparten destinos a través do movemento de barcos nativos e esperan ou se reagrupan para permanecer xuntos. Os exploradores seguen os límites do terreo xa explorados sen revelar información oculta. Os barcos apuntan a auga de polo menos un metro de profundidade cunha marxe de costa explorada, incluíndo mares, ríos e lagos accesibles. O pathfinding nativo xestiona rutas e obstáculos; téntase de novo os destinos bloqueados. As tropas curables e os veciños da aldea poden retirarse automaticamente ao propio curandeiro compatible máis próximo cun 30% de saúde e retomar as súas tarefas anteriores ao 85%. Ambos os límites e a función son configurables. Os exploradores pausan a exploración durante a recuperación e, a continuación, únense ao seu escuadrón. Tres modos de enrutamento, estado de selección e avisos de descubrimento visibles axudan a xestionar a exploración. O modo multixogador segue sen ser validado e require modificacións coincidentes.

A recollida automática de tesouros está habilitada para os exploradores activos. Un membro do escuadrón recolle cofres visibles nas proximidades, carga e tesouros de naufraxios aos que pode chegar o movemento nativo e, a continuación, reúnese á exploración. Desactiva a recollida nas opcións de AutoExplorer. Os pecios decorativos e os depósitos de recursos ordinarios non son tesouros.

A memoria de danos e a avaliación do risco visible dos inimigos axudan aos exploradores a evitar zonas perigosas e desvíos do tesouro. Ambos son configurables nas opcións de AutoExplorer. Se non existe un destino seguro coñecido, o escuadrón espera e reinténtao en lugar de finalizar a exploración.

As rutas complementarias axudan a escuadróns separados a cubrir diferentes áreas. Os escuadróns terrestres e acuáticos coordinen de forma independente utilizando os seus destinos actuais, os corredores de rutas e os movementos observados recentes. A coordinación está habilitada por defecto, con separación configurable e memoria de cobertura; Aínda se poden compartir pasos estreitos e fronteiras seguras limitadas.

## Idiomas de documentación

O inglés é a documentación predeterminada e canónica. O selector de idiomas ofrece os mesmos sete temas de documentación en inglés dos Estados Unidos e as 27 locais de tradución admitidas polo mod, incluído o inglés británico. As edicións do wiki usan a lista de configuración reais en `docs/wiki-locales.json`, contrastada cos catálogos de modificacións reais. As páxinas non cambian automaticamente segundo o idioma do teu xogo ou GitHub.

Producíronse novas edicións traducidas con tradución automática e precisan a revisión por parte de falantes con fluidez. As comprobacións de cobertura e navegación non proban a precisión lingüística.

[Versións](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Código fonte](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Informar dun problema](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
