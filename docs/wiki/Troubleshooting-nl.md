[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting) | [Nederlands](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-nl) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting)

> Initiële automatische vertaling. Beoordeling door vloeiende sprekers is nog steeds nodig.

# Problemen oplossen

## Ontbrekende AUTO-knop

Controleer of Auto Explorer is ingeschakeld na het basisspel, start opnieuw en selecteer eigen cavalerie. Bereden handelaars en niet-cavalerie zijn uitgesloten. Gemengde selecties geven het commando weer als er in aanmerking komende cavalerie aanwezig is. De badge kan in uw speltaal worden vertaald.

## Incompatibele of ontbrekende mod

Gebruik 0 A.D. 0.28.0. Schakel het basisspel en Auto Explorer samen in. Voor handmatige installaties bevestigt u dat `local-autoscout/mod.json` direct onder uw gebruikersmods-directory bestaat. Download de overeenkomende release in plaats van de metadata van de afhankelijkheid te wijzigen.

## Scout pauzeert of stopt

Een squad kan wachten op hergroepering, op een geblokkeerd lid of op een route. Een handmatige opdracht annuleert de verkenning voor de ontvangers. Volledige verkenning of een gebrek aan toegankelijke bestemmingen kunnen dit tegenhouden. Water en geïsoleerde gebieden worden niet doorkruist. Zie [Gebruik](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-nl) voor verwacht gedrag.

Als de verkenning herhaaldelijk stopt ondanks toegankelijk onontgonnen land en zonder handmatige opdrachten, rapporteer dan de kaart-, game- en mod-versies, geselecteerde eenheden, reproductiestappen en relevante logboeken. Ga er niet van uit dat elke stop dezelfde oorzaak heeft.

## Updater slaat een release over

Sluit het spel na het opslaan en voer vervolgens `--check` of `--update` uit. Controleer connectiviteit en spelcompatibiliteit. Een v0.2.0-hostupdater moet handmatig opnieuw worden geïnstalleerd voordat deze vertaalcatalogi kan accepteren. Mislukte updates behouden de geïnstalleerde mod. Zie [Automatische updates](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-nl).

## Muispositie of grafische problemen

Deze mod configureert geen weergaveschaling, venstermodus, stuurprogramma's of GPU-selectie. Deze problemen vereisen een afzonderlijke game- en desktopdiagnose. Rapporteer uw platform, gameversie, weergavemodus, resolutie, schaling en of het probleem ook optreedt als Auto Explorer is uitgeschakeld. Vervang de grafische instellingen niet als een snelkoppeling voor het oplossen van problemen met mods.

## Logboeken en ondersteuning

Op het standaardprofiel Linux Flatpak staan logboeken meestal onder `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Aangepaste paden kunnen verschillen. Controleer logboeken voordat u ze deelt en verwijder persoonlijke gegevens. Gebruik de [uitgavesjablonen](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) voor reproduceerbare rapporten.
