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

## Contractes de recuperació i descoberta

`mod/simulation/components/zz_local_recovery.js` embolcalla les notificacions de salut natives i valida les ordres de configuració sincronitzades. Els jugadors d'IA no es veuen afectats fins que la seva pròpia comanda de configuració permet la recuperació. La recuperació utilitza un temporitzador de jugador compartit independent de 500 mil·lisegons mentre existeixen unitats pendents o en recuperació, amb un màxim de 32 candidats nous per torn. Els curadors propis compatibles s'ordenen per ID d'entitat per a enllaços de distància deterministes. Les cues de comandes natives desades són còpies profundes; la propietat, la mort, la guarnició, la cancel·lació manual i la sortida de la formació han de preservar els límits de control. Les unitats completament curades segueixen sent elegibles per acabar la recuperació encara que la salut nativa les informi com a incurables.

`mod/gui/options/zz_local_autoexplorer_options.js` afegeix una categoria abans que les opcions natives es congelin. `mod/gui/session/zz_local_recovery.js` sincronitza les preferències mitjançant ordres de xarxa, afegeix mode i interfície d'usuari d'estat de recuperació i tradueix missatges complets. El codi de simulació no ha de llegir mai directament les preferències locals. La reproducció de reproducció no publica ordres de preferències.

`mod/simulation/components/zz_local_scout_notifications.js` consulta les identitats properes, però comprova la visibilitat real abans d'inspeccionar les metadades de l'entitat. Les cel·les de recursos i els límits de notificació són estat de reproductor serialitzable. El descobriment és informatiu i no pot impulsar l'encaminament d'estat ocult. `tests/recovery.test.cjs` cobreix la recuperació, la represa, la prioritat manual, la validació, la serialització, els modes i la privadesa de descobriment. `tests/recovery-probe.js` comprova la retirada del curandero real, la curació nativa i la represa automàtica de l'ordre a `random/mainland` en un perfil aïllat. Manteniu les sondes fora dels arxius de llançament.

## Desviaments del tresor

`mod/simulation/components/zz_local_treasures.js` reutilitza el temporitzador d'exploració compartit i la col·lecció de tresors natius. Les consultes espacials retornen identificadors de tresors propers; la visibilitat actual ha de precedir totes les lectures dels components objectiu. La compatibilitat dels col·leccionistes natius, l'accessibilitat al moviment, la propietat neutral o pròpia i el territori conegut restringeixen els candidats. Els ID d'entitat trenquen els llaços de distància de manera determinista. Les reserves per grup eviten les assignacions pròpies duplicades sense fusionar esquadres de terra i aigua.

L'estat del tresor i els terminis de reintent limitats són camps de grup simples que es poden seriar. Posa en cua una parada nativa després de la recollida per evitar que l'encadenament de tresors propers predeterminat del joc passi per alt la selecció validada. La cancel·lació no ha d'aturar mai un col·leccionista controlat manualment, estranger, curatiu o que fugi. Els paràmetres de la GUI coincidents són ordres sincronitzades i configuracions antigues sense una bandera del tresor per mantenir la col·lecció activada.

`tests/treasures.test.cjs` cobreix la selecció, la privadesa, l'accessibilitat, la coordinació de l'equip, les reserves, la interrupció, els reintents i l'estat desat. `tests/treasure-probe.js` funciona amb `scenarios/treasure_islands` en un perfil aïllat, revisa dos vaixells de cavalleria i dos escoltes, recull metall, càrrega flotant i un naufragi, verifica les recompenses natives i confirma la represa de l'exploració. No envieu mai sondes.

## Avaluació del perill observat i de la ruta

`mod/simulation/components/zz_local_scout_risk.js` embolcalla els canvis de salut natius sense llegir les entitats atacants. Només els exploradors actius registren la seva pròpia posició de dany. Els registres de reproductor senzills utilitzen cel·les de 32 metres específiques del domini, temps de caducitat de simulació, un límit de 64 registres i desallotjament determinista. Els paràmetres són ordres sincronitzades validades; la configuració antiga sense camps de risc reben els valors predeterminats documentats.

El temporitzador d'exploració compartit actualitza les instantànies de les amenaces visibles una vegada per segon. Les consultes espacials natives cobreixen 192 metres al voltant d'exploradors actius; la visibilitat real ha de precedir totes les lectures dels components enemics. La propietat de l'enemic, la salut, els atacs danyosos compatibles, la compatibilitat d'atacs natius, l'abast i les petjades defineixen com a màxim 64 cercles per domini. No consulteu les posicions ocultes de l'atacant ni seguiu els enemics enfosquits. Les instantànies de risc i la memòria han de sobreviure a la serialització.

Les proves de cercle i segment purs validen el passadís recte proposat per cada membre de l'esquadra. Es permet l'escapada cap a l'exterior quan ja està dins d'un cercle; les destinacions insegures romanen excloses. Un equip exposat pot triar un punt d'escapada intermedi explorat sense requerir una frontera. Els equips bloquejats conserven l'automatització i tornen a intentar-ho una vegada per segon. La selecció de tresors, la recollida activa i el reagrupament han d'utilitzar les mateixes comprovacions de ruta alhora que es conserven la prioritat d'evasió manual, curativa i nativa. La recerca nativa pot girar al voltant dels obstacles; això és un filtratge de waypoints en lloc d'un buscador de ruta de substitució.

`tests/risk.test.cjs` cobreix els límits de visibilitat, la propietat, la compatibilitat d'atac, les petjades, els encreuaments de rutes, l'escapada, l'espera, la caducitat, els límits d'estat, la serialització i la interrupció del tresor. `tests/risk-probe.js` s'executa amb `random/mainland` en un perfil aïllat 0 A.D. 0.28.0. Utilitza dues cavalleries i una torre de defensa enemiga real, comprova la detecció nativa, les destinacions segures de l'esquadra o l'espera, danya la memòria, la caducitat i la cancel·lació manual parcial. No envieu mai sondes.

## Contractes complementaris de ruta

`mod/simulation/components/zz_local_scout_coordination.js` crea preferències de rutes transitories per domini des de les destinacions frontereres actives i les posicions actuals d'altres equips de propietat. Els membres de curació, evasió, reagrupament, tresor, bloquejats, invàlids i estrangers no poden tenir reclamacions de frontera en directe. Les reserves de destinació exacta es compten de manera independent per a terra i aigua. Les reserves duplicades no s'han de perdre quan un equip es replanifica.

El temporitzador d'exploració compartit mostra les posicions reals d'exploració una vegada per segon en cel·les específiques de 48 metres per a grups. L'estat del jugador conté com a màxim 256 registres de cobertura senzilla, caducitat i desallotjament deterministes i el següent temps de mostra. Preservar l'estat desat; la configuració antiga sense camps de coordinació utilitzen els valors predeterminats documentats. La desactivació de la coordinació elimina la cobertura i la data límit de mostra.

El planificador de fronteres aplica la coordinació només després de les comprovacions de visibilitat, terreny, propietat, camí bloquejat i riscos. La pressió de la porteria i de la ruta en directe és més forta que la pressió de cobertura recent. Els passadissos rectes es comparen després de retallar els seus primers 32 metres. Les preferències mai fan que l'únic candidat segur no sigui elegible. Coordinació de les vies d'escapament. Recalculeu les preferències només per a destinacions noves, sense introduir temporitzadors addicionals ni anul·lar el moviment actiu.

`tests/coordination.test.cjs` cobreix la separació, els passadissos d'encreuament, la propietat, l'aïllament del domini, la cobertura observada, la caducitat, la serialització, l'estat limitat, les reclamacions en pausa, la cancel·lació manual, les alternatives limitades i la configuració desactivada. `tests/coordination-probe.js` s'executa amb `scenarios/treasure_islands` en un perfil aïllat 0 A.D. 0.28.0. Comença dos esquadrons terrestres i dos navals, comprova l'estat del grup diferent, les àrees de destinació separades, el progrés de l'exploració, la cobertura i l'alliberament manual de reclamacions. No envieu mai sondes.

<!-- documentation-tooling:start -->

## Disseny de documentació

Els elements visuals de la documentació i el READMEs traduït es generen a partir del manifest local, la còpia localitzada i el contingut Wiki. Executeu el generador de documentació després d'editar aquestes fonts; la validació rebutja la sortida obsoleta. Reviseu tots els idiomes quan canvieu el text de la targeta o la navegació.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
