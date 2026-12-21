<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/download.svg" width="180" alt="Скачать"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/guide.svg" width="180" alt="Прочитать руководство"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/issues.svg" width="180" alt="Сообщить о проблеме"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/contribute.svg" width="180" alt="Внести вклад"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/ru.svg" width="34" height="26" alt="Русский" title="Русский"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Языки">🌐</a></p>

<!-- presentation:end -->

> Первоначальный автоматический перевод. Обзор со стороны свободно говорящих ораторов по-прежнему необходим.

# Устранение неполадок

## Отсутствует кнопка АВТО

После основной игры убедитесь, что Auto Explorer включен, перезапустите игру и выберите принадлежащую ей кавалерию. Конные торговцы и некавалерия исключены. При смешанном выборе команда отображается при наличии подходящей кавалерии. Значок может быть переведен на язык вашей игры.

## Несовместимый или отсутствующий мод

Используйте 0 A.D. 0.28.0. Включите базовую игру и Auto Explorer вместе. Для установки вручную убедитесь, что `local-autoscout/mod.json` существует непосредственно в каталоге ваших пользовательских модов. Загрузите соответствующий выпуск вместо изменения метаданных его зависимостей.

## Разведчик приостанавливает или останавливается

Отряд может ждать перегруппировки, заблокированного участника или маршрута. Ручной приказ отменяет исследование для его получателей. Полное исследование или отсутствие доступных направлений могут остановить это. Воды и изолированные территории не пересекаются. Ожидаемое поведение см. в разделе [Использование](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ru).

Если исследование неоднократно прекращается, несмотря на доступную неисследованную землю и отсутствие ручных команд, сообщите о карте, версиях игры и модов, выбранных юнитах, этапах воспроизведения и соответствующих журналах. Не думайте, что каждая остановка имеет одну и ту же причину.

## Программа обновления пропускает выпуск

Закройте игру после сохранения, затем запустите `--check` или `--update`. Проверьте подключение и совместимость игры. Средство обновления хоста версии 0.2.0 необходимо переустановить вручную, прежде чем оно сможет принимать каталоги перевода. Неудачные обновления сохраняют установленный мод. См. [Автоматические обновления](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ru).

## Положение мыши или проблемы с графикой

Этот мод не настраивает масштабирование дисплея, оконный режим, драйверы или выбор графического процессора. Эти проблемы требуют отдельной диагностики игры и рабочего стола. Сообщите о своей платформе, версии игры, режиме отображения, разрешении, масштабировании, а также о том, возникает ли проблема при отключенном Auto Explorer. Не заменяйте настройки графики как ярлык для устранения неполадок мода.

## Журналы и поддержка

В стандартном профиле Linux Flatpak журналы обычно находятся под `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Пользовательские пути могут отличаться. Просмотрите журналы, прежде чем делиться ими, и удалите личные данные. Используйте [шаблоны проблем](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) для воспроизводимых отчетов.
