<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/download.svg" width="180" alt="Baixar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/guide.svg" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/issues.svg" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/contribute.svg" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/br.svg" width="34" height="26" alt="Português (Brasil)" title="Português (Brasil)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Instalação

Use o **0 A.D. 0.28.0**. As releases exigem exatamente essa versão; não altere a dependência para ignorar a verificação de compatibilidade.

1. Baixe o pacote `.pyromod` da [release mais recente](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Abra o arquivo com o 0 A.D. para instalar o pacote.
3. No gerenciador de mods, ative **0 A.D. Empires Ascendant** e depois **Auto Explorer**.
4. Salve a configuração e reinicie o jogo.
5. Inicie uma partida individual, selecione sua cavalaria e procure o comando **AUTO**. O rótulo e a dica seguem o idioma do jogo.

## Instalação manual

Extraia o pacote para a pasta `local-autoscout` dentro do diretório de mods do usuário. Essa pasta precisa conter `mod.json` diretamente, sem outra pasta intermediária.

| Plataforma | Diretório comum |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Caminhos XDG personalizados e instalações portáteis podem variar. Não copie arquivos para a instalação de sistema do jogo. Salve a partida e feche o jogo antes de substituir um mod instalado.

Para desativar, desmarque o Auto Explorer no gerenciador de mods, salve e reinicie. Partidas salvas e replays criados com o mod devem ser abertos com uma versão compatível ativada.

Próximo: [Como usar](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pt-BR) ou [Atualizações automáticas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pt-BR).
