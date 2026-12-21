<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/header.svg?v=40b97d0b6f00" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/download.svg?v=56705761e767" width="180" alt="Baixar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/guide.svg?v=99a55ffa063a" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/issues.svg?v=7aa86c5240da" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/contribute.svg?v=3e2c81db9be4" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/br.svg" width="34" height="26" alt="Português (Brasil)" title="Português (Brasil)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Instalação

Use **0 A.D. 0.28.0**. Os lançamentos fixam exatamente essa dependência do jogo; não edite a dependência para ignorar as verificações de compatibilidade.

1. Baixe o pacote `.pyromod` da [versão mais recente](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Abra-o com 0 A.D. para instalar o pacote.
3. No gerenciador de mod, habilite **0 A.D. Empires Ascendant** e depois **Auto Explorer**.
4. Salve a configuração e reinicie o jogo.
5. Inicie uma partida para um jogador, selecione a cavalaria de sua propriedade ou um navio de reconhecimento e procure o comando **AUTO**. O rótulo e a dica seguem o idioma do jogo.

Os Navios de Reconhecimento estão disponíveis no cais na fase Aldeia; seus nomes específicos dependem da civilização. Outras classes de navios não recebem exploração automática.

## Instalação manual

Extraia o pacote em `local-autoscout` no diretório mods do usuário. Essa pasta deve conter `mod.json` diretamente, sem outra pasta aninhada.

| Plataforma | Diretório típico |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Janelas | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Caminhos XDG personalizados e instalações portáteis podem ser diferentes. Não copie arquivos na instalação do sistema do jogo. Salve sua partida e feche o jogo antes de substituir um mod instalado.

Para desabilitar o mod, desmarque Auto Explorer no gerenciador de mod, salve e reinicie. Os salvamentos e replays criados com o mod devem ser abertos com uma versão compatível habilitada.

Próximo: [Uso](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-BR) ou [Atualizações automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pt-BR).
