<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/header.svg?v=4857cf55ab0c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/download.svg?v=6b607da3c638" width="180" alt="Télécharger"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/guide.svg?v=03d14cddf402" width="180" alt="Lire le guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/issues.svg?v=df71e522806e" width="180" alt="Signaler un problème"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/contribute.svg?v=c10b172b785f" width="180" alt="Contribuer"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fr.svg" width="34" height="26" alt="Français" title="Français"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Langues">🌐</a></p>

<!-- presentation:end -->

# Développement

Utilisez Node.js 24 et Python 3. Préférez Docker pour des vérifications locales reproductibles. Le mod n'a pas de dépendances d'exécution npm ; les outils de publication sont des dépendances de développement épinglées.

## Architecture

| Chemin | Responsabilité |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilité des commandes, sélection de cavalerie et de vaisseaux de reconnaissance éligibles et info-bulles natives localisées |
| `mod/simulation/components/zz_local_autoscout.js` | Routage déterministe, escouades, annulation et requêtes d'état de l'interface graphique fiable |
| `mod/l10n/` | Catalogues et modèles gettext natifs |
| `updater/` | Programme de mise à jour du lanceur Flatpak externe en option |
| `tests/` | Vérifications des unités, des emballages, des mises à jour, de la localisation et du wiki ; sondes moteur jetables |
| `docs/wiki/` | Sources des pages Wiki examinées, y compris toutes les éditions locales prises en charge |

Réutilisez les API de mouvement natives. La cavalerie utilise des formations indigènes ; les navires utilisent la formation nulle et le mouvement de groupe distribué natif. Diviser les sélections mixtes en groupes terrestres et navals indépendants. Utiliser chaque autorisation de classe de mouvement de navire et au moins un mètre d'eau à des échantillons de destination connue ; n’inspectez jamais des échantillons cachés du rivage. La recherche de chemin native valide les itinéraires réels. Gardez un minuteur de joueur partagé et préservez l'état de cavalerie enregistré.

 Gardez le routage déterministe, l'état sérialisable et le traitement limité. N'inspectez pas les terrains cachés, n'émettez pas de commandes aux unités étrangères et n'introduisez pas l'exécution de code hôte téléchargé.

## Vérifications obligatoires

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Les modifications de simulation nécessitent également un véritable test 0 A.D. 0.28.0 lorsqu'il est disponible. `tests/naval-probe.js` gère trois véritables navires de reconnaissance sur `scenarios/treasure_islands`, vérifie les cibles d'eau, la cohésion, la progression de l'exploration, la séparation de la cavalerie, les ordres de pêche inchangés et l'annulation manuelle partielle. Chargez-le après le composant d'exécution dans un mod de test jetable et utilisez un profil XDG isolé ; n'installez jamais de sondes dans le mod de production. Les sondes jetables ne doivent pas être expédiées. Exécutez des sondes de localisation lors de la modification de l’intégration de localisation native. Enregistrez ce qui s'est passé et ce qui n'a pas pu s'exécuter.

## Chaque changement de code

Ajoutez des tests automatisés significatifs pour le comportement ou le contrat modifié, y compris une couverture de régression pour les correctifs. Mettez à jour la documentation existante concernée et les pages wiki en anglais pertinentes dans le même changement. Mettez également à jour leurs homologues traduits dans tous les paramètres régionaux pris en charge. Cette exigence s’applique également aux changements internes : documenter les contrats, contraintes ou procédures de vérification pertinents. La révision du code doit inclure des tests, la documentation existante et les mises à jour du wiki. Le manifeste des paramètres régionaux du Wiki doit correspondre aux catalogues de jeux ; les tests vérifient également des exemples techniques et la navigation linguistique.

Le référentiel principal stocke les sources Wiki pour examen. Une fois que les modifications stables atteignent `master`, un responsable publie ces pages dans le référentiel Git distinct du wiki et vérifie les pages en direct. Ne traitez pas les modifications de la source uniquement comme une publication Wiki terminée. La procédure de publication est dans [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## versions

`master` est stable et `dev` est une intégration. Restez sur votre succursale actuelle à moins que des changements de succursale ne soient autorisés. Utilisez Conventional Commits. Un CI réussi sur `master` utilise release-it pour déterminer la version, mettre à jour les métadonnées et le journal des modifications, créer une balise et publier des ressources. Ne modifiez pas manuellement les versions ou les balises de version. Les commits de documentation uniquement ne nécessitent pas de version du jeu.

Voir [instructions du référentiel](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) et [directives de contribution](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Contrats de récupération et de découverte

`mod/simulation/components/zz_local_recovery.js` encapsule les notifications d’intégrité natives et valide les commandes de paramètres synchronisés. Les joueurs IA ne sont pas affectés jusqu'à ce que leur propre commande de paramètres active la récupération. La récupération utilise un minuteur de joueur partagé distinct de 500 millisecondes pendant que des unités en attente ou en récupération existent, avec un maximum de 32 nouveaux candidats par tour. Les propres guérisseurs compatibles sont triés par ID d'entité pour les liens de distance déterministes. Les files d’attente de commandes natives enregistrées sont des copies complètes ; la propriété, la mort, la mise en garnison, l'annulation manuelle et le départ de la formation doivent préserver les limites de contrôle. Les unités entièrement guéries restent éligibles pour terminer leur récupération même si la santé native les signale comme inguérissables.

`mod/gui/options/zz_local_autoexplorer_options.js` ajoute une catégorie avant que les options natives ne soient gelées. `mod/gui/session/zz_local_recovery.js` synchronise les préférences via les commandes réseau, ajoute une interface utilisateur de mode et d'état de récupération et traduit les messages complets. Le code de simulation ne doit jamais lire directement les préférences locales. La lecture en relecture ne publie pas de commandes de préférence.

`mod/simulation/components/zz_local_scout_notifications.js` interroge les identités à proximité mais vérifie la visibilité réelle avant d'inspecter les métadonnées de l'entité. Les cellules de ressources et les limites de notification sont l'état du joueur sérialisable. La découverte est informative et ne peut pas piloter le routage à état caché. `tests/recovery.test.cjs` couvre la récupération, la reprise, la priorité manuelle, la validation, la sérialisation, les modes et la confidentialité de la découverte. `tests/recovery-probe.js` vérifie le retrait réel des guérisseurs, la guérison native et la reprise automatique des ordres sur `random/mainland` dans un profil isolé. Gardez les sondes hors des archives de versions.

## Détours au trésor

`mod/simulation/components/zz_local_treasures.js` réutilise le minuteur de reconnaissance partagé et la collection de trésors native. Les requêtes spatiales renvoient les identifiants des trésors à proximité ; la visibilité actuelle doit précéder toutes les lectures de composants cibles. La compatibilité des collectionneurs natifs, l'accessibilité des mouvements, la propriété neutre ou propre et le territoire connu limitent les candidats. Les identifiants d’entité rompent les liens de distance de manière déterministe. Les réservations par groupe évitent la duplication de vos propres affectations sans fusionner les escouades terrestres et aquatiques.

L’état du trésor et les délais de nouvelle tentative limités sont des champs de groupe sérialisables simples. Mettez en file d'attente un arrêt natif après la collecte pour empêcher le chaînage par défaut des trésors à proximité du jeu de contourner la sélection validée. L’annulation ne doit jamais arrêter un collecteur contrôlé manuellement, étranger, en guérison ou en fuite. Les paramètres GUI correspondants sont des commandes synchronisées et les anciens paramètres sans indicateur de trésor maintiennent la collecte activée.

`tests/treasures.test.cjs` couvre la sélection, la confidentialité, l'accessibilité, la coordination des équipes, les réservations, les interruptions, les tentatives et l'état enregistré. `tests/treasure-probe.js` fonctionne sur `scenarios/treasure_islands` dans un profil isolé, vérifie deux cavaleries et deux vaisseaux éclaireurs, récupère du métal, des marchandises flottantes et une épave, vérifie les récompenses natives et confirme la reprise de l'exploration. N’expédiez jamais de sondes.

## Danger observé et évaluation de l'itinéraire

`mod/simulation/components/zz_local_scout_risk.js` encapsule les modifications d’intégrité natives sans lire les entités de l’attaquant. Seuls les explorateurs actifs enregistrent leur propre position de dégâts. Les enregistrements de joueurs simples utilisent des cellules de 32 mètres spécifiques au domaine, des délais d'expiration de simulation, une limite de 64 enregistrements et une expulsion déterministe. Les paramètres sont des commandes synchronisées validées ; les anciens paramètres sans champs de risque reçoivent les valeurs par défaut documentées.

Le minuteur d’exploration partagé actualise les instantanés des menaces visibles une fois par seconde. Les requêtes spatiales natives couvrent 192 mètres autour des explorateurs actifs ; la visibilité réelle doit précéder toutes les lectures de composants ennemis. La propriété ennemie, la santé, les attaques dommageables prises en charge, la compatibilité native des attaques, la portée et les empreintes définissent au maximum 64 cercles par domaine. N'interrogez pas les positions cachées des attaquants et ne suivez pas les ennemis embués. Les instantanés de risque et la mémoire doivent survivre à la sérialisation.

Les tests de cercle pur et de segment valident le couloir droit proposé par chaque membre de l'équipe. La fuite vers l'extérieur est autorisée lorsqu'elle est déjà à l'intérieur d'un cercle ; les destinations dangereuses restent exclues. Une escouade exposée peut choisir un point de fuite intermédiaire exploré sans avoir besoin de frontière. Les escouades bloquées conservent l'automatisation et réessayent une fois par seconde. La sélection de trésors, la collecte active et le regroupement doivent utiliser les mêmes contrôles d'itinéraire tout en préservant la priorité d'évasion manuelle, de guérison et native. L'orientation native peut contourner les obstacles ; il s'agit d'un filtrage de points de cheminement plutôt que d'un éclaireur de remplacement.

`tests/risk.test.cjs` couvre les limites de visibilité, la propriété, la compatibilité des attaques, les empreintes, les croisements d'itinéraires, l'évasion, l'attente, l'expiration, les limites d'état, la sérialisation et l'interruption du trésor. `tests/risk-probe.js` s'exécute sur `random/mainland` dans un profil isolé 0 A.D. 0.28.0. Il utilise deux cavaleries et une véritable tour de défense ennemie, vérifie la détection native, les destinations ou l'attente sûres des escouades, la mémoire des dommages, l'expiration et l'annulation manuelle partielle. N’expédiez jamais de sondes.

## Contrats de lignes complémentaires

`mod/simulation/components/zz_local_scout_coordination.js` crée des préférences d'itinéraire transitoires par domaine à partir des destinations frontalières actives et des positions actuelles d'autres escouades détenues. Les membres de guérison, d'évasion, de regroupement, de trésor, bloqués, invalides et étrangers ne doivent pas détenir de revendications de frontière en direct. Les réservations à destination exacte sont comptées indépendamment pour la terre et l’eau. Les réservations en double ne doivent pas être perdues lorsqu'une équipe replanifie.

Le minuteur d'exploration partagé échantillonne les positions de reconnaissance réelles une fois par seconde dans des cellules de 48 mètres spécifiques au groupe. L’état du joueur contient au maximum 256 enregistrements de couverture simple, l’expiration et l’expulsion déterministes, ainsi que l’heure d’échantillonnage suivante. Préserver l'état enregistré ; les anciens paramètres sans champs de coordination utilisent les valeurs par défaut documentées. La désactivation de la coordination efface la couverture et sa date limite d'échantillonnage.

Le planificateur des frontières applique la coordination uniquement après avoir vérifié la visibilité, le terrain, la propriété, les chemins bloqués et les risques. La pression des buts en direct et des itinéraires est plus forte que la pression de couverture récente. Les couloirs droits sont comparés après avoir coupé leurs 32 premiers mètres. Les préférences ne rendent jamais inéligible le seul candidat sûr. Les issues de secours contournent la coordination. Recalculez les préférences uniquement pour les nouvelles destinations, sans introduire de minuteries supplémentaires ni remplacer les mouvements actifs.

`tests/coordination.test.cjs` couvre la séparation, le croisement des couloirs, la propriété, l'isolement du domaine, la couverture observée, l'expiration, la sérialisation, l'état limité, les revendications suspendues, l'annulation manuelle, les alternatives limitées et les paramètres désactivés. `tests/coordination-probe.js` s'exécute sur `scenarios/treasure_islands` dans un profil isolé 0 A.D. 0.28.0. Il démarre deux escouades terrestres et deux escouades navales, vérifie l'état des groupes distincts, les zones de destination séparées, la progression de l'exploration, la couverture et la libération manuelle des revendications. N’expédiez jamais de sondes.

<!-- documentation-tooling:start -->

## Conception de la documentation

Les visuels de la documentation  et le READMEs traduit sont générés à partir du manifeste de paramètres régionaux, de la copie localisée et du contenu Wiki. Exécutez le générateur de documentation après avoir édité ces sources ; la validation rejette la sortie obsolète. Vérifiez chaque langue lorsque vous modifiez le texte de la carte ou la navigation.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
