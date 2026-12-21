<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/header.svg?v=3a40e0e383c7" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/download.svg?v=154037bfd18b" width="180" alt="Завантажити"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/guide.svg?v=e1baf9aaba83" width="180" alt="Прочитайте посібник"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/issues.svg?v=05edc1ee8a86" width="180" alt="Повідомити про проблему"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/contribute.svg?v=662b9541ea0b" width="180" alt="Внести свій внесок"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/ua.svg" width="34" height="26" alt="Українська" title="Українська"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Мови">🌐</a></p>

<!-- presentation:end -->

# Встановлення

Використовуйте **0 A.D. 0.28.0**. Релізи закріплюють саме цю ігрову залежність; не змінюйте залежність, щоб обійти перевірку сумісності.

1. Завантажте пакет `.pyromod` з [останнього випуску](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Відкрийте його за допомогою 0 A.D., щоб інсталювати пакет.
3. У менеджері модів увімкніть **0 A.D. Empires Ascendant**, а потім **Auto Explorer**.
4. Збережіть конфігурацію та перезапустіть гру.
5. Розпочніть одиночний матч, виберіть свою кінноту або корабель розвідників і знайдіть команду **АВТО**. Мітка та підказка відповідають мові гри.

Розвідувальні кораблі доступні з доку у фазі села; їхні конкретні назви залежать від цивілізації. Інші класи кораблів не отримують автоматичного дослідження.

## Встановлення вручну

Розпакуйте пакет у `local-autoscout` у вашому каталозі модів користувача. Ця папка має містити безпосередньо `mod.json`, без іншої вкладеної папки.

| Платформа | Типовий довідник |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Вікна | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Настроювані шляхи XDG і портативні установки можуть відрізнятися. Не копіюйте файли в системну установку гри. Збережіть свій матч і закрийте гру перед заміною встановленого мода.

Щоб вимкнути мод, зніміть прапорець Auto Explorer у менеджері модів, збережіть і перезапустіть. Збереження та повтори, створені за допомогою мода, слід відкривати з увімкненою сумісною версією.

Далі: [Використання](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-uk) або [Автоматичні оновлення](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-uk).
