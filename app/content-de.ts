import { author, flattenKapitler, nnContent, type NavLink, type SiteContent, type TextSection } from "./content";
import {
  type DiktTemaText,
  type KapittelText,
  type TemaText,
  translateDiktTemaer,
  translateTemaer,
} from "./translate-content";

// German editorial content. Chapter numbers, slugs and images come from the
// Nynorsk content, so only the words are kept here.

const writtenWorksLink: NavLink = { href: "/de/dikt-og-tekstar", label: "Gedichte und Texte" };

const temaText: Record<string, TemaText> = {
  "stad-og-tru": {
    title: "Ort und Glaube",
    description: "Von den alten Steinkreuzen bis zu Eivindvik als Thingstätte und Kirchort.",
    imageAlt: "Luftaufnahme der Kirche von Gulen in Eivindvik aus dem Jahr 1962",
  },
  "folk-og-ferdsel": {
    title: "Menschen und Reisen",
    description: "Die Menschen, die ins Dorf kamen, und die Orte, die es mit der Welt verbanden.",
    imageAlt: "Das Königsschiff liegt im Prestesundet in Eivindvik vor Anker, während die Menschen an Land warten",
  },
  "liv-og-tradisjon": {
    title: "Leben und Tradition",
    description: "Geschichten von Arbeit, Krieg, Bräuchen, Festtagen und dem Leben im Dorf.",
    imageAlt: "Die ersten Mitglieder des Jugendvereins Vårbrud, vermutlich 1899 aufgenommen",
  },
  "ord-og-minne": {
    title: "Worte und Erinnerungen",
    description: "Prologe, Reime, Gedanken und Nachrufe bewahren die Stimmen des Ortes.",
    imageAlt: "Gottesdienst an der Jahrtausendstätte Gulathing am Tag nach der Eröffnung 2005",
  },
};

const kapittelText: Record<number, KapittelText> = {
  1: {
    title: "Einleitung",
    searchTitle: "Einleitung – Heimatgeschichte aus Eivindvik",
    description:
      "Magnor Midtun erzählt, warum er Sagen, Traditionen und Ereignisse aus Eivindvik aufschrieb, mit alten Bildern vom Dorf und von Midtunvågen.",
  },
  2: {
    title: "Der Name",
    searchTitle: "Der Name Eivindvik – Herkunft und Schreibweisen",
    description:
      "Woher kommt der Name Eivindvik? Über Schreibweisen von Øyuindarviik bis Evenvik und Deutungen wie die Bucht im Schutz der Inseln.",
  },
  3: {
    title: "Die Steinkreuze",
    searchTitle: "Die Steinkreuze in Eivindvik",
    description:
      "Die zwei Steinkreuze in Eivindvik, das Olavskreuz an der Friedhofspforte und das Kreuz in Krossteigen, und die Sagen um Olav den Heiligen.",
  },
  4: {
    title: "Der Taufstein in der Kirche",
    searchTitle: "Der Taufstein in der Kirche von Gulen",
    description:
      "Die Sage vom Taufstein, den Olav der Heilige aus Stein hauen ließ, nachdem man dem Bischof die Taufschale aus den Händen getreten hatte.",
  },
  5: {
    title: "Die Olavsquelle in Krossteigen",
    searchTitle: "Die Olavsquelle in Eivindvik",
    description:
      "Die heilige Quelle unter dem Kreuz in Krossteigen, der Opferhain im Moor des Pfarrhofs und was Propst Dahl und Bischof Neumann 1824 schrieben.",
  },
  6: {
    title: "Eivindvik als alte Thingstätte",
    description:
      "Was die Quellen über Eivindvik als alten Ort des Gulathings sagen, mit den Aufzeichnungen von Dahl und Furnæs und dem wichtigsten Thing.",
  },
  7: {
    title: "Die Kirche von Gulen",
    searchTitle: "Die Kirche von Eivindvik (Gulen kyrkje)",
    description:
      "Die Geschichte der Kirche von Eivindvik, auch Kirche von Gulen genannt: die alte Kirche, der Bau von 1863, Glocken, Altarbild und Orgel.",
    summary: {
      title: "Die Kirche in Kürze",
      text: "Die Kirche von Eivindvik, auch Kirche von Gulen (Gulen kyrkje) genannt, ist eine Langkirche in Eivindvik in der Gemeinde Gulen. Sie wurde am 13. Dezember 1863 geweiht und steht auf demselben Platz wie die alte Kirche. Baumeister war Ole Syslak aus Lindås. Eine Kirche in Eivindvik wird schon 1327 schriftlich erwähnt. In der Kirche steht der aus Stein gehauene Taufstein, den die Sage mit Olav dem Heiligen verbindet, und an der Friedhofspforte steht das Olavskreuz. Darunter lesen Sie die ganze Geschichte, wie Magnor Midtun sie aufgeschrieben hat.",
      links: [
        { href: "/de/kapittel/doeypefonten", label: "Der Taufstein in der Kirche" },
        { href: "/de/kapittel/steinkrossane", label: "Die Steinkreuze in Eivindvik" },
        { href: "/de/kapittel/prost-dahl", label: "Propst Dahl" },
      ],
    },
  },
  8: {
    title: "Propst Niels Griis Alstrup Dahl",
    description:
      "Propst Niels Griis Alstrup Dahl als Landwirt, Schulmann und Schöpfer von Werten, und was er für Gesundheit, Flurbereinigung und Volksbildung in Eivindvik tat.",
  },
  9: {
    title: "Eivindvik als Poststation",
    description:
      "Eivindvik als Poststation, von der Poststelle in Fonnevika 1808 bis zum Postamt auf Haugane und den späteren Posthaltern, nach Quellen des Postmuseums.",
  },
  10: {
    title: "Die Anlegestelle der Dampfschiffe",
    searchTitle: "Die Dampfschiff-Anlegestelle in Eivindvik",
    description:
      "Eivindvik als Anlegestelle der Dampfschiffe, mit regem Verkehr an den Kais, neuen Linien und der Probefahrt des Schnellboots Fjordprins 1987.",
  },
  11: {
    title: "Königsbesuche",
    searchTitle: "Königsbesuche in Eivindvik",
    description:
      "Könige, die Eivindvik besuchten, von Christian V., der hier 1685 zu Mittag aß, bis zu König Håkon VII., der 1936 am Sandalskai an Land ging.",
  },
  12: {
    title: "Weitere Besuche",
    searchTitle: "Berühmte Gäste in Eivindvik",
    description:
      "Berühmte Gäste in Eivindvik: Henrik Wergeland, Ivar Aasen, P. Chr. Asbjørnsen, die Shetlandfahrer, Berge Viking, das Schulschiff Sørlandet und Ragnar Thorseth.",
  },
  13: {
    title: "Namensänderung – von Evenvik zu Gulen",
    description:
      "Wie der Pfarrbezirk Evenvik durch königlichen Erlass vom 17. Mai 1890 zu Gulen wurde, und die Diskussionen um den Namen vor der Entscheidung.",
  },
  14: {
    title: "Weitere Ereignisse",
    searchTitle: "Ereignisse in Eivindvik im 20. Jahrhundert",
    description:
      "Das Jugendhaus von 1933, Sängerfeste, Gulathing-Treffen, der elektrische Strom, der Erdrutsch in Neverdal und das Straßenfest von 1966.",
  },
  15: {
    title: "Das Leben im Dorf",
    searchTitle: "Das Leben in Eivindvik in alter Zeit",
    description:
      "Alltag und Feste in Eivindvik: Vereine, Almen, Sommerarbeit, Korn und Mehl, neue Geräte, das Leben auf den Höfen und wie es den Kindern ging.",
  },
  16: {
    title: "Erinnerungen an den Krieg 1940–45",
    searchTitle: "Eivindvik im Krieg 1940–45",
    description:
      "Magnor Midtuns Erinnerungen an die Kriegsjahre 1940 bis 1945 in Eivindvik, mit deutschen Razzien, Booten in der Bucht und Luftkämpfen über den Bergen.",
  },
  17: {
    title: "Alte Bräuche",
    searchTitle: "Alte Bräuche in Eivindvik",
    description:
      "Alte Bräuche in Eivindvik: Einladungskreise, Begräbnisse, Hochzeiten, Geburten und Taufen, Konfirmation und andere Traditionen, die in Vergessenheit geraten.",
  },
  18: {
    title: "Weihnachten in alter Zeit",
    searchTitle: "Weihnachten in alter Zeit in Eivindvik",
    description:
      "Wie man in Eivindvik früher Weihnachten feierte: Brauen und Backen, der Kirchgang am Weihnachtsmorgen und Abende am Kamin, in Versen erzählt.",
  },
  19: {
    title: "Handel und Gewerbe",
    searchTitle: "Handel und Gewerbe in Eivindvik",
    description:
      "Handel und Gewerbe in Eivindvik: Landwirtschaft, Dorfladen und Skyss-Station in Fonnevika, Margarinefabrik, Färberei, P.R. Sandal und die Molkerei.",
  },
  20: {
    title: "Verschiedenes",
    searchTitle: "Verschiedenes aus Eivindvik",
    description:
      "Verschiedenes aus Eivindvik, darunter die Stechpalme am alten Gemeindehaus, vermutlich die größte in Skandinavien, und die Fichten von etwa 1870.",
  },
  21: {
    title: "Das Gedenken an das Gulathing",
    searchTitle: "Das Gulathing-Denkmal und die Jahrtausendstätte",
    description:
      "Hundert Jahre Diskussion über ein Denkmal für das Gulathing, bis 2005 die Jahrtausendstätte in Flolid mit Skulpturen von Bård Breivik eröffnet wurde.",
  },
  22: {
    title: "Gedanken",
    searchTitle: "Gedanken über Eivindvik",
    description:
      "Magnor Midtuns Gedanken über Eivindvik als Versammlungsort: das Dorf im Schutz von Inseln und Hügeln, der Opferhain und das alte Gulathing.",
  },
  23: { title: "Prologe" },
  24: { title: "Reime" },
  25: { title: "Festtage" },
  26: { title: "Nachrufe" },
  27: { title: "Banken" },
};

const temaer = translateTemaer(temaText, kapittelText, writtenWorksLink);

const kapitler = flattenKapitler(temaer);

const readableKapitler = kapitler.filter((kapittel) => !kapittel.movedTo);

const hero = {
  title: "Eivindvik",
  subtitle: "– wo die Kreuze stehen",
  lead: "Eine Reise durch die Geschichte, die Landschaft und zu den Menschen, die Eivindvik geprägt haben – für alle, die hier leben, und für alle, die zu Besuch kommen.",
  image: { ...nnContent.hero.image, alt: "Eivindvik vom Meer aus gesehen, mit der Kirche, Booten und den Bergen dahinter" },
};

const diktTemaText: Record<string, DiktTemaText> = {
  jul: {
    title: "Norwegische Weihnachtsgedichte auf Deutsch",
    description:
      "Norwegische Weihnachtsgedichte von Magnor Midtun in deutscher Übersetzung: Advent, Heiligabend, Weihnachtsbaum und Neujahr in einem Dorf am Fjord.",
    text: "Hier finden Sie die Gedichte, die Magnor Midtun zu Advent, Weihnachten und Neujahr schrieb. Einige werden zu bekannten Melodien gesungen, die dann beim Gedicht angegeben sind.",
    linkLabel: "Weihnachten in alter Zeit in Eivindvik",
  },
  "paaske-og-pinse": {
    title: "Norwegische Gedichte zu Ostern und Pfingsten",
    description:
      "Gedichte zu Ostern und Pfingsten von Magnor Midtun, übersetzt aus dem Nynorsk: ein stiller Osterabend, der Ostermorgen und das erste Pfingstfest.",
    text: "Drei Gedichte zu Ostern und Pfingsten. Eines der Ostergedichte lässt sich zur Melodie „Namnet Jesus“ singen.",
    linkLabel: "Alte Bräuche in Eivindvik",
  },
  aarstidene: {
    title: "Gedichte über die Jahreszeiten in Norwegen",
    description:
      "Norwegische Gedichte über Frühling, Sommer, Herbst und Winter von Magnor Midtun, von Skitour und Futterbrett bis zu Frühlingssonne und Laubfall.",
    text: "Das Wetter, die Vögel und das Licht über den Bergen kehren in vielen Gedichten von Magnor Midtun wieder. Hier sind diejenigen über die Jahreszeiten.",
    linkLabel: "Das Leben im Dorf",
  },
  eivindvik: {
    title: "Gedichte über Eivindvik und das Gulathing",
    description:
      "Gedichte und Prologe über Eivindvik von Magnor Midtun: die Kirche, Fonnevik, Løypingsåsen, der Pfarrhof, der Taufstein und das alte Gulathing.",
    text: "Magnor Midtun schrieb oft über sein Heimatdorf. Hier sind die Gedichte über die Orte und die Geschichte von Eivindvik.",
    linkLabel: "Die Geschichte von Eivindvik lesen",
  },
  "jubileum-og-fest": {
    title: "Prologe zu Jubiläen und Festen",
    description:
      "Prologe und Festgedichte von Magnor Midtun, übersetzt aus dem Nynorsk, zu Hundertjahrfeiern, goldener Konfirmation, Basar und Eröffnungen.",
    text: "Magnor Midtun trug bei Festtagen und Feiern Prologe vor. Hier sind die Prologe und Festgedichte, die er zu Jubiläen, Eröffnungen und Treffen schrieb.",
    linkLabel: "Mehr über Magnor Midtun",
  },
};

const diktTemaer = translateDiktTemaer("de", diktTemaText, {
  adventsrim: "Adventsgedicht",
  juledikt: "Weihnachtsgedicht",
  nyttårsrim: "Neujahrsgedicht",
  påskedikt: "Ostergedicht",
  pinsedikt: "Pfingstgedicht",
  vinterdikt: "Wintergedicht",
  vårdikt: "Frühlingsgedicht",
  sommardikt: "Sommergedicht",
  haustdikt: "Herbstgedicht",
  "dikt om Eivindvik": "Gedicht über Eivindvik",
  "dikt om Gulatinget": "Gedicht über das Gulathing",
  "dikt til jubileum": "Jubiläumsgedicht",
  "dikt til innviing": "Gedicht zur Einweihung",
  prolog: "Prolog",
  "prolog om Gulatinget": "Prolog über das Gulathing",
  "prolog om kyrkjejubileet": "Prolog zum Kirchenjubiläum",
  "prolog til jubileum": "Prolog zum Jubiläum",
  "prolog til basar": "Prolog zum Basar",
  "prolog til overlevering": "Prolog zur Übergabe",
  "prolog til slektsstemne": "Prolog zum Familientreffen",
});

const omOssSections: TextSection[] = [
  {
    title: "Wer er war",
    paragraphs: [
      `${author} lebte in Eivindvik in der Gemeinde Gulen. Er kannte den Ort, die Menschen und die Landschaft gut und war einer der vielen, die die Vergangenheit lebendig hielten, indem sie von ihr erzählten.`,
      "Von 1968 bis 1990 war er Bankdirektor der Gulen Sparebank. Außerdem saß er acht Jahre im Gemeinderat und im Gemeindevorstand, und 2002 wurde ihm die Verdienstmedaille des Königs in Silber verliehen.",
      "Er war Mitglied des Kirchenrats von Gulen und nahm an vielem teil, was im Dorf geschah. Er führte Gäste durch die Kirche und zu den Steinkreuzen, trug bei Festtagen und Feiern Prologe vor und durfte dabei sein, als das Königspaar Eivindvik besuchte. Daneben liebte er die Natur und ging in den heimischen Hängen auf die Jagd.",
    ],
  },
  {
    title: "Seine Arbeit",
    paragraphs: [
      "Viele ermunterten ihn, aufzuschreiben, was er über Eivindvik gehört und erfahren hatte. Daraus entstand eine Sammlung von 27 Kapiteln über den Namen und die Steinkreuze, das Gulathing und die Kirche, Königsbesuche, die Kriegsjahre, alte Bräuche, Handel und Gewerbe und den Alltag. Er legte Wert darauf, nur aufzunehmen, was er mit Quellen belegen konnte, und wo schriftliche Quellen fehlten, stützte er sich auf mündliche Auskünfte von Menschen aus dem Dorf.",
      "Er schrieb auch selbst Geschichte mit. Er wirkte daran mit, dass ein Denkmal für das Gulathing errichtet wurde, und half, den Gedenkstein für Propst Niels Griis Alstrup Dahl am Pfarrhof aufzustellen. Ihn durfte er 2002 enthüllen, 150 Jahre nach Dahls Tod.",
      "Viele der Prologe und Reime, die er für Feste und Feiertage schrieb, sind in die Sammlung aufgenommen und zeichnen ein warmes Bild seiner Liebe zum Heimatdorf.",
    ],
  },
  {
    title: "Über diese Seite",
    paragraphs: [
      "Diese Seite hat Magnors Enkelkind Eirik Midtun zum Gedenken an seine Arbeit erstellt. Texte und Bilder stammen von der Website, die er selbst aufgebaut und zuletzt 2010 aktualisiert hat. Hier ist das Material neu zusammengestellt, damit die Geschichte von Eivindvik auch von neuen Generationen gelesen werden kann.",
      "Die Originaltexte sind auf Nynorsk geschrieben, einer der beiden norwegischen Schriftsprachen. Die deutsche Fassung ist eine Übersetzung; maßgeblich bleibt der Nynorsk-Text.",
    ],
  },
];

export const deContent: SiteContent = {
  homeTitle: "Eivindvik in Gulen – Geschichte des Dorfes",
  siteDescription:
    "Heimatgeschichtliches Archiv über Eivindvik und Gulen in Westnorwegen: Gulathing, Steinkreuze, Kirche, Königsbesuche und Erinnerungen von Magnor Midtun.",
  temaer,
  kapitler,
  readableKapitler,
  readLink: { href: `/de/kapittel/${kapitler[0].slug}`, label: "Geschichte lesen" },
  navLinks: [
    { href: "/de", label: "Startseite" },
    { href: "/de/kapittel", label: "Kapitel" },
    writtenWorksLink,
    { href: "/de/kart", label: "Karte" },
    { href: "/de/om-oss", label: "Über uns" },
  ],
  hero,
  omEivindvik: {
    eyebrow: "Über das Dorf",
    title: "Eivindvik in Gulen",
    text: "Eivindvik ist ein Dorf am Gulafjord in Westnorwegen, gleich südlich des Sognefjords, und Verwaltungssitz der Gemeinde Gulen in der Provinz Vestland. Hier stehen die Kirche von Eivindvik aus dem Jahr 1863 und zwei alte Steinkreuze, hier liegt die Olavsquelle, und die Überlieferung verbindet den Ort mit dem alten Gulathing. Magnor Midtun schrieb die Geschichte des Dorfes auf, und hier können Sie alles lesen, was er gesammelt hat.",
    links: [
      { href: "/de/kapittel/gulen-kyrkje", label: "Die Kirche von Eivindvik (Gulen kyrkje)" },
      { href: "/de/kapittel/steinkrossane", label: "Die Steinkreuze in Eivindvik" },
      { href: "/de/kapittel/tingstad", label: "Eivindvik als alte Thingstätte" },
      { href: "/de/kapittel/namnet", label: "Woher der Name Eivindvik kommt" },
      { href: "/de/dikt-og-tekstar/tema/eivindvik", label: "Gedichte über Eivindvik" },
    ],
    image: { ...nnContent.omEivindvik.image, alt: "Eivindvik von der Insel Fonnøya aus gesehen, 1938" },
    caption: "Eivindvik von Fonnøya aus gesehen, 1938. Foto: unbekannt.",
  },
  tusenaarsstad: {
    eyebrow: "Die Jahrtausendstätte Gulathing",
    title: "Ein Denkmal nach hundert Jahren",
    text: "Mehr als hundert Jahre lang diskutierte man, wie an das Gulathing erinnert werden sollte. 1999 wurde das Gulathing zur Jahrtausendstätte von Sogn og Fjordane gewählt, und am 27. August 2005 wurde die Jahrtausendstätte in Flolid eröffnet, mit Steinsäulen und Skulpturen von Bård Breivik. Rund 2.000 Menschen kamen zur Eröffnung, und Magnor Midtun trug einen Prolog vor.",
    verse: [
      "Auf den Wiesen des Gulathings,",
      "im Schutz von Inseln und runden Kuppen,",
      "wurde eine Demokratie errichtet",
      "von so großem Wert,",
      "dass gelehrte Leute heute sagen,",
      "hier habe die Wiege der norwegischen Volksherrschaft gestanden.",
    ],
    verseSource: "Aus dem Prolog zur Eröffnung der Jahrtausendstätte, 2005 (aus dem Nynorsk übersetzt)",
    link: { href: "/de/kapittel/gulatingminne", label: "Die ganze Geschichte des Gulathing-Denkmals lesen" },
    image: {
      ...nnContent.tusenaarsstad.image,
      alt: "Gottesdienst an der Jahrtausendstätte Gulathing, mit Chor und Publikum vor den hohen Steinsäulen",
    },
    caption: "Gottesdienst an der Jahrtausendstätte Gulathing am Tag nach der Eröffnung 2005.",
  },
  korsIntro: {
    eyebrow: "Zeichen in der Landschaft",
    title: "Die zwei Kreuze",
    text: "Die Steinkreuze sind die bekanntesten Denkmäler in Eivindvik. Das eine steht an der Friedhofspforte, das andere in Krossteigen, nahe der alten heiligen Quelle. Man nennt sie gern das keltische und das anglische Kreuz, und ihre Formen deuten auf Verbindungen zu den Britischen Inseln hin.\n\nSchriftliche Quellen erwähnen hier schon 1626 zwei Kreuze, aber wir wissen nicht sicher, wer sie errichtet hat oder wie alt sie sind. Die Überlieferung verbindet sie mit dem Übergang zum Christentum und mit Versammlungen bei Kirche und Thing.",
    link: { href: "/de/kapittel/steinkrossane", label: "Mehr über die Kreuze lesen" },
  },
  kors: [
    {
      title: "Das Olavskreuz",
      text: "Das keltische Kreuz steht vor der Friedhofspforte. Der Sage nach ließ Olav der Heilige es errichten.",
      image: { ...nnContent.kors[0].image, alt: "Das keltische Steinkreuz, das Olavskreuz, vor der Friedhofspforte" },
    },
    {
      title: "Das Kreuz in Krossteigen",
      text: "Im anglischen Kreuz ist zwischen den Armen ein kleines lateinisches Kreuz ausgehauen.",
      image: { ...nnContent.kors[1].image, alt: "Das anglische Steinkreuz in Krossteigen" },
    },
  ],
  utforsk: {
    eyebrow: `${kapitler.length} Kapitel`,
    title: "Die Geschichte von Eivindvik entdecken",
    text: `Hier finden Sie ${kapitler.length} Kapitel über Menschen, Orte, Gewerbe und das Leben in Eivindvik, früher und heute. Sie können sie der Reihe nach lesen oder auswählen, was Sie interessiert.`,
    link: { href: "/de/kapittel", label: `Alle ${kapitler.length} Kapitel ansehen` },
  },
  authorIntro: {
    eyebrow: "Über den Verfasser",
    text: `${author} hat die Heimatgeschichte in Eivindvik før og no („Eivindvik früher und heute“) geschrieben und zusammengetragen. Die Arbeit beruht auf Quellen, Ortskenntnis und einem starken Interesse an der Geschichte, der Landschaft und den Menschen von Eivindvik.`,
    link: { href: "/de/om-oss", label: `Mehr über ${author} lesen` },
    image: { ...nnContent.authorIntro.image, alt: "Magnor Midtun trägt an einem Rednerpult vor Publikum einen Prolog vor" },
    caption: "Magnor Midtun trägt beim Gulathing-Seminar einen Prolog vor. Foto: unbekannt.",
  },
  kartPage: {
    heroImage: hero.image,
    eyebrow: "Karte",
    title: "Eivindvik auf der Karte",
    description:
      "Handgezeichnete Karte des alten Pfarrbezirks Evenvig von 1771, mit Eivindvik, den Höfen und den Verkehrswegen rund um den Fjord in Gulen.",
    text: "Die Karte von 1771 zeigt den alten Pfarrbezirk Evenvig, wie er vor mehr als 250 Jahren gezeichnet wurde – mit dem Fjord, den Höfen und den Wegen, die die Gegend verbanden.",
    image: { ...nnContent.kartPage.image, alt: "Handgezeichnete Karte des alten Pfarrbezirks Evenvig von 1771" },
    caption: "Ausschnitt einer handgezeichneten Karte der Gegend um Eivindvik.",
    source: "Quelle: Karte von 1771 (Ausschnitt).",
    link: { href: "/de/kapittel/namnet", label: "Über den Namen Eivindvik lesen" },
  },
  writtenWorksPage: {
    heroImage: hero.image,
    eyebrow: "Gedichte und Texte",
    title: "Gedichte und Texte von Magnor Midtun",
    description:
      "Gedichte, Prologe, Festtagstexte, Nachrufe und Texte zu Bankjubiläen von Magnor Midtun über das Leben und die Geschichte in Eivindvik und Gulen.",
    text: "Eine Sammlung von Gedichten und Texten von Magnor Midtun.",
  },
  diktTemaer,
  omOssPage: {
    heroImage: hero.image,
    eyebrow: "Über uns",
    title: author,
    description: `${author} schrieb und sammelte die Heimatgeschichte von Eivindvik und Gulen. Sein Enkelkind Eirik Midtun hat die Seite zum Gedenken an ihn erstellt.`,
    text: "Der Mann, der Sagen, Ereignisse und Erinnerungen aus Eivindvik aufschrieb, damit die Geschichte nicht verloren geht.",
    image: { ...nnContent.omOssPage.image, alt: "Magnor Midtun vor dem Gedenkstein in Gular" },
    caption: `${author} vor dem Gedenkstein in Gular, errichtet von Telefonarbeitern aus Gulen. Foto: Ottar Midtun.`,
    sections: omOssSections,
    originalSiteLink: { href: nnContent.omOssPage.originalSiteLink.href, label: "Zur ursprünglichen Website (auf Nynorsk)" },
  },
};
