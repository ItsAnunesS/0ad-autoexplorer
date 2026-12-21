<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/download.svg" width="180" alt="Descarga"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/guide.svg" width="180" alt="Le a guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/issues.svg" width="180" alt="Informar dun problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/contribute.svg" width="180" alt="Contribuír"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ga.svg" width="34" height="26" alt="Galego" title="Galego"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

> Tradución automática inicial. Aínda é necesario a revisión por parte de falantes fluídos.

# Desenvolvemento

Use Node.js 24 e Python 3. Prefire Docker para verificacións locais reproducibles. O mod non ten dependencias de tempo de execución de npm; as ferramentas de lanzamento son dependencias de desenvolvemento fixadas.

## Arquitectura

| Camiño | Responsabilidade |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilidade de comandos, selección de cabalería e consellos de ferramentas localizados nativos |
| `mod/simulation/components/zz_local_autoscout.js` | Enrutamento determinista, escuadróns, cancelación e consultas de estado da GUI de confianza |
| `mod/l10n/` | Catálogos e modelos nativos de gettext |
| `updater/` | Actualizador externo opcional do lanzador Flatpak |
| `tests/` | Comprobacións de unidades, empaquetado, actualización, localización e Wiki; sondas de motor desbotables |
| `docs/wiki/` | As fontes das páxinas Wiki revisadas, incluídas todas as edicións locais admitidas |

Reutiliza as API nativas de movemento e formación. Mantén o enrutamento determinista, serializable por estado e limitado polo procesamento. Non inspecciones terreos ocultos, emitas ordes a unidades estranxeiras nin introduzas a execución do código de host descargado.

## Verificacións obrigatorias

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Os cambios de simulación tamén precisan dunha proba real 0 A.D. 0.28.0 cando estean dispoñibles. As sondas desbotables non deben enviarse. Executar sondas de localización ao cambiar a integración de localización nativa. Grava o que pasou e o que non se puido executar.

## Cada cambio de código

Engade probas automatizadas significativas para o comportamento ou contrato modificado, incluída a cobertura de regresión para as correccións. Actualiza a documentación existente afectada e as páxinas da Wiki en inglés relevantes no mesmo cambio. Actualiza tamén as súas contrapartes traducidas en todas as rexións admitidas. Este requisito tamén se aplica aos cambios internos: documentos de contratos, restricións ou procedementos de verificación relevantes. A revisión do código debe incluír probas, documentación existente e actualizacións de Wiki. O manifesto da rexión da Wiki debe coincidir cos catálogos de xogos; as probas tamén comproban exemplos técnicos e navegación lingüística.

O repositorio principal almacena as fontes Wiki para a súa revisión. Despois de que os cambios estables chegan a `master`, un mantedor publica esas páxinas no repositorio Git separado do Wiki e verifica as páxinas activas. Non trates as edicións de orixe só como unha publicación Wiki completa. O procedemento de publicación está en [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Lanzamentos

`master` é estable e `dev` é integración. Permanece na túa rama actual a menos que se autoricen cambios de rama. Use Conventional Commits. O CI exitoso en `master` usa release-it para determinar a versión, actualizar metadatos e rexistro de cambios, crear unha etiqueta e publicar recursos. Non superes manualmente as versións ou as etiquetas. Os compromisos de só documentación non requiren un lanzamento do xogo.

Consulte [instrucións do repositorio](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) e [directrices de contribución](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Deseño de documentación

Os elementos visuais da documentación e o READMEs traducido xéranse a partir do manifesto da rexión, a copia localizada e o contido Wiki. Execute o xerador de documentación despois de editar estas fontes; a validación rexeita a saída obsoleta. Revisa todos os idiomas ao cambiar o texto da tarxeta ou a navegación.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
