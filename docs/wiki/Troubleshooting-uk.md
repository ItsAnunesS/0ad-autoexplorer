<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/header.svg?v=3a40e0e383c7" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/download.svg?v=154037bfd18b" width="180" alt="Завантажити"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/guide.svg?v=e1baf9aaba83" width="180" alt="Прочитайте посібник"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/issues.svg?v=05edc1ee8a86" width="180" alt="Повідомити про проблему"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/contribute.svg?v=662b9541ea0b" width="180" alt="Внести свій внесок"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/ua.svg" width="34" height="26" alt="Українська" title="Українська"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Мови">🌐</a></p>

<!-- presentation:end -->

# Усунення несправностей

## Відсутня кнопка АВТО

Переконайтеся, що Auto Explorer увімкнено після базової гри, перезапустіть і виберіть кавалерію чи корабель розвідника. Інші кораблі, кінні торговці та некавалерійські сухопутні підрозділи виключені. Змішаний вибір відображає команду, коли присутні відповідні розвідники. Значок може бути перекладено вашою мовою гри.

## Несумісний або відсутній мод

Використовуйте 0 A.D. 0.28.0. Увімкніть базову гру та Auto Explorer разом. Для встановлення вручну переконайтеся, що `local-autoscout/mod.json` існує безпосередньо в каталозі модів користувача. Завантажте відповідний випуск замість того, щоб змінювати його метадані залежностей.

## Scout робить паузу або зупинку

Загін може чекати перегрупування, заблокованого учасника або маршруту. Ручне замовлення скасовує дослідження для своїх одержувачів. Повне дослідження або відсутність доступних напрямків може зупинити це. Кавалерія не може переплисти воду. Розвідувальним кораблям потрібна досить глибока вода з дослідженою маржею поблизу їхніх цілей, і вони не можуть перетинати землю між відключеними морями чи озерами. Морський загін також може чекати повільнішого члена. Перегляньте [Використання](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-uk) для очікуваної поведінки.

Якщо дослідження постійно припиняється, незважаючи на доступні недосліджені землі та відсутність ручних команд, повідомте про карту, версії гри та модифікації, вибрані одиниці, етапи відтворення та відповідні журнали. Не думайте, що кожна зупинка має одну й ту саму причину.

## Оновлення пропускає випуск

Закрийте гру після збереження, а потім запустіть `--check` або `--update`. Перевірте підключення та сумісність гри. Програма оновлення хосту v0.2.0 потребує перевстановлення вручну, перш ніж вона зможе приймати каталоги перекладів. Невдалі оновлення зберігають встановлений мод. Див. [Автоматичні оновлення](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-uk).

## Положення миші або проблеми з графікою

Цей мод не налаштовує масштабування дисплея, віконний режим, драйвери чи вибір GPU. Для цих проблем потрібна окрема діагностика гри та комп’ютера. Повідомте про свою платформу, версію гри, режим відображення, роздільну здатність, масштабування та чи виникає проблема також із вимкненим Auto Explorer. Не замінюйте налаштування графіки як ярлик для усунення несправностей мода.

## Журнали та підтримка

У стандартному профілі Linux Flatpak журнали зазвичай знаходяться під `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Спеціальні шляхи можуть відрізнятися. Перегляньте журнали, перш ніж ділитися ними, і видаліть особисті дані. Використовуйте [шаблони проблем](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) для відтворюваних звітів.

## Поранений підрозділ не відступає і не повертається

Перевірте параметри AutoExplorer, пороги здоров’я та чи може власний цілитель зцілити цю одиницю. Ручні команди пригнічують відхід на десять секунд. Одужання не починається без сумісного цілителя. Він використовує власний біг і пошук шляху, тому недоступний або зайнятий цілитель може затримати лікування. Якщо під час відновлення всі цілителі зникають, юніт чекає; видати наказ негайно взяти на контроль. Збережена робота відновлюється лише після налаштованого порогу відновлення. Вимкнення відновлення відновлює збережені завдання.

## Забагато повідомлень або несподівані маршрути дослідження

Вимкніть повідомлення про відкриття або виберіть інший режим за замовчуванням у параметрах AutoExplorer. Команда режиму змінює активний загін разом; його спливаюча підказка показує поточні налаштування. Маршрутизація на великій відстані надає перевагу віддаленим відомим кордонам і не дозволяє перетинати заборонену місцевість або розкривати приховану інформацію.
