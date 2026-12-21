<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/hero.svg?v=090c3d93ffb8" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/download.svg?v=56705761e767" width="180" alt="Baixar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/guide.svg?v=99a55ffa063a" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/issues.svg?v=7aa86c5240da" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/contribute.svg?v=3e2c81db9be4" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/br.svg" width="34" height="26" alt="Português (Brasil)" title="Português (Brasil)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Idiomas">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/scout.svg?v=c57f42747fda" width="270" alt="Um explorador"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/squad.svg?v=17562bec9041" width="270" alt="Avançar em grupo"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/control.svg?v=f14c82911d46" width="270" alt="Você mantém o controle"></a>
</p>

<!-- presentation:end -->

# Auto ExplorerWiki

Auto Explorer adiciona exploração automática para cavalaria própria e navios de reconhecimento em **0 A.D. 0.28.0**. Envie um batedor ou selecione vários para explorarem juntos. Este mod independente da comunidade usa a licença MIT.

## Comece aqui

| Documentação | Objetivo |
| --- | --- |
| [Instalação](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-pt-BR) | instale o mod e habilite suas dependências. |
| [Uso](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-BR) | explore sozinho, use grupos e retome o controle manual. |
| [Atualizações automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pt-BR) | integração opcional do iniciador Linux Flatpak. |
| [Solução de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pt-BR) | comandos ausentes, mods incompatíveis e exploração interrompida. |
| [Localização](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-pt-BR) | traduções de jogos e páginas Wiki traduzidas. |
| [Desenvolvimento](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-BR) | arquitetura, testes, contribuições e lançamentos. |

## Comportamento suportado

Somente cavalaria própria e navios com as classes `Ship` e `ScoutShip` podem explorar. Comerciantes montados, barcos de pesca, navios mercantes, outros navios de guerra e unidades de outros jogadores estão excluídos. As seleções mistas criam grupos terrestres e navais separados e deixam unidades inelegíveis em suas tarefas existentes. Os comandos manuais cancelam a exploração apenas para seus destinatários.

Os times terrestres usam a formação de coluna fechada do jogo. Os esquadrões navais compartilham destinos por meio do movimento de navios nativos e esperam ou se reagrupam para permanecerem juntos. Os batedores seguem os limites do terreno já explorado sem revelar informações ocultas. Os navios visam águas com pelo menos um metro de profundidade com uma margem costeira explorada, incluindo mares, rios e lagos acessíveis. Pathfinding nativo lida com rotas e obstruções; destinos bloqueados são tentados novamente. Tropas e aldeões próprios que possam ser curados podem recuar até o curandeiro próprio compatível mais próximo ao chegar a 30% de vida e retomar suas tarefas com 85%. Os limites e o recurso são configuráveis. Exploradores pausam a exploração durante a cura e depois voltam ao esquadrão. Três modos de exploração, status na seleção e avisos de descobertas visíveis ajudam a acompanhar o reconhecimento. O modo multijogador ainda não foi validado e exige os mesmos mods.

Exploradores ativos podem coletar baús, cargas e naufrágios coletáveis que estejam visíveis e acessíveis. Um integrante faz a coleta e depois o grupo continua a exploração. O recurso pode ser desligado nas opções do AutoExplorer. Destroços decorativos e depósitos de recursos comuns não são tesouros.

A memória de danos e a avaliação de risco do inimigo visível ajudam os exploradores a evitar áreas perigosas e desvios de tesouros. Ambos são configuráveis ​​nas opções do AutoExplorer. Se não existir nenhum destino seguro conhecido, o esquadrão espera e tenta novamente em vez de encerrar a exploração.

Rotas complementares ajudam esquadrões separados a cobrir áreas diferentes. Os esquadrões terrestres e aquáticos coordenam-se de forma independente usando seus destinos atuais, corredores de rotas e movimentos observados recentemente. A coordenação é habilitada por padrão, com separação configurável e memória de cobertura; passagens estreitas e fronteiras seguras limitadas ainda podem ser partilhadas.

## Idiomas de documentação

O inglês é a documentação padrão e canônica. O seletor de idioma fornece os mesmos sete tópicos de documentação em inglês dos EUA e todos os 27 locais de tradução suportados pelo mod, incluindo inglês britânico. As edições Wiki usam a lista de localidades em `docs/wiki-locales.json`, verificada em relação aos catálogos de mod reais. As páginas não mudam automaticamente com base no GitHub ou no idioma do jogo.

Novas edições traduzidas foram produzidas com tradução automática e necessitam de revisão por falantes fluentes. As verificações de cobertura e navegação não comprovam a precisão linguística.

[Lançamentos](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Código fonte](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Informar um problema](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
