<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/header.svg?v=fdc7bcd2a3ee" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/download.svg?v=3d971bb39640" width="180" alt="Скачать"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/guide.svg?v=db1f2cd13849" width="180" alt="Прочитать руководство"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/issues.svg?v=a40a0211d8a9" width="180" alt="Сообщить о проблеме"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/contribute.svg?v=7e390938b040" width="180" alt="Внести вклад"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/ru.svg" width="34" height="26" alt="Русский" title="Русский"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Языки">🌐</a></p>

<!-- presentation:end -->

> Первоначальный автоматический перевод. Обзор со стороны свободно говорящих ораторов по-прежнему необходим.

# Локализация

## В игре

В тексте команды времени выполнения используется `translateWithContext("Auto Explorer", "Complete English message")`. Игра выбирает активную локаль и предоставляет запасной английский. Отдельные действия, действия отряда и остановки - это отдельные полные сообщения; переведенные фрагменты не должны соединяться для построения грамматических предложений.

`mod/l10n/` содержит каталоги для всех 27 языков перевода, поставляемых в поддерживаемой сборке 0 A.D. 0.28.0. Американский английский является источником. Первоначальные переводы должны быть проверены свободно говорящими носителями. Название мода и метаданные остаются на английском языке, поскольку селектор модов отображает метаданные дословно. Вывод CLI средства обновления хоста также остается английским.

После изменения исходных сообщений:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Перед проверкой обновите каждый файл PO на целевом языке. Проверки отклоняют устаревшие шаблоны, отсутствующие или устаревшие сообщения, пустые переводы, повторяющиеся записи и нечеткие записи. `msgfmt --check` обеспечивает дополнительную проверку синтаксиса gettext, если она доступна. Собственный зонд GUI проверяет фактическую загрузку словаря и возврат к нему; это не доказывает языковое качество.

## В Вики

Английские страницы используют имена без суффиксов с `Home` в качестве точки входа. Все остальные поддерживаемые локали имеют полный набор страниц с суффиксом локали, например `Installation-pt-BR` и `Installation-ja`. Wiki охватывает американский английский, а также все языковые стандарты с каталогом PO в `mod/l10n/`, включая британский английский. `docs/wiki-locales.json` записывает имена на родном языке и стабильные суффиксы страниц. На общей боковой панели сначала представлены темы на английском языке, а затем точки входа на язык.

Каждая страница контента имеет ссылку на свое английское издание и переключатель языка темы на странице «Языки». Этот селектор напрямую ссылается на одну и ту же тему на каждом языке. GitHub содержит отдельные страницы; этот проект обеспечивает явную навигацию вместо автоматического определения локали. Переводы Wiki сохраняются в формате Markdown, независимо от текста сообщения о приказе игры, при этом поддерживаемые наборы локалей должны совпадать.

При добавлении локали мода обновите манифест локали Wiki, переведите все семь разделов документации, а также обновите навигацию по страницам, переключатель языка и боковую панель. Тесты Wiki сравнивают охват с реальными каталогами модов, проверяют места назначения и технические примеры и отклоняют отсутствующие версии локали. При изменении страницы обновите каждый существующий перевод перед публикацией. Первоначальные автоматические переводы должны быть проверены носителями, свободно владеющими языком; Автоматические проверки проверяют структуру и охват, а не смысл или терминологию.

Источник и инструкция к публикации: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Рекавери, режимы и открытия

Категория собственных параметров, состояние исследования, метки режимов, состояние восстановления и уведомления об обнаружении используют те же контекстные каталоги, что и команда исследования. Сохраняйте именованные заполнители координат именно при переводе уведомлений. Ключи конфигурации, идентификаторы сетевых команд и коды состояния моделирования остаются на английском языке; они не являются ярлыками, ориентированными на пользователя.
