<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/hero.svg?v=5bf1f6f3661d" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/download.svg?v=154037bfd18b" width="180" alt="Завантажити"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/guide.svg?v=e1baf9aaba83" width="180" alt="Прочитайте посібник"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/issues.svg?v=05edc1ee8a86" width="180" alt="Повідомити про проблему"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/contribute.svg?v=662b9541ea0b" width="180" alt="Внести свій внесок"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/ua.svg" width="34" height="26" alt="Українська" title="Українська"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Мови">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/scout.svg?v=a70ac55dd69b" width="270" alt="Один розвідник"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/squad.svg?v=5a2e283167f7" width="270" alt="Рухайтеся разом"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/control.svg?v=3e2fa48e877c" width="270" alt="Ви залишаєтесь під контролем"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer додає автоматичне дослідження кавалерії та розвідувальних кораблів у **0 A.D. 0.28.0**. Надішліть одного розвідника або виберіть кількох, щоб досліджувати разом. Цей незалежний мод спільноти ліцензований MIT.

## Почніть тут

| Документація | Призначення |
| --- | --- |
| [Встановлення](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-uk) | встановіть мод і ввімкніть його залежності. |
| [Використання](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-uk) | досліджуйте поодинці, використовуйте загони та відновіть ручне керування. |
| [Автоматичні оновлення](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-uk) | додаткова інтеграція запуску Linux Flatpak. |
| [Усунення несправностей](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-uk) | відсутні команди, несумісні моди та перерване дослідження. |
| [Локалізація](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-uk) | переклади ігор і перекладені сторінки Wiki. |
| [Розробка](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-uk) | архітектура, тестування, внески та випуски. |

## Підтримувана поведінка

Досліджувати можна лише власні кавалерію та кораблі з класами `Ship` і `ScoutShip`. Кінні торговці, рибальські човни, торгові кораблі, інші військові кораблі та іноземні підрозділи виключаються. Змішаний вибір створює окремі сухопутні та морські загони та залишає неприйнятні підрозділи на їхніх існуючих завданнях. Ручні команди скасовують дослідження лише для їхніх одержувачів.

Сухопутні загони використовують гру в зімкнуту колону. Морські загони діляться пунктами призначення через рух місцевих кораблів і чекають або перегруповуються, щоб залишатися разом. Розвідники стежать за вже дослідженими кордонами місцевості, не розкриваючи прихованої інформації. Кораблі націлюються на воду глибиною щонайменше один метр із дослідженою береговою лінією, включаючи доступні моря, річки й озера. Нативний пошук шляху обробляє маршрути та перешкоди; заблоковані пункти призначення повторюються. Війська, які володіють цілителем, і жителі села можуть автоматично відступати до найближчого сумісного власного цілителя з 30% здоров’я та відновлювати свої попередні завдання з 85%. І обмеження, і функцію можна налаштувати. Дослідники призупиняють дослідження під час відновлення, а потім знову приєднуються до свого загону. Три режими маршрутизації, статус вибору та видимі повідомлення про відкриття допомагають керувати розвідкою. Багатокористувацька гра залишається неперевіреною та вимагає відповідних модів.

Автоматичне збирання скарбів увімкнено для активних дослідників. Член загону збирає видимі неподалік скрині, вантаж і скарби корабельних аварій, до яких може дістатися місцевий рух, а потім знову приєднується до дослідження. Вимкнути колекцію в параметрах AutoExplorer. Декоративні уламки і звичайні поклади ресурсів не є скарбами.

Пам'ять про пошкодження та видима оцінка ризику ворога допомагають дослідникам уникати небезпечних зон і обхідних шляхів до скарбів. Обидва можна налаштувати в параметрах AutoExplorer. Якщо відомого безпечного пункту призначення немає, загін чекає та повторює спробу замість завершення дослідження.

Додаткові маршрути допомагають окремим загонам охоплювати різні території. Сухопутні та водні загони координують свою роботу незалежно, використовуючи свої поточні пункти призначення, коридори маршруту та останні спостережувані рухи. Координація ввімкнена за замовчуванням із настроюваною роздільною пам’яттю та пам’яттю покриття; вузькі проходи та обмежені безпечні кордони все ще можуть бути спільними.

## Мови документації

Англійська мова є стандартною та канонічною документацією. Селектор мови надає ті самі сім тем документації англійською мовою США та всі 27 мов перекладу, які підтримує мод, включаючи британську англійську. У виданнях Wiki використовується список мов у `docs/wiki-locales.json`, перевірений за фактичними каталогами модів. Сторінки не перемикаються автоматично залежно від вашого GitHub або мови гри.

Нові перекладені видання створено за допомогою автоматичного перекладу та потребують перевірки вільними носіями. Перевірки покриття та навігації не підтверджують лінгвістичну точність.

[Випуски](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Вихідний код](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Повідомити про проблему](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
