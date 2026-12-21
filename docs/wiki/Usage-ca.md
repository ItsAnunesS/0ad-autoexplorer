<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/header.svg?v=41291a81a72c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/download.svg?v=e831eae00f8c" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/guide.svg?v=2bee14cbb124" width="180" alt="Llegiu la guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/issues.svg?v=c5c685eb0bcf" width="180" alt="Informa d&#x27;un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/contribute.svg?v=452924283511" width="180" alt="Contribueix"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ct.svg" width="34" height="26" alt="Català" title="Català"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Idiomes">🌐</a></p>

<!-- presentation:end -->

# Ús

## Un explorador

Seleccioneu una unitat de cavalleria o un vaixell d'exploració i feu clic a **AUTO**. La informació sobre eines és **Explora automàticament**. La cavalleria explora la terra; Els vaixells escoltes exploren l'aigua. Queden excloses altres classes de vaixells. Els exploradors utilitzen una posició passiva i la seva posició anterior es restaura quan s'atura l'exploració.

## Un equip

Seleccioneu diverses unitats aptes i feu clic a **AUTO** una vegada. La informació sobre eines és **Explora automàticament en grup**. Una activació crea un equip de cavalleria i un equip naval separat quan se seleccionen ambdós tipus. Cada equip comparteix les seves pròpies destinacions, es reagrupa quan està molt separat i espera els seus membres.

La cavalleria utilitza la formació de columna tancada del joc. Els vaixells no poden utilitzar formacions terrestres, de manera que els escamots navals utilitzen el moviment dels grups de vaixells natius cap a destinacions comunes. Les activacions per separat creen equips independents. Infanteria, civils, comerciants muntats, vaixells de pesca, vaixells comercials, altres vaixells de guerra i unitats estrangeres mantenen les seves tasques existents.

## Atura o redirigeix

Feu clic a **AUTO** de nou quan les unitats elegibles seleccionades ja s'estan explorant. La informació sobre eines es converteix en **Atura l’exploració automàtica**. Les ordres manuals normals també cancel·len l'exploració dels seus destinataris. El comandament d'un membre deixa actius la resta d'aquest equip i altres equips.

## Límits

El mod mai revela el terreny ocult ni llegeix les profunditats d'aigua ocultes ni la propietat de l'enemic. Les destinacions navals necessiten almenys un metre d'aigua i un marge ja explorat que coincideixi amb l'autorització de moviment dels vaixells. Mars, rius accessibles i llacs es qualifiquen; aquest és un filtre d'aigua, no un detector d'aigua salada. Els vaixells mai exploren la terra i la cavalleria mai explora l'aigua.

La cerca nativa gestiona les costes, els obstacles i les rutes connectades. Les destinacions inaccessibles es bloquegen temporalment i es prova un altre objectiu. El mod no s'embarca, descarrega, pesca o comercialitza automàticament, garanteix una cobertura completa ni garanteix la supervivència d'un explorador. Un vaixell escolta ja pot portar passatgers; l'exploració no els canvia.

Si un explorador s'atura de manera inesperada, consulteu [Resolució de problemes](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ca).
