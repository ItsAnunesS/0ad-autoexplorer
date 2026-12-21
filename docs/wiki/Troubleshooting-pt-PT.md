<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/download.svg" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/guide.svg" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/issues.svg" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/contribute.svg" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pt.svg" width="34" height="26" alt="Português (Portugal)" title="Português (Portugal)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Solução de problemas

## O botão AUTO não aparece

Confira se o Auto Explorer está ativado depois do jogo base, reinicie e selecione cavalaria sua. Comerciantes montados e outras classes ficam de fora. Seleções mistas exibem o comando quando incluem cavalaria permitida. O etiqueta pode estar traduzido no idioma do jogo.

## Mod incompatível ou ausente

Use o 0 A.D. 0.28.0. Ative o jogo base e o Auto Explorer juntos. Na instalação manual, confirme que `local-autoscout/mod.json` está diretamente dentro do diretório de mods do utilizador. Descarregue uma release compatível em vez de alterar seus metadados de dependência.

## O explorador pausa ou para

Um grupo pode esperar para se reunir, aguardar um integrante bloqueado ou uma rota. Uma ordem manual cancela a exploração das unidades que a recebem. A exploração completa ou a falta de destinos acessíveis pode encerrá-la. Água e áreas isoladas não são atravessadas. Veja o comportamento esperado em [Como usar](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-PT).

Se a exploração parar repetidamente apesar de haver terreno inexplorado acessível e nenhuma ordem manual, informe o mapa, as versões do jogo e do mod, as unidades selecionadas, os passos para reproduzir e os logs relevantes. Nem toda parada tem a mesma causa.

## O atualizador ignora uma release

Salve e feche o jogo, depois execute `--check` ou `--update`. Confira a conexão e a compatibilidade do jogo. O atualizador da v0.2.0 precisa ser reinstalado manualmente para aceitar os catálogos de tradução. Atualizações com falha preservam o mod instalado. Veja [Atualizações automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pt-PT).

## Problemas de posição do mouse ou gráficos

Este mod não configura escala de ecrã, modo de janela, drivers nem seleção de GPU. Esses problemas exigem diagnóstico separado do jogo e do ambiente gráfico. Informe a plataforma, versão do jogo, modo de exibição, resolução, escala e se o problema também acontece com o Auto Explorer desativado. Não substitua configurações gráficas como atalho para corrigir o mod.

## Logs e suporte

No perfil padrão do Flatpak no Linux, os logs costumam ficar em `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Caminhos personalizados podem variar. Revise os logs antes de partilhá-los e remova dados pessoais. Use os [modelos de issue](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) para relatar problemas reproduzíveis.
