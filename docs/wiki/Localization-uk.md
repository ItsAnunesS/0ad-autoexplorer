<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/header.svg?v=3a40e0e383c7" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/download.svg?v=154037bfd18b" width="180" alt="Завантажити"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/guide.svg?v=e1baf9aaba83" width="180" alt="Прочитайте посібник"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/issues.svg?v=05edc1ee8a86" width="180" alt="Повідомити про проблему"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/contribute.svg?v=662b9541ea0b" width="180" alt="Внести свій внесок"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/ua.svg" width="34" height="26" alt="Українська" title="Українська"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Мови">🌐</a></p>

<!-- presentation:end -->

> Початковий автоматизований переклад. Ще потрібен огляд вільномовцями.

# Локалізація

## У грі

Текст команди часу виконання використовує `translateWithContext("Auto Explorer", "Complete English message")`. Гра вибирає активну мову та надає резервну англійську мову. Індивідуальні дії, дії групи та зупинки є окремими повними повідомленнями; перекладені фрагменти не можна з’єднувати для побудови граматичних речень.

`mod/l10n/` містить каталоги для всіх 27 локалей перекладу, які постачаються в підтримуваній збірці 0 A.D. 0.28.0. Англійська мова США є джерелом. Початкові переклади потребують перевірки вільними носіями. Назва мода та метадані залишаються англійською, оскільки селектор мода відображає метадані дослівно. Вихід CLI програми оновлення хосту також залишається англійською.

Після зміни джерела повідомлень:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Оновіть кожен PO-файл цільової мови перед перевіркою. Перевірки відхиляють застарілі шаблони, відсутні або застарілі повідомлення, порожні переклади, повторювані записи та нечіткі записи. `msgfmt --check` забезпечує додаткову перевірку синтаксису gettext, якщо вона доступна. Власний зонд GUI перевіряє фактичне завантаження словника та резервний варіант; це не свідчить про мовну якість.

## У Wiki

Англомовні сторінки використовують назви без суфіксів із `Home` як точку входу. Кожна інша підтримувана мова має повний набір сторінок із суфіксом мови, наприклад `Installation-pt-BR` і `Installation-ja`. Wiki охоплює англійську мову США, а також усі локалі з каталогом замовлень у `mod/l10n/`, включаючи британську англійську. `docs/wiki-locales.json` записує назви рідною мовою та стабільні суфікси сторінок. На спільній бічній панелі спочатку представлені теми англійською мовою, а потім пункти введення мови.

Кожна сторінка вмісту містить посилання на її англійську версію та засіб вибору мови теми на сторінці «Мови». Цей селектор посилається безпосередньо на ту саму тему кожною мовою. GitHub містить окремі сторінки; цей проект забезпечує явну навігацію замість автоматичного визначення локалі. Переклади Wiki зберігаються як Markdown, незалежно від тексту PO-повідомлення гри, тоді як підтримувані набори мовних параметрів мають збігатися.

Додаючи локаль мода, оновіть маніфест локалі Wiki, перекладіть усі сім тем документації та оновіть навігацію сторінкою, селектор мови та бічну панель. Тести Wiki порівнюють охоплення з фактичними каталогами модів, перевіряють місця призначення та технічні приклади, а також відхиляють відсутні версії локалі. Змінюючи сторінку, оновіть кожен наявний переклад перед публікацією. Початкові автоматичні переклади потребують перевірки вільними носіями; автоматичні перевірки перевіряють структуру та охоплення, а не значення чи термінологію.

Джерело та вказівки щодо публікації: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Відновлення, режими та відкриття

Категорія власних параметрів, статус дослідження, мітки режиму, статус відновлення та повідомлення про відкриття використовують ті самі контекстні каталоги, що й команда дослідження. Точно зберігайте заповнювачі іменованих координат під час перекладу сповіщень. Ключі конфігурації, ідентифікатори мережевих команд і коди стану симуляції залишаються англійською мовою; вони не призначені для користувача.
