<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/header.svg?v=7150f369210f" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/download.svg?v=5c3754ca04e4" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/guide.svg?v=547eda0e3a9b" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/issues.svg?v=361a47e70797" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/contribute.svg?v=671e6d7f414b" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pt.svg" width="34" height="26" alt="Português (Portugal)" title="Português (Portugal)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Uso

## Um batedor

Selecione uma unidade de cavalaria ou um navio de reconhecimento da sua propriedade e clique em **AUTO**. A dica de ferramenta é **Explorar automaticamente**. A cavalaria explora a terra; Os navios escutistas exploram a água. Outras classes de navios estão excluídas. Os Scouts utilizam uma postura passiva e a sua postura anterior é restaurada quando a exploração termina.

## Um grupo

Selecione várias unidades elegíveis e clique em **AUTO** uma vez. A dica de ferramenta é **Explorar automaticamente em grupo**. Uma ativação cria um grupo de cavalaria e um grupo naval separado quando ambos os tipos são selecionados. Cada grupo partilha os seus próprios destinos, reagrupa-se quando estão amplamente separados e espera pelos seus membros.

A cavalaria utiliza a formação de coluna fechada do jogo. Os navios não podem utilizar formações terrestres, pelo que os grupos navais utilizam o movimento de grupos de navios nativos em direção a destinos comuns. Ativações separadas criam grupos independentes. Infantaria, civis, comerciantes montados, barcos de pesca, navios mercantes, outros navios de guerra e unidades de outros jogadores mantêm as suas tarefas existentes.

## Pare ou redirecione

Clique novamente em **AUTO** quando as unidades elegíveis selecionadas já estiverem a explorar. A dica de ferramenta passa a ser **Parar a exploração automática**. Os comandos manuais normais também cancelam a exploração para os seus destinatários. Comandar um membro deixa o resto desse grupo e outros grupos ativos.

## Limites

O mod nunca revela terreno oculto ou lê profundidades de água ocultas ou propriedade do inimigo. Os destinos navais necessitam de, pelo menos, um metro de água e de uma margem já explorada correspondente à autorização de circulação dos navios. Mares, rios acessíveis e lagos qualificam-se; este é um filtro de água, não um detetor de água salgada. Os navios nunca exploram a terra e a cavalaria nunca explora a água.

O pathfinding nativo lida com costas, obstáculos e rotas ligadas. Os destinos inacessíveis são bloqueados temporariamente e tenta-se outro alvo. O mod não embarca, descarrega, pesca ou troca automaticamente, não garante a cobertura completa nem garante a sobrevivência de um batedor. Um navio escutista já pode transportar passageiros; a exploração não os altera.

Se um batedor parar inesperadamente, consulte [Resolução de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pt-PT).
