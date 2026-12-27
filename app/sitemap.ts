import type { MetadataRoute } from "next";
import { getKapittelPages, getWrittenWorkGroups } from "./archive";
import { nnContent, siteUrl } from "./content";
import { languageAlternates, localePath, locales } from "./i18n";

async function getKapittelEntry(kapittel: (typeof nnContent.readableKapitler)[number]) {
  const blocks = (await getKapittelPages(kapittel.number)).flatMap((page) => page.blocks);
  return {
    path: `/kapittel/${kapittel.slug}`,
    priority: 0.8,
    images: [...new Set(blocks.flatMap((block) => (block.type === "image" ? [`${siteUrl}${block.src}`] : [])))],
  };
}

// Every page is listed once per locale, each entry with its hreflang alternates.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [groups, kapittelEntries] = await Promise.all([
    getWrittenWorkGroups(),
    Promise.all(nnContent.readableKapitler.map(getKapittelEntry)),
  ]);
  const pages: { path: string; priority: number; images?: string[] }[] = [
    { path: "/", priority: 1 },
    { path: "/kapittel", priority: 0.9 },
    { path: "/dikt-og-tekstar", priority: 0.7 },
    { path: "/kart", priority: 0.6 },
    { path: "/om-oss", priority: 0.5 },
    ...kapittelEntries,
    ...nnContent.diktTemaer.map((tema) => ({ path: `/dikt-og-tekstar/tema/${tema.slug}`, priority: 0.7 })),
    ...groups.flatMap((group) =>
      group.items.map((item) => ({ path: `/dikt-og-tekstar/${item.id}`, priority: 0.6 })),
    ),
  ];
  const absolute = (path: string) => `${siteUrl}${path}`;

  return locales.flatMap((locale) =>
    pages.map(({ path, priority, images }) => ({
      url: absolute(localePath(locale, path)),
      priority,
      ...(images ? { images } : {}),
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([language, href]) => [language, absolute(href)]),
        ),
      },
    })),
  );
}
