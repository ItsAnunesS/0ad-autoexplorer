[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Català](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ca) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

> Traducció automàtica inicial. Encara es necessita una revisió per part de parlants fluids.

# Desenvolupament

Utilitzeu Node.js 24 i Python 3. Preferiu Docker per a comprovacions locals reproduïbles. El mod no té dependències en temps d'execució npm; Les eines de llançament són dependències de desenvolupament fixades.

## Arquitectura

| Camí | Responsabilitat |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilitat de comandaments, selecció de cavalleria i consells d'eines localitzats nadius |
| `mod/simulation/components/zz_local_autoscout.js` | Enrutament determinista, equips, cancel·lació i consultes d'estat de GUI de confiança |
| `mod/l10n/` | Catàlegs i plantilla nadius de gettext |
| `updater/` | Actualitzador extern opcional del llançador Flatpak |
| `tests/` | Comprovacions d'unitat, embalatge, actualització, localització i Wiki; sondes de motor d'un sol ús |
| `docs/wiki/` | Fonts de pàgines Viqui revisades, incloses totes les edicions locals admeses |

Reutilitza les API natives de moviment i formació. Mantingueu l'encaminament determinista, serialitzable per estat i limitat de processament. No inspeccioneu el terreny ocult, no envieu ordres a unitats estrangeres ni introduïu l'execució del codi amfitrió descarregat.

## Comprovacions obligatòries

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Els canvis de simulació també necessiten una prova 0 A.D. 0.28.0 real quan estigui disponible. Les sondes d'un sol ús no s'han d'enviar. Executeu sondes de localització quan canvieu la integració de localització nativa. Anoteu el que va passar i el que no va poder funcionar.

## Cada canvi de codi

Afegiu proves automatitzades significatives per al comportament o contracte canviat, inclosa la cobertura de regressió per a les solucions. Actualitzeu la documentació existent afectada i les pàgines de Wiki en anglès pertinents en el mateix canvi. També actualitzeu els seus homòlegs traduïts a totes les localitzacions admeses. Aquest requisit també s'aplica als canvis interns: documentar els contractes rellevants, les limitacions o els procediments de verificació. La revisió del codi ha d'incloure proves, documentació existent i actualitzacions de Wiki. El manifest de la configuració regional de Wiki ha de coincidir amb els catàlegs de jocs; les proves també comproven exemples tècnics i navegació lingüística.

El repositori principal emmagatzema les fonts Wiki per a la seva revisió. Després que els canvis estables arribin a `master`, un responsable publica aquestes pàgines al repositori Git separat del Wiki i verifica les pàgines en directe. No tracteu les edicions només de font com una publicació de Wiki completa. El procediment de publicació es troba a [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Llançaments

`master` és estable i `dev` és integració. Mantingueu-vos a la vostra branca actual tret que s'autoritzin canvis de branca. Utilitzeu els Conventional Commits. El CI correcte a `master` utilitza release-it per determinar la versió, actualitzar metadades i registre de canvis, crear una etiqueta i publicar recursos. No utilitzeu manualment versions o etiquetes de llançament. Les confirmacions de només documentació no requereixen un llançament del joc.

Vegeu [instruccions del repositori](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) i [directrius de contribució](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
