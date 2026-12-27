# SEO for Eivindvik før og no

## Kontroll 26. desember 2026

Målet er topp 3 på «Eivindvik», «Eivindvik kyrkje» og rima til Magnor Midtun.

### Korleis sida ligg an

Plasseringane under kjem frå eit websøk som ikkje er Google og ikkje er norsk. Dei viser kven sida konkurrerer med, men er ikkje Google-plasseringar. Google-tal finst berre i Search Console, og dei siste vi har, er frå oktober: 35 visingar, 15 klikk og snittplassering 5,9.

| Søk | Nye sida | Gamle sida (enivest) | Øvst i trefflista |
| --- | --- | --- | --- |
| Eivindvik | ikkje funnen | ikkje funnen | Mindtrip, Wikipedia, Facebook, Wikidata, SNL |
| Eivindvik kyrkje | ikkje funnen | nr. 6 | Pilegrimsleden, Kringom, Wikipedia, Lokalhistoriewiki |
| Gulen kyrkje Eivindvik historie | ikkje funnen | ikkje funnen | Wikipedia, Lokalhistoriewiki |
| steinkrossane i Eivindvik | ikkje funnen | ikkje funnen | Pilegrimsleden, Kringom, Lokalhistoriewiki |
| Olavskjelda Krossteigen Eivindvik | ikkje funnen | ikkje funnen | Lokalhistoriewiki, UT.no, Peakbook |
| prost Dahl Eivindvik | ikkje funnen | ikkje funnen | Kringom, SNL, Lokalhistoriewiki |
| Eivindvik før og no Magnor Midtun | ikkje funnen (GitHub-repoet nr. 5) | nr. 8 | Forfattarar i Sogn og Fjordane, Kringom |
| julerim | ikkje funnen | ikkje funnen | danske julerim-sider |
| juledikt på nynorsk | ikkje funnen | ikkje funnen | PDF-ar, Nynorsksenteret, nynorsk.no |
| Magnor Midtun dikt rim Eivindvik | ikkje funnen | ikkje funnen | ingen relevante treff |

### Kvifor sida ikkje når fram

1. **«Eivindvik kyrkje» stod ingen stad.** Den publiserte framsida og kyrkjesida hadde frasa null gonger. Kapittelet heitte berre «Gulen kyrkje».
2. **Den gamle heimesida konkurrerer med den nye.** Ho har same tittel og same tekst, har lege ute sidan 2010 eller før, og lenkar ikkje til den nye. Søkjemotorar vel gjerne éin av to like tekstar, og den gamle har forspranget.
3. **Nesten ingen lenkar til den nye sida.** Ho er under tre månader gammal. Dei som ligg øvst, er etablerte oppslagsverk.
4. **Rima var vanskelege å finne.** 107 dikt låg i lister etter kapittelnummer, med titlar som «Jul, høgtidsdikt». Ingen side samla det folk søkjer etter, til dømes juledikt.

### Kva som er endra i koden

- **Kyrkjesida** har tittelen «Eivindvik kyrkje (Gulen kyrkje)» og ei kort innleiing med begge namna. Alle fakta i innleiinga kjem frå kapitla til Magnor.
- **Framsida** har tittelen «Eivindvik i Gulen – historia om bygda» og ein ny del om bygda, med lenkjer til kyrkja, krossane, tingstaden, namnet og dikta.
- **Fem temasider for dikta**: jul, påske og pinse, årstidene, Eivindvik og Gulatinget, jubileum og fest. 48 dikt er med, og kvart av dei lenkar tilbake til temaet sitt.
- **Tydelege titlar** på 18 kapittel, til dømes «Steinkrossane i Eivindvik» i staden for «Steinkrossane».
- **Retta feil**: innhaldslista på kyrkjesida lenka til eit avsnitt på 959 teikn, personnamn i minneorda stod med liten forbokstav, datoar låg som fyrste verselinje, og 286 mjuke bindestrekar delte ord som «Eivindvik».
- **Bilete**: betre alternativ tekst på kyrkje- og bygdebileta, og 58 bilete i sitemapet.
- **`eivindvik.vercel.app`** blir send vidare til hovuddomenet.

Kontrollert i lokalt produksjonsbygg: 139 av 139 sider svarer med 200 og har unik tittel og skildring, rett canonical og éin H1. Ingen interne lenkjer er brotne. Lighthouse mobil gav 100 på SEO og tilgjenge for framsida, kyrkjesida og julesida.

### Kor langt unna topp 3

Dette er ei vurdering, ikkje ei måling.

| Søk | Vurdering |
| --- | --- |
| Eivindvik kyrkje | Realistisk. Få sider bruker namnet, og kapittelet her er langt meir utførleg enn dei. |
| Titlane på rima, juledikt på nynorsk | Realistisk. Lite konkurranse på nynorsk. «Julerim» åleine er vanskelegare på grunn av danske sider. |
| Steinkrossane, Olavskjelda, prost Dahl | Mogleg med lenkjer utanfrå. |
| Eivindvik | Vanskeleg. Wikipedia, SNL, kart og kommunen ligg føre. Krev lenkjer utanfrå og tid. |

### Det som står att

1. Publiser endringane.
2. Be om indeksering i Search Console av `/`, `/kapittel/gulen-kyrkje` og `/dikt-og-tekstar/tema/jul`, og send inn sitemapet på nytt.
3. Få den gamle heimesida til å sende folk vidare til den nye. Dette er det viktigaste einskildtiltaket.
4. Få lenkjer frå Gulen kommune, soknet, Lokalhistoriewiki, Kringom, Forfattarar i Sogn og Fjordane og Pilegrimsleden.
5. Få bytt dei gamle lenkjene på Wikipedia (sjå under).
6. Mål i Search Console etter fire og åtte veker. Følg desse søka: eivindvik, eivindvik kyrkje, gulen kyrkje, julerim, juledikt nynorsk.

### Wikipedia (kontrollert 27. desember 2026)

Magnor Midtun har artikkel på både nynorsk og bokmål. Ingen av dei fem artiklane under lenkjer til den nye nettstaden, men til gamle adresser:

| Artikkel | Gammal lenkje | Ny adresse |
| --- | --- | --- |
| nn: Magnor Midtun | `www.enivest.net/~magnor.midtun/Kap17/G-skikkar.htm` | `/` |
| nn og no: Eivindvik | `www.enivest.net/~magnor.midtun/index.htm` | `/` |
| nn og no: Eivindvik | `www.enivest.net/~magnor.midtun/Kap02/Namnet.htm` | `/kapittel/namnet` |
| nn: Gulen kyrkje | `scandion.no/sognogfjordane/gulen/kyrkjer/gulen/1.html` | `/kapittel/gulen-kyrkje` |
| no: Magnor Midtun | `scandion.no/sognogfjordane/gulen/lokalhistorie/eivindvik/1.html` | `/` |

Over https har `www.enivest.net` eit utgått sertifikat, og sertifikatet til `www.scandion.no` gjeld eit anna domene. Lenkjene bruker http, og det kunne ikkje prøvast herifrå. Wikipedia merkjer eksterne lenkjer med `nofollow`, så nytta er først og fremst lesarar og ei tydeleg kopling mellom Magnor og nettstaden. Endringane bør foreslåast på diskusjonssidene, sidan familien driv nettstaden.

Nettstaden peikar no på Wikipedia og Wikidata frå dei strukturerte dataa om forfattaren (`authorPerson` i `app/content.ts`).

## Kontroll 22. oktober 2026

Kontrollert 22. oktober 2026 på den publiserte nettstaden, i Google Search Console og i Bing Webmaster Tools. Nettleserkontrollane vart gjennomførte med Chrome DevTools Protocol etter ønsket om å byte frå Playwright. Koderettingane er verifiserte i eit lokalt produksjonsbygg og er ikkje publiserte.

Nettstaden har 134 kanoniske innhaldssider: framsida, fire andre faste sider, 22 kapittel og 107 dikt og tekstar. Begge søkjemotorane kjenner sitemapet. Google har indeksert sider som ikkje er med i den forseinka oversiktsrapporten; dei to enkeltadressene som vart kontrollerte hos Bing, var oppdaga, men ikkje crawla.

### Google

| Kontroll | Observasjon |
| --- | --- |
| Sitemap | Vellukka lesing 19. oktober, 134 oppdaga adresser. |
| Indeksoversikt | Sist oppdatert 16. oktober: 4 indekserte URL-ar, 25 oppdaga utan indeksering og 1 med omdirigering. |
| Steinkrossane | URL Inspection stadfestar at `/kapittel/steinkrossane` er indeksert. |
| Adventstid | `/dikt-og-tekstar/rim-adventstid` er indeksert. Sist crawla 20. oktober av Googlebot for smarttelefon. Crawling og indeksering er tillate, henting lukkast, og Google valde den oppgitte kanoniske adressa. |
| Kart | `/kart` er oppdaga, men ikkje crawla eller indeksert. Ingen refererande side funnen. |

Dei fire URL-ane i den eldre indeksoversikta er variantar av framsida og «Livet i bygda», fordelte på HTTP/HTTPS og med/utan www. Dei er ikkje fire ulike innhaldssider. Ein kan derfor ikkje bruke dette talet som dagens totale indeksdekning.

Resultatrapporten viste **15 klikk, 35 visingar, 42,9 % klikkrate og gjennomsnittleg plassering 5,9**, med diagramdata frå 4. til 20. oktober 2026. Synlege søkjeord var «eivindvik», «julerim» og «gulen kyrkje».

Kart-sida vart send til Google si prioriterte crawl-kø 22. oktober. Search Console stadfesta «Indexing requested»; dette er ei førespurnad, ikkje stadfesting av indeksering.

Kjelder: [indeksoversikt](https://search.google.com/search-console/index?resource_id=sc-domain%3Aeivindvik-for-og-no.no), [sitemap](https://search.google.com/search-console/sitemaps?resource_id=sc-domain%3Aeivindvik-for-og-no.no) og [søkeresultat](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Aeivindvik-for-og-no.no).

### Bing

Sitemapet vart lese 19. oktober med status «Success» og 134 oppdaga adresser, utan feil eller åtvaringar. «Indexed URLs» i Site Explorer viste ingen data.

URL Inspection viste «Discovered but not crawled» for både «Steinkrossane» og «Adventstid», begge oppdaga 19. oktober. Live-testen av «Steinkrossane» stadfesta «URL can be indexed by Bing». Bing oppgav dermed ingen konkret teknisk blokkering i live-testen som forklarer kvifor crawling ikkje har skjedd.

Live-testen gav éin merknad om manglande alternativ tekst. Bannerfotoet har medvite `alt=""` fordi det er dekorativt på innhaldssidene; dei historiske bileta har alternativ tekst. Denne merknaden vart ikkje behandla som ein indeksblokkering.

Det vart sendt indekseringsførespurnader for «Adventstid» og «Steinkrossane» 22. oktober. Desse må følgjast opp mot Bing si faktiske indeksstatus.

Kjelder: [sitemap](https://www.bing.com/webmasters/sitemaps?siteUrl=https%3A%2F%2Feivindvik-for-og-no.no%2F), [URL Inspection](https://www.bing.com/webmasters/urlinspection?siteUrl=https%3A%2F%2Feivindvik-for-og-no.no%2F) og [Site Explorer](https://www.bing.com/webmasters/siteexplorer?siteUrl=https%3A%2F%2Feivindvik-for-og-no.no%2F).

### Funn og rettingar

1. **Innhaldet var skjult utan JavaScript.** Den globale `loading.tsx` lét nettlesaren vise berre «Hentar forteljingane …», medan sjølve arkivinnhaldet låg skjult i den servergenererte HTML-en. Lastegrensa og ubrukt spinnerstil er fjerna. Kapittel og dikt er no synlege utan JavaScript. Google sine vellukka indekseringar viser at dette ikkje var ei absolutt blokkering for Google; det er ikkje påvist at det var årsaka til manglande crawling hos Bing.
2. **Kart-sida mangla interne lenker.** Sida fanst i sitemapet, men ingen av dei 134 sidene lenka til henne. Kart er no lenka frå hovudmenyen og botnmenyen. Mobilmenyen bryt linjer slik at den ekstra lenkja ikkje blir klipt bort.
3. **Fem sider mangla `og:url`.** Framsida og oversiktssidene har no eigne Open Graph-adresser. Oversiktssidene beheld det genererte delingsbiletet når dei overstyrer metadata.
4. **To titlar var lite beskrivande.** «Kart» er endra til «Kart over Eivindvik frå 1771», og «Om oss» til «Magnor Midtun – om forfattaren».
5. **Framsida i sitemapet er samordna med canonical.** Ho brukar no same avsluttande skråstrek som den kanoniske adressa.

Dei publiserte sidene hadde allereie unike titlar og beskrivingar, kanoniske www-adresser og nynorsk språkmerking. Robots.txt tillèt crawling og viser til riktig sitemap. Gamle samlingsadresser gir permanent 308-omdirigering, og ugyldige adresser gir 404.

### Verifisering og oppfølging

- `pnpm lint` og `pnpm build` passerte. Alle innhaldssidene er førehandsrenderte.
- Chrome DevTools-kontrollen av alle 134 lokale sider fann ingen feil i HTTP-status, unike titlar, beskrivingar, canonical, Open Graph-adresser og bilete, språk, H1, hovudinnhald, interne lenker eller JSON-LD-syntaks.
- Kapittel og dikt vart kontrollerte med JavaScript slått av. Innhaldet er synleg, med éin `main` og éin H1.
- Gamle adresser gir 308; ukjende sider gir 404 og `noindex`. Robots.txt, sitemap og delingsbilete svarer med 200.
- Lighthouse på mobil gav **SEO 100/100** for framsida og `/kapittel/gulen-kyrkje` i produksjonsbygget.
- Menyen er kontrollert på mobil, nettbrett og skrivebord.

Publiser koderettingane før neste kontroll av live-versjonen. Kontroller deretter kart-sida og eit utval kapittel og dikt i begge verktøya etter ny crawling. Bruk URL Inspection saman med rapportdatoane; oversiktene kan liggje etter faktisk indeksstatus. Sitemapet er allereie registrert på riktig adresse i begge tenestene.

Rettleiing: [Google om beskrivande titlar](https://developers.google.com/search/docs/appearance/title-link) og [kanoniske adresser i sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
