<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/header.svg?v=40b97d0b6f00" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/download.svg?v=56705761e767" width="180" alt="Baixar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/guide.svg?v=99a55ffa063a" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/issues.svg?v=7aa86c5240da" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/contribute.svg?v=3e2c81db9be4" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/br.svg" width="34" height="26" alt="Português (Brasil)" title="Português (Brasil)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Uso

## Um batedor

Selecione uma unidade de cavalaria ou navio de reconhecimento de sua propriedade e clique em **AUTO**. A dica de ferramenta é **Explorar automaticamente**. A cavalaria explora a terra; Os navios de reconhecimento exploram a água. Outras classes de navios estão excluídas. Os Scouts usam uma postura passiva e sua postura anterior é restaurada quando a exploração termina.

## Um grupo

Selecione várias unidades elegíveis e clique em **AUTO** uma vez. A dica de ferramenta é **Explorar automaticamente em grupo**. Uma ativação cria um grupo de cavalaria e um grupo naval separado quando ambos os tipos são selecionados. Cada grupo compartilha seus próprios destinos, reagrupa-se quando estão amplamente separados e espera por seus membros.

A cavalaria usa a formação de coluna fechada do jogo. Os navios não podem usar formações terrestres, então os grupos navais usam o movimento de grupos de navios nativos em direção a destinos comuns. Ativações separadas criam grupos independentes. Infantaria, civis, comerciantes montados, barcos de pesca, navios mercantes, outros navios de guerra e unidades de outros jogadores mantêm as suas tarefas existentes.

## Pare ou redirecione

Clique em **AUTO** novamente quando as unidades elegíveis selecionadas já estiverem explorando. A dica de ferramenta se torna **Parar exploração automática**. Comandos manuais normais também cancelam a exploração para seus destinatários. Comandar um membro deixa o resto desse grupo e outros grupos ativos.

## Limites

O mod nunca revela terreno oculto ou lê profundidades de água ocultas ou propriedade do inimigo. Os destinos navais necessitam de pelo menos um metro de água e uma área ao redor do destino já explorada e com folga suficiente para os navios. Mares, rios acessíveis e lagos se qualificam; este é um filtro de água, não um detector de água salgada. Os navios nunca exploram a terra e a cavalaria nunca explora a água.

O pathfinding nativo lida com costas, obstáculos e rotas conectadas. Os destinos inacessíveis são bloqueados temporariamente e outro alvo é tentado. O mod não embarca, descarrega, pesca ou negocia automaticamente, nem garante a exploração completa ou a sobrevivência do explorador. Um navio de reconhecimento já pode transportar passageiros; a exploração não os altera.

Se um batedor parar inesperadamente, consulte [Solução de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pt-BR).
