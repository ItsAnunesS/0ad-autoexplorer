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

<!-- documentation-tooling:start -->

## Design da documentação

Os elementos visuais da documentação e os READMEs traduzidos são gerados a partir do manifesto de idiomas, dos textos localizados e do conteúdo da Wiki. Execute o gerador de documentação depois de editar essas fontes; a validação rejeita arquivos desatualizados. Revise todos os idiomas ao alterar textos dos cards ou a navegação.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
