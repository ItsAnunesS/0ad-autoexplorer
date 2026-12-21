<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/header.svg?v=169b2e0ba448" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/download.svg?v=3bbf873cc18e" width="180" alt="Lataa"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/guide.svg?v=1ed5fdb1978f" width="180" alt="Lue opas"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/issues.svg?v=627aa8abf729" width="180" alt="Ilmoita ongelmasta"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fi/contribute.svg?v=fbf49d3dfa9d" width="180" alt="Osallistu"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fi"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fi.svg" width="34" height="26" alt="Suomi" title="Suomi"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Kielet">🌐</a></p>

<!-- presentation:end -->

# Käyttö

## Yksi tiedustelija

Valitse yksi omistama ratsuväen yksikkö tai partiolaiva ja napsauta **AUTO**. Työkaluvinkki on **Tutki automaattisesti**. Ratsuväki tutkii maata; Partiolaivat tutkivat vettä. Muut alusluokat eivät sisälly. Partiolaiset käyttävät passiivista asennetta ja heidän edellinen asentonsa palautuu, kun etsintä pysähtyy.

## Joukkue

Valitse useita sopivia yksiköitä ja napsauta **AUTO** kerran. Työkaluvinkki on **Tutki automaattisesti ryhmänä**. Yksi aktivointi luo ratsuväen ryhmän ja erillisen laivastoryhmän, kun molemmat tyypit on valittu. Jokainen joukkue jakaa omat määränpäänsä, ryhmittyy uudelleen, kun ne ovat laajalti erillään, ja odottaa jäseniään.

Ratsuväki käyttää pelin suljetun kolonnin muodostelmaa. Laivat eivät voi käyttää maakokoonpanoja, joten laivastoryhmät käyttävät alkuperäisiä alusryhmiä kohti yhteisiä kohteita. Erilliset aktivaatiot luovat itsenäisiä ryhmiä. Jalkaväki, siviilit, ratsukauppiaat, kalastusveneet, kauppa-alukset, muut sota-alukset ja ulkomaiset yksiköt säilyttävät olemassa olevat tehtävänsä.

## Pysäytä tai ohjaa uudelleen

Napsauta **AUTO** uudelleen, kun valitut kelvolliset yksiköt ovat jo tutkimassa. Työkaluvihjeestä tulee **Lopeta automaattinen tutkiminen**. Normaalit manuaaliset komennot peruuttavat myös vastaanottajiensa tutkimisen. Yhden jäsenen komento jättää muut ryhmän ja muut ryhmät aktiivisiksi.

## Rajoitukset

Modi ei koskaan paljasta piilotettua maastoa tai lue piilotettuja veden syvyyksiä tai vihollisen omistajuutta. Laivastokohteet tarvitsevat vähintään metrin vettä ja jo tutkitun marginaalin, joka vastaa alusten liikkumisvaraa. Meret, saatavilla olevat joet ja järvet kelpaavat; tämä on vedensuodatin, ei suolaveden ilmaisin. Laivat eivät koskaan tutki maata ja ratsuväki ei koskaan tutki vettä.

Alkuperäinen polunetsintä käsittelee rannikkoviivoja, esteitä ja toisiinsa liittyviä reittejä. Kohteet, joihin ei päästä, estetään väliaikaisesti ja yritetään toista kohdetta. Modi ei nouse, pura, kalasta tai käytä kauppaa automaattisesti, takaa täydellistä kattavuutta tai partiolaisen selviytymistä. Partiolaiva voi jo kuljettaa matkustajia; tutkiminen ei muuta niitä.

Jos tiedustelija pysähtyy odottamatta, katso [Vianetsintä](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fi).

## Automaattinen palautus

Avaa alkuperäiset pelivaihtoehdot ja valitse AutoExplorer-luokka. Palautus on oletusarvoisesti käytössä omistetuille parantuville joukkoille ja kyläläisille, mukaan lukien yksiköt, jotka eivät ole tutkimassa. Kun terveys on 30 % tai alle, yksikkö juoksee kohti lähimpää yhteensopivaa omaa parantajaa ja odottaa paranemisalueella. Parantaja säilyttää normaalin käyttäytymisensä; modi ei koskaan varasta liittolaista parantajaa tai korvaa parantajan manuaalisia käskyjä.

Kun kunto on 85 %, yksikkö jatkaa tallennettua tilausjonoaan, kuten keräämistä, rakentamista, liikettä tai taistelua. Tutkija liittyy sen sijaan takaisin alkuperäiseen joukkoonsa. Muuta molemmat prosenttiosuudet tai poista palautus käytöstä vaihtoehdoista. Jatkamisrajan on ylitettävä perääntymisraja; virheelliset yhdistelmät käyttävät 30 % ja 85 %.

Ilman parantajaa vaurion sattuessa yksikkö säilyttää nykyiset tilauksensa. Jos sen parantaja katoaa vetäytymisen alkamisen jälkeen, se etsii toista; Jos mitään ei ole jäljellä, se odottaa, kunnes sellainen tulee saataville tai annat manuaalisen tilauksen. Manuaalinen komento peruuttaa palautuksen ja ottaa prioriteetin kymmenen sekunnin ajan. Recovery reagoi vahinkotapahtumiin ja ominaisuuden käyttöönottoon; se ei tarkista jatkuvasti käyttämättömiä armeijoita. Alkuperäinen polun etsintä määrittää silti, onko parantaja tavoitettavissa. Toipuminen ei voi taata selviytymistä.

## Tutkimustilat ja tila

Tilapainike kiertää koko valitun aktiivisen ryhmän näiden tilojen läpi. Yhden joukkueen jäsenen valitseminen muuttaa tätä ryhmää; erilliset maa- ja merijoukot pysyvät erillisinä. Asetusluokka määrittää oletusasetuksen uusille joukkueille.

| Tila | Reititysasetus |
| --- | --- |
| Tasapainoinen | lähellä olevat rajat ympäröivän tutkimattoman avaruuden painottamana. |
| Lähellä | lähin tunnettu raja peittääkseen ensin ympäröivän alueen. |
| Pitkä matka | kauempana tunnetut rajat laajentaakseen partiotoimintaa nopeammin. |

Tilat muuttavat määränpääasetusta, eivät liikkeen nopeutta, näkyvyyttä tai maaston kelpoisuutta. Ratsuväki pysyy edelleen maassa ja partiolaivat vesillä. AUTO-työkaluvihje kertoo tutkimisesta, uudelleenryhmittymisestä, vaaran välttämisestä, toisen reitin odottamisesta tai rajan puuttumisesta. Paranemiskuvake ilmoittaa vetäytymisestä, terveyteen toipumisesta tai parantajan odottamisesta valituille toipuville yksiköille.

## Löytöilmoitukset

Aktiiviset tutkimusmatkailijat voivat ilmoittaa ruoasta, kaloista, puusta, kivistä, metallista ja näkyvistä vihollisen kansalaiskeskuksista paikallisessa chatissa karttakoordinaateilla. Poista nämä ilmoitukset käytöstä AutoExplorerin asetuksista. Vain tutkijan visiossa tällä hetkellä näkyvät entiteetit ovat kelvollisia; sumuisia ja piilotettuja kokonaisuuksia ei tarkasteta. Ilmoitukset ovat paikallisia pelaajalle, eivät vastustajille lähetettyjä viestejä.

Ensimmäinen skannaus määrittää perusviivan. Seuraavat skannaukset suoritetaan joka toinen simulaatiosekunti, yhdistävät samanlaisia ​​resursseja 128 metrin ruudukon soluihin, priorisoivat viholliskeskukset ja lähettävät enintään yhden ilmoituksen joka viidestoista sekunti. Jäähdytyksen aikana tehdyt löydöt yhdistetään ilman viivästynyttä tulvaa. Ennätyksen yläraja on 1 024 aluetta pelaajaa kohden. Ilmoitukset tarkoittavat aktiivisten tutkimusmatkailijoiden ensimmäistä havaintoa, ei välttämättä resurssia, jota pelaaja ei ole koskaan ennen nähnyt.

## Aarrekokoelma

Aktiiviset tutkimusmatkailijat keräävät automaattisesti lähellä olevia näkyviä aarteita, kuten luonnonvara-arkkuja, kelluvia lastia ja keräiltäviä laivanhylkyjä. Tämä on oletuksena käytössä, ja se voidaan poistaa käytöstä AutoExplorerin asetuksista. Objekteilla on oltava alkuperäinen aarrekomponentti; koristehylkyt, kaivokset, metsät ja tavalliset kerättävät luonnonvarat eivät kelpaa.

Yksi kelvollinen jäsen kerää, kun muu joukkue odottaa. Lähin tavoitettavissa oleva aarre ja keräilijä valitaan yhdessä deterministisin entiteetti-ID-sidoksilla. Ratsuväki- ja laivastoryhmät pitävät erillisiä kohteita ja vara-aarteita välttääkseen useiden omien ryhmien lähettämisen samaan palkkioon. Kokoelma käyttää pelin alkuperäisiä kykyjä, aikaa ja palkintoja. Modi ei luo suoraan resursseja.

Vain neutraalit tai omat aarteet, jotka tällä hetkellä näkyvät tutkimusmatkailijan näkyvissä, enintään 64 metrin päässä, kelpaavat. Vihollisen alue on suljettu pois. Alkuperäisen liikkeen saavutettavuus pitää ratsuväen maalla ja laivat purjehduskelpoisella vedellä, mukaan lukien kerääminen suuren hylyn reunalta saavutettaessa. Näkyvyys tarkistetaan ennen kohteen metatietoja. AUTO-työkaluvihje näyttää keräyksen tilan.

Keräyksen, otetun tai kadonneen kohteen tai peruutuksen jälkeen ryhmä jatkaa etsimistä ja ryhmittyy tarvittaessa uudelleen. Manuaaliset komennot, parantajan palautus ja natiivi kierto ovat etusijalla. Keräyksen poistaminen käytöstä lopettaa aktiiviset kiertoreitit. Haut suoritetaan kerran simulaatiosekunnissa aktiivista ryhmää kohden käyttämällä olemassa olevaa tutkimusajastinta. Pysähtynyt kiertotie hylätään, kun 10 sekuntia ei ole edistytty, tai yhteensä 30 sekuntia; epäonnistuneet kohteet odottavat kuusikymmentä sekuntia ennen kuin yrittävät uudelleen, enintään 128 uudelleenyritystä ryhmää kohden.

## Vaaramuisti ja näkyvät uhat

Avaa AutoExplorerin asetukset määrittääksesi kaksi itsenäistä suojausta. Molemmat ovat oletusarvoisesti käytössä. Vahinkomuisti tallentaa, missä aktiivinen tutkimusmatkailija loukkaantui, vaikka hyökkääjä olisi piilotettu; se ei koskaan löydä hyökkääjää. Muistot maasta ja vedestä ovat erillisiä. Uudet vauriot virkistävät aluetta. Muistin poistaminen käytöstä tyhjentää sen tietueet.

| Asetus | Oletus | Sallitut arvot |
| --- | --- | --- |
| Vahinkomuistin kesto | 120 sekuntia | 15-600 sekuntia |
| Vahinkoalueen säde | 48 metriä | 16-128 metriä |
| Ylimääräinen vihollisen hyökkäysetäisyysmarginaali | 24 metriä | 8-64 metriä |

Näkyvä riskiarviointi ottaa huomioon vihollisen yksiköt ja aseistetut rakenteet, jotka voivat vahingoittaa tutkimusmatkailijaa, mukaan lukien yksittäiset sotilaat, ryhmät, tornit ja linnoitukset. Vain sieppaus- ja teurastuskykyjä ei lasketa. Vältyssäde sisältää aseiden kantaman, yksikkö- ja rakennekoot sekä määritellyn marginaalin. Liikkuvat tai hiljattain piilotetut uhat arvioidaan uudelleen joka simulaatiosekunti; piilotettuja vihollisasemia ei koskaan seurata.

Tutkijat hylkäävät määränpäät ja suorat reittipistesegmentit, jotka ylittävät vaarallisia ympyröitä. Jos se on jo paljastunut, joukkue etsii ensin ulospäin suuntautuvaa reittiä tutkittuun maastoon. Jos turvallista tunnettua reittiä ei ole saatavilla, AUTO-työkaluvihje ilmoittaa odottavansa turvallisempaa reittiä. Tutkimus pysyy käytössä ja yrittää uudelleen kerran sekunnissa, kun uhat liikkuvat tai muistit vanhenevat. Aarrekiertotiet ja uudelleenryhmittely käyttävät samoja riskitarkistuksia.

Manuaaliset komennot ja parantajan palautus säilyttävät prioriteetin ja alkuperäisen liikekäyttäytymisensä. Suojatoimenpiteet koskevat tutkimusta, eivät manuaalisia käskyjä tai parantajan vetäytymisreittiä. Muuta kynnysarvoja tai poista jompikumpi suojauksesta, jos kapea käytävä jää tukkoon. Muistin keston muuttaminen vaikuttaa uusiin vauriotietueisiin; säde koskee myös olemassa olevia tietueita.

Riskitarkistukset käyttävät tällä hetkellä näkyviä vihollisia 192 metrin säteellä aktiivisista tutkijoista, jopa 64 uhka-aluetta liikealuetta kohden ja enintään 64 muistettua vahinkoaluetta pelaajaa kohden. Vahinkopaikat on yhdistetty 32 metrin soluihin. Tarkistukset ovat konservatiivisia heuristiikkaa reittipisteiden valinnassa. Alkuperäinen polun etsintä käsittelee edelleen maastoa ja esteitä ja voi taivuttaa reittiä; nämä tarkastukset eivät takaa selviytymistä tai ennakoi näkymättömiä vahvistuksia.

## Täydentävät joukkueen reitit

Aloita tutkiminen erikseen jokaiselle ryhmälle, jota haluat koordinoida. Yhdessä aktivoidut yksiköt pysyvät yhtenä ryhmänä liikealuetta kohti. Eri maajoukot suosivat eri alueita; laivastoryhmät koordinoivat muiden laivastoryhmien kanssa itsenäisesti. Ominaisuus on oletuksena käytössä AutoExplorerin asetuksissa.

| Asetus | Oletus | Sallitut arvot |
| --- | --- | --- |
| Haluttu etsintäerottelu | 96 metriä | 48-240 metriä |
| Viimeaikainen peittomuisti | 90 sekuntia | 15-300 sekuntia |

Uudet kohteet suosivat alueita, jotka ovat kaukana muiden ryhmien tavoitteista ja suorista reittikäytävistä. Viimeaikaiset paikat, joissa muut joukkueet ovat vierailleet, saavat pienemmän välttämispreferenssin. Joukkue ei rankaise omaa jälkiään. Kunkin suunnitellun käytävän ensimmäiset 32 ​​metriä jätetään käytävän vertailun ulkopuolelle, jolloin ryhmät voivat poistua samasta tukikohdasta. Maalit vaikuttavat edelleen alueen valintaan.

Nämä ovat mieluummin kuin yksinomaisia ​​alueita. Jos käytettävissä on vain yksi turvallinen raja tai kapea käytävä, joukot voivat jakaa sen pysähtymisen sijaan. Nykyiset reititystilat ovat edelleen voimassa. Koordinointi ei jaa joukkuetta, yhdistä ryhmiä, paljasta piilotettua maastoa tai takaa nollaa päällekkäisyyttä. Alkuperäinen polunetsintä voi kiertyä esteiden ympäri ja käyttää jaettuja kulkuväyliä.

Vaaratarkistukset, natiivi väistö, parantajan palautus ja manuaaliset komennot ovat etusijalla. Paljastuneet ryhmät jättävät huomioimatta koordinaatiota pakeneessaan. Ryhmät, jotka pysähtyvät parantamaan, ryhmittelemään, vaaraan tai keräämään aarteita, vapauttavat live-rajavaatimuksensa; äskettäin havaittu kattavuus säilyy voimassaolon päättymiseen asti. Aarteen omistus- ja keräysvaraukset säilyttävät nykyisen käyttäytymisensä.

Poista käytöstä täydentävät reitit poistaaksesi alue- ja käytäväasetukset ja tyhjentääksesi peittomuistin. Vanhempi tarkan määränpään välttäminen säilyy. Muutokset tulevat voimaan, kun seuraavaa määränpäätä suunnitellaan keskeyttämättä jatkuvasti liikkuvia ryhmiä. Kattavuuden keston muutokset vaikuttavat uusiin tai päivitettyihin näytteisiin. Erottamisen muutokset vaikuttavat seuraavaan kohteen valintaan.

Kattavuus ottaa näytteitä todellisista tutkijoista kerran simulaatiosekunnissa 48 metrin soluissa, enintään 256 tietuetta pelaajaa kohti ja jokaisessa tietueessa erillinen ryhmäidentiteetti. Vanhentuneet tietueet katoavat automaattisesti. Peittomuisti tallentaa havaitut sijainnit, ei vierailemattomia kohteita. Koordinointi ei koskaan lue vihollisen metatietoja tai piilotettua maastoa.
