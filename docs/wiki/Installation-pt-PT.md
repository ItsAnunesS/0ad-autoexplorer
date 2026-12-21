<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/header.svg?v=7150f369210f" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/download.svg?v=5c3754ca04e4" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/guide.svg?v=547eda0e3a9b" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/issues.svg?v=361a47e70797" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_PT/contribute.svg?v=671e6d7f414b" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-pt-PT"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pt.svg" width="34" height="26" alt="Português (Portugal)" title="Português (Portugal)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Instalação

Utilize **0 A.D. 0.28.0**. Os lançamentos fixam exatamente essa dependência do jogo; não edite a dependência para ignorar as verificações de compatibilidade.

1.º Descarregue o pacote `.pyromod` da [versão mais recente](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2.º Abra-o com 0 A.D. para instalar o pacote.
3.No gestor de mods, ative **0 A.D. Empires Ascendant** e depois **Auto Explorer**.
4.º Guarde a configuração e reinicie o jogo.
5.º Inicie uma partida para um jogador, selecione a cavalaria da sua propriedade ou um navio de reconhecimento e procure o comando **AUTO**. O rótulo e a dica seguem o idioma do jogo.

Os Navios Escuteiros estão disponíveis no cais na fase Aldeia; os seus nomes específicos dependem da civilização. Outras classes de navios não recebem exploração automática.

## Instalação manual

Extraia o pacote em `local-autoscout` no diretório mods do utilizador. Esta pasta deve conter `mod.json` diretamente, sem outra pasta aninhada.

| Plataforma | Diretório típico |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Janelas | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Os caminhos XDG personalizados e as instalações portáteis podem ser diferentes. Não copie ficheiros na instalação do sistema do jogo. Guarde a sua partida e feche o jogo antes de substituir um mod instalado.

Para desativar o mod, desmarque Auto Explorer no gestor de mods, guarde e reinicie. Os saves e replays criados com o mod devem ser abertos com uma versão compatível ativada.

Seguinte: [Utilização](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-PT) ou [Atualizações automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pt-PT).
