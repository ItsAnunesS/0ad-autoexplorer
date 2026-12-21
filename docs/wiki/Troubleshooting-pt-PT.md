<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/header.svg?v=7150f369210f" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/download.svg?v=5c3754ca04e4" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/guide.svg?v=547eda0e3a9b" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/issues.svg?v=361a47e70797" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/contribute.svg?v=671e6d7f414b" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pt.svg" width="34" height="26" alt="Português (Portugal)" title="Português (Portugal)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Solução de problemas

## Botão AUTO em falta

Verifique se Auto Explorer está ativado após o jogo base, reinicie e selecione a cavalaria da sua propriedade ou um navio de reconhecimento. Estão excluídos outros navios, comerciantes montados e unidades terrestres que não sejam de cavalaria. As seleções mistas apresentam o comando quando estão presentes batedores elegíveis. O emblema pode ser traduzido para o idioma do seu jogo.

## Mod incompatível ou em falta

Utilize 0 A.D. 0.28.0. Active o jogo base e Auto Explorer em conjunto. Para instalações manuais, confirme se `local-autoscout/mod.json` existe diretamente no diretório de mods do utilizador. Transfira a versão correspondente em vez de alterar os seus metadados de dependência.

## Scout pausa ou para

Um grupo pode esperar por reagrupamento, um membro bloqueado ou uma rota. Um pedido manual cancela a exploração aos seus destinatários. A exploração total ou a falta de destinos acessíveis podem impedi-lo. A cavalaria não pode atravessar a água. Os navios de reconhecimento necessitam de águas suficientemente profundas com uma margem explorada perto dos seus alvos e não podem atravessar terras entre mares ou lagos desconectados. Um grupo naval também pode esperar por um membro mais lento. Consulte [Utilização](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-PT) para saber o comportamento esperado.

Se a exploração parar repetidamente apesar da terra inexplorada acessível e da ausência de comandos manuais, comunique o mapa, as versões do jogo e do mod, as unidades selecionadas, as etapas de reprodução e os registos relevantes. Não presuma que todas as paragens têm a mesma causa.

## O atualizador salta uma versão

Feche o jogo após guardar e execute `--check` ou `--update`. Verifique a conectividade e a compatibilidade do jogo. Um atualizador de host v0.2.0 necessita de reinstalação manual antes de poder aceitar catálogos de tradução. As atualizações com falhas preservam o mod instalado. Consulte [Atualizações automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pt-PT).

## Problemas de posição do rato ou gráficos

Este mod não configura a escala de visualização, o modo de janela, os controladores ou a seleção de GPU. Estes problemas exigem diagnósticos separados de jogos e desktops. Informe a sua plataforma, versão do jogo, modo de visualização, resolução, escala e se o problema também ocorre com Auto Explorer desativado. Não substitua as definições gráficas como atalho para a resolução de problemas de mods.

## Registos e suporte

No perfil Linux Flatpak padrão, os registos estão normalmente em `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Os caminhos personalizados podem ser diferentes. Reveja os registos antes de os partilhar e remova dados pessoais. Utilize os [modelos de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) para relatórios reproduzíveis.

## Uma unidade ferida não recua nem retoma

Verifique as opções do AutoExplorer, os limites de saúde e se um curandeiro próprio pode curar essa unidade. Os comandos manuais suprimem a retirada durante dez segundos. A recuperação não começa sem um curador compatível. Utiliza a corrida nativa e a busca de caminhos, pelo que um curador inacessível ou ocupado pode atrasar a cura. Se todos os curandeiros desaparecerem durante a recuperação, a unidade aguarda; emitir uma ordem para assumir o controlo imediatamente. O trabalho guardado é retomado apenas após o limite de recuperação configurado. Desativar a recuperação retoma as tarefas guardadas.

## Demasiados avisos ou rotas de exploração inesperadas

Desative os avisos de descoberta ou escolha um modo padrão diferente nas opções do AutoExplorer. O comando mode altera um esquadrão ativo; a sua dica mostra as preferências atuais. As rotas de longa distância favorecem fronteiras conhecidas mais distantes e não podem atravessar terrenos proibidos ou revelar informações ocultas.

## Um baú ou um destroço não é recolhido

Ative a recolha automática de tesouros nas opções do AutoExplorer e ative a exploração. Apenas os verdadeiros tesouros nativos se qualificam; um naufrágio decorativo ou um depósito de recursos comuns não podem ser recolhidos desta forma. O alvo deve estar atualmente visível, neutro ou possuído, dentro do raio de busca, fora do território inimigo e acessível pela classe de movimento nativa desse explorador. Um baú sobre a água necessita de um coletor naval acessível; a cavalaria não pode atravessar o mar.

Uma unidade a recuperar saúde ou a fugir do perigo não recolhe. Outro pelotão próprio já pode reservar o alvo. Os percursos paralisados ​​atingem o tempo limite e aguardam sessenta segundos antes de tentarem novamente. Um jogador concorrente pode recolher o mesmo tesouro primeiro; o tratamento nativo das recompensas evita recompensas duplicadas.

## Exploradores estão à espera de uma rota mais segura

Verifique se existem inimigos armados visíveis nas proximidades ou danos recentes no explorador. O esquadrão permanece ativado enquanto espera e tenta novamente após uma ameaça se mover, ficar oculta ou uma área recordada expirar. Um baú pode ser acessível, mas rejeitado porque a sua rota atravessa o perigo. Os comandos manuais nativos assumem sempre o controlo imediatamente.

As opções do AutoExplorer desativam independentemente a memória de danos e a prevenção visível do inimigo. A memória padrão é de 120 segundos e 48 metros; os inimigos visíveis obtêm uma margem de 24 metros para além do alcance da arma, bem como espaço para pegada. Reduza estes valores para passagens estreitas, se desejar. Desativar a memória limpa os seus registos. A recuperação para um curador mantém prioridade e não é redirecionada por estas salvaguardas de exploração.

## Os esquadrões ainda partilham uma rota ou área

Crie ativações de exploração separadas; as unidades ativadas juntas pertencem ao mesmo esquadrão por domínio de movimento. Os esquadrões terrestres e aquáticos coordenam-se separadamente. Aumente a separação ou a memória de cobertura desejada nas opções do AutoExplorer se pretender uma separação de áreas mais forte.

O recurso prefere destinos e corredores complementares sem reservar território exclusivo. Passagens estreitas, fronteiras seguras limitadas, descoberta de caminhos nativos e fugas de segurança podem ainda sobrepor-se. Um esquadrão em movimento adota preferências atualizadas na próxima escolha de destino. Os esquadrões pausados ​​libertam as reivindicações ao vivo, enquanto as posições já observadas permanecem na memória de cobertura até à maturidade. A desativação de rotas complementares limpa essa memória e restaura as preferências de encaminhamento anteriores.
