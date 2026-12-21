<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/header.svg?v=40b97d0b6f00" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/download.svg?v=56705761e767" width="180" alt="Baixar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/guide.svg?v=99a55ffa063a" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/issues.svg?v=7aa86c5240da" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/contribute.svg?v=3e2c81db9be4" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/br.svg" width="34" height="26" alt="Português (Brasil)" title="Português (Brasil)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Solução de problemas

## Botão AUTO ausente

Verifique se Auto Explorer está habilitado após o jogo base, reinicie e selecione a cavalaria de sua propriedade ou um navio de reconhecimento. Outros navios, comerciantes montados e unidades terrestres que não sejam de cavalaria estão excluídos. As seleções mistas exibem o comando quando batedores elegíveis estão presentes. O emblema pode ser traduzido no idioma do seu jogo.

## Mod incompatível ou ausente

Utilize 0 A.D. 0.28.0. Habilite o jogo base e Auto Explorer juntos. Para instalações manuais, confirme se `local-autoscout/mod.json` existe diretamente no diretório de mods do usuário. Baixe a versão correspondente em vez de alterar seus metadados de dependência.

## Scout pausa ou para

Um grupo pode esperar por reagrupamento, um membro bloqueado ou uma rota. Um pedido manual cancela a exploração para seus destinatários. A exploração total ou a falta de destinos acessíveis podem impedi-lo. A cavalaria não pode atravessar a água. Os navios de reconhecimento necessitam de águas suficientemente profundas com uma margem explorada perto dos seus alvos e não podem cruzar terras entre mares ou lagos desconectados. Um grupo naval também pode esperar por um membro mais lento. Consulte [Uso](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-BR) para saber o comportamento esperado.

Se a exploração parar repetidamente apesar da terra inexplorada acessível e da ausência de comandos manuais, relate o mapa, as versões do jogo e do mod, as unidades selecionadas, as etapas de reprodução e os registros relevantes. Não presuma que todas as paradas tenham a mesma causa.

## O atualizador pula uma versão

Feche o jogo após salvar e execute `--check` ou `--update`. Verifique a conectividade e a compatibilidade do jogo. Um atualizador de host v0.2.0 precisa de reinstalação manual antes de poder aceitar catálogos de tradução. As atualizações com falha preservam o mod instalado. Consulte [Atualizações automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pt-BR).

## Posição do mouse ou problemas gráficos

Este mod não configura escala de exibição, modo de janela, drivers ou seleção de GPU. Esses problemas exigem diagnósticos separados de jogos e desktops. Informe sua plataforma, versão do jogo, modo de exibição, resolução, escala e se o problema também ocorre com Auto Explorer desativado. Não substitua as configurações gráficas como um atalho para solução de problemas de mod.

## Registros e suporte

No perfil Linux Flatpak padrão, os logs geralmente estão em `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Os caminhos personalizados podem ser diferentes. Revise os registros antes de compartilhá-los e remova dados pessoais. Use os [modelos de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) para relatórios reproduzíveis.

## Uma unidade ferida não recua nem retoma

Verifique as opções do AutoExplorer, os limites de saúde e se um curandeiro próprio pode curar aquela unidade. Os comandos manuais suprimem a retirada por dez segundos. A recuperação não começa sem um curador compatível. Ele usa corrida nativa e busca de caminhos, portanto, um curador inacessível ou ocupado pode atrasar a cura. Se todos os curandeiros desaparecerem durante a recuperação, a unidade espera; emitir uma ordem para assumir o controle imediatamente. O trabalho salvo é retomado somente após o limite de recuperação configurado. Desativar a recuperação retoma as tarefas salvas.

## Muitos avisos ou rotas de exploração inesperadas

Desative os avisos de descoberta ou escolha um modo padrão diferente nas opções do AutoExplorer. O comando mode altera um esquadrão ativo; sua dica mostra as preferências atuais. As rotas de longa distância favorecem fronteiras conhecidas mais distantes e não podem cruzar terrenos proibidos ou revelar informações ocultas.

## Um baú ou destroço não é coletado

Habilite a coleta automática de tesouros nas opções do AutoExplorer e ative a exploração. Apenas os verdadeiros tesouros nativos se qualificam; um naufrágio decorativo ou um depósito de recursos comuns não podem ser coletados desta forma. O alvo deve estar atualmente visível, neutro ou possuído, dentro do raio de busca, fora do território inimigo e acessível pela classe de movimento nativa daquele explorador. Um baú sobre a água precisa de um coletor naval acessível; a cavalaria não pode cruzar o mar.

Uma unidade recuperando saúde ou fugindo do perigo não coleta. Outro pelotão próprio já pode reservar o alvo. Os caminhos paralisados ​​atingem o tempo limite e aguardam sessenta segundos antes de tentar novamente. Um jogador concorrente pode coletar o mesmo tesouro primeiro; o tratamento nativo de recompensas evita recompensas duplicadas.

## Exploradores estão esperando por uma rota mais segura

Verifique se há inimigos armados visíveis próximos ou danos recentes ao explorador. O esquadrão permanece ativado enquanto espera e tenta novamente após uma ameaça se mover, ficar oculta ou uma área lembrada expirar. Um baú pode ser acessível, mas rejeitado porque sua rota cruza o perigo. Os comandos manuais nativos sempre assumem o controle imediatamente.

As opções do AutoExplorer desativam independentemente a memória de danos e a prevenção visível do inimigo. A memória padrão é 120 segundos e 48 metros; inimigos visíveis obtêm uma margem de 24 metros além do alcance da arma, além de espaço para pegada. Reduza estes valores para passagens estreitas, se desejar. Desativar a memória limpa seus registros. A recuperação para um curador mantém prioridade e não é redirecionada por essas salvaguardas de exploração.

## Os esquadrões ainda compartilham uma rota ou área

Crie ativações de exploração separadas; unidades ativadas juntas pertencem ao mesmo esquadrão por domínio de movimento. Os esquadrões terrestres e aquáticos coordenam-se separadamente. Aumente a separação desejada ou a memória de cobertura nas opções do AutoExplorer se desejar uma separação de área mais forte.

O recurso prefere destinos e corredores complementares sem reservar território exclusivo. Passagens estreitas, fronteiras seguras limitadas, descoberta de caminhos nativos e fugas de segurança ainda podem se sobrepor. Um esquadrão em movimento adota preferências atualizadas na próxima escolha de destino. Os esquadrões pausados ​​liberam reivindicações ao vivo, enquanto as posições já observadas permanecem na memória de cobertura até o vencimento. Desabilitar rotas complementares limpa essa memória e restaura as preferências de roteamento anteriores.
