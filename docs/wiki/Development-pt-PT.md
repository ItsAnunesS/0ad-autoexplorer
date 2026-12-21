[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Português (Portugal)](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-PT) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

# Desenvolvimento

Use Node.js 24 e Python 3. Prefira Docker para verificações locais reproduzíveis. O mod não tem dependências npm em execução; as ferramentas de release são dependências de desenvolvimento com versões fixadas.

## Arquitetura

| Caminho | Responsabilidade |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilidade do comando, seleção de cavalaria e descrições traduzidas pelo jogo |
| `mod/simulation/components/zz_local_autoscout.js` | Rotas determinísticas, grupos, cancelamento e consultas de estado da interface |
| `mod/l10n/` | Catálogos gettext nativos e modelo de tradução |
| `updater/` | Atualizador externo opcional do launcher Flatpak |
| `tests/` | Testes unitários, de pacote, atualizador, tradução e Wiki; verificações descartáveis no motor |
| `docs/wiki/` | Páginas revisadas da Wiki, incluindo traduções |

Reutilize as APIs de movimento e formação do jogo. Mantenha rotas determinísticas, estado serializável e processamento limitado. Não consulte terreno oculto, não comande unidades alheias nem execute código externo descarregado.

## Verificações obrigatórias

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Alterações de simulação também exigem teste no 0 A.D. 0.28.0 real quando disponível. As verificações descartáveis não podem ir no pacote. Teste no motor quando alterar a integração de tradução. Registre o que passou e o que não pôde ser executado.

## Toda alteração de código

Adicione testes automatizados relevantes para o comportamento ou contrato alterado, incluindo regressões ao corrigir bugs. Atualize a documentação existente afetada e as páginas em inglês correspondentes da Wiki na mesma alteração. Atualize também as traduções dessas páginas em todos os idiomas suportados. Isso vale para mudanças internas: documente contratos, restrições ou procedimentos de verificação relevantes. A revisão precisa incluir testes, documentação existente e Wiki. O manifesto de idiomas da Wiki deve coincidir com os catálogos do jogo; os testes também conferem exemplos técnicos e navegação por idioma.

O repositório principal guarda as fontes da Wiki para revisão. Depois que as alterações estáveis chegarem à `master`, um mantenedor publica as páginas no repositório Git separado da Wiki e confere as páginas publicadas. Alterar apenas as fontes não conclui a publicação. O procedimento está em [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Releases

A `master` é estável e a `dev` é de integração. Permaneça na branch atual sem autorização para trocá-la. Use Conventional Commits. O CI bem-sucedido na `master` usa release-it para determinar a versão, atualizar metadados e changelog, criar uma tag e publicar os ficheiros. Não altere versões ou tags manualmente. Commits somente de documentação não exigem uma release do jogo.

Veja as [instruções do repositório](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) e as [diretrizes de contribuição](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
