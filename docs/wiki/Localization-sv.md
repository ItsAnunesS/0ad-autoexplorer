<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/header.svg?v=6aec27a2baf9" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/download.svg?v=9ad5b48a76b1" width="180" alt="Ladda ner"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/guide.svg?v=fa7784eedbcb" width="180" alt="Läs guiden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/issues.svg?v=4f8d63a188c4" width="180" alt="Rapportera ett problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/contribute.svg?v=abccaccf0789" width="180" alt="Bidra"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/se.svg" width="34" height="26" alt="Svenska" title="Svenska"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Språk">🌐</a></p>

<!-- presentation:end -->

> Initial automatisk översättning. Granskning av flytande talare behövs fortfarande.

# Lokalisering

## I spelet

Körtidskommandotext använder `translateWithContext("Auto Explorer", "Complete English message")`. Spelet väljer den aktiva lokalen och tillhandahåller den engelska reserv. Individuella, lag- och stoppåtgärder är separata kompletta meddelanden; översatta fragment får inte sammanfogas för att bygga grammatiska meningar.

`mod/l10n/` innehåller kataloger för alla 27 översättningsspråk som levereras i den stödda 0 A.D. 0.28.0-versionen. amerikansk engelska är källan. Inledande översättningar behöver granskas av flytande talare. Modnamnet och metadata förblir engelska eftersom modväljaren visar metadata ordagrant. Värduppdaterings CLI-utgång förblir också på engelska.

Efter att ha ändrat källmeddelanden:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Uppdatera alla PO-filer på målspråk före validering. Kontroller avvisar inaktuella mallar, saknade eller föråldrade meddelanden, tomma översättningar, dubbletter av poster och suddiga poster. `msgfmt --check` tillhandahåller en extra gettext-syntaxkontroll när den är tillgänglig. Den inbyggda GUI-proben kontrollerar faktisk ordboksladdning och reserv; det bevisar inte språklig kvalitet.

## I Wiki

Engelska sidor använder namn utan tillägg, med `Home` som startpunkt. Alla andra språk som stöds har en komplett uppsättning sidor med ett språksuffix, till exempel `Installation-pt-BR` och `Installation-ja`. Wiki täcker amerikansk engelska plus alla språk med en PO-katalog på `mod/l10n/`, inklusive brittisk engelska. `docs/wiki-locales.json` registrerar modersmålsnamn och stabila sidsuffix. Det delade sidofältet presenterar engelska ämnen först, följt av språkingångar.

Varje innehållssida länkar till sin engelska utgåva och ämnets språkväljare på sidan Språk. Den väljaren länkar direkt till samma ämne på alla språk. GitHub är värd för separata sidor; detta projekt tillhandahåller explicit navigering istället för automatisk lokaldetektering. Wiki-översättningar behålls som Markdown, oberoende av spelets PO-meddelandetext, medan de språkuppsättningar som stöds måste matcha.

När du lägger till en mod-lokal, uppdatera Wiki-språkmanifestet, översätt alla sju dokumentationsämnen och uppdatera sidnavigering, språkväljaren och sidofältet. Wiki-testerna jämför täckning med de faktiska modkatalogerna, validerar destinationer och tekniska exempel och avvisar saknade språkversioner. När du ändrar en sida, uppdatera alla befintliga översättningar innan du publicerar. Inledande automatiserade översättningar behöver granskas av flytande talare; automatiserade kontroller verifierar struktur och täckning, inte betydelse eller terminologi.

Instruktioner för källa och publicering: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Återställning, lägen och upptäckter

Den inbyggda alternativkategorin, utforskningsstatus, lägesetiketter, återställningsstatus och upptäcktsmeddelanden använder samma kontextuella kataloger som utforskningskommandot. Bevara namngivna koordinatplatshållare exakt när du översätter meddelanden. Konfigurationsnycklar, nätverkskommandoidentifierare och simuleringsstatuskoder förblir på engelska; de är inte användarvända etiketter.
