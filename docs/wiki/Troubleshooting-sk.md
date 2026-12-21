<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/download.svg" width="180" alt="Stiahnite si"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/guide.svg" width="180" alt="Prečítajte si príručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/issues.svg" width="180" alt="Nahláste problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/contribute.svg" width="180" alt="Prispejte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/sk.svg" width="34" height="26" alt="Slovenčina" title="Slovenčina"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

> Počiatočný automatický preklad. Stále je potrebná kontrola plynule rečníkom.

# Riešenie problémov

## Chýba tlačidlo AUTO

Skontrolujte, či je Auto Explorer povolený po základnej hre, reštarte a výbere vlastnenej kavalérie. Jazdci a nejazdci sú vylúčení. Zmiešané výbery zobrazujú príkaz, keď je prítomná spôsobilá kavaléria. Odznak môže byť preložený do vášho herného jazyka.

## Nekompatibilný alebo chýbajúci mod

Použite 0 A.D. 0.28.0. Povoľte spolu základnú hru a Auto Explorer. Pri manuálnych inštaláciách sa uistite, že `local-autoscout/mod.json` existuje priamo v adresári používateľských modov. Stiahnite si zodpovedajúce vydanie namiesto zmeny metadát jeho závislosti.

## Scout sa zastaví alebo zastaví

Jednotka môže čakať na preskupenie, zablokovaného člena alebo trasu. Manuálny rozkaz zruší prieskum pre svojich príjemcov. Zastaviť to môže úplný prieskum alebo nedostatok dostupných destinácií. Voda a izolované oblasti sa neprechádzajú. Očakávané správanie nájdete v časti [Použitie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sk).

Ak sa prieskum opakovane zastaví napriek dostupnej nepreskúmanej krajine a bez manuálnych príkazov, nahláste verziu mapy, hry a modu, vybrané jednotky, kroky reprodukcie a príslušné záznamy. Nepredpokladajte, že každá zastávka má rovnakú príčinu.

## Updater preskočí vydanie

Po uložení hru zatvorte a potom spustite `--check` alebo `--update`. Skontrolujte konektivitu a kompatibilitu hier. Aktualizátor hostiteľa verzie 0.2.0 potrebuje manuálnu preinštalovanie, aby mohol akceptovať prekladové katalógy. Neúspešné aktualizácie zachovajú nainštalovaný mod. Pozrite si časť [Automatické aktualizácie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-sk).

## Problémy s polohou myši alebo s grafikou

Tento režim nekonfiguruje škálovanie zobrazenia, režim okna, ovládače ani výber GPU. Tieto problémy vyžadujú samostatnú diagnostiku hry a pracovnej plochy. Nahláste svoju platformu, verziu hry, režim zobrazenia, rozlíšenie, škálovanie a či sa problém vyskytuje aj pri zakázanom Auto Explorer. Nenahrádzajte nastavenia grafiky ako skratku na riešenie problémov s modom.

## Protokoly a podpora

Na štandardnom profile Linux Flatpak sú protokoly zvyčajne pod `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Vlastné cesty sa môžu líšiť. Skontrolujte denníky pred ich zdieľaním a odstráňte osobné údaje. Na reprodukovateľné správy použite [šablóny problémov](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose).
