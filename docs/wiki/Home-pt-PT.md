<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/hero.svg?v=05df48892e79" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/download.svg?v=5c3754ca04e4" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/guide.svg?v=547eda0e3a9b" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/issues.svg?v=361a47e70797" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/contribute.svg?v=671e6d7f414b" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pt.svg" width="34" height="26" alt="Português (Portugal)" title="Português (Portugal)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Idiomas">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/scout.svg?v=6084c986b4c6" width="270" alt="Um explorador"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/squad.svg?v=08e3200daf6b" width="270" alt="Avançar em grupo"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/control.svg?v=55504574e7c1" width="270" alt="Mantém o controlo"></a>
</p>

<!-- presentation:end -->

# Auto ExplorerWiki

Auto Explorer adiciona exploração automática para cavalaria própria e navios de reconhecimento em **0 A.D. 0.28.0**. Envie um batedor ou selecione vários para explorarem juntos. Este mod independente da comunidade usa a licença MIT.

## Comece aqui

| Documentação | Objetivo |
| --- | --- |
| [Instalação](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-pt-PT) | instale o mod e ative as suas dependências. |
| [Utilização](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-PT) | explore sozinho, utilize grupos e retome o controlo manual. |
| [Atualizações automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pt-PT) | integração opcional do iniciador Linux Flatpak. |
| [Resolução de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pt-PT) | comandos em falta, mods incompatíveis e exploração interrompida. |
| [Localização](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-pt-PT) | traduções de jogos e páginas Wiki traduzidas. |
| [Desenvolvimento](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-PT) | arquitetura, testes, contribuições e lançamentos. |

## Comportamento suportado

Apenas a cavalaria própria e os navios com as classes `Ship` e `ScoutShip` podem explorar. Estão excluídos os comerciantes montados, os barcos de pesca, os navios mercantes, outros navios de guerra e as unidades de outros jogadores. As seleções mistas criam grupos terrestres e navais separados e deixam unidades inelegíveis nas suas tarefas existentes. Os comandos manuais cancelam a exploração apenas para os seus destinatários.

As equipas terrestres utilizam a formação de coluna fechada do jogo. Os esquadrões navais partilham destinos através do movimento de navios nativos e esperam ou reagrupam-se para permanecerem juntos. Os batedores seguem os limites do terreno já explorado sem revelar informações ocultas. Os navios visam águas com pelo menos um metro de profundidade com uma margem costeira explorada, incluindo mares, rios e lagos acessíveis. O pathfinding nativo lida com rotas e obstruções; destinos bloqueados são novamente tentados. Tropas e aldeões próprios que possam ser curados podem recuar até o curandeiro próprio compatível mais próximo ao chegar a 30% de vida e retomar suas tarefas com 85%. Os limites e o recurso são configuráveis. Exploradores pausam a exploração durante a cura e depois voltam ao esquadrão. Três modos de exploração, status na seleção e avisos de descobertas visíveis ajudam a acompanhar o reconhecimento. O modo multijogador ainda não foi validado e exige os mesmos mods.

Exploradores ativos podem recolher baús, cargas e naufrágios que possam ser recolhidos que estejam visíveis e acessíveis. Um integrante faz a recolha e depois o grupo continua a exploração. O recurso pode ser desligado nas opções do AutoExplorer. Destroços decorativos e depósitos de recursos comuns não são tesouros.

A memória de danos e a avaliação de risco do inimigo visível ajudam os exploradores a evitar áreas perigosas e desvios de tesouros. Ambos são configuráveis ​​nas opções do AutoExplorer. Se não existir nenhum destino seguro conhecido, o esquadrão espera e tenta novamente em vez de terminar a exploração.

As rotas complementares ajudam esquadrões separados a cobrir áreas diferentes. Os esquadrões terrestres e aquáticos coordenam-se de forma independente utilizando os seus destinos atuais, corredores de rotas e movimentos observados recentemente. A coordenação está ativada por defeito, com separação configurável e memória de cobertura; passagens estreitas e fronteiras seguras limitadas podem ainda ser partilhadas.

## Línguas de documentação

O inglês é a documentação padrão e canónica. O seletor de idioma fornece os mesmos sete tópicos de documentação em inglês dos EUA e todos os 27 locais de tradução suportados pelo mod, incluindo o inglês britânico. As edições Wiki utilizam a lista de localizações em `docs/wiki-locales.json`, verificada em relação aos catálogos de mod reais. As páginas não mudam automaticamente com base no GitHub ou no idioma do jogo.

Novas edições traduzidas foram produzidas com tradução automática e necessitam de revisão por falantes fluentes. As verificações de cobertura e de navegação não comprovam a precisão linguística.

[Lançamentos](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Código fonte](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Informar um problema](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
