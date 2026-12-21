<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/header.svg?v=fdc7bcd2a3ee" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/download.svg?v=3d971bb39640" width="180" alt="Скачать"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/guide.svg?v=db1f2cd13849" width="180" alt="Прочитать руководство"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/issues.svg?v=a40a0211d8a9" width="180" alt="Сообщить о проблеме"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/contribute.svg?v=7e390938b040" width="180" alt="Внести вклад"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/ru.svg" width="34" height="26" alt="Русский" title="Русский"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Языки">🌐</a></p>

<!-- presentation:end -->

> Первоначальный автоматический перевод. Обзор со стороны свободно говорящих ораторов по-прежнему необходим.

# Автоматические обновления

Дополнительное внешнее средство обновления поддерживает **Linux Flatpak** (`com.play0ad.zeroad`) и Python 3. Другие установки могут использовать пакет `.pyromod` вручную. Сначала установите мод, используя [Установка](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ru).

## Включить интеграцию с лаунчером

Загрузите `autoexplorer-updater.py` из [последней версии](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) и запустите:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Обычная запись на рабочем столе 0 A.D. проверяет стабильные версии перед запуском игры. Прямые команды `flatpak run` обходят этот лаунчер. Ни одна служба или запланированное задание не установлены.

## Проверки и восстановление

Программа обновления проверяет установленную версию игры, контрольную сумму выпуска, пути к архивам и метаданные. Он создает резервную копию старого мода перед активацией и восстанавливает его, если активация не удалась. Он откладывает обновления во время работы экземпляра игры, в том числе когда игра запускается во время загрузки. Автономный запуск сохраняет установленный мод и по-прежнему запускает игру.

Он не устанавливает предварительные выпуски, не понижает версии, не заменяет проверку разработки и не обновляет код средства обновления хоста автоматически. HTTPS и владение репозиторием обеспечивают границу доверия; контрольные суммы обнаруживают поврежденные загрузки.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Резервные копии: `~/.local/share/0ad-autoexplorer/backups/`.

## Обновите старую программу обновления

Программа обновления v0.2.0 отклоняет пакеты, содержащие `l10n/`, и сохраняет текущий мод. Загрузите текущий ресурс средства обновления и снова запустите `--install-launcher`. Программа обновления намеренно никогда не выполняет загруженный код хоста для своей замены.

## Восстановить оригинальный лаунчер

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Это восстанавливает предыдущую запись на рабочем столе и не удаляет мод. См. раздел [Устранение неполадок](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ru) для получения сведений об ошибках обновления.
