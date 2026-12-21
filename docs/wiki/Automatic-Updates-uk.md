<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/header.svg?v=3a40e0e383c7" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/download.svg?v=154037bfd18b" width="180" alt="Завантажити"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/guide.svg?v=e1baf9aaba83" width="180" alt="Прочитайте посібник"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/issues.svg?v=05edc1ee8a86" width="180" alt="Повідомити про проблему"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/uk/contribute.svg?v=662b9541ea0b" width="180" alt="Внести свій внесок"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-uk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/ua.svg" width="34" height="26" alt="Українська" title="Українська"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Мови">🌐</a></p>

<!-- presentation:end -->

> Початковий автоматизований переклад. Ще потрібен огляд вільномовцями.

# Автоматичне оновлення

Додатковий зовнішній засіб оновлення підтримує **Linux Flatpak** (`com.play0ad.zeroad`) і Python 3. Інші установки можуть використовувати пакет `.pyromod` вручну. Спочатку встановіть мод за допомогою [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-uk).

## Увімкнути інтеграцію панелі запуску

Завантажте `autoexplorer-updater.py` з [останнього випуску](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) і запустіть:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Звичайний запис 0 A.D. для робочого столу перевіряє стабільні випуски перед початком гри. Прямі команди `flatpak run` обходять цей засіб запуску. Жодної служби чи запланованого завдання не встановлено.

## Перевірки та відновлення

Програма оновлення перевіряє встановлену версію гри, контрольну суму випуску, шлях до архіву та метадані. Він створює резервну копію старого моду перед активацією та відновлює його, якщо активація не вдається. Він відкладає оновлення під час запуску екземпляра гри, зокрема, коли гра запускається під час завантаження. Офлайн-запуск зберігає встановлений мод і все одно запускає гру.

Він не встановлює попередні випуски, не повертає версії, не замінює перевірку розробки або автоматично оновлює код засобу оновлення хоста. HTTPS і право власності на сховище забезпечують межу довіри; контрольні суми виявляють пошкоджені завантаження.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Резервні копії: `~/.local/share/0ad-autoexplorer/backups/`.

## Оновіть старішу програму оновлення

Програма оновлення v0.2.0 відхиляє пакунки, що містять `l10n/`, і зберігає поточний мод. Завантажте поточний актив засобу оновлення та знову запустіть `--install-launcher`. Програма оновлення навмисно ніколи не виконує завантажений код хоста, щоб замінити себе.

## Відновити оригінальну панель запуску

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Це відновлює попередній запис на робочому столі та не видаляє мод. Див. [Усунення несправностей](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-uk) щодо помилок оновлення.
