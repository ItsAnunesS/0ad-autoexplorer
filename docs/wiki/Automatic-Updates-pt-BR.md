<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/header.svg?v=40b97d0b6f00" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/download.svg?v=56705761e767" width="180" alt="Baixar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/guide.svg?v=99a55ffa063a" width="180" alt="Ler o guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/issues.svg?v=7aa86c5240da" width="180" alt="Relatar um problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pt_BR/contribute.svg?v=3e2c81db9be4" width="180" alt="Contribuir"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pt-BR"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/br.svg" width="34" height="26" alt="Português (Brasil)" title="Português (Brasil)"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

# Atualizações automáticas

O atualizador externo opcional atende ao **Flatpak no Linux** (`com.play0ad.zeroad`) e exige Python 3. Outras instalações podem usar o pacote `.pyromod` manualmente. Primeiro instale o mod seguindo [Instalação](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-pt-BR).

## Ativar a integração com o launcher

Baixe `autoexplorer-updater.py` da [release mais recente](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) e execute:

```sh
python3 autoexplorer-updater.py --install-launcher
```

O atalho normal do 0 A.D. verifica releases estáveis antes de abrir o jogo. Comandos diretos com `flatpak run` não passam por esse launcher. Nenhum serviço ou tarefa agendada é instalado.

## Verificações e recuperação

O atualizador confere a versão instalada do jogo, a soma de verificação da release, os caminhos do pacote e os metadados. Faz backup do mod anterior antes da ativação e o restaura se ela falhar. Adia atualizações enquanto uma instância do jogo estiver aberta, inclusive se o jogo abrir durante o download. Sem conexão, mantém o mod instalado e abre o jogo normalmente.

Não instala versões de pré-lançamento, não regride versões, não substitui um checkout de desenvolvimento e não atualiza seu próprio código automaticamente. A confiança depende do HTTPS e do controle do repositório; as somas de verificação detectam downloads danificados.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Backups: `~/.local/share/0ad-autoexplorer/backups/`.

## Atualizar um atualizador antigo

O atualizador da v0.2.0 rejeita pacotes com `l10n/` e preserva o mod atual. Baixe o arquivo atual do atualizador e execute novamente `--install-launcher`. Ele nunca executa código baixado para substituir a si mesmo.

## Restaurar o launcher original

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Isso restaura o atalho anterior e não desinstala o mod. Consulte [Solução de problemas](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pt-BR) em caso de falha.
