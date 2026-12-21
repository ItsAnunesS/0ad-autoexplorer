<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/header.svg?v=41291a81a72c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/download.svg?v=e831eae00f8c" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/guide.svg?v=2bee14cbb124" width="180" alt="Llegiu la guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/issues.svg?v=c5c685eb0bcf" width="180" alt="Informa d&#x27;un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/contribute.svg?v=452924283511" width="180" alt="Contribueix"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ct.svg" width="34" height="26" alt="Català" title="Català"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Idiomes">🌐</a></p>

<!-- presentation:end -->

> Traducció automàtica inicial. Encara es necessita una revisió per part de parlants fluids.

# Localització

## En el joc

El text de l'ordre d'execució utilitza `translateWithContext("Auto Explorer", "Complete English message")`. El joc selecciona la configuració regional activa i proporciona la alternativa d'anglès. Les accions individuals, d'equip i d'aturada són missatges complets separats; els fragments traduïts no s'han d'unir per construir oracions gramaticals.

`mod/l10n/` conté catàlegs per a les 27 localitzacions de traducció enviades a la compilació 0 A.D. 0.28.0 compatible. L'anglès dels EUA és la font. Les traduccions inicials han de ser revisades per parlants fluids. El nom i les metadades del mod continuen sent en anglès perquè el selector de modificacions mostra les metadades textualment. La sortida CLI de l'actualització de l'amfitrió també es manté en anglès.

Després de canviar els missatges d'origen:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Actualitzeu tots els fitxers PO de la llengua de destinació abans de la validació. Els xecs rebutgen plantilles obsoletes, missatges que falten o obsolets, traduccions buides, entrades duplicades i entrades borroses. `msgfmt --check` proporciona una comprovació de sintaxi gettext addicional quan estigui disponible. La sonda nativa de la GUI comprova la càrrega real del diccionari i la alternativa; no demostra qualitat lingüística.

## A la Viqui

Les pàgines en anglès utilitzen noms sense sufixos, amb `Home` com a punt d'entrada. Qualsevol altra configuració regional admesa té un conjunt complet de pàgines amb un sufix de configuració regional, per exemple `Installation-pt-BR` i `Installation-ja`. El Viqui cobreix l'anglès dels EUA i totes les localitzacions amb un catàleg de PO en `mod/l10n/`, inclòs l'anglès britànic. `docs/wiki-locales.json` registra els noms de la llengua nativa i els sufixos de pàgina estable. La barra lateral compartida presenta primer els temes d'anglès, seguits dels punts d'entrada de l'idioma.

Cada pàgina de contingut enllaça a la seva edició en anglès i al selector d'idiomes del tema a la pàgina Idiomes. Aquest selector enllaça directament al mateix tema en tots els idiomes. GitHub allotja pàgines separades; aquest projecte proporciona una navegació explícita en lloc de la detecció de localització automàtica. Les traduccions de la wiki es mantenen com a Markdown, independentment del text del missatge de comanda del joc, mentre que els conjunts de configuració regionals admesos han de coincidir.

Quan afegiu una configuració regional modificada, actualitzeu el manifest de la configuració regional de Wiki, traduïu els set temes de documentació i actualitzeu la navegació de la pàgina, el selector d'idioma i la barra lateral. Les proves de Wiki comparen la cobertura amb els catàlegs de mod reals, validen destinacions i exemples tècnics i rebutgen les edicions locals que falten. Quan canvieu una pàgina, actualitzeu totes les traduccions existents abans de publicar-les. Les traduccions automàtiques inicials necessiten una revisió per part de parlants fluids; les comprovacions automatitzades verifiquen l'estructura i la cobertura, no el significat ni la terminologia.

Font i instruccions de publicació: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Recuperació, modes i descobriments

La categoria d'opcions natives, l'estat d'exploració, les etiquetes de mode, l'estat de recuperació i els avisos de descobriment utilitzen els mateixos catàlegs contextuals que l'ordre d'exploració. Conserveu els marcadors de posició de coordenades amb nom exactament quan traduïu avisos. Les claus de configuració, els identificadors d'ordres de xarxa i els codis d'estat de simulació es mantenen en anglès; no són etiquetes orientades a l'usuari.
