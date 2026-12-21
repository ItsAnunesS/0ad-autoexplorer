<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/header.svg?v=41291a81a72c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/download.svg?v=e831eae00f8c" width="180" alt="Descarregar"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/guide.svg?v=2bee14cbb124" width="180" alt="Llegiu la guia"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/issues.svg?v=c5c685eb0bcf" width="180" alt="Informa d&#x27;un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ca/contribute.svg?v=452924283511" width="180" alt="Contribueix"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ca"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ct.svg" width="34" height="26" alt="Català" title="Català"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Idiomes">🌐</a></p>

<!-- presentation:end -->

# Resolució de problemes

## Falta el botó AUTO

Comproveu que Auto Explorer estigui habilitat després del joc base, reinicieu i seleccioneu la cavalleria de propietat o un vaixell d'escolta. Queden exclosos altres vaixells, comerciants muntats i unitats terrestres que no siguin de cavalleria. Les seleccions mixtes mostren l'ordre quan hi ha exploradors elegibles. La insígnia es pot traduir a l'idioma del vostre joc.

## Mod incompatible o que falta

Utilitzeu 0 A.D. 0.28.0. Activa el joc base i Auto Explorer junts. Per a instal·lacions manuals, confirmeu que `local-autoscout/mod.json` existeix directament al vostre directori de modificacions d'usuari. Baixeu la versió coincident en lloc de canviar-ne les metadades de dependència.

## L'escolta s'atura o s'atura

Un equip pot esperar un reagrupament, un membre bloquejat o una ruta. Una comanda manual cancel·la l'exploració per als seus destinataris. L'exploració completa o la manca de destinacions accessibles poden aturar-ho. La cavalleria no pot creuar l'aigua. Els vaixells escoltes necessiten aigües prou profundes amb un marge explorat a prop dels seus objectius i no poden creuar terra entre mars o llacs desconnectats. Un equip naval també pot esperar un membre més lent. Vegeu [Ús](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ca) per al comportament esperat.

Si l'exploració s'atura repetidament malgrat un terreny inexplorat accessible i sense ordres manuals, informa del mapa, les versions del joc i del mod, les unitats seleccionades, els passos de reproducció i els registres rellevants. No assumeixis que totes les parades tenen la mateixa causa.

## L'Actualitzador omet una versió

Tanca el joc després de desar i, a continuació, executa `--check` o `--update`. Comproveu la connectivitat i la compatibilitat del joc. Un actualitzador d'amfitrió v0.2.0 necessita una reinstal·lació manual abans de poder acceptar catàlegs de traducció. Les actualitzacions fallides conserven el mod instal·lat. Consulteu [Actualitzacions automàtiques](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ca).

## Problemes amb la posició del ratolí o els gràfics

Aquest mod no configura l'escala de la pantalla, el mode de finestra, els controladors o la selecció de GPU. Aquests problemes requereixen un diagnòstic separat de jocs i d'escriptori. Informa de la teva plataforma, versió del joc, mode de visualització, resolució, escala i si el problema també es produeix amb Auto Explorer desactivat. No substituïu la configuració de gràfics com a drecera de resolució de problemes de modificacions.

## Registres i suport

Al perfil estàndard de Linux Flatpak, els registres solen estar sota `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Els camins personalitzats poden variar. Revisa els registres abans de compartir-los i elimina les dades personals. Utilitzeu les [plantilles de problemes](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) per obtenir informes reproduïbles.

## Una unitat ferida no es retira ni es reprèn

Comproveu les opcions de l'Explorer automàtic, els llindars de salut i si un curador propi pot curar aquesta unitat. Les ordres manuals suprimeixen la retirada durant deu segons. La recuperació no comença sense un sanador compatible. Utilitza l'execució nativa i la recerca de camins, de manera que un sanador inabastable o ocupat pot retardar la curació. Si tots els curanderos desapareixen durant la recuperació, la unitat espera; emetre una ordre per prendre el control immediatament. El treball desat només es reprèn després del llindar de recuperació configurat. La desactivació de la recuperació reprendrà les tasques desades.

## Massa avisos o rutes d'exploració inesperades

Desactiveu els avisos de descobriment o trieu un mode predeterminat diferent a les opcions d'Explorer automàtic. L'ordre mode canvia un equip actiu junts; la seva descripció eina mostra les preferències actuals. Les rutes de llarga distància afavoreixen les fronteres conegudes més llunyanes i no poden travessar terrenys prohibits ni revelar informació oculta.

## No es recull un cofre o un naufragi

Activeu la recollida automàtica de tresors a les opcions de l'Explorer automàtic i activeu l'exploració. Només calen els tresors autòctons reals; un naufragi decoratiu o un dipòsit de recursos ordinaris no es poden recollir d'aquesta manera. L'objectiu ha de ser visible actualment, neutral o propietat, dins del radi de cerca, fora del territori enemic i accessible per la classe de moviment nativa d'aquest explorador. Un cofre sobre l'aigua necessita un col·lector naval accessible; la cavalleria no pot creuar el mar.

Una unitat que recuperi la salut o que evadi el perill no recull. Un altre equip propi ja pot reservar l'objectiu. Els camins aturats s'esgoten i espereu seixanta segons abans de tornar-ho a provar. Un jugador competidor pot recollir primer el mateix tresor; La gestió nativa de recompenses evita les recompenses duplicades.

## Els exploradors estan esperant una ruta més segura

Comproveu si hi ha enemics armats visibles a prop o danys recents a l'explorador. L'equip es manté activat mentre espera i torna a intentar-ho després que una amenaça es mogui, s'amagui o caduqui una àrea recordada. Es pot accedir a un cofre però rebutjat perquè el seu recorregut creua perill. Les ordres manuals natives sempre prenen el control immediatament.

Les opcions d'Explorer automàtic desactiven de manera independent la memòria de danys i l'evitació visible de l'enemic. La memòria per defecte és de 120 segons i 48 metres; els enemics visibles aconsegueixen un marge de 24 metres més enllà de l'abast de l'arma més l'espai lliure de la petjada. Baixeu aquests valors per a passatges estrets si voleu. La desactivació de la memòria esborra els seus registres. La recuperació a un curandero té prioritat i no es redirigeix ​​per aquestes garanties d'exploració.

## Els equips encara comparteixen una ruta o una àrea

Crea activacions d'exploració separades; les unitats activades juntes pertanyen al mateix equip per domini de moviment. Els equips de terra i d'aigua es coordinen per separat. Augmenteu la separació o la memòria de cobertura desitjada a les opcions de l'Explorer automàtic si voleu una separació d'àrea més forta.

La funció prefereix destinacions i corredors complementaris sense reservar un territori exclusiu. Els passatges estrets, les fronteres segures limitades, la recerca de camins autòctons i les fuites de seguretat encara poden superposar-se. Un equip en moviment adopta preferències actualitzades a la seva propera opció de destinació. Els equips en pausa alliberen reclamacions en directe, mentre que les posicions ja observades romanen a la memòria de cobertura fins al seu venciment. La desactivació de les rutes complementàries esborra aquesta memòria i es restaura les preferències d'encaminament anteriors.
