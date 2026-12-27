import { author, flattenKapitler, nnContent, type NavLink, type SiteContent, type TextSection } from "./content";
import {
  type DiktTemaText,
  type KapittelText,
  type TemaText,
  translateDiktTemaer,
  translateTemaer,
} from "./translate-content";

// English editorial content. Chapter numbers, slugs and images come from the
// Nynorsk content, so only the words are kept here.

const writtenWorksLink: NavLink = { href: "/en/dikt-og-tekstar", label: "Poems and texts" };

const temaText: Record<string, TemaText> = {
  "stad-og-tru": {
    title: "Place and faith",
    description: "From the old stone crosses to Eivindvik as a place of assembly and a church site.",
    imageAlt: "Aerial photograph of Gulen church in Eivindvik from 1962",
  },
  "folk-og-ferdsel": {
    title: "People and travel",
    description: "The people who came to the village, and the places that tied it to the wider world.",
    imageAlt: "The royal ship at anchor in Prestesundet in Eivindvik while people wait on shore",
  },
  "liv-og-tradisjon": {
    title: "Life and tradition",
    description: "Stories of work, war, customs, festivals and everyday life in the village.",
    imageAlt: "The first members of the youth society Vårbrud, probably photographed in 1899",
  },
  "ord-og-minne": {
    title: "Words and memories",
    description: "Prologues, verses, reflections and memorial tributes keep the voices of the place alive.",
    imageAlt: "Church service at the Gulating Millennium Site the day after the opening in 2005",
  },
};

const kapittelText: Record<number, KapittelText> = {
  1: {
    title: "Introduction",
    searchTitle: "Introduction – local history from Eivindvik",
    description:
      "Magnor Midtun explains why he began writing down legends, traditions and events from Eivindvik, with old pictures of the village and Midtunvågen.",
  },
  2: {
    title: "The name",
    searchTitle: "The name Eivindvik – origin and spellings",
    description:
      "Where does the name Eivindvik come from? Spellings from Øyuindarviik to Evenvik, and readings such as the bay sheltered by islands and the oath plain.",
  },
  3: {
    title: "The stone crosses",
    searchTitle: "The stone crosses in Eivindvik",
    description:
      "The two stone crosses in Eivindvik, the Olav cross by the churchyard gate and the cross at Krossteigen, and the legends of St Olav who raised them.",
  },
  4: {
    title: "The baptismal font in the church",
    searchTitle: "The baptismal font in Gulen church",
    description:
      "The legend of the stone font St Olav had carved when the people of Sogn kicked the basin from the bishop's hands, and where the stone has stood since.",
  },
  5: {
    title: "St Olav's spring at Krossteigen",
    searchTitle: "St Olav's spring in Eivindvik",
    description:
      "The holy spring beneath the cross at Krossteigen, the sacrificial grove on the parsonage bog, and what Dean Dahl and Bishop Neumann wrote in 1824.",
  },
  6: {
    title: "Eivindvik as an ancient assembly site",
    description:
      "What the sources say about Eivindvik as the old site of the Gulating, with the records of Dahl and Furnæs, troubled times and the most important assembly.",
  },
  7: {
    title: "Gulen church",
    searchTitle: "Eivindvik church (Gulen church)",
    description:
      "The story of Eivindvik church, also called Gulen church: the old church, the church of 1863, its furnishings, bells, altarpiece and new organ.",
    summary: {
      title: "The church in brief",
      text: "Eivindvik church, also called Gulen church, is a long church in Eivindvik in Gulen. It was consecrated on 13 December 1863 and stands on the same site as the old church. The master builder was Ole Syslak from Lindås. A church in Eivindvik is mentioned in writing as early as 1327. Inside the church is the stone font that legend links to St Olav, and the Olav cross stands by the churchyard gate. Below you can read the whole story as Magnor Midtun wrote it.",
      links: [
        { href: "/en/kapittel/doeypefonten", label: "The baptismal font in the church" },
        { href: "/en/kapittel/steinkrossane", label: "The stone crosses in Eivindvik" },
        { href: "/en/kapittel/prost-dahl", label: "Dean Dahl" },
      ],
    },
  },
  8: {
    title: "Dean Niels Griis Alstrup Dahl",
    description:
      "Dean Niels Griis Alstrup Dahl as farmer, educator and creator of value, and all he did for health, land consolidation and popular education in Eivindvik.",
  },
  9: {
    title: "Eivindvik as a postal station",
    description:
      "Eivindvik as a postal station, from the post office at Fonnevika in 1808 to the office at Haugane and later postmasters, based on postal museum sources.",
  },
  10: {
    title: "The steamship stop",
    searchTitle: "The steamship stop in Eivindvik",
    description:
      "Eivindvik as a stop for the steamships, with busy traffic at the quays, new routes and the trial run of the express boat Fjordprins in 1987.",
  },
  11: {
    title: "Royal visits",
    searchTitle: "Royal visits to Eivindvik",
    description:
      "Kings who have visited Eivindvik, from Christian V, who dined here in 1685, to King Haakon VII, who came ashore at the Sandal quay in 1936.",
  },
  12: {
    title: "Other visitors",
    searchTitle: "Famous visitors to Eivindvik",
    description:
      "Famous guests in Eivindvik: Henrik Wergeland, Ivar Aasen, P. Chr. Asbjørnsen, the Shetland voyagers, Berge Viking, the ship Sørlandet and Ragnar Thorseth.",
  },
  13: {
    title: "Change of name – from Evenvik to Gulen",
    description:
      "How the parish of Evenvik became Gulen by royal decree on 17 May 1890, and the debates about the name that came before the decision.",
  },
  14: {
    title: "Other events",
    searchTitle: "Events in Eivindvik in the 20th century",
    description:
      "The youth hall of 1933, choir festivals, Gulating gatherings, electricity, the Neverdal landslide and the 1966 road celebration in Eivindvik.",
  },
  15: {
    title: "Life in the village",
    searchTitle: "Life in Eivindvik in the old days",
    description:
      "Everyday life and celebrations in Eivindvik: clubs and societies, summer farms, seasonal work, grain and flour, new tools, farm life and childhood.",
  },
  16: {
    title: "Memories from the war 1940–45",
    searchTitle: "Eivindvik during the war, 1940–45",
    description:
      "Magnor Midtun's memories of the war years 1940 to 1945 in Eivindvik, with German raids, boats in the bay and air battles over the mountains.",
  },
  17: {
    title: "Old customs",
    searchTitle: "Old customs in Eivindvik",
    description:
      "Old customs in Eivindvik: invitation circles, funerals, weddings, births and christenings, confirmation and other traditions fading from memory.",
  },
  18: {
    title: "Christmas in the old days",
    searchTitle: "Christmas in Eivindvik in the old days",
    description:
      "How Christmas was celebrated in Eivindvik in the old days, with brewing and baking, church on Christmas morning and evenings by the hearth, told in verse.",
  },
  19: {
    title: "Trade and industry",
    searchTitle: "Trade and industry in Eivindvik",
    description:
      "Trade and industry in Eivindvik: farming, the general store and posting station at Fonnevika, a margarine factory, a dye works, P.R. Sandal and the dairy.",
  },
  20: {
    title: "Miscellany",
    searchTitle: "Miscellany from Eivindvik",
    description:
      "Miscellany from Eivindvik, including the holly tree by the old town hall, probably the largest in Scandinavia, and the spruces planted around 1870.",
  },
  21: {
    title: "Remembering the Gulating",
    searchTitle: "The Gulating memorial and Millennium Site at Flolid",
    description:
      "A hundred years of debate on how to commemorate the Gulating, until the Millennium Site at Flolid opened in 2005 with sculptures by Bård Breivik.",
  },
  22: {
    title: "Reflections",
    searchTitle: "Reflections on Eivindvik",
    description:
      "Magnor Midtun's thoughts on Eivindvik as a gathering place: the village sheltered by islands and hills, the sacrificial grove, the sanctuaries and the Gulating.",
  },
  23: { title: "Prologues" },
  24: { title: "Verses" },
  25: { title: "Holy days" },
  26: { title: "Memorial tributes" },
  27: { title: "Banks" },
};

const temaer = translateTemaer(temaText, kapittelText, writtenWorksLink);

const kapitler = flattenKapitler(temaer);

const readableKapitler = kapitler.filter((kapittel) => !kapittel.movedTo);

const hero = {
  title: "Eivindvik",
  subtitle: "– where the crosses stand",
  lead: "A journey through the history, landscape and people that have shaped Eivindvik, for those who live here and for those who come to visit.",
  image: { ...nnContent.hero.image, alt: "Eivindvik seen from the sea, with the church, boats and the mountains behind" },
};

const diktTemaText: Record<string, DiktTemaText> = {
  jul: {
    title: "Norwegian Christmas poems in English",
    description:
      "Norwegian Christmas poems by Magnor Midtun in English translation: Advent, Christmas Eve, the Christmas tree and New Year in a west coast village.",
    text: "Here are the poems Magnor Midtun wrote for Advent, Christmas and New Year. Some of them can be sung to well-known tunes, and the tune is then named beside the poem.",
    linkLabel: "Read about Christmas in the old days in Eivindvik",
  },
  "paaske-og-pinse": {
    title: "Norwegian poems for Easter and Whitsun",
    description:
      "Poems for Easter and Whitsun by Magnor Midtun, translated from Nynorsk: a quiet Easter evening, Easter morning and the first Whitsun in Jerusalem.",
    text: "Three poems for Easter and Whitsun. “Easter” can be sung to the tune “Namnet Jesus”.",
    linkLabel: "Read about old customs in Eivindvik",
  },
  aarstidene: {
    title: "Poems about the seasons in Norway",
    description:
      "Norwegian poems about spring, summer, autumn and winter by Magnor Midtun, from ski trips and bird tables to spring sun and falling leaves.",
    text: "The weather, the birds and the light over the mountains return in many of Magnor Midtun's verses. Here are the ones about the seasons.",
    linkLabel: "Read about life in the village",
  },
  eivindvik: {
    title: "Poems about Eivindvik and the Gulating",
    description:
      "Poems and prologues about Eivindvik by Magnor Midtun: the church, Fonnevik, Løypingsåsen, the parsonage, the stone font and the ancient Gulating.",
    text: "Magnor Midtun often wrote about his home village. Here are the poems about the places and the history of Eivindvik.",
    linkLabel: "Read the history of Eivindvik",
  },
  "jubileum-og-fest": {
    title: "Prologues for anniversaries and celebrations",
    description:
      "Prologues and festive poems by Magnor Midtun, translated from Nynorsk, for centenaries, a golden confirmation, a bazaar, openings and other events.",
    text: "Magnor Midtun read prologues at festivals and celebrations. Here are the prologues and festive poems he wrote for anniversaries, openings and gatherings.",
    linkLabel: "Read more about Magnor Midtun",
  },
};

const diktTemaer = translateDiktTemaer("en", diktTemaText, {
  adventsrim: "Advent verse",
  juledikt: "Christmas poem",
  nyttårsrim: "New Year verse",
  påskedikt: "Easter poem",
  pinsedikt: "Whitsun poem",
  vinterdikt: "winter poem",
  vårdikt: "spring poem",
  sommardikt: "summer poem",
  haustdikt: "autumn poem",
  "dikt om Eivindvik": "poem about Eivindvik",
  "dikt om Gulatinget": "poem about the Gulating",
  "dikt til jubileum": "anniversary poem",
  "dikt til innviing": "poem for an opening",
  prolog: "prologue",
  "prolog om Gulatinget": "prologue about the Gulating",
  "prolog om kyrkjejubileet": "prologue on the church anniversary",
  "prolog til jubileum": "anniversary prologue",
  "prolog til basar": "bazaar prologue",
  "prolog til overlevering": "handover prologue",
  "prolog til slektsstemne": "family reunion prologue",
});

const omOssSections: TextSection[] = [
  {
    title: "Who he was",
    paragraphs: [
      `${author} lived in Eivindvik in Gulen. He knew the place, its people and its landscape well, and was one of the many who kept the past alive by telling others about it.`,
      "From 1968 to 1990 he was the manager of Gulen Sparebank. He also sat on the municipal council and its executive committee for eight years, and in 2002 he was awarded the King's Medal of Merit in silver.",
      "He served on the Gulen parish council and took part in much of what happened in the village. He guided visitors around the church and the stone crosses, read prologues at festivals and celebrations, and was present when the King and Queen visited Eivindvik. He also loved the outdoors and went hunting in the hills around his home.",
    ],
  },
  {
    title: "His work",
    paragraphs: [
      "Many people encouraged him to write down what he had heard and learned about Eivindvik. The result was a collection of 27 chapters on the name and the stone crosses, the Gulating and the church, royal visits, the war years, old customs, trade and everyday life. He made a point of including only what he could support with sources, and where written sources were lacking, he relied on what people in the village told him.",
      "He also helped make history himself. He took part in the work to raise a memorial to the Gulating, and he helped raise the memorial stone to Dean Niels Griis Alstrup Dahl at the parsonage, which he had the honour of unveiling in 2002, 150 years after Dahl's death.",
      "Many of the prologues and verses he wrote for celebrations and festivals are included in the collection, and they give a warm picture of his love for his home village.",
    ],
  },
  {
    title: "About this site",
    paragraphs: [
      "This site was made by Magnor's grandson Eirik Midtun, in memory of the work he did. The text and pictures come from the website he built himself and last updated in 2010. Here the material has been brought together again, so that the story of Eivindvik can be read by new generations.",
      "The original texts are written in Nynorsk. The English version is a translation of the original, and the Nynorsk text remains the authoritative source.",
    ],
  },
];

export const enContent: SiteContent = {
  homeTitle: "Eivindvik in Gulen – history of the village",
  siteDescription:
    "Local history archive about Eivindvik and Gulen: the Gulating, the stone crosses, Gulen church, royal visits and village memories, by Magnor Midtun.",
  temaer,
  kapitler,
  readableKapitler,
  readLink: { href: `/en/kapittel/${kapitler[0].slug}`, label: "Read the history" },
  navLinks: [
    { href: "/en", label: "Home" },
    { href: "/en/kapittel", label: "Chapters" },
    writtenWorksLink,
    { href: "/en/kart", label: "Map" },
    { href: "/en/om-oss", label: "About" },
  ],
  hero,
  omEivindvik: {
    eyebrow: "About the village",
    title: "Eivindvik in Gulen",
    text: "Eivindvik is a village on the Gulafjord in western Norway, just south of the Sognefjord, and the administrative centre of the municipality of Gulen in Vestland. Here you will find Eivindvik church from 1863, two old stone crosses and St Olav's spring, and tradition links the place to the ancient Gulating. Magnor Midtun wrote down the history of the village, and here you can read everything he collected.",
    links: [
      { href: "/en/kapittel/gulen-kyrkje", label: "Eivindvik church (Gulen church)" },
      { href: "/en/kapittel/steinkrossane", label: "The stone crosses in Eivindvik" },
      { href: "/en/kapittel/tingstad", label: "Eivindvik as an ancient assembly site" },
      { href: "/en/kapittel/namnet", label: "Where the name Eivindvik comes from" },
      { href: "/en/dikt-og-tekstar/tema/eivindvik", label: "Poems about Eivindvik" },
    ],
    image: { ...nnContent.omEivindvik.image, alt: "Eivindvik seen from the island of Fonnøya in 1938" },
    caption: "Eivindvik seen from Fonnøya in 1938. Photo: Unknown.",
  },
  tusenaarsstad: {
    eyebrow: "The Gulating Millennium Site",
    title: "A memorial a hundred years in the making",
    text: "For more than a hundred years people debated how the Gulating should be commemorated. In 1999 the Gulating was chosen as the millennium site for Sogn og Fjordane, and on 27 August 2005 the Millennium Site opened at Flolid, with stone pillars and sculptures by Bård Breivik. Around 2,000 people came to the opening, and Magnor Midtun read a prologue.",
    verse: [
      "On the green banks of the Gulating,",
      "sheltered by islands and rounded hills,",
      "a democracy was built",
      "of such great worth",
      "that learned people now say",
      "here stood the cradle of Norwegian self-rule.",
    ],
    verseSource: "From the prologue for the opening of the Millennium Site, 2005 (translated from Nynorsk)",
    link: { href: "/en/kapittel/gulatingminne", label: "Read the full story of the Gulating memorial" },
    image: {
      ...nnContent.tusenaarsstad.image,
      alt: "Church service at the Gulating Millennium Site, with a choir and audience in front of the tall stone pillars",
    },
    caption: "Church service at the Gulating Millennium Site the day after the opening in 2005.",
  },
  korsIntro: {
    eyebrow: "Symbols in the landscape",
    title: "The two crosses",
    text: "The stone crosses are the best-known historic monuments in Eivindvik. One stands by the churchyard gate, the other at Krossteigen, near the old holy spring. They are often called the Celtic and the Anglian cross, and their shapes point to contact with the British Isles.\n\nWritten sources mention two crosses here as early as 1626, but we do not know for certain who raised them or how old they are. Tradition links them to the coming of Christianity and to gatherings around the church and the assembly.",
    link: { href: "/en/kapittel/steinkrossane", label: "Read more about the crosses" },
  },
  kors: [
    {
      title: "The Olav cross",
      text: "The Celtic cross stands outside the churchyard gate. Legend says that St Olav had it raised.",
      image: { ...nnContent.kors[0].image, alt: "The Celtic stone cross, the Olav cross, outside the churchyard gate" },
    },
    {
      title: "The cross at Krossteigen",
      text: "The Anglian cross has a small Latin cross carved between its arms.",
      image: { ...nnContent.kors[1].image, alt: "The Anglian stone cross at Krossteigen" },
    },
  ],
  utforsk: {
    eyebrow: `${kapitler.length} chapters`,
    title: "Explore the history of Eivindvik",
    text: `Here you will find ${kapitler.length} chapters about the people, places, livelihoods and life in Eivindvik, then and now. You can read them in order or pick whatever interests you.`,
    link: { href: "/en/kapittel", label: `See all ${kapitler.length} chapters` },
  },
  authorIntro: {
    eyebrow: "About the author",
    text: `${author} wrote and collected the local history in Eivindvik før og no ("Eivindvik then and now"). The work is built on written sources, local knowledge and a deep interest in the history, landscape and people of Eivindvik.`,
    link: { href: "/en/om-oss", label: `Read more about ${author}` },
    image: { ...nnContent.authorIntro.image, alt: "Magnor Midtun reading a prologue at a lectern in front of an audience" },
    caption: "Magnor Midtun reads a prologue at the Gulating seminar. Photo: Unknown.",
  },
  kartPage: {
    heroImage: hero.image,
    eyebrow: "Map",
    title: "Eivindvik on the map",
    description:
      "A hand-drawn map from 1771 of the old parish of Evenvig, showing Eivindvik, the farms and the routes around the fjord in Gulen.",
    text: "The map from 1771 shows the old parish of Evenvig as it was drawn more than 250 years ago – with the fjord, the farms and the routes that tied the village together.",
    image: { ...nnContent.kartPage.image, alt: "Hand-drawn map from 1771 of the old parish of Evenvig" },
    caption: "Detail of a hand-drawn map of the area around Eivindvik.",
    source: "Source: Map from 1771 (detail).",
    link: { href: "/en/kapittel/namnet", label: "Read about the name Eivindvik" },
  },
  writtenWorksPage: {
    heroImage: hero.image,
    eyebrow: "Poems and texts",
    title: "Poems and texts by Magnor Midtun",
    description:
      "Poems, prologues, festival verses, memorial tributes and bank texts written by Magnor Midtun about life and history in Eivindvik and Gulen.",
    text: "A collection of poems and texts by Magnor Midtun.",
  },
  diktTemaer,
  omOssPage: {
    heroImage: hero.image,
    eyebrow: "About",
    title: author,
    description: `${author} wrote and collected the local history of Eivindvik and Gulen. The site was made by his grandson, Eirik Midtun, in memory of his work.`,
    text: "The man who wrote down legends, events and memories from Eivindvik, so that the history would not be lost.",
    image: { ...nnContent.omOssPage.image, alt: "Magnor Midtun in front of the memorial in Gular" },
    caption: `${author} in front of the memorial in Gular raised by telephone workers from Gulen. Photo: Ottar Midtun.`,
    sections: omOssSections,
    originalSiteLink: { href: nnContent.omOssPage.originalSiteLink.href, label: "See the original website (in Nynorsk)" },
  },
};
