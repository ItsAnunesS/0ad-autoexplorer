[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization) | [Svenska](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-sv) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization)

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
