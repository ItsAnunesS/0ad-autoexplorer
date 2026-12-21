<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/header.svg?v=bfb28f0fd337" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/download.svg?v=528f3d1e895e" width="180" alt="downloaden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/guide.svg?v=26bfe38b312e" width="180" alt="Lees de handleiding"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/issues.svg?v=d4f25769c663" width="180" alt="Een probleem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/contribute.svg?v=a9935621f336" width="180" alt="Draag bij"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/nl.svg" width="34" height="26" alt="Nederlands" title="Nederlands"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Talen">🌐</a></p>

<!-- presentation:end -->

# Gebruik

## Eén verkenner

Selecteer een cavalerie-eenheid of verkenningsschip in eigendom en klik op **AUTO**. De tooltip is **Automatisch verkennen**. Cavalerie verkent land; Verkenningsschepen verkennen water. Andere scheepsklassen zijn uitgesloten. Scouts gebruiken een passieve houding en hun vorige houding wordt hersteld wanneer de verkenning stopt.

## Een team

Selecteer meerdere in aanmerking komende eenheden en klik één keer op **AUTO**. De tooltip is **Automatisch als groep verkennen**. Eén activering creëert een cavalerie-eenheid en een afzonderlijk marine-eenheid wanneer beide typen zijn geselecteerd. Elke ploeg deelt zijn eigen bestemmingen, hergroepeert zich wanneer ze ver van elkaar verwijderd zijn, en wacht op haar leden.

Cavalerie gebruikt de gesloten-kolomformatie van het spel. Schepen kunnen geen landformaties gebruiken, dus gebruiken marine-eenheden inheemse scheepsgroepbewegingen naar gemeenschappelijke bestemmingen. Afzonderlijke activeringen creëren onafhankelijke squadrons. Infanterie, burgers, bereden handelaren, vissersboten, handelsschepen, andere oorlogsschepen en buitenlandse eenheden behouden hun bestaande taken.

## Stoppen of omleiden

Klik nogmaals op **AUTO** wanneer de geselecteerde in aanmerking komende eenheden al aan het verkennen zijn. De tooltip wordt **Automatisch verkennen stoppen**. Normale handmatige opdrachten annuleren ook de verkenning voor hun ontvangers. Als je het bevel voert over één lid, blijft de rest van dat team en andere squadrons actief.

## Grenzen

De mod onthult nooit verborgen terrein of leest verborgen waterdiepten of vijandelijk eigendom. Marinebestemmingen hebben minimaal één meter water nodig en een reeds onderzochte marge die overeenkomt met de bewegingsruimte van het schip. Zeeën, toegankelijke rivieren en meren komen in aanmerking; dit is een waterfilter, geen zoutwaterdetector. Schepen verkennen nooit land en cavalerie verkent nooit water.

Native pathfinding verwerkt kustlijnen, obstakels en verbonden routes. Onbereikbare bestemmingen worden tijdelijk geblokkeerd en een ander doel wordt geprobeerd. De mod gaat niet automatisch aan boord, lost, vist of handelt, garandeert geen volledige dekking of garandeert de overleving van een verkenner. Een verkenningsschip kan al passagiers vervoeren; verkenning verandert ze niet.

Als een verkenner onverwachts stopt, zie [Problemen oplossen](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-nl).
