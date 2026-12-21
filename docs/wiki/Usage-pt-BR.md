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

## Recuperação automática

Abra as opções nativas do jogo e selecione a categoria AutoExplorer. A recuperação é habilitada por padrão para tropas e aldeões curáveis, incluindo unidades que não estão explorando. Com 30% de vida ou menos, uma unidade corre em direção ao curandeiro compatível mais próximo e espera dentro do alcance de cura. O curandeiro mantém o seu comportamento normal; o mod nunca rouba um curandeiro aliado ou substitui as ordens manuais de um curandeiro.

Com 85% da saúde, a unidade retoma a fila de ordens salvas, como coleta, construção, movimentação ou combate. Em vez disso, um explorador retorna ao seu esquadrão original. Altere ambas as porcentagens ou desative a recuperação nas opções. O limite de retomada deve ultrapassar o limite de retirada; combinações inválidas usam 30% e 85%.

Sem um curandeiro quando ocorre dano, a unidade mantém suas ordens atuais. Se o seu curandeiro desaparecer após o início da retirada, ele procura outro; se não sobrar nenhum, ele espera até que um fique disponível ou você dê uma ordem manual. Um comando manual cancela a recuperação e tem prioridade por dez segundos. A recuperação reage aos danos recebidos e à ativação do recurso; não verifica continuamente exércitos ociosos. A descoberta de caminhos nativos ainda determina se um curandeiro é alcançável. A recuperação não pode garantir a sobrevivência.

## Modos e status de exploração

O botão de modo permite que todo o esquadrão ativo selecionado passe por esses modos. Selecionar um membro do esquadrão altera esse esquadrão; esquadrões terrestres e navais separados permanecem separados. A categoria de opções define o padrão para novos esquadrões.

| Modo | Preferência de roteamento |
| --- | --- |
| Equilibrado | fronteiras próximas ponderadas pelo espaço circundante inexplorado. |
| Arredores | fronteira conhecida mais próxima para cobrir primeiro a área circundante. |
| Longa distância | fronteiras conhecidas mais distantes para ampliar o reconhecimento. |

Os modos alteram a preferência de destino, não a velocidade de movimento, a visibilidade ou a elegibilidade do terreno. A cavalaria ainda permanece em terra e os navios de reconhecimento na água. A dica de ferramenta AUTO relata exploração, reagrupamento, fuga de perigo, espera por outra rota ou nenhuma fronteira acessível. Um ícone de cura informa sobre retirada, recuperação de saúde ou espera por um curandeiro para unidades selecionadas em recuperação.

## Avisos de descoberta

Exploradores ativos podem relatar alimentos, peixes, madeira, pedra, metal e centros cívicos inimigos visíveis no bate-papo local, com coordenadas do mapa. Desative esses avisos nas opções do AutoExplorer. Somente entidades atualmente visíveis na visão de um explorador se qualificam; entidades na névoa de guerra ou ocultas não são inspecionadas. Os avisos são locais para o jogador, não mensagens enviadas aos oponentes.

A primeira varredura estabelece uma linha de base. As varreduras subsequentes são executadas a cada dois segundos de simulação, mesclam recursos do mesmo tipo em células de grade de 128 metros, priorizam centros inimigos e emitem no máximo um aviso a cada quinze segundos. Descobertas durante o intervalo são agrupadas sem acumular uma fila de avisos. O registro é limitado a 1.024 áreas por jogador. Avisos significam a primeira observação feita por exploradores ativos, não necessariamente um recurso que o jogador nunca viu antes.

## Coleta de tesouros

Exploradores ativos coletam automaticamente tesouros visíveis nas proximidades, incluindo baús de recursos, cargas flutuantes e naufrágios coletáveis. O recurso vem ativado e pode ser desligado nas opções do AutoExplorer. Destroços decorativos, minas, florestas e recursos comuns não são tesouros.

Um integrante do esquadrão faz a coleta enquanto os outros esperam. A escolha considera a distância e a capacidade de alcançar o alvo. Grupos de cavalaria e navios mantêm alvos separados, e um tesouro reservado por um grupo não é atribuído a outro grupo teu. A habilidade, o tempo de coleta e a recompensa são os do próprio jogo.

O tesouro precisa ser neutro ou teu, estar visível na visão de um explorador, a até 64 metros e fora de território inimigo. A movimentação nativa mantém a cavalaria em terra e os navios em águas navegáveis. Um naufrágio grande também pode ser coletado pela borda, se a unidade conseguir chegar ao alcance necessário. A dica do botão AUTO mostra o estado da coleta.

Depois da coleta, do desaparecimento do alvo ou do cancelamento, o esquadrão continua a exploração e se reagrupa quando necessário. Ordens manuais, recuo para cura e fuga têm prioridade. Desativar a coleta encerra os desvios em andamento.

A busca ocorre uma vez por segundo de simulação por esquadrão. O desvio termina após dez segundos sem progresso ou trinta segundos no total. Alvos inacessíveis ficam suspensos por sessenta segundos antes de uma nova tentativa, com até 128 registros de espera por esquadrão.

## Memória de perigo e ameaças visíveis

Abra as opções do AutoExplorer para configurar as duas proteções independentes. Ambas vêm ativadas por padrão. A memória de danos registra onde um explorador ativo foi ferido, mesmo que o atacante estivesse escondido, sem descobrir a posição do atacante. Os registros terrestres e navais são separados. Novos danos renovam o prazo da área. Desativar a memória limpa seus registros.

| Configuração | Padrão | Valores permitidos |
| --- | --- | --- |
| Duração da memória de danos | 120 segundos | 15 a 600 segundos |
| Raio da área de dano | 48 metros | 16 a 128 metros |
| Margem extra de alcance de ataque inimigo | 24 metros | 8 a 64 metros |

A avaliação de risco visível considera unidades inimigas e estruturas armadas que podem causar dano àquele explorador, incluindo soldados individuais, grupos, torres e fortalezas. Habilidades somente de captura e somente abate não contam. O raio de evasão inclui o alcance da arma, tamanhos de unidades e estruturas e a margem configurada. Ameaças móveis ou recentemente ocultadas são reavaliadas a cada segundo da simulação; posições inimigas ocultas nunca são seguidas.

Os exploradores rejeitam destinos e trajetos diretos até os pontos de passagem que cruzam círculos de perigo. Se já estiver exposto, o esquadrão primeiro procura uma rota de saída para o terreno explorado. Se nenhuma rota segura conhecida estiver disponível, a dica AUTO informa que está aguardando uma rota mais segura. A exploração permanece ativada e tenta novamente uma vez por segundo conforme as ameaças se movem ou as memórias expiram. Desvios de tesouro e reagrupamento usam as mesmas verificações de risco.

Os comandos manuais e o recuo para cura mantêm a prioridade e seu comportamento de movimento nativo. As salvaguardas se aplicam à exploração, não às ordens que você dá manualmente ou ao caminho até o curandeiro. Altere os limites ou desative qualquer uma das salvaguardas se uma passagem estreita permanecer bloqueada. Alterar a duração da memória afeta novos registros de danos; o raio também se aplica aos registros existentes.

As verificações de risco usam inimigos atualmente visíveis a até 192 metros de exploradores ativos, até 64 áreas de ameaça por tipo de exploração e no máximo 64 áreas de dano lembradas por jogador. Os locais dos danos são mesclados em células de 32 metros. As verificações são heurísticas conservadoras para escolha dos pontos de passagem. O pathfinding nativo ainda lida com terrenos e obstáculos e pode curvar o percurso; essas verificações não garantem a sobrevivência nem prevêem reforços invisíveis.

## Rotas complementares entre esquadrões

Ative a exploração separadamente para cada esquadrão que deseja coordenar. Unidades ativadas juntas continuam no mesmo grupo por tipo de movimentação. Esquadrões terrestres dividem áreas entre si; os navais fazem o mesmo de forma independente. O recurso vem ativado nas opções do AutoExplorer.

| Configuração | Padrão | Valores permitidos |
| --- | --- | --- |
| Separação desejada entre áreas | 96 metros | 48 a 240 metros |
| Memória das áreas percorridas | 90 segundos | 15 a 300 segundos |

Os novos destinos levam em conta os objetivos e os corredores de rota dos outros esquadrões. Áreas percorridas recentemente por outros grupos também recebem uma preferência menor. O próprio rastro não prejudica o esquadrão. Os primeiros 32 metros de cada corredor são ignorados nessa comparação para permitir a saída de uma base compartilhada; os destinos continuam influenciando a divisão das áreas.

A divisão é uma preferência, sem territórios exclusivos. Em passagens estreitas ou quando existe apenas uma fronteira segura, os esquadrões podem compartilhar o caminho e continuar explorando. Os modos de exploração continuam válidos. A coordenação mantém os grupos existentes e usa informações próprias; ela não garante ausência total de sobreposição. O cálculo de caminhos do jogo pode contornar obstáculos e usar passagens compartilhadas.

Perigo, fuga, recuo para cura e ordens manuais têm prioridade. Esquadrões em fuga ignoram a coordenação. Grupos pausados para cura, reagrupamento, perigo ou coleta liberam suas reservas temporárias de fronteira. As posições já observadas continuam na memória até expirar. As reservas e a coleta de tesouros mantêm o comportamento existente.

Desativar rotas complementares remove as preferências por áreas e corredores e limpa a memória de cobertura. A prevenção anterior de destinos exatamente iguais permanece. As alterações entram na próxima escolha de destino, sem interromper constantemente unidades em movimento. A duração da memória passa a valer para registros novos ou renovados; a separação vale na próxima escolha de destino.

Uma vez por segundo de simulação, o mod registra as posições reais dos exploradores próprios em células de 48 metros, com até 256 registros por jogador. Cada registro identifica o grupo e expira automaticamente. A memória considera posições observadas, não destinos ainda não visitados. A coordenação não consulta dados de inimigos nem terrenos ocultos.
