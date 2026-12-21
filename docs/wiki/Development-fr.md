<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/download.svg" width="180" alt="Télécharger"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/guide.svg" width="180" alt="Lire le guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/issues.svg" width="180" alt="Signaler un problème"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/contribute.svg" width="180" alt="Contribuer"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fr.svg" width="34" height="26" alt="Français" title="Français"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Langues">🌐</a></p>

<!-- presentation:end -->

> Traduction automatique initiale. Une révision par des locuteurs parlant couramment est toujours nécessaire.

# Développement

Utilisez Node.js 24 et Python 3. Préférez Docker pour des contrôles locaux reproductibles. Le mod n'a pas de dépendances d'exécution npm ; les outils de publication sont des dépendances de développement épinglées.

## Architecture

| Chemin | Responsabilité |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilité des commandes, sélection de cavalerie et info-bulles localisées natives |
| `mod/simulation/components/zz_local_autoscout.js` | Routage déterministe, escouades, annulation et requêtes d'état de l'interface graphique fiable |
| `mod/l10n/` | Catalogues et modèles gettext natifs |
| `updater/` | Programme de mise à jour du lanceur externe en option Flatpak |
| `tests/` | Vérifications des unités, des emballages, des mises à jour, de la localisation et du wiki ; sondes moteur jetables |
| `docs/wiki/` | Sources des pages Wiki examinées, y compris toutes les éditions locales prises en charge |

Réutilisez les API natives de mouvement et de formation. Gardez le routage déterministe, l'état sérialisable et le traitement limité. N'inspectez pas les terrains cachés, n'émettez pas de commandes aux unités étrangères et n'introduisez pas l'exécution de code hôte téléchargé.

## Vérifications obligatoires

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Les modifications de simulation nécessitent également un véritable test 0 A.D. 0.28.0 lorsqu'il est disponible. Les sondes jetables ne doivent pas être expédiées. Exécutez des sondes de localisation lors de la modification de l’intégration de localisation native. Enregistrez ce qui s'est passé et ce qui n'a pas pu s'exécuter.

## Chaque changement de code

Ajoutez des tests automatisés significatifs pour le comportement ou le contrat modifié, y compris une couverture de régression pour les correctifs. Mettez à jour la documentation existante concernée et les pages wiki en anglais pertinentes dans le même changement. Mettez également à jour leurs homologues traduits dans tous les paramètres régionaux pris en charge. Cette exigence s’applique également aux changements internes : documenter les contrats, contraintes ou procédures de vérification pertinents. La révision du code doit inclure des tests, la documentation existante et les mises à jour du wiki. Le manifeste des paramètres régionaux du Wiki doit correspondre aux catalogues de jeux ; les tests vérifient également des exemples techniques et la navigation linguistique.

Le référentiel principal stocke les sources Wiki pour examen. Une fois que les modifications stables atteignent `master`, un responsable publie ces pages dans le référentiel Git distinct du wiki et vérifie les pages en direct. Ne traitez pas les modifications de la source uniquement comme une publication Wiki terminée. La procédure de publication est dans [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## versions

`master` est stable et `dev` est une intégration. Restez sur votre succursale actuelle à moins que des changements de succursale ne soient autorisés. Utilisez des validations conventionnelles. Un CI réussi sur `master` utilise release-it pour déterminer la version, mettre à jour les métadonnées et le journal des modifications, créer une balise et publier des ressources. Ne modifiez pas manuellement les versions ou les balises de version. Les commits de documentation uniquement ne nécessitent pas de version du jeu.

Voir [instructions du référentiel](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) et [directives de contribution](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Conception de la documentation

Les visuels de la documentation  et le READMEs traduit sont générés à partir du manifeste de paramètres régionaux, de la copie localisée et du contenu Wiki. Exécutez le générateur de documentation après avoir édité ces sources ; la validation rejette la sortie obsolète. Vérifiez chaque langue lorsque vous modifiez le texte de la carte ou la navigation.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
