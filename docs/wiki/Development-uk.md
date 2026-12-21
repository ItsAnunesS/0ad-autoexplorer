<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/header.svg?v=3a40e0e383c7" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/download.svg?v=154037bfd18b" width="180" alt="Завантажити"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/guide.svg?v=e1baf9aaba83" width="180" alt="Прочитайте посібник"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/issues.svg?v=05edc1ee8a86" width="180" alt="Повідомити про проблему"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/contribute.svg?v=662b9541ea0b" width="180" alt="Внести свій внесок"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/ua.svg" width="34" height="26" alt="Українська" title="Українська"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Мови">🌐</a></p>

<!-- presentation:end -->

# Розвиток

Використовуйте Node.js 24 і Python 3. Віддавайте перевагу Docker для відтворюваних локальних перевірок. Мод не має залежностей середовища виконання npm; Інструменти випуску – це закріплені залежності розробки.

## Архітектура

| Шлях | Відповідальність |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Видимість команд, вибір придатної кавалерії та розвідувального корабля та рідні локалізовані підказки |
| `mod/simulation/components/zz_local_autoscout.js` | Детермінована маршрутизація, загони, скасування та перевірені запити стану GUI |
| `mod/l10n/` | Власні каталоги gettext і шаблон |
| `updater/` | Додатковий зовнішній засіб оновлення програми запуску Flatpak |
| `tests/` | Перевірки одиниць, упаковок, засобів оновлення, локалізації та Wiki; одноразові датчики двигуна |
| `docs/wiki/` | Переглянуто джерела сторінок Wiki, включаючи всі підтримувані версії мови |

Повторне використання власних API руху. Кавалерія використовує місцеві формування; кораблі використовують нульове формування та власний розподілений груповий рух. Розділіть змішані вибірки на незалежні сухопутні та морські групи. Використовуйте кожне дозвіл класу руху судна та щонайменше один метр води в відомих зразках місця призначення; ніколи не перевіряйте приховані зразки берегової лінії. Нативний пошук шляху перевіряє фактичні маршрути. Тримайте один спільний таймер гравця та зберігайте збережений стан кавалерії.

 Зберігайте детермінованість маршрутизації, можливість серіалізації стану та обмеження обробки. Не оглядайте приховану місцевість, не видавайте команди іноземним підрозділам і не вводьте виконання завантаженого коду хоста.

## Обов'язкові перевірки

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Зміни симуляції також потребують реального тесту 0 A.D. 0.28.0, якщо це можливо. `tests/naval-probe.js` керує трьома фактичними розвідувальними кораблями на `scenarios/treasure_islands`, перевіряє водні цілі, згуртованість, прогрес дослідження, відрив від кавалерії, незмінні порядок риболовлі та часткове ручне скасування. Завантажте його після виконання компонента в одноразовому тестовому моді та використовуйте ізольований профіль XDG; ніколи не встановлюйте зонди у виробничий мод. Одноразові зонди не можна транспортувати. Запускайте перевірки локалізації під час зміни рідної інтеграції локалізації. Записуйте, що пройшло, а що не вдалося запустити.

## Кожна зміна коду

Додайте значущі автоматичні тести для зміненої поведінки або контракту, включаючи регресійне покриття для виправлень. Оновіть наявну документацію та відповідні сторінки Wiki англійською мовою в одній зміні. Також оновіть перекладені відповідники в усіх підтримуваних мовах. Ця вимога також стосується внутрішніх змін: документуйте відповідні контракти, обмеження або процедури перевірки. Огляд коду повинен включати тести, існуючу документацію та оновлення Wiki. Маніфест локалі Wiki має відповідати каталогам гри; тести також перевіряють технічні приклади та мовну навігацію.

Головне сховище зберігає джерела Wiki для перегляду. Після того, як стабільні зміни досягають `master`, супроводжувач публікує ці сторінки в окремому сховищі Git Wiki та перевіряє активні сторінки. Не розглядайте лише вихідні редагування як завершену Wiki-публікацію. Процедура публікації в [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Релізи

`master` є стабільним, а `dev` є інтеграцією. Залишайтеся на поточній гілці, якщо зміни філії не дозволено. Використовуйте Conventional Commits. Успішний CI на `master` використовує release-it для визначення версії, оновлення метаданих і журналу змін, створення тегу та публікації активів. Не додавайте вручну версії випуску чи теги. Коміти лише для документації не вимагають випуску гри.

Див. [інструкції щодо сховища](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) і [інструкції щодо внеску](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Дизайн документації

Візуальні елементи документації та переклад READMEs генеруються з маніфесту мови, локалізованої копії та вмісту Wiki. Запустіть генератор документації після редагування цих джерел; перевірка відхиляє застарілий вихід. Переглядайте кожну мову під час зміни тексту картки чи навігації.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
