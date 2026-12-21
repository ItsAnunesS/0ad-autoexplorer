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

## Recuperação automática

Abra as opções nativas do jogo e selecione a categoria AutoExplorer. A recuperação é ativada por defeito para tropas e aldeões curáveis, incluindo unidades que não estão a explorar. Com 30% de vida ou menos, uma unidade corre em direção ao curandeiro compatível mais próximo e espera dentro do alcance de cura. O curandeiro mantém o seu comportamento normal; o mod nunca rouba um curandeiro aliado ou substitui as ordens manuais de um curandeiro.

Com 85% da saúde, a unidade retoma a fila de ordens salvas, como recolha, construção, movimentação ou combate. Em vez disso, um explorador regressa ao seu esquadrão original. Altere ambas as percentagens ou desative a recuperação nas opções. O limite de retoma deve ultrapassar o limite de retirada; combinações inválidas utilizam 30% e 85%.

Sem um curandeiro quando ocorre dano, a unidade mantém as suas ordens atuais. Se o seu curandeiro desaparecer após o início da retirada, procura outro; se não sobrar nenhum, espera até que um fique disponível ou que lhe dê uma ordem manual. Um comando manual cancela a recuperação e tem prioridade durante dez segundos. A recuperação reage a eventos de dano e ativa o recurso; não examina continuamente exércitos ociosos. A descoberta de caminhos nativos ainda determina se um curandeiro é alcançável. A recuperação não pode garantir a sobrevivência.

## Modos e estado de exploração

O botão de modo permite que todo o esquadrão ativo selecionado passe por estes modos. Selecionar um membro do esquadrão altera esse esquadrão; esquadrões terrestres e navais separados permanecem separados. A categoria de opções define o padrão para novos esquadrões.

| Modo | Preferência de roteamento |
| --- | --- |
| Equilibrado | fronteiras próximas ponderadas pelo espaço envolvente inexplorado. |
| Arredores | fronteira conhecida mais próxima para cobrir primeiro a área circundante. |
| Longa distância | fronteiras conhecidas para expandir o escutismo mais cedo. |

Os modos alteram a preferência do destino, e não a velocidade de movimento, a visibilidade ou a elegibilidade do terreno. A cavalaria ainda permanece em terra e os navios de reconhecimento na água. A dica de ferramenta AUTO reporta exploração, reagrupamento, fuga de perigo, espera por outra rota ou nenhuma fronteira acessível. Um ícone de cura informa sobre a retirada, recuperação de saúde ou espera por um curandeiro para unidades selecionadas em recuperação.

## Avisos de descoberta

Os exploradores ativos podem reportar alimentos, peixes, madeira, pedra, metal e centros cívicos inimigos visíveis no chat local, com coordenadas do mapa. Desative estes avisos nas opções do AutoExplorer. Apenas as entidades atualmente visíveis na visão de um explorador se qualificam; entidades na névoa de guerra ou ocultas não são inspecionadas. Os avisos são locais para o jogador, não mensagens enviadas aos adversários.

A primeira varredura estabelece uma linha de base. As varreduras subsequentes são executadas a cada dois segundos de simulação, fundem características do mesmo tipo em células de grelha de 128 metros, priorizam os centros inimigos e emitem no máximo um aviso a cada quinze segundos. As descobertas durante o tempo de espera são fundidas sem atraso na inundação. O recorde está limitado a 1.024 áreas por jogador. Os avisos significam a primeira observação feita por exploradores ativos, não necessariamente uma funcionalidade que o jogador nunca tenha visto antes.

## Recolha de tesouros

Exploradores ativos recolhem automaticamente tesouros visíveis nas proximidades, incluindo baús de recursos, cargas flutuantes e naufrágios que podem ser recolhidos. O recurso vem ativado e pode ser desligado nas opções do AutoExplorer. Destroços decorativos, minas, florestas e recursos comuns não são tesouros.

Um integrante do esquadrão faz a recolha enquanto os outros esperam. A escolha considera a distância e a capacidade de alcançar o alvo. Grupos de cavalaria e navios mantêm alvos separados, e um tesouro reservado por um grupo não é atribuído a outro grupo teu. A habilidade, o tempo de recolha e a recompensa são os do próprio jogo.

O tesouro precisa ser neutro ou teu, estar visível na visão de um explorador, a até 64 metros e fora de território inimigo. A movimentação nativa mantém a cavalaria em terra e os navios em águas navegáveis. Um naufrágio grande também pode ser recolhado pela borda, se a unidade conseguir chegar ao alcance necessário. A dica do botão AUTO mostra o estado da recolha.

Depois da recolha, do desaparecimento do alvo ou do cancelamento, o esquadrão continua a exploração e se reagrupa quando necessário. Ordens manuais, recuo para cura e fuga têm prioridade. Desativar a recolha encerra os desvios em andamento.

A busca ocorre uma vez por segundo de simulação por esquadrão. O desvio termina após dez segundos sem progresso ou trinta segundos no total. Alvos inacessíveis ficam suspensos por sessenta segundos antes de uma nova tentativa, com até 128 registros de espera por esquadrão.

## Memória de perigo e ameaças visíveis

Abra as opções do AutoExplorer para configurar ambas as proteções independentes. Ambos estão ativados por defeito. A memória de danos regista onde um explorador ativo foi ferido, mesmo que o atacante estivesse escondido; nunca localiza esse atacante. Os registros terrestres e navais são separados. Novos danos renovam o prazo da área. Desativar a memória limpa os seus registos.

| Configuração | Padrão | Valores permitidos |
| --- | --- | --- |
| Duração da memória de danos | 120 segundos | 15 a 600 segundos |
| Raio da área de dano | 48 metros | 16 a 128 metros |
| Margem extra de alcance de ataque inimigo | 24 metros | 8 a 64 metros |

A avaliação de risco visível considera unidades inimigas e estruturas armadas que podem danificar esse explorador, incluindo soldados individuais, grupos, torres e fortalezas. As habilidades apenas de captura e apenas abate não contam. O raio de evasão inclui o alcance da arma, os tamanhos das unidades e estruturas e a margem configurada. As ameaças móveis ou recentemente ocultadas são reavaliadas a cada segundo da simulação; posições inimigas ocultas nunca são seguidas.

Os exploradores rejeitam destinos e segmentos retos de pontos de passagem que atravessam círculos de perigo. Se já estiver exposto, o esquadrão procura primeiro uma rota de saída para o terreno explorado. Se não estiver disponível nenhuma rota segura conhecida, a dica AUTO indica que está a aguardar uma rota mais segura. A exploração permanece ativada e tenta novamente uma vez por segundo à medida que as ameaças se movem ou as memórias expiram. Os desvios de tesouro e o reagrupamento utilizam as mesmas verificações de risco.

Os comandos manuais e o recuo para cura mantêm a prioridade e o seu comportamento de movimento nativo. As salvaguardas aplicam-se à exploração, não às ordens que dá manualmente ou ao caminho até o curandeiro. Altere os limites ou desative qualquer uma das salvaguardas se uma passagem estreita permanecer bloqueada. A alteração da duração da memória afeta novos registos de danos; o raio também se aplica aos registos existentes.

As verificações de risco utilizam inimigos atualmente visíveis até 192 metros de exploradores ativos, até 64 áreas de ameaça por tipo de exploração e um máximo de 64 áreas de dano recordadas por jogador. Os locais dos danos são fundidos em células de 32 metros. As verificações são heurísticas conservadoras para a seleção de pontos de passagem. O pathfinding nativo ainda lida com terrenos e obstáculos e pode curvar o percurso; estas verificações não garantem a sobrevivência nem prevêem reforços invisíveis.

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
