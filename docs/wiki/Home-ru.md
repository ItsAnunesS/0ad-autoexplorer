<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/hero.svg?v=31859bf2dbf8" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/download.svg?v=3d971bb39640" width="180" alt="Скачать"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/guide.svg?v=db1f2cd13849" width="180" alt="Прочитать руководство"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/issues.svg?v=a40a0211d8a9" width="180" alt="Сообщить о проблеме"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/contribute.svg?v=7e390938b040" width="180" alt="Внести вклад"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/ru.svg" width="34" height="26" alt="Русский" title="Русский"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Языки">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/scout.svg?v=96d62378b0e9" width="270" alt="Один разведчик"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/squad.svg?v=703a25268864" width="270" alt="Двигайтесь вместе"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/control.svg?v=789f641ec75c" width="270" alt="Вы остаетесь под контролем"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Вики

Auto Explorer добавляет автоматическое исследование принадлежащей кавалерии и разведывательным кораблям в **0 A.D. 0.28.0**. Отправьте одного разведчика или выберите нескольких для совместного исследования. Этот независимый мод сообщества распространяется под лицензией MIT.

## Начните здесь

| Документация | Цель |
| --- | --- |
| [Установка](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ru) | установите мод и включите его зависимости. |
| [Использование](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ru) | исследуйте в одиночку, используйте отряды и возобновите ручное управление. |
| [Автоматические обновления](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ru) | дополнительная интеграция с лаунчером Linux Flatpak. |
| [Устранение неполадок](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ru) | отсутствующие команды, несовместимые моды и прерванное исследование. |
| [Локализация](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-ru) | переводы игр и переведенные страницы Wiki. |
| [Разработка](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ru) | архитектура, тестирование, участие и выпуски. |

## Поддерживаемое поведение

Исследовать могут только принадлежащая им кавалерия и корабли классов `Ship` и `ScoutShip`. Конные торговцы, рыбацкие лодки, торговые суда, другие военные корабли и иностранные подразделения исключаются. Смешанный отбор создает отдельные сухопутные и военно-морские отряды и оставляет непригодные подразделения для выполнения существующих задач. Ручные команды отменяют исследование только для их получателей.

Сухопутные отряды используют в игре построение закрытых колонн. Отряды военно-морских сил разделяют пункты назначения посредством движения местных кораблей и ждут или перегруппировываются, чтобы оставаться вместе. Разведчики следуют уже исследованным границам местности, не раскрывая скрытой информации. Корабли нацелены на воду глубиной не менее одного метра с разведанной береговой линией, включая доступные моря, реки и озера. Встроенный поиск пути обрабатывает маршруты и препятствия; заблокированные пункты назначения повторяются. Имеющиеся в собственности исцеляемые войска и жители деревни могут автоматически отступить к ближайшему совместимому целителю при уровне здоровья 30% и возобновить выполнение предыдущих задач при уровне здоровья 85%. Оба ограничения и функция настраиваются. Исследователи приостанавливают исследование на время восстановления, а затем снова присоединяются к своему отряду. Три режима маршрутизации, статус выбора и видимые уведомления об обнаружении помогают управлять поиском. Мультиплеер остается непроверенным и требует соответствующих модов.

Для активных исследователей включен автоматический сбор сокровищ. Член отряда собирает близлежащие видимые сундуки, грузы и сокровища затонувших кораблей, до которых могут добраться местные жители, а затем снова присоединяется к исследованию. Отключите сбор в настройках AutoExplorer. Декоративные затонувшие корабли и обычные залежи ресурсов не являются сокровищами.

Память об ущербе и видимая оценка риска противника помогают исследователям избегать опасных мест и обходных путей к сокровищам. Оба настраиваются в параметрах AutoExplorer. Если безопасного пункта назначения не существует, отряд ждет и повторяет попытку, вместо того чтобы завершить исследование.

Дополнительные маршруты помогают отдельным отрядам охватывать разные территории. Наземные и водные отряды координируют свои действия независимо друг от друга, используя текущие пункты назначения, коридоры маршрутов и недавние наблюдаемые перемещения. Координация включена по умолчанию, с настраиваемой памятью разделения и покрытия; узкие проходы и ограниченные безопасные границы по-прежнему могут быть общими.

## Языки документации

Английский является канонической документацией по умолчанию. Селектор языка предоставляет те же семь разделов документации на английском языке (США) и все 27 языков перевода, поддерживаемых модом, включая британский английский. Вики-версии используют список локалей в `docs/wiki-locales.json`, сверенный с реальными каталогами модов. Страницы не переключаются автоматически в зависимости от вашего GitHub или языка игры.

Новые переведенные издания были подготовлены с помощью автоматического перевода и нуждаются в проверке свободно говорящими носителями. Проверка покрытия и навигации не подтверждает лингвистическую точность.

[Релизы](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Исходный код](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Сообщить о проблеме](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
