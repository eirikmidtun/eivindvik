export const siteUrl = "https://www.eivindvik-for-og-no.no";
export const siteName = "Eivindvik før og no";
export const author = "Magnor Midtun";
const homeTitle = "Eivindvik i Gulen – historia om bygda";
const siteDescription =
  "Lokalhistorisk arkiv om Eivindvik og Gulen: Gulatinget, steinkrossane, Gulen kyrkje, kongevitjingar og minne frå bygda, skrive av Magnor Midtun.";

// Structured data for the author. `sameAs` tells search engines which person this is.
export const authorPerson = {
  "@type": "Person",
  name: author,
  url: `${siteUrl}/om-oss`,
  sameAs: [
    "https://nn.wikipedia.org/wiki/Magnor_Midtun",
    "https://no.wikipedia.org/wiki/Magnor_Midtun",
    "https://www.wikidata.org/wiki/Q11987821",
  ],
};

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type NavLink = {
  href: string;
  label: string;
};

// Short editorial introduction above a chapter, set apart from the archive text.
export type KapittelSummary = {
  title: string;
  text: string;
  links: NavLink[];
};

export type Kapittel = {
  number: number;
  title: string;
  slug: string;
  // Page title in search results, when the chapter title doesn't say what the
  // page is about on its own. The h1 keeps the chapter title.
  searchTitle?: string;
  // Meta description for the chapter page, 110–160 characters.
  description?: string;
  summary?: KapittelSummary;
  // Set when the chapter is read on another page instead of /kapittel/[slug].
  movedTo?: NavLink;
};

const writtenWorksLink: NavLink = { href: "/dikt-og-tekstar", label: "Dikt og tekstar" };

export type Tema = {
  id: string;
  kapittelRange: string;
  title: string;
  description: string;
  image: ImageAsset;
  kapitler: Kapittel[];
};

const temaer: Tema[] = [
  {
    id: "stad-og-tru",
    kapittelRange: "01–07",
    title: "Stad og tru",
    description:
      "Frå dei gamle steinkrossane til Eivindvik som tingstad og kyrkjestad.",
    image: {
      src: "/archive/kap07/gulen-kyrkje.jpg",
      alt: "Flyfoto av Gulen kyrkje i Eivindvik frå 1962",
      width: 331,
      height: 238,
    },
    kapitler: [
      {
        number: 1,
        title: "Innleiing",
        slug: "innleiing",
        searchTitle: "Innleiing – lokalhistorie frå Eivindvik",
        description:
          "Magnor Midtun fortel kvifor han tok til å skrive ned segner, tradisjonar og hendingar frå Eivindvik, med gamle bilete av bygda og Midtunvågen.",
      },
      {
        number: 2,
        title: "Namnet",
        slug: "namnet",
        searchTitle: "Namnet Eivindvik – opphav og skrivemåtar",
        description:
          "Kvar kjem namnet Eivindvik frå? Om skrivemåtar frå Øyuindarviik til Evenvik, og tolkingar som vika i ly av øyar og sletta der dei gjorde eiden.",
      },
      {
        number: 3,
        title: "Steinkrossane",
        slug: "steinkrossane",
        searchTitle: "Steinkrossane i Eivindvik",
        description:
          "Om dei to steinkrossane i Eivindvik, Olavskrossen ved kyrkjegardsporten og krossen i Krossteigen, og segnene om Olav den heilage som reiste dei.",
      },
      {
        number: 4,
        title: "Døypefonten i kyrkja",
        slug: "doeypefonten",
        searchTitle: "Døypefonten i Gulen kyrkje",
        description:
          "Segna om døypefonten av stein som Olav den heilage let hogge då sygnene spente døypefatet or hendene på bispen, og kvar steinen har stått sidan.",
      },
      {
        number: 5,
        title: "Olavskjelda i Krossteigen",
        slug: "olavskjelda",
        searchTitle: "Olavskjelda i Eivindvik",
        description:
          "Om den heilage kjelda under krossen i Krossteigen, offerlunden på prestemyra og kva prost Dahl og biskop Neumann skreiv om staden i 1824.",
      },
      {
        number: 6,
        title: "Eivindvik som gamal tingstad",
        slug: "tingstad",
        description:
          "Kva kjeldene seier om Eivindvik som den gamle Gulatingsstaden, med oppteikningane til Dahl og Furnæs, urolege tider og det viktigaste tinget.",
      },
      {
        number: 7,
        title: "Gulen kyrkje",
        slug: "gulen-kyrkje",
        searchTitle: "Eivindvik kyrkje (Gulen kyrkje)",
        description:
          "Soga om Eivindvik kyrkje, som òg heiter Gulen kyrkje: gamlekyrkja, kyrkja frå 1863, inventar, kyrkjeklokker, altartavla og det nye orgelet.",
        summary: {
          title: "Kort om kyrkja",
          text: "Eivindvik kyrkje, som òg heiter Gulen kyrkje, er ei langkyrkje i Eivindvik i Gulen. Ho vart vigsla 13. desember 1863 og står på same tomta som gamlekyrkja. Byggmeister var Ole Syslak frå Lindås. Ei kyrkje i Eivindvik er nemnd skriftleg alt i 1327. Inne i kyrkja står døypefonten av stein som segna knyter til Olav den heilage, og ved kyrkjegardsporten står Olavskrossen. Under kan du lese heile soga slik Magnor Midtun skreiv ho.",
          links: [
            { href: "/kapittel/doeypefonten", label: "Døypefonten i kyrkja" },
            { href: "/kapittel/steinkrossane", label: "Steinkrossane i Eivindvik" },
            { href: "/kapittel/prost-dahl", label: "Prost Dahl" },
          ],
        },
      },
    ],
  },
  {
    id: "folk-og-ferdsel",
    kapittelRange: "08–14",
    title: "Folk og ferdsel",
    description:
      "Menneska som kom til bygda, og stadene som batt bygda saman med omverda.",
    image: {
      src: "/archive/kap11/kongeskipet.jpg",
      alt: "Kongeskipet ligg til ankers i Prestesundet i Eivindvik medan folk ventar på land",
      width: 427,
      height: 245,
    },
    kapitler: [
      {
        number: 8,
        title: "Prost Niels Griis Alstrup Dahl",
        slug: "prost-dahl",
        description:
          "Prost Niels Griis Alstrup Dahl som jorddyrkar, skulemann og verdiskapar, og alt han gjorde for helse, jordskifte og folkeopplysning i Eivindvik.",
      },
      {
        number: 9,
        title: "Eivindvik som poststad",
        slug: "poststad",
        description:
          "Eivindvik som poststad, frå postopneriet i Fonnevika i 1808 til postkontoret på Haugane og postopnarane seinare, etter kjelder frå postmuseet.",
      },
      {
        number: 10,
        title: "Dampskipsstoppestaden",
        slug: "dampskipsstoppestaden",
        searchTitle: "Dampskipsstoppestaden i Eivindvik",
        description:
          "Eivindvik som stoggestad for dampskipa, med stor trafikk ved kaiane, nye rutesamband og prøveturen med snøggbåten Fjordprins i 1987.",
      },
      {
        number: 11,
        title: "Kongevitjingar",
        slug: "kongevitjingar",
        searchTitle: "Kongevitjingar i Eivindvik",
        description:
          "Kongar som har vitja Eivindvik, frå Christian V som åt middag her i 1685 til kong Håkon VII som gjekk i land på Sandalskaien i 1936.",
      },
      {
        number: 12,
        title: "Andre vitjingar",
        slug: "andre-vitjingar",
        searchTitle: "Kjende gjester i Eivindvik",
        description:
          "Kjende gjester i Eivindvik: Henrik Wergeland, Ivar Aasen, P. Chr. Asbjørnsen, Shetlandsfararane, Berge Viking, skuleskipet Sørlandet og Ragnar Thorseth.",
      },
      {
        number: 13,
        title: "Namnebyte – frå Evenvik til Gulen",
        slug: "namnebyte",
        description:
          "Korleis Evenvik prestegjeld vart til Gulen ved kongeleg resolusjon 17. mai 1890, og drøftingane om namnet som gjekk føre avgjerda.",
      },
      {
        number: 14,
        title: "Andre hendingar",
        slug: "andre-hendingar",
        searchTitle: "Hendingar i Eivindvik på 1900-talet",
        description:
          "Ungdomslaget fekk eige forsamlingshus i 1933, og bygda fekk songarstemne, Gulatingsstemner, elektrisitet, raset i Neverdal og vegfesten i 1966.",
      },
    ],
  },
  {
    id: "liv-og-tradisjon",
    kapittelRange: "15–20",
    title: "Liv og tradisjon",
    description:
      "Forteljingar om arbeid, krig, skikkar, høgtider og livet i bygda.",
    image: {
      src: "/archive/kap15/vaarbrud.jpg",
      alt: "Dei første medlemmane i ungdomslaget Vårbrud, truleg fotografert i 1899",
      width: 644,
      height: 472,
    },
    kapitler: [
      {
        number: 15,
        title: "Livet i bygda",
        slug: "livet-i-bygda",
        searchTitle: "Livet i Eivindvik i gamle dagar",
        description:
          "Kvardag og fest i Eivindvik: lag og foreiningar, stølar, sommararbeid, korn og mjøl, nye reiskap, livet på gardane og korleis ungane hadde det.",
      },
      {
        number: 16,
        title: "Minne frå krigen 1940–45",
        slug: "krigen",
        searchTitle: "Eivindvik under krigen 1940–45",
        description:
          "Magnor Midtun sine minne frå krigsåra 1940 til 1945 i Eivindvik, med tyske rassiar og båtar i vika og flykampar over fjella.",
      },
      {
        number: 17,
        title: "Gamle skikkar",
        slug: "gamle-skikkar",
        searchTitle: "Gamle skikkar i Eivindvik",
        description:
          "Gamle skikkar i Eivindvik: bearlag, gravferd, bryllaup, fødslar og dåp, konfirmasjon og andre tradisjonar som er i ferd med å gå i gløymeboka.",
      },
      {
        number: 18,
        title: "Gamal julefeiring",
        slug: "gamal-julefeiring",
        searchTitle: "Gamal julefeiring i Eivindvik",
        description:
          "Korleis jula vart feira i Eivindvik i gamle dagar, med brygging og baking, kyrkjeferd juledagsmorgon og kveldar ved peisen, fortalt på rim.",
      },
      {
        number: 19,
        title: "Næringslivet",
        slug: "naeringslivet",
        searchTitle: "Næringslivet i Eivindvik",
        description:
          "Næringslivet i Eivindvik: gardsdrift, landhandel og skysstasjon i Fonnevika, margarinfabrikk, fargeri, P.R. Sandal og Eivindvik meieri.",
      },
      {
        number: 20,
        title: "Ymse",
        slug: "ymse",
        searchTitle: "Ymse frå Eivindvik",
        description:
          "Ymse frå Eivindvik, mellom anna kristtornen ved gamle kommunehuset som truleg var den største i Skandinavia, og granene som vart planta kring 1870.",
      },
    ],
  },
  {
    id: "ord-og-minne",
    kapittelRange: "21–27",
    title: "Ord og minne",
    description:
      "Prologar, rim, tankar og minneord tek vare på røystene frå staden.",
    image: {
      src: "/archive/kap21/gudsteneste.jpg",
      alt: "Gudsteneste på Tusenårsstaden Gulatinget dagen etter opninga i 2005",
      width: 645,
      height: 437,
    },
    kapitler: [
      {
        number: 21,
        title: "Gulatingminne",
        slug: "gulatingminne",
        searchTitle: "Gulatingminnet og Tusenårsstaden på Flolid",
        description:
          "Hundre år med drøftingar om korleis Gulatinget skulle minnast, fram til Tusenårsstaden på Flolid vart opna i 2005 med skulpturar av Bård Breivik.",
      },
      {
        number: 22,
        title: "Tankar",
        slug: "tankar",
        searchTitle: "Tankar om Eivindvik",
        description:
          "Magnor Midtun sine tankar om Eivindvik som samlingsstad: bygda i ly av øyar og kollar, offerlunden, heilagdomane og det gamle Gulatinget.",
      },
      { number: 23, title: "Prologar", slug: "prologar", movedTo: writtenWorksLink },
      { number: 24, title: "Rim", slug: "rim", movedTo: writtenWorksLink },
      { number: 25, title: "Høgtider", slug: "hoegtider", movedTo: writtenWorksLink },
      { number: 26, title: "Minneord", slug: "minneord", movedTo: writtenWorksLink },
      { number: 27, title: "Bankar", slug: "bankar", movedTo: writtenWorksLink },
    ],
  },
];

// The flat chapter list drives routing, prev/next navigation and the sitemap.
export function flattenKapitler(temaer: Tema[]) {
  return temaer.flatMap((tema) =>
    tema.kapitler.map((kapittel) => ({
      ...kapittel,
      temaId: tema.id,
      temaTitle: tema.title,
    })),
  );
}

const kapitler = flattenKapitler(temaer);

// Chapters with their own page under /kapittel/[slug].
const readableKapitler = kapitler.filter((kapittel) => !kapittel.movedTo);

const readLink: NavLink = {
  href: `/kapittel/${kapitler[0].slug}`,
  label: "Les historia",
};

// Shown in the PageHero on every page and in the footer.
const navLinks: NavLink[] = [
  { href: "/", label: "Heim" },
  { href: "/kapittel", label: "Kapittel" },
  writtenWorksLink,
  { href: "/kart", label: "Kart" },
  { href: "/om-oss", label: "Om oss" },
];

const hero = {
  title: "Eivindvik",
  subtitle: "– der krossane står",
  lead: "Ei reise gjennom historia, landskapet og menneska som har forma Eivindvik, for deg som bur her og for deg som kjem på vitjing.",
  image: {
    src: "/eivindvik-from-the-sea.jpg",
    alt: "Eivindvik sett frå sjøen med kyrkja, båtar og fjella bak",
    width: 825,
    height: 222,
  },
};

const omEivindvik = {
  eyebrow: "Om bygda",
  title: "Eivindvik i Gulen",
  text: "Eivindvik er ei bygd ved Gulafjorden, like sør for Sognefjorden, og kommunesenteret i Gulen i Vestland. Her ligg Eivindvik kyrkje frå 1863, to gamle steinkrossar og Olavskjelda, og tradisjonen knyter staden til det gamle Gulatinget. Magnor Midtun skreiv ned soga om bygda, og her kan du lese alt han samla.",
  links: [
    { href: "/kapittel/gulen-kyrkje", label: "Eivindvik kyrkje (Gulen kyrkje)" },
    { href: "/kapittel/steinkrossane", label: "Steinkrossane i Eivindvik" },
    { href: "/kapittel/tingstad", label: "Eivindvik som gamal tingstad" },
    { href: "/kapittel/namnet", label: "Kvar namnet Eivindvik kjem frå" },
    { href: "/dikt-og-tekstar/tema/eivindvik", label: "Dikt om Eivindvik" },
  ] satisfies NavLink[],
  image: {
    src: "/archive/kap01/eivindvik-1938-2.jpg",
    alt: "Eivindvik sett frå Fonnøya i 1938",
    width: 631,
    height: 369,
  },
  caption: "Eivindvik sett frå Fonnøya i 1938. Foto: Ukjent.",
};

const tusenaarsstad = {
  eyebrow: "Tusenårsstaden Gulatinget",
  title: "Eit minne etter hundre år",
  text: "I over hundre år drøfta folk korleis Gulatinget skulle minnast. I 1999 vart Gulatinget valt til tusenårsstad for Sogn og Fjordane, og 27. august 2005 vart Tusenårsstaden opna på Flolid, med steinsøyler og skulpturar av Bård Breivik. Kring 2000 menneske kom til opninga, og Magnor Midtun las prolog.",
  verse: [
    "På Gulatinget sine vollar,",
    "i ly av øyar og runde kollar,",
    "vart bygt opp eit demokrati",
    "av så stor verdi",
    "at lærde folk seier no,",
    "her norsk folkestyre si vogge stod.",
  ],
  verseSource: "Frå prologen til opninga av Tusenårsstaden, 2005",
  link: { href: "/kapittel/gulatingminne", label: "Les heile soga om gulatingsminnet" },
  image: {
    src: "/archive/kap21/gudsteneste.jpg",
    alt: "Gudsteneste på Tusenårsstaden Gulatinget, med kor og publikum framfor dei høge steinsøylene",
    width: 645,
    height: 437,
  },
  caption: "Gudsteneste på Tusenårsstaden Gulatinget dagen etter opninga i 2005.",
};

export type Kors = {
  title: string;
  text: string;
  image: ImageAsset;
};

const korsIntro = {
  eyebrow: "Symbol i landskapet",
  title: "Dei to krossane",
  text: "Steinkrossane er dei mest kjende sogeminna i Eivindvik. Den eine står ved kyrkjegardsporten, den andre i Krossteigen, nær den gamle heilage kjelda. Dei blir gjerne kalla den keltiske og den angliske krossen, og formene deira peikar mot kontakt med dei britiske øyane.\n\nSkriftlege kjelder omtalar to krossar her alt i 1626, men vi veit ikkje sikkert kven som reiste dei eller kor gamle dei er. Tradisjonane knyter dei til overgangen til kristendomen og til samlingar kring kyrkja og tinget.",
  link: { href: "/kapittel/steinkrossane", label: "Les meir om krossane" },
};

const kors: Kors[] = [
  {
    title: "Olavskrossen",
    text: "Den keltiske krossen står utanfor kyrkjegardsporten. Segna seier at Olav den heilage fekk han reist.",
    image: {
      src: "/archive/kap03/keltisk-kross.jpg",
      alt: "Den keltiske steinkrossen, Olavskrossen, utanfor kyrkjegardsporten",
      width: 194,
      height: 291,
    },
  },
  {
    title: "Krossen i Krossteigen",
    text: "Den angliske krossen har ein liten latinsk kross hoggen ut mellom armane.",
    image: {
      src: "/archive/kap03/anglisk-kross.jpg",
      alt: "Den angliske steinkrossen i Krossteigen",
      width: 196,
      height: 297,
    },
  },
];

const utforsk = {
  eyebrow: `${kapitler.length} kapittel`,
  title: "Utforsk historia om Eivindvik",
  text: `Her finn du ${kapitler.length} kapittel om menneska, stadene, næringane og livet i Eivindvik før og no. Du kan lese dei kronologisk eller velje fritt etter det som interesserer deg.`,
  link: { href: "/kapittel", label: `Sjå alle ${kapitler.length} kapitla` },
};

const authorIntro = {
  eyebrow: "Om forfattaren",
  text: `${author} har skrive og samla det lokalhistoriske stoffet i Eivindvik før og no. Arbeidet byggjer på kjelder, stadkunnskap og ei sterk interesse for historia, landskapet og folket i Eivindvik.`,
  link: { href: "/om-oss", label: `Les meir om ${author}` },
  image: {
    src: "/archive/kap21/prolog-home.jpg",
    alt: "Magnor Midtun les prolog ved ein talarstol framfor ei forsamling",
    width: 400,
    height: 257,
  },
  caption: "Magnor Midtun les prolog på Gulatingseminaret. Foto: Ukjent.",
};

const kartPage = {
  heroImage: hero.image,
  eyebrow: "Kart",
  title: "Eivindvik på kartet",
  description:
    "Handteikna kart frå 1771 over det gamle Evenvig prestegjeld, med Eivindvik, gardane og ferdselsleiene kring fjorden i Gulen.",
  text: "Kartet frå 1771 viser det gamle Evenvig prestegjeld slik det vart teikna for meir enn 250 år sidan – med fjorden, gardane og ferdselsleiene som batt bygda saman.",
  image: {
    src: "/archive/kap02/kart.jpg",
    alt: "Handteikna kart frå 1771 over det gamle Evenvig prestegjeld",
    width: 640,
    height: 367,
  },
  caption: "Utsnitt av handteikna kart over området kring Eivindvik.",
  source: "Kjelde: Kart frå 1771 (utsnitt).",
  link: { href: "/kapittel/namnet", label: "Les om namnet Eivindvik" },
};

const writtenWorksPage = {
  heroImage: hero.image,
  eyebrow: "Dikt og tekstar",
  title: "Dikt og tekstar av Magnor Midtun",
  description:
    "Dikt, prologar, høgtidstekstar, minneord og bankar skrivne av Magnor Midtun om livet og historia i Eivindvik og Gulen.",
  text: "Ei samling dikt og tekstar av Magnor Midtun.",
};

// A reading list across the collections, with its own page under
// /dikt-og-tekstar/tema/[slug]. A piece belongs to one theme at most.
export type DiktTema = {
  slug: string;
  title: string;
  description: string;
  text: string;
  // Work id → what the piece is, used in its page title and description
  // instead of the collection's own label.
  works: Record<string, string>;
  link: NavLink;
};

const diktTemaer: DiktTema[] = [
  {
    slug: "jul",
    title: "Juledikt og julerim på nynorsk",
    description:
      "Juledikt og julerim på nynorsk av Magnor Midtun: advent, juleførebuing, julekveld, juletre og nyttår, frå samlinga hans om Eivindvik i Gulen.",
    text: "Her er dikta Magnor Midtun skreiv til advent, jul og nyttår. Nokre av dei går til kjende melodiar, og då står tonen ved diktet.",
    works: {
      "rim-adventstid": "adventsrim",
      "hoegtider-juleforebuing": "juledikt",
      "hoegtider-julerim": "juledikt",
      "hoegtider-jolebod": "juledikt",
      "hoegtider-jolekveld": "juledikt",
      "hoegtider-julenatt": "juledikt",
      "hoegtider-jul": "juledikt",
      "hoegtider-joletre": "juledikt",
      "hoegtider-juleferie": "juledikt",
      "rim-gamlearet": "nyttårsrim",
      "rim-ved-arsskiftet": "nyttårsrim",
    },
    link: { href: "/kapittel/gamal-julefeiring", label: "Les om gamal julefeiring i Eivindvik" },
  },
  {
    slug: "paaske-og-pinse",
    title: "Påskedikt og pinsedikt på nynorsk",
    description:
      "Påskedikt og pinsedikt på nynorsk av Magnor Midtun, om stille påskekveld, påskemorgon og den fyrste pinsa i Jerusalem.",
    text: "Tre dikt til påske og pinse. «Påske» kan syngjast til tonen «Namnet Jesus».",
    works: {
      "hoegtider-paskefred": "påskedikt",
      "hoegtider-paske": "påskedikt",
      "hoegtider-pinse": "pinsedikt",
    },
    link: { href: "/kapittel/gamle-skikkar", label: "Les om gamle skikkar i Eivindvik" },
  },
  {
    slug: "aarstidene",
    title: "Dikt om årstidene på nynorsk",
    description:
      "Dikt på nynorsk om vår, sommar, haust og vinter av Magnor Midtun, frå skitur og fuglebrett til vårsol og lauvfall på Vestlandet.",
    text: "Vêret, fuglane og lyset over fjella går att i mange av rima til Magnor Midtun. Her er dei som handlar om årstidene.",
    works: {
      "rim-februarmorgon": "vinterdikt",
      "rim-vintermorgon": "vinterdikt",
      "rim-fuglebrettet": "vinterdikt",
      "rim-fjelltur": "vinterdikt",
      "rim-etter-ein-skitur": "vinterdikt",
      "rim-mot-helg": "vinterdikt",
      "rim-snomoking": "vårdikt",
      "rim-kjaere-var": "vårdikt",
      "rim-gragasa": "vårdikt",
      "rim-ein-sommardag": "sommardikt",
      "rim-lauvet-fell-ned": "haustdikt",
      "rim-mot-vinter": "haustdikt",
    },
    link: { href: "/kapittel/livet-i-bygda", label: "Les om livet i bygda" },
  },
  {
    slug: "eivindvik",
    title: "Dikt om Eivindvik og Gulatinget",
    description:
      "Dikt og prologar om Eivindvik av Magnor Midtun: kyrkja, Fonnevik, Løypingsåsen, prestegarden, døypefonten og det gamle Gulatinget.",
    text: "Magnor Midtun skreiv ofte om heimbygda. Her er dikta om stadene og soga i Eivindvik.",
    works: {
      "prologar-eivindvik-ar-1000-2000": "prolog",
      "rim-tradisjonen": "dikt om Eivindvik",
      "rim-fonnevik": "dikt om Eivindvik",
      "rim-pa-loypingsasen": "dikt om Eivindvik",
      "rim-trimpoeng": "dikt om Eivindvik",
      "rim-granene": "dikt om Eivindvik",
      "prologar-hotellet": "dikt om Eivindvik",
      "prologar-doypefonten-fortel": "prolog",
      "rim-sogeskatt": "dikt om Gulatinget",
      "prologar-hakon-adelsteinsfostre-i-gula": "prolog om Gulatinget",
    },
    link: { href: "/kapittel", label: "Les historia om Eivindvik" },
  },
  {
    slug: "jubileum-og-fest",
    title: "Prologar til jubileum og fest på nynorsk",
    description:
      "Prologar og festdikt på nynorsk av Magnor Midtun, til 100-årsjubileum, 50-årskonfirmantar, basar, opningar og andre tilstellingar.",
    text: "Magnor Midtun las prolog ved høgtider og tilstellingar. Her er prologane og festdikta han skreiv til jubileum, opningar og stemne.",
    works: {
      "prologar-50-arskonfirmantar-i-gulen-kyrkje": "prolog",
      "prologar-etter-125-arsjubileumet-i-1988": "prolog om kyrkjejubileet",
      "prologar-eivindvik-ungdomslag-100-ar": "prolog til jubileum",
      "prologar-gula-skyttarlag-100-ar": "prolog til jubileum",
      "prologar-gulen-sanitatslag": "prolog til basar",
      "prologar-gulen-sjukeheim": "prolog til overlevering",
      "prologar-morsfest": "prolog",
      "prologar-vatnestemnet": "prolog til slektsstemne",
      "bankar-gulen-sparebank-100-ar": "dikt til jubileum",
      "bankar-sparebanken-askvoll-100-ar": "dikt til jubileum",
      "bankar-sparebanken-gaular-100-ar": "dikt til jubileum",
      "bankar-innviing-av-nytt-bankhus": "dikt til innviing",
    },
    link: { href: "/om-oss", label: "Les meir om Magnor Midtun" },
  },
];

export function findDiktTema(temaer: DiktTema[], workId: string) {
  return temaer.find((tema) => workId in tema.works);
}

export type TextSection = {
  title: string;
  paragraphs: string[];
};

const omOssPage = {
  heroImage: hero.image,
  eyebrow: "Om oss",
  title: `${author}`,
  description: `${author} skreiv og samla lokalhistoria om Eivindvik og Gulen. Sida er laga av barnebarnet hans, Eirik Midtun, som eit minne om arbeidet han gjorde.`,
  text: `Mannen som skreiv ned segner, hendingar og minne frå Eivindvik, slik at historia ikkje skulle gå tapt.`,
  image: {
    src: "/archive/_borders/magnor-midtun.jpg",
    alt: "Magnor Midtun framfor minnestøtta i Gular",
    width: 350,
    height: 213,
  },
  caption: `${author} framfor minnestøtta i Gular reist av telefonarbeidarar i frå Gulen. Foto: Ottar Midtun.`,
  sections: [
    {
      title: "Kven han var",
      paragraphs: [
        `${author} budde i Eivindvik i Gulen. Han kjende staden, folket og landskapet godt, og var ein av dei mange som heldt liv i fortida ved å fortelje om ho.`,
        "Frå 1968 til 1990 var han banksjef i Gulen Sparebank. Han sat òg i kommunestyret og formannskapet i åtte år, og i 2002 vart han tildelt Kongens fortenestemedalje i sølv.",
        "Han var med i Gulen sokneråd og tok del i mykje av det som skjedde i bygda. Han guida gjester rundt kyrkja og steinkrossane, las prologar ved høgtider og tilstelningar, og fekk vere med då kongeparet vitja Eivindvik. Ved sida av dette var han glad i naturen og gjekk på jakt i heimlege lier.",
      ],
    },
    {
      title: "Arbeidet hans",
      paragraphs: [
        "Frå mange vart han oppmoda om å skrive ned det han hadde høyrt og fått kjennskap til om Eivindvik. Det resulterte i ei samling på 27 kapittel om namnet og steinkrossane, Gulatinget og kyrkja, kongevitjingar, krigsåra, gamle skikkar, næringsliv og kvardagsliv. Han la vekt på å ta med berre det han kunne vise til kjelder for, og der skriftlege kjelder mangla, bygde han på munnlege opplysningar frå folk i bygda.",
        "Han var òg sjølv med på å skape historie. Han var med i arbeidet for å få reist eit minne over Gulatinget, og han var med på å få reist minnesteinen over prost Niels Griis Alstrup Dahl på prestegarden, som han fekk æra av å avduke i 2002, 150 år etter at Dahl døydde.",
        "Mange av prologane og rima han skreiv til fest og høgtid er tekne med i samlinga, og gjev eit varmt bilete av kjærleiken han hadde til heimbygda.",
      ],
    },
    {
      title: "Om denne sida",
      paragraphs: [
        `Denne sida er laga av Magnor sitt barnebarn Eirik Midtun, som eit minne om arbeidet han gjorde. Teksten og bileta kjem frå heimesida han sjølv bygde opp og sist oppdaterte i 2010. Her er stoffet samla på nytt, slik at historia om Eivindvik kan lesast vidare av nye generasjonar.`,
      ],
    },
  ] satisfies TextSection[],
  originalSiteLink: {
    href: "https://privat.enivest.net/~magnor.midtun/index.htm",
    label: "Sjå den opphavlege heimesida",
  } satisfies NavLink,
};

export const nnContent = {
  homeTitle,
  siteDescription,
  temaer,
  kapitler,
  readableKapitler,
  readLink,
  navLinks,
  hero,
  omEivindvik,
  tusenaarsstad,
  korsIntro,
  kors,
  utforsk,
  authorIntro,
  kartPage,
  writtenWorksPage,
  diktTemaer,
  omOssPage,
};

// The translations in content-en.ts and content-de.ts must have the same shape.
export type SiteContent = typeof nnContent;
