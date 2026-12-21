<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/header.svg?v=40b97d0b6f00" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/download.svg?v=56705761e767" width="180" alt="Baixar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/guide.svg?v=99a55ffa063a" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/issues.svg?v=7aa86c5240da" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/contribute.svg?v=3e2c81db9be4" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/br.svg" width="34" height="26" alt="Português (Brasil)" title="Português (Brasil)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Desenvolvimento

Use Node.js 24 e Python 3. Prefira Docker para verificações locais reproduzíveis. O mod não possui dependências de tempo de execução npm; ferramentas de lançamento são dependências de desenvolvimento fixadas.

## Arquitetura

| Caminho | Responsabilidade |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilidade do comando, seleção de cavalaria elegível e navio de reconhecimento e dicas de ferramentas nativas localizadas |
| `mod/simulation/components/zz_local_autoscout.js` | Roteamento determinístico, grupos, cancelamento e consultas de estado de GUI confiáveis ​​ |
| `mod/l10n/` | Catálogos e modelos gettext nativos |
| `updater/` | Atualizador externo opcional do iniciador Flatpak |
| `tests/` | Verificações de unidade, embalagem, atualizador, localização e Wiki; sondas descartáveis ​​para motores |
| `docs/wiki/` | Fontes de páginas Wiki revisadas, incluindo todas as edições de localidade suportadas |

Reutilize APIs de movimento nativas. A cavalaria utiliza formações nativas; os navios usam a formação nula e o movimento de grupo distribuído nativo. Divida as seleções mistas em grupos terrestres e navais independentes. Utilizar a autorização de classe de movimento de cada navio e pelo menos um metro de água em amostras de destino conhecidas; nunca inspecione amostras ocultas da costa. Pathfinding nativo valida rotas reais. Mantenha um cronômetro de jogador compartilhado e preserve o estado salvo da cavalaria.

 Mantenha o roteamento determinístico, serializável por estado e limitado pelo processamento. Não inspecione terrenos ocultos, emita comandos para unidades de outros jogadores ou introduza a execução de código host baixado.

## Verificações obrigatórias

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

As alterações na simulação também precisam de um teste 0 A.D. 0.28.0 real, quando disponível. `tests/naval-probe.js` opera três navios de reconhecimento reais em `scenarios/treasure_islands`, verifica alvos aquáticos, coesão, progresso de exploração, separação da cavalaria, ordens de pesca inalteradas e cancelamento manual parcial. Carregue-o após o componente de tempo de execução em um mod de teste descartável e use um perfil XDG isolado; nunca instale probes no mod de produção. Sondas descartáveis ​​não devem ser enviadas. Execute sondagens de localização ao alterar a integração de localização nativa. Registre o que passou e o que não pôde ser executado.

## Cada mudança de código

Adicione testes automatizados significativos para o comportamento ou contrato alterado, incluindo cobertura de regressão para correções. Atualize a documentação existente afetada e as páginas Wiki em inglês relevantes na mesma alteração. Atualize também suas contrapartes traduzidas em todas as localidades suportadas. Este requisito também se aplica a mudanças internas: documente contratos, restrições ou procedimentos de verificação relevantes. A revisão do código deve incluir testes, documentação existente e atualizações do Wiki. O manifesto local do Wiki deve corresponder aos catálogos de jogos; os testes também verificam exemplos técnicos e navegação no idioma.

O repositório principal armazena fontes Wiki para revisão. Depois que as mudanças estáveis ​​chegam a `master`, um mantenedor publica essas páginas no repositório Git separado do Wiki e verifica as páginas ativas. Não trate as edições apenas da fonte como uma publicação Wiki completa. O procedimento de publicação está em [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Lançamentos

`master` é estável e `dev` é integração. Permaneça em sua filial atual, a menos que alterações de filial sejam autorizadas. Utilize Conventional Commits. CI bem-sucedido em `master` usa release-it para determinar a versão, atualizar metadados e changelog, criar uma tag e publicar ativos. Não altere manualmente as versões ou tags de lançamento. Os commits apenas de documentação não exigem o lançamento do jogo.

Consulte [instruções do repositório](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) e [diretrizes de contribuição](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Contratos de recuperação e descoberta

`mod/simulation/components/zz_local_recovery.js` agrupa notificações de integridade nativas e valida comandos de configurações sincronizadas. Os jogadores de IA não são afetados até que seu próprio comando de configurações permita a recuperação. A recuperação usa um cronômetro de jogador compartilhado separado de 500 milissegundos enquanto existem unidades pendentes ou em recuperação, com no máximo 32 novos candidatos por turno. Os próprios curadores compatíveis são classificados por ID de entidade para laços de distância determinísticos. As filas de pedidos nativos salvos são cópias profundas; propriedade, morte, guarnição, cancelamento manual e saída da formação devem preservar os limites de controle. Unidades totalmente curadas permanecem elegíveis para concluir a recuperação, mesmo que a saúde nativa as relate como incuráveis.

`mod/gui/options/zz_local_autoexplorer_options.js` anexa uma categoria antes que as opções nativas sejam congeladas. `mod/gui/session/zz_local_recovery.js` sincroniza preferências por meio de comandos de rede, adiciona UI de modo e status de recuperação e traduz mensagens completas. O código de simulação nunca deve ler diretamente as preferências locais. A reprodução repetida não publica comandos de preferência.

`mod/simulation/components/zz_local_scout_notifications.js` consulta identidades próximas, mas verifica a visibilidade real antes de inspecionar os metadados da entidade. As células de recursos e os limites de notificação são estados serializáveis ​​do player. A descoberta é informativa e não pode conduzir o roteamento de estado oculto. `tests/recovery.test.cjs` cobre recuperação, retomada, prioridade manual, validação, serialização, modos e privacidade de descoberta. `tests/recovery-probe.js` verifica a retirada real do curador, a cura nativa e a retomada automática do pedido em `random/mainland` em um perfil isolado. Mantenha as análises fora dos arquivos de lançamento.

## Desvios de tesouro

`mod/simulation/components/zz_local_treasures.js` reutiliza o cronômetro de reconhecimento compartilhado e a coleção de tesouros nativos. Consultas espaciais retornam IDs de tesouros próximos; a visibilidade atual deve preceder todas as leituras do componente de destino. A compatibilidade do coletor nativo, a acessibilidade ao movimento, a propriedade neutra ou própria e o território conhecido restringem os candidatos. Os IDs de entidade quebram os vínculos de distância de forma determinística. As reservas por grupo evitam atribuições duplicadas sem fundir esquadrões terrestres e aquáticos.

O estado do tesouro e os prazos de repetição limitados são campos de grupo serializáveis ​​simples. Coloque uma parada nativa na fila após a coleta para evitar que o encadeamento de tesouro próximo padrão do jogo ignore a seleção validada. O cancelamento nunca deve impedir um coletor controlado manualmente, estrangeiro, curador ou em fuga. As configurações da GUI correspondentes são comandos sincronizados e configurações antigas sem uma bandeira de tesouro para manter a coleção ativada.

`tests/treasures.test.cjs` cobre seleção, privacidade, acessibilidade, coordenação de esquadrão, reservas, interrupção, novas tentativas e estado salvo. `tests/treasure-probe.js` é executado em `scenarios/treasure_islands` em um perfil isolado, verifica duas cavalarias e dois navios de reconhecimento, coleta metal, carga flutuante e um naufrágio, verifica recompensas nativas e confirma a retomada da exploração. Nunca envie sondas.

## Perigo observado e avaliação de rota

`mod/simulation/components/zz_local_scout_risk.js` agrupa alterações de integridade nativas sem ler entidades invasoras. Somente exploradores ativos registram sua própria posição de dano. Os registros simples do jogador usam células de 32 metros específicas do domínio, tempos de expiração da simulação, um limite de 64 registros e despejo determinístico. As configurações são comandos sincronizados validados; configurações antigas sem campos de risco recebem os padrões documentados.

O cronômetro de exploração compartilhado atualiza instantâneos de ameaças visíveis uma vez por segundo. As consultas espaciais nativas cobrem 192 metros em torno de exploradores ativos; a visibilidade real deve preceder todas as leituras dos componentes inimigos. Propriedade do inimigo, saúde, ataques prejudiciais suportados, compatibilidade de ataque nativo, alcance e pegadas definem no máximo 64 círculos por domínio. Não consulte posições ocultas do atacante nem siga inimigos nebulosos. Os instantâneos e a memória de risco devem sobreviver à serialização.

Testes de círculo puro e segmento validam o corredor reto proposto por cada membro do esquadrão. A fuga para fora é permitida quando já estiver dentro de um círculo; os destinos inseguros permanecem excluídos. Um esquadrão exposto pode escolher um ponto de fuga intermediário explorado sem precisar de uma fronteira. Os esquadrões bloqueados mantêm a automação e tentam novamente uma vez por segundo. A seleção de tesouros, a coleta ativa e o reagrupamento devem usar as mesmas verificações de rota, preservando a prioridade manual, de cura e de evasão nativa. A descoberta de caminhos nativos pode contornar obstáculos; esta é uma filtragem de waypoint em vez de um pathfinder substituto.

`tests/risk.test.cjs` cobre limites de visibilidade, propriedade, compatibilidade de ataque, pegadas, cruzamentos de rotas, fuga, espera, expiração, limites de estado, serialização e interrupção de tesouro. `tests/risk-probe.js` é executado em `random/mainland` em um perfil isolado 0 A.D. 0.28.0. Ele usa duas cavalarias e uma torre de defesa inimiga real, verifica a detecção nativa, destinos seguros ou espera de esquadrões, memória de danos, expiração e cancelamento manual parcial. Nunca envie sondas.

## Contratos de rotas complementares

`mod/simulation/components/zz_local_scout_coordination.js` cria preferências de rota transitórias por domínio a partir de destinos de fronteira ativa de outros esquadrões de propriedade e posições atuais. Membros curados, evasivos, reagrupados, tesouros, bloqueados, inválidos e estrangeiros não devem ter reivindicações de fronteira ativas. As reservas de destino exato são contadas de forma independente para terra e água. Reservas duplicadas não devem ser perdidas quando um esquadrão for replanejado.

O cronômetro de exploração compartilhado coleta amostras de posições reais de reconhecimento uma vez por segundo em células de 48 metros específicas do grupo. O estado do jogador contém no máximo 256 registros de cobertura simples, expiração e despejo determinísticos e o próximo horário de amostra. Preservar o estado salvo; configurações antigas sem campos de coordenação usam os padrões documentados. Desativar a coordenação limpa a cobertura e seu prazo de amostra.

O planejador de fronteira aplica a coordenação somente após verificações de visibilidade, terreno, propriedade, caminho bloqueado e risco. A pressão do gol e da rota ao vivo é mais forte do que a pressão de cobertura recente. Corredores retos são comparados após o corte dos primeiros 32 metros. As preferências nunca tornam o único candidato seguro inelegível. As rotas de fuga contornam a coordenação. Recalcule as preferências apenas para novos destinos, sem introduzir temporizadores extras ou substituir o movimento ativo.

`tests/coordination.test.cjs` cobre separação, cruzamento de corredores, propriedade, isolamento de domínio, cobertura observada, expiração, serialização, estado limitado, reivindicações pausadas, cancelamento manual, alternativas limitadas e configurações desabilitadas. `tests/coordination-probe.js` é executado em `scenarios/treasure_islands` em um perfil isolado 0 A.D. 0.28.0. Ele inicia dois esquadrões terrestres e dois navais, verifica o estado de grupos distintos, áreas de destino separadas, progresso de exploração, cobertura e liberação manual de reivindicações. Nunca envie sondas.

<!-- documentation-tooling:start -->

## Design da documentação

Os elementos visuais da documentação e os READMEs traduzidos são gerados a partir do manifesto de idiomas, dos textos localizados e do conteúdo da Wiki. Execute o gerador de documentação depois de editar essas fontes; a validação rejeita arquivos desatualizados. Revise todos os idiomas ao alterar textos dos cards ou a navegação.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
