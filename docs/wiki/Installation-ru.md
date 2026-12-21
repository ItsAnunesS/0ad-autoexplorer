[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation) | [Русский](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ru) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation)

> Первоначальный автоматический перевод. Обзор со стороны свободно говорящих ораторов по-прежнему необходим.

# Установка

Используйте **0 A.D. 0.28.0**. В релизах указывается именно эта зависимость от игры; не редактируйте зависимость, чтобы обойти проверки совместимости.

1. Загрузите пакет `.pyromod` из [последней версии](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Откройте его с помощью 0 A.D., чтобы установить пакет.
3. В менеджере модов включите **0 A.D. Empires Ascendant**, а затем **Auto Explorer**.
4. Сохраните конфигурацию и перезапустите игру.
5. Начните одиночный матч, выберите свою кавалерию и найдите команду **АВТО**. Ярлык и подсказка соответствуют языку игры.

## Ручная установка

Распакуйте пакет в `local-autoscout` в каталоге ваших пользовательских модов. Эта папка должна содержать непосредственно `mod.json`, без другой вложенной папки.

| Платформа | Типовой каталог |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Пользовательские пути XDG и переносимые установки могут различаться. Не копируйте файлы в системную установку игры. Сохраните матч и закройте игру, прежде чем заменять установленный мод.

Чтобы отключить мод, снимите флажок Auto Explorer в менеджере модов, сохраните и перезапустите. Сохранения и повторы, созданные с помощью мода, следует открывать с включенной совместимой версией.

Далее: [Использование](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ru) или [Автоматические обновления](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ru).
