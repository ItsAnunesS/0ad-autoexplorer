<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/header.svg?v=7150f369210f" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/download.svg?v=5c3754ca04e4" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/guide.svg?v=547eda0e3a9b" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/issues.svg?v=361a47e70797" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/contribute.svg?v=671e6d7f414b" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pt.svg" width="34" height="26" alt="Português (Portugal)" title="Português (Portugal)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Desenvolvimento

Utilize o Node.js 24 e o Python 3. Prefira o Docker para verificações locais reproduzíveis. O mod não tem dependências de tempo de execução npm; ferramentas de lançamento são dependências de desenvolvimento fixadas.

## Arquitetura

| Caminho | Responsabilidade |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilidade do comando, seleção de cavalaria elegível e navio de reconhecimento e dicas de ferramentas nativas localizadas |
| `mod/simulation/components/zz_local_autoscout.js` | Encaminhamento determinístico, grupos, cancelamento e consultas de estado de GUI fiáveis ​​​​ |
| `mod/l10n/` | Catálogos e modelos gettext nativos |
| `updater/` | Atualizador externo opcional do iniciador Flatpak |
| `tests/` | Verificações de unidade, embalagem, atualizador, localização e Wiki; sondas descartáveis ​​para motores |
| `docs/wiki/` | Fontes de páginas Wiki revistas, incluindo todas as edições de localidade suportadas |

Reutilize as APIs de movimento nativas. A cavalaria utiliza formações nativas; os navios utilizam a formação nula e o movimento de grupo distribuído nativo. Divida as seleções mistas em grupos terrestres e navais independentes. Utilizar a autorização de classe de movimento de cada navio e pelo menos um metro de água em amostras de destino conhecidas; nunca inspecione amostras ocultas da costa. O pathfinding nativo valida rotas reais. Mantenha um cronómetro de jogador partilhado e preserve o estado salvo da cavalaria.

 Mantenha o encaminhamento determinístico, serializável por estado e limitado pelo processamento. Não inspecione terrenos ocultos, emita comandos para unidades de outros jogadores ou introduza a execução de código host descarregado.

## Verificações obrigatórias

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

As alterações na simulação também necessitam de um teste 0 A.D. 0.28.0 real, quando disponível. `tests/naval-probe.js` opera três navios de reconhecimento reais em `scenarios/treasure_islands`, verifica alvos aquáticos, coesão, progresso de exploração, separação da cavalaria, ordens de pesca inalteradas e cancelamento manual parcial. Carregue-o após o componente de tempo de execução num mod de teste descartável e utilize um perfil XDG isolado; nunca instale probes no mod de produção. As sondas descartáveis ​​não devem ser enviadas. Execute sondagens de localização ao alterar a integração de localização nativa. Registe o que passou e o que não pôde ser executado.

## Cada alteração de código

Adicione testes automatizados significativos para o comportamento ou contrato alterado, incluindo cobertura de regressão para correções. Atualize a documentação existente afetada e as páginas Wiki em inglês relevantes na mesma alteração. Atualize também as suas contrapartes traduzidas em todas as localizações suportadas. Este requisito também se aplica a alterações internas: documente contratos, restrições ou procedimentos de verificação relevantes. A revisão do código deve incluir testes, documentação existente e atualizações da Wiki. O manifesto local da Wiki deve corresponder aos catálogos de jogos; os testes também verificam exemplos técnicos e a navegação na língua.

O repositório principal armazena as fontes Wiki para revisão. Assim que as alterações estáveis ​​chegam a `master`, um mantenedor publica estas páginas no repositório Git separado da Wiki e verifica as páginas ativas. Não trate as edições apenas da fonte como uma publicação Wiki completa. O procedimento de publicação está em [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Lançamentos

`master` é estável e `dev` é integração. Permaneça na sua filial atual, a menos que sejam autorizadas alterações de filial. Utilize Conventional Commits. CI bem-sucedido em `master` utiliza release-it para determinar a versão, atualizar metadados e changelog, criar uma etiqueta e publicar ativos. Não altere manualmente as versões ou as tags de lançamento. Os commits apenas de documentação não requerem o lançamento do jogo.

Consulte [instruções do repositório](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) e [orientações de contribuição](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Contratos de recuperação e descoberta

O `mod/simulation/components/zz_local_recovery.js` agrupa as notificações de integridade nativas e valida os comandos de definições sincronizadas. Os jogadores de IA não são afetados até que o seu próprio comando de definições permita a recuperação. A recuperação utiliza um temporizador de jogador partilhado separado de 500 milissegundos enquanto existirem unidades pendentes ou em recuperação, com um máximo de 32 novos candidatos por turno. Os próprios curadores compatíveis são classificados por ID de entidade para laços de distância determinísticos. As filas de pedidos nativos guardados são cópias profundas; propriedade, morte, guarnição, cancelamento manual e saída da formação devem preservar os limites de controlo. As unidades totalmente curadas continuam elegíveis para completar a recuperação, mesmo que a saúde nativa as reporte como incuráveis.

`mod/gui/options/zz_local_autoexplorer_options.js` anexa uma categoria antes de as opções nativas serem congeladas. `mod/gui/session/zz_local_recovery.js` sincroniza as preferências através de comandos de rede, adiciona UI de modo e estado de recuperação e traduz mensagens completas. O código de simulação nunca deve ler diretamente as preferências locais. A reprodução repetida não publica comandos de preferência.

`mod/simulation/components/zz_local_scout_notifications.js` consulta identidades próximas, mas verifica a visibilidade real antes de inspecionar os metadados da entidade. As células de recursos e os limites de notificação são estados serializáveis ​​do leitor. A descoberta é informativa e não pode conduzir o encaminhamento de estado oculto. `tests/recovery.test.cjs` cobre a recuperação, retoma, prioridade manual, validação, serialização, modos e privacidade de descoberta. `tests/recovery-probe.js` verifica a retirada real do curador, a cura nativa e a retoma automática do pedido em `random/mainland` num perfil isolado. Mantenha as análises fora dos ficheiros de lançamento.

## Desvios de tesouro

`mod/simulation/components/zz_local_treasures.js` reutiliza o temporizador de reconhecimento partilhado e a coleção de tesouros nativos. As consultas espaciais devolvem IDs de tesouros próximos; a visibilidade atual deve preceder todas as leituras do componente de destino. A compatibilidade do coletor nativo, a acessibilidade ao movimento, a propriedade neutra ou própria e o território conhecido restringem os candidatos. Os IDs de entidade quebram os laços de distância de forma determinística. As reservas por grupo evitam atribuições duplicadas sem fundir esquadrões terrestres e aquáticos.

O estado do tesouro e os prazos de repetição limitados são campos de grupo serializáveis ​​simples. Coloque uma paragem nativa na fila após a recolha para evitar que o encadeamento de tesouro próximo padrão do jogo ignore a seleção validada. O cancelamento nunca deve impedir um coletor controlado manualmente, estrangeiro, curador ou em fuga. As definições da GUI correspondentes são comandos sincronizados e definições antigas sem bandeira de tesouro para manter a coleção ativada.

`tests/treasures.test.cjs` cobre a seleção, privacidade, acessibilidade, coordenação de esquadrões, reservas, interrupção, novas tentativas e estado guardado. `tests/treasure-probe.js` é executado em `scenarios/treasure_islands` num perfil isolado, verifica duas cavalarias e dois navios de reconhecimento, recolhe metal, carga flutuante e um naufrágio, verifica recompensas nativas e confirma a retoma da exploração. Nunca envie sondas.

## Perigo observado e avaliação da rota

`mod/simulation/components/zz_local_scout_risk.js` agrupa alterações de integridade nativas sem ler entidades invasoras. Apenas os exploradores ativos registam a sua própria posição de dano. Os registos simples do jogador utilizam células de 32 metros específicas do domínio, tempos de expiração da simulação, um limite de 64 registos e despejo determinístico. As definições são comandos sincronizados validados; configurações antigas sem campos de risco recebem os padrões documentados.

O temporizador de exploração partilhado atualiza instantâneos de ameaças visíveis uma vez por segundo. As consultas espaciais nativas cobrem 192 metros em torno de exploradores ativos; a visibilidade real deve preceder todas as leituras dos componentes inimigos. A propriedade do inimigo, a saúde, os ataques prejudiciais suportados, a compatibilidade de ataques nativos, o alcance e as pegadas definem um máximo de 64 círculos por domínio. Não consulte posições ocultas do atacante nem siga inimigos nebulosos. Os instantâneos e a memória de risco devem sobreviver à serialização.

Os testes de círculo puro e de segmento validam o corredor reto proposto por cada membro do esquadrão. A fuga para o exterior é permitida quando já se encontra dentro de um círculo; os destinos inseguros continuam excluídos. Um esquadrão exposto pode escolher um ponto de fuga intermédio explorado sem precisar de uma fronteira. Os esquadrões bloqueados mantêm a automatização e tentam novamente uma vez por segundo. A seleção de tesouros, a recolha ativa e o reagrupamento devem utilizar as mesmas verificações de percurso, preservando a prioridade manual, de cura e de evasão nativa. A descoberta de caminhos nativos pode contornar obstáculos; esta é uma filtragem de pontos de passagem em vez de um pathfinder substituto.

`tests/risk.test.cjs` cobre limites de visibilidade, propriedade, compatibilidade de ataques, pegadas, cruzamentos de rotas, fuga, espera, expiração, limites de estado, serialização e interrupção de tesouro. `tests/risk-probe.js` é executado em `random/mainland` num perfil isolado 0 A.D. 0.28.0. Utiliza duas cavalarias e uma torre de defesa inimiga real, verifica a deteção nativa, destinos seguros ou espera de esquadrões, memória de danos, expiração e cancelamento manual parcial. Nunca envie sondas.

## Contratos de rotas complementares

`mod/simulation/components/zz_local_scout_coordination.js` cria preferências de rota transitórias por domínio a partir de destinos de fronteira ativa de outros esquadrões de propriedade e posições atuais. Os membros curados, evasivos, reagrupados, tesouros, bloqueados, inválidos e estrangeiros não devem ter reivindicações fronteiriças ativas. As reservas de destino exato são contabilizadas de forma independente para a terra e a água. As reservas duplicadas não devem ser perdidas quando um esquadrão é replaneado.

O cronómetro de exploração partilhado recolhe amostras de posições reais de reconhecimento uma vez por segundo em células de 48 metros específicas do grupo. O estado do jogador contém um máximo de 256 registos de cobertura simples, expiração e despejo determinísticos e o próximo horário de amostra. Preservar o estado salvo; configurações antigas sem campos de coordenação utilizam os padrões documentados. Desativar a coordenação limpa a cobertura e o seu prazo de amostragem.

O planeador de fronteiras aplica a coordenação apenas após verificações de visibilidade, terreno, propriedade, caminho bloqueado e risco. A pressão do golo e da rota ao vivo é mais forte do que a pressão de cobertura recente. Os corredores retos são comparados após o corte dos primeiros 32 metros. As preferências nunca tornam o único candidato seguro inelegível. As rotas de fuga contornam a coordenação. Recalcule as preferências apenas para novos destinos, sem introduzir temporizadores extra ou substituir o movimento ativo.

`tests/coordination.test.cjs` cobre a separação, cruzamento de corredores, propriedade, isolamento de domínios, cobertura observada, expiração, serialização, estado limitado, reivindicações pausadas, cancelamento manual, alternativas limitadas e definições desativadas. `tests/coordination-probe.js` é executado em `scenarios/treasure_islands` num perfil isolado 0 A.D. 0.28.0. Inicia dois esquadrões terrestres e dois navais, verifica o estado de grupos distintos, áreas de destino separadas, progresso de exploração, cobertura e libertação manual de reivindicações. Nunca envie sondas.

<!-- documentation-tooling:start -->

## Design da documentação

Os elementos visuais da documentação e os READMEs traduzidos são gerados a partir do manifesto de idiomas, dos textos localizados e do conteúdo da Wiki. Execute o gerador de documentação depois de editar essas fontes; a validação rejeita ficheiros desatualizados. Revise todos os idiomas ao alterar textos dos cards ou a navegação.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
