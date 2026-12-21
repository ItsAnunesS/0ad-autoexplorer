<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/header.svg?v=40b3b6c05935" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/download.svg?v=0057611fe125" width="180" alt="Stiahnite si"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/guide.svg?v=efbe23cf646a" width="180" alt="Prečítajte si príručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/issues.svg?v=72c38f5d6695" width="180" alt="Nahláste problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/contribute.svg?v=0779f4edcaa8" width="180" alt="Prispejte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/sk.svg" width="34" height="26" alt="Slovenčina" title="Slovenčina"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

# Riešenie problémov

## Chýba tlačidlo AUTO

Skontrolujte, či je Auto Explorer aktivovaný po základnej hre, reštarte a výbere vlastnenej kavalérie alebo skautskej lode. Ostatné lode, obchodníci na koni a nejazdecké pozemné jednotky sú vylúčené. Zmiešané výbery zobrazujú príkaz, keď sú prítomní vhodní skauti. Odznak môže byť preložený do vášho herného jazyka.

## Nekompatibilný alebo chýbajúci mod

Použite 0 A.D. 0.28.0. Povoľte základnú hru a Auto Explorer spolu. Pri manuálnych inštaláciách sa uistite, že `local-autoscout/mod.json` existuje priamo v adresári používateľských modov. Stiahnite si zodpovedajúce vydanie namiesto zmeny metadát jeho závislosti.

## Scout sa zastaví alebo zastaví

Jednotka môže čakať na preskupenie, zablokovaného člena alebo trasu. Manuálna objednávka zruší prieskum pre svojich príjemcov. Zastaviť to môže úplný prieskum alebo nedostatok dostupných destinácií. Kavaléria nemôže prejsť cez vodu. Prieskumné lode vyžadujú dostatočne hlbokú vodu s preskúmaným okrajom v blízkosti svojich cieľov a nemôžu prekročiť pevninu medzi oddelenými morami alebo jazerami. Na pomalšieho člena môže čakať aj námorná čata. Očakávané správanie nájdete v časti [Použitie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sk).

Ak sa prieskum opakovane zastaví napriek dostupnej nepreskúmanej krajine a bez manuálnych príkazov, nahláste verziu mapy, hry a modu, vybrané jednotky, kroky reprodukcie a príslušné záznamy. Nepredpokladajte, že každá zastávka má rovnakú príčinu.

## Updater preskočí vydanie

Po uložení hru zatvorte a potom spustite `--check` alebo `--update`. Skontrolujte konektivitu a kompatibilitu hier. Aktualizátor hostiteľa verzie 0.2.0 potrebuje manuálnu preinštalovanie, aby mohol akceptovať prekladové katalógy. Neúspešné aktualizácie zachovajú nainštalovaný mod. Pozrite si časť [Automatické aktualizácie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-sk).

## Problémy s polohou myši alebo s grafikou

Tento režim nekonfiguruje škálovanie zobrazenia, režim okna, ovládače ani výber GPU. Tieto problémy vyžadujú samostatnú diagnostiku hry a pracovnej plochy. Nahláste svoju platformu, verziu hry, režim zobrazenia, rozlíšenie, škálovanie a či sa problém vyskytuje aj pri zakázanom Auto Explorer. Nenahrádzajte nastavenia grafiky ako skratku na riešenie problémov s modom.

## Protokoly a podpora

V štandardnom profile Linux Flatpak sú protokoly zvyčajne pod `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Vlastné cesty sa môžu líšiť. Skontrolujte denníky pred ich zdieľaním a odstráňte osobné údaje. Na reprodukovateľné správy použite [šablóny problémov](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose).

## Zranená jednotka neustúpi ani sa neobnoví

Skontrolujte možnosti AutoExplorer, prahové hodnoty zdravia a či môže túto jednotku vyliečiť vlastný liečiteľ. Manuálne príkazy potláčajú ústup na desať sekúnd. Obnova nezačne bez kompatibilného liečiteľa. Používa natívny beh a hľadanie ciest, takže nedostupný alebo zaneprázdnený liečiteľ môže oddialiť liečenie. Ak počas zotavovania zmiznú všetci liečitelia, jednotka čaká; vydať príkaz na okamžité prevzatie kontroly. Uložená práca sa obnoví až po nakonfigurovanom prahu obnovy. Zakázaním obnovenia sa obnovia uložené úlohy.

## Príliš veľa upozornení alebo neočakávané prieskumné trasy

Zakážte upozornenia na zisťovanie alebo vyberte iný predvolený režim v možnostiach AutoExplorer. Príkaz režimu zmení aktívnu čatu spolu; jeho popis zobrazuje aktuálne preferencie. Diaľkové smerovanie uprednostňuje vzdialenejšie známe hranice a nemôže prekročiť zakázaný terén alebo odhaliť skryté informácie.

## Truhlica alebo vrak sa nezbierajú

Povoľte automatické zbieranie pokladov v možnostiach AutoExplorer a aktivujte prieskum. Kvalifikujú sa iba skutočné prírodné poklady; dekoratívny vrak lode alebo obyčajný depozit nie je možné týmto spôsobom získať. Cieľ musí byť momentálne viditeľný, neutrálny alebo vlastnený, v okruhu hľadania, mimo nepriateľského územia a musí byť dosiahnuteľný pôvodnou triedou pohybu tohto prieskumníka. Truhlica cez vodu potrebuje dosiahnuteľný námorný zberač; kavaléria nemôže prejsť cez more.

Jednotka zotavujúca sa zo zdravia alebo vyhýbajúca sa nebezpečenstvu nezbiera. Iný vlastný tím si už môže rezervovať cieľ. Časový limit zastavených ciest vypršal a počkajte šesťdesiat sekúnd, kým to skúste znova. Súťažiaci hráč môže zbierať rovnaký poklad ako prvý; natívne spracovanie odmien zabraňuje duplicitným odmenám.

## Prieskumníci čakajú na bezpečnejšiu cestu

Skontrolujte, či v blízkosti nie sú viditeľní ozbrojení nepriatelia alebo nedávne poškodenie prieskumníka. Jednotka zostane aktívna počas čakania a zopakuje to, keď sa hrozba pohne, skryje sa alebo vyprší platnosť zapamätanej oblasti. Truhlica môže byť dosiahnuteľná, ale odmietnutá, pretože jej cesta prechádza nebezpečenstvom. Natívne manuálne príkazy vždy okamžite prevezmú kontrolu.

Možnosti AutoExplorer nezávisle deaktivujú pamäť poškodenia a viditeľné vyhýbanie sa nepriateľom. Predvolená hodnota pamäte je 120 sekúnd a 48 metrov; viditeľní nepriatelia získajú 24-metrovú rezervu za dostrel zbraní a navyše vyčistia stopy. Ak chcete, znížte tieto hodnoty pre úzke priechody. Vypnutím pamäte sa vymažú jej záznamy. Obnova k liečiteľovi má prioritu a tieto záruky prieskumu ju nepresmerujú.

## Jednotky stále zdieľajú trasu alebo oblasť

Vytvorte samostatné aktivácie prieskumu; jednotky aktivované spoločne patria do rovnakého tímu v rámci oblasti pohybu. Pozemné a vodné čaty koordinujú oddelene. Ak chcete silnejšie oddelenie oblastí, zväčšite požadované oddelenie alebo pamäť pokrytia v možnostiach AutoExplorer.

Funkcia uprednostňuje doplnkové destinácie a koridory bez vyhradenia výhradného územia. Úzke priechody, obmedzené bezpečné hranice, prirodzené hľadanie ciest a bezpečnostné úniky sa môžu stále prekrývať. Pohybujúca sa čata prijme aktualizované preferencie pri výbere ďalšieho cieľa. Pozastavené jednotky zverejňujú aktuálne nároky, zatiaľ čo už pozorované pozície zostávajú v pamäti pokrytia až do vypršania platnosti. Zakázanie doplnkových trás vymaže túto pamäť a obnoví predchádzajúce preferencie smerovania.
