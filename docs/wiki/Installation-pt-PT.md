[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation) | [Português (Portugal)](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-pt-PT) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation)

# Instalação

Use o **0 A.D. 0.28.0**. As releases exigem exatamente essa versão; não altere a dependência para ignorar a verificação de compatibilidade.

1. Descarregue o pacote `.pyromod` da [release mais recente](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Abra o ficheiro com o 0 A.D. para instalar o pacote.
3. No gerenciador de mods, ative **0 A.D. Empires Ascendant** e depois **Auto Explorer**.
4. Salve a configuração e reinicie o jogo.
5. Inicie uma partida individual, selecione sua cavalaria e procure o comando **AUTO**. O etiqueta e a descrição seguem o idioma do jogo.

## Instalação manual

Extraia o pacote para a pasta `local-autoscout` dentro do diretório de mods do utilizador. Essa pasta precisa conter `mod.json` diretamente, sem outra pasta intermediária.

| Plataforma | Diretório comum |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Caminhos XDG personalizados e instalações portáteis podem variar. Não copie ficheiros para a instalação de sistema do jogo. Salve a partida e feche o jogo antes de substituir um mod instalado.

Para desativar, desmarque o Auto Explorer no gerenciador de mods, salve e reinicie. Partidas salvas e replays criados com o mod devem ser abertos com uma versão compatível ativada.

Próximo: [Como usar](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-PT) ou [Atualizações automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pt-PT).
