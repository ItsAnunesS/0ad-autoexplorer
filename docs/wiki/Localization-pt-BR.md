[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization) | [Português (Brasil)](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-pt-BR)

# Tradução

## No jogo

Os textos do comando usam `translateWithContext("Auto Explorer", "Complete English message")`. O jogo seleciona o idioma ativo e retorna ao inglês quando falta uma tradução. Ações individuais, em grupo e de parada são mensagens completas separadas; não una fragmentos traduzidos para formar frases.

A pasta `mod/l10n/` contém catálogos para os 27 idiomas de tradução distribuídos na versão suportada do 0 A.D. 0.28.0. O inglês americano é a origem. As traduções iniciais precisam de revisão por falantes de cada idioma. O nome e os metadados do mod permanecem em inglês porque o gerenciador os exibe diretamente. A saída do atualizador no terminal também permanece em inglês.

Depois de alterar mensagens de origem:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Atualize todos os arquivos PO antes da validação. As verificações rejeitam modelos desatualizados, mensagens ausentes ou obsoletas, traduções vazias, entradas duplicadas e entradas marcadas como fuzzy. Quando disponível, `msgfmt --check` acrescenta uma verificação de sintaxe gettext. O teste na interface real verifica o carregamento dos dicionários e o retorno ao inglês; não comprova qualidade linguística.

## Na Wiki

As páginas em inglês usam nomes sem sufixo, com `Home` como entrada. O português brasileiro usa o sufixo `-pt-BR`, por exemplo `Installation-pt-BR`. Toda página de conteúdo começa com links para os dois idiomas. A barra lateral compartilhada apresenta o inglês primeiro.

O GitHub Wiki hospeda páginas separadas; este projeto fornece navegação por idioma em vez de detecção automática. As traduções da Wiki não vêm dos catálogos PO do jogo. Atualmente a Wiki oferece inglês e português brasileiro, independentemente dos idiomas disponíveis dentro do jogo.

Para adicionar um idioma à documentação, traduza todas as páginas de conteúdo em inglês, use sufixos consistentes, atualize os links de idioma e a barra lateral e amplie `tests/test_wiki.py` para cobrir o novo idioma. Revise o significado e a terminologia com falantes fluentes. Ao alterar uma página, atualize todas as traduções existentes antes de publicar.

Fontes e procedimento de publicação: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
