[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation) | [Svenska](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-sv) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation)

> Initial automatisk översättning. Granskning av flytande talare behövs fortfarande.

# Installation

Använd **0 A.D. 0.28.0**. Releases pin detta exakta spelberoende; redigera inte beroendet för att kringgå kompatibilitetskontroller.

1. Ladda ner `.pyromod`-paketet från den [senaste utgåvan](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Öppna den med 0 A.D. för att installera paketet.
3. Aktivera **0 A.D. Empires Ascendant** i modshanteraren och sedan **Auto Explorer**.
4. Spara konfigurationen och starta om spelet.
5. Starta en enspelarmatch, välj ditt kavalleri och leta efter kommandot **AUTO**. Etiketten och verktygstipset följer spelspråket.

## Manuell installation

Extrahera paketet till `local-autoscout` under din användarmodskatalog. Den mappen måste innehålla `mod.json` direkt, utan en annan kapslad mapp.

| Plattform | Typisk katalog |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Anpassade XDG-vägar och bärbara installationer kan skilja sig åt. Kopiera inte filer till spelets systeminstallation. Spara din match och stäng spelet innan du byter ut en installerad mod.

För att inaktivera moden, avmarkera Auto Explorer i modhanteraren och spara och starta om. Sparningar och repriser skapade med modden bör öppnas med en kompatibel version aktiverad.

Nästa: [Användning](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv) eller [Automatiska uppdateringar](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-sv).
