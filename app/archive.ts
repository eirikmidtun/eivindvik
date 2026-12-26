import { readFile } from "node:fs/promises";
import path from "node:path";

const archiveDir = path.join(process.cwd(), "content/archive");

export type ArchiveBlock =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph" | "listItem"; text: string }
  | {
      type: "image";
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    };

export type ArchivePage = {
  slug: string;
  title: string;
  chapterNumber: number | null;
  blocks: ArchiveBlock[];
};

export type KapittelSection = {
  pageSlug: string;
  blockIndex: number;
  id: string;
  title: string;
};

type ManifestEntry = {
  slug: string;
  chapterNumber: number | null;
  file: string;
};

async function readJson<T>(file: string): Promise<T> {
  return JSON.parse(await readFile(path.join(archiveDir, file), "utf8")) as T;
}

// Alternative text for archive images whose own caption is missing or doesn't
// say what the picture shows.
const imageAlts: Record<string, string> = {
  "/archive/kap01/eivindvik-1938-2.jpg": "Eivindvik sett frå Fonnøya i 1938",
  "/archive/kap01/midtunvaag.jpg": "Midtunvågen i Eivindvik rundt 1958",
  "/archive/kap01/kyrkja.jpg": "Området ved kyrkja i Eivindvik i år 2000, sett frå Fonnevika",
  "/archive/kap07/gulen-kyrkje.jpg": "Flyfoto av Gulen kyrkje i Eivindvik frå 1962",
  "/archive/kap07/interioer.jpg": "Gamalt interiør i Gulen kyrkje i Eivindvik, med det gamle orgelet oppe til høgre",
  "/archive/kap07/jubileum.jpg": "Kyrkjejubileum i gamal stil ved Prestekaia i Eivindvik",
  "/archive/kap07/nytt-orgel.jpg": "Det nye orgelet bak i Gulen kyrkje i Eivindvik",
  "/archive/kap07/kyrkja-inne.jpg": "Magnor Midtun viser rundt inne i Gulen kyrkje i Eivindvik",
};

// Section titles the old site wrote as plain paragraphs, by page slug and block index.
const paragraphHeadings: Record<string, number[]> = {
  "kap07--kyrkja": [31, 58, 69],
  "kap08--ngadahl": [25, 97],
  "kap16--krigen": [3, 6, 11, 14, 18, 29, 35, 43, 55, 59],
  "kap20--ymse": [1, 7, 17, 24, 32, 34, 51, 57, 102, 123],
};

// The old pages have soft hyphens inside words ("Eivind\u00advik"), which
// break search and copying.
function removeSoftHyphens(text: string) {
  return text.replaceAll("\u00ad", "");
}

function cleanBlock(block: ArchiveBlock, isHeading: boolean): ArchiveBlock {
  if (block.type === "image") {
    return {
      ...block,
      alt: imageAlts[block.src] ?? removeSoftHyphens(block.alt),
      caption: removeSoftHyphens(block.caption),
    };
  }
  const text = removeSoftHyphens(block.text);
  return isHeading ? { type: "heading", level: 2, text } : { ...block, text };
}

// Returns the chapter's main page and its sub-pages in manifest order.
export async function getKapittelPages(kapittelNumber: number) {
  const manifest = await readJson<{ pages: ManifestEntry[] }>("manifest.json");
  const entries = manifest.pages.filter(
    (page) => page.chapterNumber === kapittelNumber,
  );
  return Promise.all(
    entries.map(async (entry): Promise<ArchivePage> => {
      const page = await readJson<ArchivePage>(entry.file);
      const headings = paragraphHeadings[page.slug] ?? [];
      return {
        ...page,
        blocks: page.blocks.map((block, index) => cleanBlock(block, headings.includes(index))),
      };
    }),
  );
}

// The scraped heading levels follow old font sizes, and some long paragraphs
// were marked as headings. Only short ones are real section titles.
export function isSectionHeading(block: ArchiveBlock) {
  return block.type === "heading" && block.text.trim().length <= 120;
}

export function getFirstImage(pages: ArchivePage[]) {
  for (const page of pages) {
    const image = page.blocks.find((block) => block.type === "image");
    if (image?.type === "image") return image;
  }
  return undefined;
}

function makeSectionId(title: string) {
  return title
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .replace(/å/g, "a")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// These editorial sections follow the chapter's existing subject changes.
const kapittelSections: Record<
  string,
  { blockIndex: number; title: string }[]
> = {
  "kap03--krossane": [
    { blockIndex: 2, title: "Olavskrossen" },
    { blockIndex: 19, title: "Den angliske krossen" },
    { blockIndex: 28, title: "Kor gamle er dei?" },
    { blockIndex: 33, title: "Den tredje krossen" },
  ],
};

export function getKapittelSections(pages: ArchivePage[], title: string) {
  const firstPageSlug = pages[0]?.slug;
  const overrides = firstPageSlug ? kapittelSections[firstPageSlug] : undefined;
  const sections =
    overrides && firstPageSlug
      ? overrides.map((section) => ({ ...section, pageSlug: firstPageSlug }))
      : pages.flatMap((page) =>
          page.blocks.flatMap((block, blockIndex) => {
            if (
              block.type === "image" ||
              !isSectionHeading(block) ||
              block.text.trim().toLowerCase() === title.trim().toLowerCase()
            ) {
              return [];
            }
            return [
              { pageSlug: page.slug, blockIndex, title: block.text.trim() },
            ];
          }),
        );

  const ids = new Map<string, number>();
  return sections.map((section) => {
    const baseId = makeSectionId(section.title);
    const occurrence = ids.get(baseId) ?? 0;
    ids.set(baseId, occurrence + 1);
    return {
      ...section,
      id: occurrence === 0 ? baseId : `${baseId}-${occurrence + 1}`,
    };
  });
}

export type KapittelDikt = {
  pageSlug: string;
  firstBlock: number;
  lastBlock: number;
  stanzas: string[][];
  title?: string;
  source?: string;
};

type KapittelDiktRange = Omit<KapittelDikt, "pageSlug" | "stanzas"> & {
  // Number of lines in each stanza. The scraper drops stanza breaks, so the
  // whole poem is one stanza unless this is given.
  stanzaLengths?: number[];
};

// Poems quoted inside chapter text, by page slug and block range (inclusive).
// The scraped lines are separate paragraphs and can't be told apart from short
// prose or tables reliably, so each poem is listed here by hand.
const kapittelDikt: Record<string, KapittelDiktRange[]> = {
  "kap01--innleiing": [
    { firstBlock: 9, lastBlock: 12, source: "Frå «Bygda vår»" },
  ],
};

export function getKapittelDikt(pages: ArchivePage[]): KapittelDikt[] {
  return pages.flatMap((page) =>
    (kapittelDikt[page.slug] ?? []).map(({ stanzaLengths, ...range }) => {
      const lines = page.blocks
        .slice(range.firstBlock, range.lastBlock + 1)
        .flatMap((block) =>
          block.type === "paragraph" && block.text.trim()
            ? [block.text.trim()]
            : [],
        );
      const stanzas: string[][] = [];
      let start = 0;
      for (const length of stanzaLengths ?? [lines.length]) {
        stanzas.push(lines.slice(start, start + length));
        start += length;
      }
      if (start < lines.length) stanzas.push(lines.slice(start));
      return { ...range, pageSlug: page.slug, stanzas };
    }),
  );
}

export type Dikt = {
  id: string;
  title: string;
  lines: string[];
  metadata?: string[];
};

export type WrittenWorkGroup = {
  id: string;
  title: string;
  // Lowercase genre name for a single piece, used in page titles.
  label: string;
  chapter: number;
  items: Dikt[];
};

function isDiktTitle(text: string) {
  return text === text.toUpperCase() && /\p{L}/u.test(text);
}

// Proper names in titles, which are all-caps in the archive.
const diktTitleNames = [
  "Adelsteinsfostre",
  "Askvoll",
  "Balestrand",
  "Eivindvik",
  "Gaular",
  "Gulen",
  "Nyhammer",
  "Randal",
  "Stendal",
];

const diktTitles: Record<string, string> = {
  "Håkon Adelsteinsfostre i gula": "Håkon Adelsteinsfostre i Gula",
  "Gulen sparebank 100 år": "Gulen Sparebank 100 år",
  "Eivindvik ungdomslag 100 år": "Eivindvik Ungdomslag 100 år",
};

function formatDiktTitle(text: string) {
  const lower = text.replace(/\.$/, "").toLowerCase();
  const title = diktTitleNames.reduce(
    (current, name) => current.replace(name.toLowerCase(), name),
    lower.charAt(0).toUpperCase() + lower.slice(1),
  );
  return diktTitles[title] ?? title;
}

const writtenWorkMetadata: Record<string, Record<string, string[]>> = {
  rim: {
    Bytur: ["Den 10.3.1990"],
  },
  prologar: {
    "Eivindvik år 1000 – 2000": ["Eivindvik, nyttårsafta 1999."],
    "50-årskonfirmantar i Gulen kyrkje": ["1.9.1996"],
    "Håkon Adelsteinsfostre i Gula": ["(1997)"],
    "Gulen sanitatslag": ["Basar 13.3.1971."],
    "Gulen sjukeheim": ["Overlevering 1.6.1975."],
    Utvær: ["150504."],
    Vatnestemnet: ["Eivindvik Vertshus 25.5.1985."],
  },
  hoegtider: {
    Jolekveld: [
      "Går til tone: “Eg er så glad kvar julekveld”, helst den danske tonen.",
    ],
    Jul: [
      "Eg trur sangen kan gå til tone: «Det lyser i stille grender.» 14.11.1999.",
    ],
    Påske: ["Kan gå til tone: “Namnet Jesus”."],
  },
  bankar: {
    "Funksjonærtreff i Balestrand": ["26.9.1992."],
    "Innviing av nytt bankhus": ["(Bygget vart teke i bruk 11.9.1978.)"],
    Fusjonsfest: ["I sparebanken Sogn og Fjordane, 8.4.1988."],
    "Sparebanken Askvoll 100 år": ["24.4.1993."],
    "Sparebanken Gaular 100 år": ["15.2.1994."],
  },
};

const metadataDisplayText: Record<string, string> = {
  "(1997)": "Skriven i 1997.",
  "150504.": "15.05.04.",
  "(Bygget vart teke i bruk 11.9.1978.)": "Bygget vart teke i bruk 11.9.1978.",
  "Går til tone: “Eg er så glad kvar julekveld”, helst den danske tonen.":
    "Går til tone: «Eg er så glad kvar julekveld», helst den danske tonen.",
  "Eg trur sangen kan gå til tone: «Det lyser i stille grender.» 14.11.1999.":
    "Går til tone: «Det lyser i stille grender». 14.11.1999.",
  "Kan gå til tone: “Namnet Jesus”.": "Går til tone: «Namnet Jesus».",
};

function getWorkMetadata(groupId: string, title: string) {
  return writtenWorkMetadata[groupId]?.[title] ?? [];
}

function getMetadataDisplayText(text: string) {
  return metadataDisplayText[text] ?? text;
}

// The Rim chapter stores each line as a paragraph and marks every poem with an
// all-caps title. The first page opens with "Adventstid" and then lists the
// titles of the other poems, so only its first poem is read from there.
export async function getDikt() {
  const [firstPage, ...pages] = await getKapittelPages(24);
  const lines = (blocks: ArchiveBlock[]) =>
    blocks.flatMap((block) =>
      block.type === "paragraph" && block.text.trim()
        ? [block.text.trim()]
        : [],
    );

  const [adventTitle, ...adventLines] = lines(firstPage.blocks.slice(1));
  const dikt = [
    {
      title: adventTitle,
      lines: adventLines.slice(0, adventLines.findIndex(isDiktTitle)),
      metadata: [] as string[],
    },
  ];

  for (const page of pages) {
    for (const line of lines(page.blocks)) {
      if (line === "RIM") continue;
      if (isDiktTitle(line))
        dikt.push({ title: line, lines: [], metadata: [] });
      else {
        const current = dikt.at(-1);
        if (!current) continue;
        if (
          getWorkMetadata("rim", formatDiktTitle(current.title)).includes(line)
        )
          current.metadata.push(getMetadataDisplayText(line));
        else current.lines.push(line);
      }
    }
  }

  return dikt.map(({ title, lines, metadata }): Dikt => {
    const formatted = formatDiktTitle(title);
    return {
      id: makeSectionId(formatted),
      title: formatted,
      lines,
      ...(metadata.length > 0 ? { metadata } : {}),
    };
  });
}

const writtenWorkGroups = [
  {
    id: "prologar",
    title: "Prologar",
    label: "prolog",
    chapter: 23,
    indexPage: "kap23--prologar",
    marker: "PROLOGAR",
  },
  {
    id: "rim",
    title: "Rim",
    label: "rim",
    chapter: 24,
    indexPage: "",
    marker: "RIM",
  },
  {
    id: "hoegtider",
    title: "Høgtider",
    label: "høgtidsdikt",
    chapter: 25,
    indexPage: "",
    marker: "HØGTIDER",
  },
  {
    id: "minneord",
    title: "Minneord",
    label: "minneord",
    chapter: 26,
    indexPage: "kap26--minneord",
    marker: "MINNEORD",
  },
  {
    id: "bankar",
    title: "Bankar",
    label: "dikt",
    chapter: 27,
    indexPage: "kap-27--bankar",
    marker: "BANKAR",
  },
] as const;

function parseWrittenWorks(
  pages: ArchivePage[],
  group: (typeof writtenWorkGroups)[number],
) {
  const parsed: Dikt[] = [];

  for (const page of pages) {
    if (page.slug === group.indexPage) continue;
    let lines = page.blocks.flatMap((block) =>
      block.type === "paragraph" && block.text.trim()
        ? [block.text.trim()]
        : [],
    );

    // The Høgtider index stores its table of contents before the first poem.
    if (page.slug === "kap25--hoegtider") lines = lines.slice(2);

    let current: Dikt | undefined;
    const saveCurrent = () => {
      if (current && current.lines.length > 0) parsed.push(current);
    };

    for (const line of lines) {
      if (line.toUpperCase() === group.marker) continue;
      if (isDiktTitle(line)) {
        saveCurrent();
        const title = formatDiktTitle(line);
        current = {
          id: `${group.id}-${makeSectionId(title)}`,
          title,
          lines: [],
          metadata: [],
        };
      } else if (current) {
        if (getWorkMetadata(group.id, current.title).includes(line))
          current.metadata?.push(getMetadataDisplayText(line));
        else current.lines.push(line);
      }
    }
    saveCurrent();
  }

  // Some pieces also have a standalone archive page. Keep the fuller copy.
  const unique = new Map<string, Dikt>();
  for (const item of parsed) {
    const existing = unique.get(item.id);
    if (!existing) unique.set(item.id, item);
    else {
      const preferred =
        item.lines.length > existing.lines.length ? item : existing;
      const metadata = [
        ...new Set([...(existing.metadata ?? []), ...(item.metadata ?? [])]),
      ];
      unique.set(item.id, {
        ...preferred,
        ...(metadata.length > 0 ? { metadata } : {}),
      });
    }
  }
  return [...unique.values()];
}

export async function getWrittenWorkGroups(): Promise<WrittenWorkGroup[]> {
  return Promise.all(
    writtenWorkGroups.map(async (group) => {
      const pages = await getKapittelPages(group.chapter);
      const items =
        group.id === "rim"
          ? (await getDikt()).map((item) => ({ ...item, id: `rim-${item.id}` }))
          : parseWrittenWorks(pages, group);
      return {
        id: group.id,
        title: group.title,
        label: group.label,
        chapter: group.chapter,
        items,
      };
    }),
  );
}

export async function getWrittenWork(id: string) {
  const groups = await getWrittenWorkGroups();
  for (const group of groups) {
    const index = group.items.findIndex((item) => item.id === id);
    if (index !== -1) return { group, index, work: group.items[index] };
  }
  return undefined;
}
