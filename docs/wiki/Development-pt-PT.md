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

<!-- documentation-tooling:start -->

## Design da documentação

Os elementos visuais da documentação e os READMEs traduzidos são gerados a partir do manifesto de idiomas, dos textos localizados e do conteúdo da Wiki. Execute o gerador de documentação depois de editar essas fontes; a validação rejeita ficheiros desatualizados. Revise todos os idiomas ao alterar textos dos cards ou a navegação.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
