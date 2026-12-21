<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/header.svg?v=41291a81a72c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/download.svg?v=e831eae00f8c" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/guide.svg?v=2bee14cbb124" width="180" alt="Llegiu la guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/issues.svg?v=c5c685eb0bcf" width="180" alt="Informa d&#x27;un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/contribute.svg?v=452924283511" width="180" alt="Contribueix"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ct.svg" width="34" height="26" alt="Català" title="Català"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Idiomes">🌐</a></p>

<!-- presentation:end -->

# Desenvolupament

Utilitzeu Node.js 24 i Python 3. Preferiu Docker per a comprovacions locals reproduïbles. El mod no té dependències en temps d'execució npm; Les eines de llançament són dependències de desenvolupament fixades.

## Arquitectura

| Camí | Responsabilitat |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilitat dels comandaments, selecció de cavalleria i vaixell escolta aptes i consells d'eines localitzats nadius |
| `mod/simulation/components/zz_local_autoscout.js` | Enrutament determinista, equips, cancel·lació i consultes d'estat de GUI de confiança |
| `mod/l10n/` | Catàlegs i plantilla nadius de gettext |
| `updater/` | Actualitzador extern opcional del llançador de Flatpak |
| `tests/` | Comprovacions d'unitat, embalatge, actualització, localització i Wiki; sondes de motor d'un sol ús |
| `docs/wiki/` | Fonts de pàgines Viqui revisades, incloses totes les edicions locals admeses |

Reutilitza les API de moviment natives. La cavalleria utilitza formacions natives; els vaixells utilitzen la formació nul·la i el moviment de grup distribuït natiu. Dividiu les seleccions mixtes en grups terrestres i navals independents. Utilitzeu cada autorització de classe de moviment del vaixell i almenys un metre d'aigua en mostres de destinació coneguda; mai inspeccioneu mostres amagades de la costa. La cerca nativa valida les rutes reals. Mantenir un temporitzador de jugador compartit i conservar l'estat de cavalleria desat.

 Mantingueu l'encaminament determinista, serialitzable per estat i limitat de processament. No inspeccioneu el terreny ocult, no envieu ordres a unitats estrangeres ni introduïu l'execució del codi amfitrió descarregat.

## Comprovacions obligatòries

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Els canvis de simulació també necessiten una prova 0 A.D. 0.28.0 real quan estigui disponible. `tests/naval-probe.js` executa tres vaixells d'exploració reals a `scenarios/treasure_islands`, verifica els objectius d'aigua, la cohesió, el progrés de l'exploració, la separació de la cavalleria, les ordres de pesca sense canvis i la cancel·lació manual parcial. Carregueu-lo després del component d'execució en un mod de prova d'un sol ús i utilitzeu un perfil XDG aïllat; mai instal·leu sondes al mod de producció. Les sondes d'un sol ús no s'han d'enviar. Executeu sondes de localització quan canvieu la integració de localització nativa. Anoteu el que va passar i el que no va poder funcionar.

## Cada canvi de codi

Afegiu proves automatitzades significatives per al comportament o contracte canviat, inclosa la cobertura de regressió per a les solucions. Actualitzeu la documentació existent afectada i les pàgines de Wiki en anglès pertinents en el mateix canvi. També actualitzeu els seus homòlegs traduïts a totes les localitzacions admeses. Aquest requisit també s'aplica als canvis interns: documentar els contractes rellevants, les limitacions o els procediments de verificació. La revisió del codi ha d'incloure proves, documentació existent i actualitzacions de Wiki. El manifest de la configuració regional de Wiki ha de coincidir amb els catàlegs de jocs; les proves també comproven exemples tècnics i navegació lingüística.

El repositori principal emmagatzema les fonts Wiki per a la seva revisió. Després que els canvis estables arribin a `master`, un responsable publica aquestes pàgines al repositori Git separat del Wiki i verifica les pàgines en directe. No tracteu les edicions només de font com una publicació de Wiki completa. El procediment de publicació es troba a [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Llançaments

`master` és estable i `dev` és integració. Mantingueu-vos a la vostra sucursal actual tret que s'autoritzin canvis de sucursal. Utilitzeu Conventional Commits. El CI correcte a `master` utilitza release-it per determinar la versió, actualitzar les metadades i el registre de canvis, crear una etiqueta i publicar recursos. No utilitzeu manualment versions o etiquetes de llançament. Les confirmacions de només documentació no requereixen un llançament del joc.

Vegeu [instruccions del repositori](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) i [directrius de contribució](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Disseny de documentació

Els elements visuals de la documentació i el READMEs traduït es generen a partir del manifest local, la còpia localitzada i el contingut Wiki. Executeu el generador de documentació després d'editar aquestes fonts; la validació rebutja la sortida obsoleta. Reviseu tots els idiomes quan canvieu el text de la targeta o la navegació.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
