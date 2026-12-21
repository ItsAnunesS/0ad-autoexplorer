<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/download.svg" width="180" alt="Скачать"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/guide.svg" width="180" alt="Прочитать руководство"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/issues.svg" width="180" alt="Сообщить о проблеме"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ru/contribute.svg" width="180" alt="Внести вклад"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ru"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/ru.svg" width="34" height="26" alt="Русский" title="Русский"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Языки">🌐</a></p>

<!-- presentation:end -->

> Первоначальный автоматический перевод. Обзор со стороны свободно говорящих ораторов по-прежнему необходим.

# Развитие

Используйте Node.js 24 и Python 3. Предпочитайте Docker для воспроизводимых локальных проверок. Мод не имеет зависимостей времени выполнения от npm; Инструменты выпуска - это закрепленные зависимости разработки.

## Архитектура

| Путь | Ответственность |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Видимость команд, выбор кавалерии и встроенные локализованные подсказки |
| `mod/simulation/components/zz_local_autoscout.js` | Детерминированная маршрутизация, группы, отмена и доверенные запросы состояния графического интерфейса |
| `mod/l10n/` | Собственные каталоги и шаблоны gettext |
| `updater/` | Дополнительный внешний модуль обновления Flatpak |
| `tests/` | Проверка модулей, упаковки, обновлений, локализации и Wiki; одноразовые датчики двигателя |
| `docs/wiki/` | Просмотрены источники страниц Wiki, включая все поддерживаемые версии локали |

Повторно используйте собственные API-интерфейсы движения и формирования. Сохраняйте детерминированную маршрутизацию, сериализуемость состояния и ограниченность обработки. Не осматривайте скрытую местность, не отдавайте команды чужим подразделениям и не запускайте выполнение загруженного кода хоста.

## Обязательные проверки

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Изменения в моделировании также требуют реального теста 0 A.D. 0.28.0, если он доступен. Одноразовые зонды не подлежат отправке. Запускайте проверки локализации при изменении встроенной интеграции локализации. Запишите, что прошло, а что не удалось запустить.

## Каждое изменение кода

Добавьте содержательные автоматические тесты для измененного поведения или контракта, включая регрессионное покрытие для исправлений. Обновите затронутую существующую документацию и соответствующие англоязычные страницы Wiki одним и тем же изменением. Также обновите их переведенные аналоги во всех поддерживаемых языковых стандартах. Это требование также применимо к внутренним изменениям: документируйте соответствующие контракты, ограничения или процедуры проверки. Проверка кода должна включать тесты, существующую документацию и обновления Wiki. Манифест локали Wiki должен соответствовать каталогам игр; тесты также проверяют технические примеры и языковую навигацию.

В основном репозитории хранятся исходные коды Wiki для просмотра. После того, как стабильные изменения достигают `master`, сопровождающий публикует эти страницы в отдельном репозитории Git Wiki и проверяет работоспособность страниц. Не рассматривайте изменения, внесенные только в исходный код, как завершенную публикацию Wiki. Процедура публикации находится в [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Релизы

`master` является стабильным, а `dev` - интеграционным. Оставайтесь в своей текущей ветке, пока не будут разрешены изменения ветки. Используйте обычные коммиты. Успешная CI на `master` использует Release-it для определения версии, обновления метаданных и журнала изменений, создания тега и публикации ресурсов. Не изменяйте версии выпуска или теги вручную. Коммиты только для документации не требуют выпуска игры.

См. [инструкции по репозиторию](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) и [правила внесения вклада](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Дизайн документации

Визуальные элементы документации и переведенный READMEs создаются на основе манифеста локали, локализованной копии и содержимого Wiki. Запустите генератор документации после редактирования этих исходников; проверка отклоняет устаревшие выходные данные. Проверьте каждый язык при изменении текста карты или навигации.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
