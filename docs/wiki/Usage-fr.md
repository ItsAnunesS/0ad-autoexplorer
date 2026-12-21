<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/header.svg?v=4857cf55ab0c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/download.svg?v=6b607da3c638" width="180" alt="Télécharger"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/guide.svg?v=03d14cddf402" width="180" alt="Lire le guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/issues.svg?v=df71e522806e" width="180" alt="Signaler un problème"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/contribute.svg?v=c10b172b785f" width="180" alt="Contribuer"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fr.svg" width="34" height="26" alt="Français" title="Français"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Langues">🌐</a></p>

<!-- presentation:end -->

# Utilisation

## Un éclaireur

Sélectionnez une unité de cavalerie ou un vaisseau éclaireur que vous possédez et cliquez sur **AUTO**. L'info-bulle est **Explorer automatiquement**. La cavalerie explore la terre ; Les navires scouts explorent l’eau. Les autres classes de navires sont exclues. Les éclaireurs utilisent une position passive et leur position précédente est restaurée lorsque l'exploration s'arrête.

## Une équipe

Sélectionnez plusieurs unités éligibles et cliquez une fois sur **AUTO**. L'info-bulle est **Explorer automatiquement en groupe**. Une activation crée une escouade de cavalerie et une escouade navale distincte lorsque les deux types sont sélectionnés. Chaque escouade partage ses propres destinations, se regroupe lorsqu'elle est largement séparée et attend ses membres.

La cavalerie utilise la formation en colonne fermée du jeu. Les navires ne peuvent pas utiliser de formations terrestres, donc les escouades navales utilisent les mouvements de groupes de navires natifs vers des destinations communes. Des activations séparées créent des escouades indépendantes. L'infanterie, les civils, les marchands à cheval, les bateaux de pêche, les navires de commerce, les autres navires de guerre et les unités étrangères conservent leurs tâches existantes.

## Arrêter ou rediriger

Cliquez à nouveau sur **AUTO** lorsque les unités éligibles sélectionnées sont déjà en cours d'exploration. L'info-bulle devient **Arrêter l’exploration automatique**. Les commandes manuelles normales annulent également l'exploration pour leurs destinataires. Commander un membre laisse le reste de cette escouade et les autres escouades actives.

## Limites

Le mod ne révèle jamais de terrain caché ni ne lit les profondeurs d'eau cachées ou la propriété ennemie. Les destinations navales ont besoin d'au moins un mètre d'eau et d'une marge déjà explorée correspondant à l'autorisation de mouvement des navires. Les mers, les rivières et les lacs accessibles sont admissibles ; c'est un filtre à eau, pas un détecteur d'eau salée. Les navires n’explorent jamais la terre et la cavalerie n’explore jamais l’eau.

La recherche de chemin native gère les côtes, les obstacles et les itinéraires connectés. Les destinations inaccessibles sont temporairement bloquées et une autre cible est tentée. Le mod n'embarque pas, ne décharge pas, ne pêche pas ou n'échange pas automatiquement, ne garantit pas une couverture complète ou ne garantit pas la survie d'un éclaireur. Un navire éclaireur peut déjà transporter des passagers ; l’exploration ne les change pas.

Si un éclaireur s'arrête de manière inattendue, voir [Dépannage](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fr).

## Récupération automatique

Ouvrez les options de jeu natives et sélectionnez la catégorie AutoExplorer. La récupération est activée par défaut pour les troupes guérissables et les villageois possédés, y compris les unités qui n'explorent pas. À 30 % de santé ou moins, une unité court vers le guérisseur compatible le plus proche et attend à portée de guérison. Le guérisseur garde son comportement normal ; le mod ne vole jamais un guérisseur allié ni ne remplace les ordres manuels d'un guérisseur.

À 85 % de santé, l'unité reprend sa file d'attente d'ordres sauvegardés, comme le rassemblement, la construction, le mouvement ou le combat. À la place, un explorateur rejoint son équipe d'origine. Modifiez les deux pourcentages ou désactivez la récupération dans les options. La limite de reprise doit dépasser la limite de retraite ; les combinaisons invalides utilisent 30 % et 85 %.

Sans soigneur lorsque des dégâts surviennent, l'unité conserve ses ordres en cours. Si son guérisseur disparaît après le début de la retraite, il en cherche un autre ; s'il n'en reste pas, il attend qu'il en soit un disponible ou que vous passiez une commande manuelle. Une commande manuelle annule la récupération et est prioritaire pendant dix secondes. La récupération réagit aux événements de dommages et active la fonctionnalité ; il n’analyse pas continuellement les armées inactives. L'orientation native détermine toujours si un guérisseur est joignable. Le rétablissement ne peut pas garantir la survie.

## Modes et statut d'exploration

Le bouton de mode fait défiler l’ensemble de l’équipe active sélectionnée à travers ces modes. La sélection d'un membre de l'escouade modifie cette escouade ; les escouades terrestres et navales distinctes restent séparées. La catégorie des options définit la valeur par défaut pour les nouvelles équipes.

| Mode | Préférence de routage |
| --- | --- |
| Équilibré | frontières proches alourdies par l’espace inexploré environnant. |
| À proximité | frontière connue la plus proche pour couvrir en premier la zone environnante. |
| Longue distance | des frontières plus connues pour étendre le scoutisme plus tôt. |

Les modes modifient les préférences de destination, pas la vitesse de déplacement, la visibilité ou l'éligibilité du terrain. La cavalerie reste toujours sur terre et les navires de reconnaissance sur l'eau. L'info-bulle AUTO rapporte l'exploration, le regroupement, l'évasion du danger, l'attente d'un autre itinéraire ou l'absence de frontière accessible. Une icône de guérison indique la retraite, la récupération de la santé ou l'attente d'un guérisseur pour les unités en récupération sélectionnées.

## Avis de découverte

Les explorateurs actifs peuvent signaler de la nourriture, du poisson, du bois, de la pierre, du métal et des centres civiques ennemis visibles dans le chat local, avec les coordonnées cartographiques. Désactivez ces notifications dans les options de l'AutoExplorer. Seules les entités actuellement visibles dans la vision d'un explorateur sont éligibles ; les entités embrumées et cachées ne sont pas inspectées. Les notifications sont adressées localement au joueur et non aux messages envoyés aux adversaires.

La première analyse établit une ligne de base. Les analyses suivantes s'exécutent toutes les deux secondes de simulation, fusionnent les ressources du même type dans des cellules de grille de 128 mètres, donnent la priorité aux centres ennemis et émettent au maximum une notification toutes les quinze secondes. Les découvertes pendant le temps de recharge sont fusionnées sans inondation retardée. Le record est plafonné à 1 024 zones par joueur. Les avis signifient la première observation par des explorateurs actifs, pas nécessairement une ressource que le joueur n'a jamais vue auparavant.

## Collection de trésors

Les explorateurs actifs collectent automatiquement les trésors visibles à proximité, notamment des coffres de ressources, des marchandises flottantes et des épaves de collection. Ceci est activé par défaut et peut être désactivé dans les options d'AutoExplorer. Les objets doivent avoir le composant trésor natif ; les épaves décoratives, les mines, les forêts et les ressources ordinaires récupérables ne sont pas admissibles.

Un membre éligible récupère pendant que le reste de l’équipe attend. Le trésor et le collectionneur les plus proches sont sélectionnés ensemble, avec des liens déterministes d'identification d'entité. Les escouades de cavalerie et navales gardent des cibles séparées et réservent des trésors pour éviter d'envoyer plusieurs escouades vers la même récompense. La collection utilise la capacité, le temps et la récompense natifs du jeu. Aucune ressource n'est créée directement par le mod.

Seuls les trésors neutres ou propres actuellement visibles dans la vision d'un explorateur, à une distance maximale de 64 mètres, sont éligibles. Le territoire ennemi est exclu. L'accessibilité aux mouvements natifs maintient la cavalerie sur terre et les navires sur les eaux navigables, y compris la collecte depuis le bord d'une grande épave lorsqu'elle est accessible. La visibilité est vérifiée avant les métadonnées cibles. L'info-bulle AUTO affiche l'état de la collecte.

Après la collecte, une cible prise ou disparue, ou une annulation, l'escouade reprend les reconnaissances et se regroupe si nécessaire. Les commandes manuelles, la récupération du guérisseur et l'évasion native sont prioritaires. La désactivation de la collecte met fin aux détours actifs. Les recherches s'exécutent une fois par seconde de simulation et par équipe active en utilisant le minuteur d'exploration existant. Un détour bloqué est abandonné au bout de dix secondes sans progression, soit trente secondes au total ; Les cibles ayant échoué attendent soixante secondes avant de réessayer, avec un maximum de 128 entrées de nouvelle tentative par équipe.

## Mémoire de danger et menaces visibles

Ouvrez les options d'AutoExplorer pour configurer les deux protections indépendantes. Les deux sont activés par défaut. La mémoire des dommages enregistre l'endroit où un explorateur actif a été blessé, même si l'attaquant était caché ; il ne localise jamais cet attaquant. Les mémoires terrestres et aquatiques sont distinctes. De nouveaux dégâts rafraîchissent la zone. La désactivation de la mémoire efface ses enregistrements.

| Paramètre | Par défaut | Valeurs autorisées |
| --- | --- | --- |
| Durée de la mémoire des dommages | 120 secondes | 15 à 600 secondes |
| Rayon de la zone endommagée | 48 mètres | 16 à 128 mètres |
| Marge de portée d'attaque ennemie supplémentaire | 24 mètres | 8 à 64 mètres |

L'évaluation des risques visibles prend en compte les unités ennemies et les structures armées susceptibles d'endommager cet explorateur, notamment les soldats individuels, les groupes, les tours et les forteresses. Les capacités de capture uniquement et de massacre uniquement ne comptent pas. Le rayon d'évitement comprend la portée de l'arme, la taille des unités et des structures, ainsi que la marge configurée. Les menaces en mouvement ou nouvellement cachées sont réévaluées à chaque seconde de simulation ; les positions ennemies cachées ne sont jamais suivies.

Les explorateurs rejettent les destinations et les segments de waypoints droits qui traversent des cercles dangereux. Si elle est déjà exposée, l’équipe cherche d’abord un itinéraire vers l’extérieur vers un terrain exploré. Si aucun itinéraire connu et sûr n'est disponible, l'info-bulle AUTO indique qu'elle attend un itinéraire plus sûr. L'exploration reste activée et réessaye une fois par seconde à mesure que les menaces se déplacent ou que les mémoires expirent. Les détours et les regroupements de trésors utilisent les mêmes contrôles de risque.

Les commandes manuelles et la récupération du guérisseur conservent la priorité et leur comportement de mouvement natif. Les garanties s'appliquent à l'exploration, et non aux ordres que vous donnez manuellement ou à l'itinéraire de retraite du guérisseur. Modifiez les seuils ou désactivez l'une ou l'autre des protections si un passage étroit reste bloqué. La modification de la durée de la mémoire affecte les nouveaux enregistrements de dommages ; le rayon s'applique également aux enregistrements existants.

Les contrôles de risque utilisent les ennemis actuellement visibles dans un rayon de 192 mètres des explorateurs actifs, jusqu'à 64 zones de menace par domaine de mouvement et au maximum 64 zones de dégâts mémorisées par joueur. Les emplacements des dégâts sont fusionnés dans des cellules de 32 mètres. Les vérifications sont des heuristiques conservatrices pour la sélection des points de cheminement. L'orientation native gère toujours le terrain et les obstacles et peut modifier un itinéraire ; ces contrôles ne garantissent pas la survie ni ne prédisent des renforts invisibles.

## Itinéraires d'escouades complémentaires

Commencez l'exploration séparément pour chaque équipe que vous souhaitez coordonner. Les unités activées ensemble restent une escouade par domaine de mouvement. Différentes escouades terrestres préfèrent différentes zones ; les escouades navales se coordonnent indépendamment avec d’autres escouades navales. La fonctionnalité est activée par défaut dans les options d'AutoExplorer.

| Paramètre | Par défaut | Valeurs autorisées |
| --- | --- | --- |
| Séparation d'exploration souhaitée | 96 mètres | 48 à 240 mètres |
| Mémoire de couverture récente | 90 secondes | 15 à 300 secondes |

Les nouvelles destinations préfèrent les zones éloignées des objectifs des autres équipes et les couloirs droits. Les positions récentes visitées par d'autres escouades reçoivent une préférence d'évitement plus faible. Une escouade ne pénalise pas son propre parcours. Les 32 premiers mètres de chaque couloir prévu sont exclus de la comparaison des couloirs, permettant ainsi aux groupes de quitter la même base. Les objectifs y influencent toujours la sélection des zones.

Il s’agit de préférences plutôt que de territoires exclusifs. Si une seule frontière sûre ou un passage étroit est disponible, les escouades peuvent la partager au lieu de s'arrêter. Les modes de routage existants s'appliquent toujours. La coordination ne divise pas une escouade, ne fusionne pas les escouades, ne révèle pas de terrain caché et ne garantit pas de chevauchement nul. L'orientation native peut contourner les obstacles et utiliser des passages partagés.

Les contrôles de danger, l'évasion native, la récupération du guérisseur et les commandes manuelles conservent la priorité. Les escouades exposées ignorent la coordination lorsqu'elles s'échappent. Les escouades qui s'arrêtent pour guérir, se regrouper, se mettre en danger ou collecter des trésors libèrent leurs revendications frontalières en direct ; la couverture récemment observée demeure jusqu’à l’expiration. La propriété des trésors et les réservations de collections conservent leur comportement actuel.

Désactivez les itinéraires complémentaires pour supprimer les préférences de zone et de couloir et effacer la mémoire de couverture. L’ancien évitement de destination exacte demeure. Les changements s'appliquent lorsque la prochaine destination est planifiée, sans interrompre constamment les équipes en mouvement. Les changements de durée de couverture affectent les échantillons nouveaux ou actualisés. Les changements de séparation affectent le prochain choix de destination.

La couverture échantillonne les positions réelles des explorateurs une fois par seconde de simulation dans des cellules de 48 mètres, avec au plus 256 enregistrements par joueur et une identité de groupe distincte dans chaque enregistrement. Les enregistrements expirés disparaissent automatiquement. La mémoire de couverture enregistre les positions observées, et non les destinations non visitées. La coordination ne lit jamais les métadonnées ennemies ou le terrain caché.
