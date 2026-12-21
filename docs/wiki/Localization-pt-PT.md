<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/header.svg?v=7150f369210f" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/download.svg?v=5c3754ca04e4" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/guide.svg?v=547eda0e3a9b" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/issues.svg?v=361a47e70797" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/contribute.svg?v=671e6d7f414b" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pt.svg" width="34" height="26" alt="Português (Portugal)" title="Português (Portugal)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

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

Atualize todos os ficheiros PO antes da validação. As verificações rejeitam modelos desatualizados, mensagens ausentes ou obsoletas, traduções vazias, entradas duplicadas e entradas marcadas como fuzzy. Quando disponível, `msgfmt --check` acrescenta uma verificação de sintaxe gettext. O teste na interface real verifica o carregamento dos dicionários e o retorno ao inglês; não comprova qualidade linguística.

## Na Wiki

As páginas em inglês usam nomes sem sufixo, com `Home` como entrada. Cada outro idioma suportado tem todas as páginas com um sufixo de idioma, por exemplo `Installation-pt-BR` e `Installation-ja`. A Wiki cobre inglês americano e todos os idiomas com um catálogo PO em `mod/l10n/`, incluindo inglês britânico. `docs/wiki-locales.json` registra os nomes nativos dos idiomas e os sufixos estáveis. A barra lateral apresenta primeiro os temas em inglês, seguidos das entradas por idioma.

Cada página de conteúdo aponta para sua edição em inglês e para o seletor de idiomas do tema na página Languages. O seletor leva diretamente ao mesmo tema em cada idioma. O GitHub hospeda páginas separadas; o projeto fornece navegação explícita em vez de detecção automática. As traduções da Wiki são mantidas em Markdown, separadamente das mensagens PO do jogo, mas os conjuntos de idiomas suportados devem coincidir.

Ao adicionar um idioma ao mod, atualize o manifesto da Wiki, traduza todos os sete temas e atualize a navegação, o seletor e a barra lateral. Os testes comparam a cobertura com os catálogos reais do mod, validam destinos e exemplos técnicos e rejeitam edições ausentes. Ao alterar uma página, atualize todas as traduções existentes antes de publicar. Traduções automáticas iniciais precisam de revisão por falantes fluentes; as verificações automatizadas conferem estrutura e cobertura, não significado ou terminologia.

Fontes e procedimento de publicação: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Recuperação, modos e descobertas

A categoria de opções nativas, o estado de exploração, as etiquetas de modo, o estado de recuperação e os avisos de descoberta utilizam os mesmos catálogos contextuais do comando de exploração. Preserve os espaços reservados de coordenadas nomeadas exatamente ao traduzir avisos. As chaves de configuração, os identificadores de comando de rede e os códigos de estado de simulação permanecem em inglês; não são rótulos orientados para o utilizador.
