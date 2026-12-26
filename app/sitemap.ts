import type { MetadataRoute } from "next";
import { getKapittelPages, getWrittenWorkGroups } from "./archive";
import { diktTemaer, readableKapitler, siteUrl } from "./content";

async function getKapittelEntry(kapittel: (typeof readableKapitler)[number]) {
  const blocks = (await getKapittelPages(kapittel.number)).flatMap((page) => page.blocks);
  return {
    url: `${siteUrl}/kapittel/${kapittel.slug}`,
    priority: 0.8,
    images: [...new Set(blocks.flatMap((block) => (block.type === "image" ? [`${siteUrl}${block.src}`] : [])))],
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [groups, kapittelEntries] = await Promise.all([
    getWrittenWorkGroups(),
    Promise.all(readableKapitler.map(getKapittelEntry)),
  ]);

  return [
    { url: `${siteUrl}/`, priority: 1 },
    { url: `${siteUrl}/kapittel`, priority: 0.9 },
    { url: `${siteUrl}/dikt-og-tekstar`, priority: 0.7 },
    { url: `${siteUrl}/kart`, priority: 0.6 },
    { url: `${siteUrl}/om-oss`, priority: 0.5 },
    ...kapittelEntries,
    ...diktTemaer.map((tema) => ({ url: `${siteUrl}/dikt-og-tekstar/tema/${tema.slug}`, priority: 0.7 })),
    ...groups.flatMap((group) =>
      group.items.map((item) => ({ url: `${siteUrl}/dikt-og-tekstar/${item.id}`, priority: 0.6 })),
    ),
  ];
}
