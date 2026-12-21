<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/header.svg?v=a7d670f84b34" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/download.svg?v=e74f2df87d29" width="180" alt="Descarga"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/guide.svg?v=dedfed507226" width="180" alt="Le a guía"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/issues.svg?v=e599c07bdb68" width="180" alt="Informar dun problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/gl/contribute.svg?v=e6369b6cbbce" width="180" alt="Contribuír"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-gl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/es-ga.svg" width="34" height="26" alt="Galego" title="Galego"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Idiomas">🌐</a></p>

<!-- presentation:end -->

> Tradución automática inicial. Aínda é necesario a revisión por parte de falantes fluídos.

# Localización

## No xogo

O texto do comando en tempo de execución usa `translateWithContext("Auto Explorer", "Complete English message")`. O xogo selecciona a configuración local activa e ofrece a alternativa de inglés. As accións individuais, de escuadrón e de parada son mensaxes completas separadas; non se deben unir fragmentos traducidos para construír oracións gramaticais.

`mod/l10n/` contén catálogos para os 27 locais de tradución enviados na compilación 0 A.D. 0.28.0 compatible. O inglés dos EUA é a fonte. As traducións iniciais deben ser revisadas por falantes con fluidez. O nome e os metadatos do mod seguen sendo ingleses porque o selector de modificacións mostra os metadatos textualmente. A saída da CLI da actualización do host tamén permanece en inglés.

Despois de cambiar as mensaxes de orixe:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Actualiza todos os ficheiros PO da lingua de destino antes da validación. As comprobacións rexeitan modelos obsoletos, mensaxes que faltan ou obsoletas, traducións baleiras, entradas duplicadas e entradas borrosas. `msgfmt --check` ofrece unha comprobación de sintaxe gettext adicional cando está dispoñible. A sonda nativa da GUI comproba a carga real do dicionario e a alternativa; non demostra calidade lingüística.

## Na Wiki

As páxinas en inglés usan nomes sen sufixos, con `Home` como punto de entrada. Calquera outra configuración rexional admitida ten un conxunto completo de páxinas cun sufixo rexional, por exemplo `Installation-pt-BR` e `Installation-ja`. A Wiki abarca o inglés dos EUA e todas as rexións cun catálogo de PO en `mod/l10n/`, incluído o inglés británico. `docs/wiki-locales.json` rexistra os nomes da lingua nativa e os sufixos de páxina estables. A barra lateral compartida presenta primeiro temas en inglés, seguidos dos puntos de entrada do idioma.

Cada páxina de contido enlaza á súa edición en inglés e ao selector de idiomas do tema na páxina Idiomas. Ese selector enlaza directamente co mesmo tema en todos os idiomas. GitHub alberga páxinas separadas; este proxecto ofrece unha navegación explícita en lugar da detección automática da rexión. As traducións do wiki mantéñense como Markdown, independentemente do texto da mensaxe do PO do xogo, mentres que os conxuntos de rexedores admitidos deben coincidir.

Ao engadir unha configuración rexional modificada, actualiza o manifesto da configuración rexional Wiki, traduce os sete temas de documentación e actualiza a navegación da páxina, o selector de idioma e a barra lateral. As probas Wiki comparan a cobertura cos catálogos reais de modificacións, validan destinos e exemplos técnicos e rexeitan as edicións locais que faltan. Cando cambies unha páxina, actualiza todas as traducións existentes antes de publicalas. As traducións automáticas iniciais precisan a revisión por parte de falantes fluídos; comprobacións automatizadas verifican a estrutura e a cobertura, non o significado ou a terminoloxía.

Orixe e instrucións de publicación: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Recuperación, modos e descubrimentos

A categoría de opcións nativas, o estado de exploración, as etiquetas de modo, o estado de recuperación e os avisos de descubrimento usan os mesmos catálogos contextuais que o comando de exploración. Conserva os marcadores de posición de coordenadas nomeadas exactamente ao traducir avisos. As claves de configuración, os identificadores de comandos de rede e os códigos de estado da simulación permanecen en inglés; non son etiquetas orientadas ao usuario.
