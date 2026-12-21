<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/hero.svg?v=21ec5b856613" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/download.svg?v=e831eae00f8c" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/guide.svg?v=2bee14cbb124" width="180" alt="Llegiu la guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/issues.svg?v=c5c685eb0bcf" width="180" alt="Informa d&#x27;un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/contribute.svg?v=452924283511" width="180" alt="Contribueix"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ct.svg" width="34" height="26" alt="Català" title="Català"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Idiomes">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/scout.svg?v=468658eebd37" width="270" alt="Un explorador"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/squad.svg?v=616de3fc7d44" width="270" alt="Mou-te junts"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/control.svg?v=ebf46c4bab4c" width="270" alt="Manteniu el control"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Viqui

Auto Explorer afegeix l'exploració automàtica per a la cavalleria i els vaixells escoltes de propietat a **0 A.D. 0.28.0**. Envieu un explorador o seleccioneu-ne diversos per explorar junts. Aquest mod de comunitat independent té llicència MIT.

## Comenceu aquí

| Documentació | Finalitat |
| --- | --- |
| [Instal·lació](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ca) | instal·leu el mod i habiliteu les seves dependències. |
| [Ús](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ca) | Exploreu sol, feu servir esquadres i reprendre el control manual. |
| [Actualitzacions automàtiques](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ca) | integració opcional del llançador de Flatpak de Linux. |
| [Resolució de problemes](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ca) | ordres que falten, modificacions incompatibles i exploració interrompuda. |
| [Localització](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-ca) | traduccions de jocs i pàgines Wiki traduïdes. |
| [Desenvolupament](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ca) | arquitectura, proves, contribucions i llançaments. |

## Comportament compatible

Només poden explorar la cavalleria i els vaixells de propietat amb les classes `Ship` i `ScoutShip`. Queden exclosos els comerciants muntats, els vaixells de pesca, els vaixells comercials, altres vaixells de guerra i les unitats estrangeres. Les seleccions mixtes creen equips terrestres i navals separats i deixen unitats no elegibles a les seves tasques existents. Les ordres manuals cancel·len l'exploració només per als seus destinataris.

Els equips terrestres utilitzen la formació de columna tancada del joc. Els esquadrons navals comparteixen destinacions mitjançant el moviment dels vaixells natius i esperen o reagrupen per mantenir-se junts. Els escoltes segueixen els límits del terreny ja explorats sense revelar informació oculta. Els vaixells apunten a l'aigua d'almenys un metre de profunditat amb un marge de costa explorat, inclosos mars, rius i llacs accessibles. La cerca nativa gestiona rutes i obstruccions; les destinacions bloquejades es tornen a intentar. Les tropes curables de propietat i els vilatans poden retirar-se automàticament al curandero compatible més proper amb un 30% de salut i reprendre les seves tasques anteriors al 85%. Tant els límits com la funció són configurables. Els exploradors posen en pausa l'exploració durant la recuperació i després es tornen a unir al seu equip. Tres modes d'encaminament, estat de selecció i avisos de descobriment visibles ajuden a gestionar l'exploració. El multijugador continua sense validar i requereix modificacions coincidents.

La recollida automàtica de tresors està activada per als exploradors actius. Un membre de l'esquadra recull cofres visibles a prop, càrrega i tresors de naufragi als quals el moviment natiu pot arribar, i després torna a l'exploració. Desactiva la recollida a les opcions de l'Explorer automàtic. Les restes decoratives i els dipòsits de recursos ordinaris no són tresors.

La memòria de danys i l'avaluació del risc visible dels enemics ajuden els exploradors a evitar zones perilloses i desviaments de tresors. Tots dos es poden configurar a les opcions de l'Explorer automàtic. Si no hi ha una destinació segura coneguda, l'equip espera i torna a provar en lloc d'acabar l'exploració.

Les rutes complementàries ajuden a equips separats a cobrir diferents àrees. Els equips terrestres i aquàtics es coordinen de manera independent utilitzant les seves destinacions actuals, els corredors de ruta i el moviment observat recentment. La coordinació està habilitada per defecte, amb memòria de separació i cobertura configurable; Els passatges estrets i les fronteres segures limitades encara es poden compartir.

## Idiomes de documentació

L'anglès és la documentació per defecte i canònica. El selector d'idiomes proporciona els mateixos set temes de documentació en anglès dels EUA i les 27 localitzacions de traducció compatibles amb el mod, inclòs l'anglès britànic. Les edicions de Wiki utilitzen la llista de configuració regional a `docs/wiki-locales.json`, contrastada amb els catàlegs de modificacions reals. Les pàgines no canvien automàticament en funció del vostre GitHub o l'idioma del joc.

S'han produït noves edicions traduïdes amb traducció automàtica i necessiten una revisió per part de parlants fluids. Les comprovacions de cobertura i navegació no demostren la precisió lingüística.

[Versió](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Codi font](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Informa d'un problema](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
