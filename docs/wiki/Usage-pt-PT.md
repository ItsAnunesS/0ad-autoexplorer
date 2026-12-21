<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/download.svg" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/guide.svg" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/issues.svg" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/contribute.svg" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pt.svg" width="34" height="26" alt="Português (Portugal)" title="Português (Portugal)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Como usar

## Uma unidade

Selecione uma unidade de cavalaria sua e clique em **AUTO**. A descrição será **Explorar automaticamente**. A unidade explora as áreas acessíveis nos limites do terreno conhecido e assume uma postura passiva. A postura anterior é restaurada ao parar a exploração.

## Um grupo

Selecione várias unidades de cavalaria suas e clique uma vez em **AUTO**. A descrição será **Explorar automaticamente em grupo**. Elas compartilham destinos e usam a formação de coluna fechada do jogo. Integrantes distantes se reúnem antes de continuar, e o grupo espera seus membros.

Ativações separadas criam grupos independentes. Em uma seleção mista, o comando afeta somente a cavalaria permitida. Infantaria, civis, comerciantes e unidades de outros jogadores não saem para explorar.

## Parar ou redirecionar

Clique novamente em **AUTO** quando a cavalaria selecionada já estiver explorando. A descrição muda para **Parar a exploração automática**. Ordens manuais normais também cancelam a exploração automática das unidades que as recebem. Dar uma ordem a um integrante não cancela a exploração do restante do grupo.

## Limites

O mod não revela terreno inexplorado, não consulta inimigos ocultos e não garante a sobrevivência dos exploradores. Evita território hostil já conhecido, tenta outro destino após falhas temporárias de rota e para quando não encontra mais um destino adequado. Não embarca unidades nem atravessa água.

Se uma unidade parar inesperadamente, veja [Solução de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pt-PT).
