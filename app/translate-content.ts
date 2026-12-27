import { type DiktTema, type Kapittel, type NavLink, nnContent, type Tema } from "./content";
import { type Locale, localePath } from "./i18n";

// Builds the chapter and theme lists for a translation. Chapter numbers, slugs
// and images come from the Nynorsk content, so a language only holds its words.

export type TemaText = { title: string; description: string; imageAlt: string };

export type KapittelText = Pick<Kapittel, "title" | "searchTitle" | "description" | "summary">;

export type DiktTemaText = Pick<DiktTema, "title" | "description" | "text"> & { linkLabel: string };

export function translateTemaer(
  temaText: Record<string, TemaText>,
  kapittelText: Record<number, KapittelText>,
  writtenWorksLink: NavLink,
): Tema[] {
  return nnContent.temaer.map(({ id, kapittelRange, image, kapitler }) => ({
    id,
    kapittelRange,
    title: temaText[id].title,
    description: temaText[id].description,
    image: { ...image, alt: temaText[id].imageAlt },
    kapitler: kapitler.map(({ number, slug, movedTo }) => ({
      number,
      slug,
      ...kapittelText[number],
      ...(movedTo ? { movedTo: writtenWorksLink } : {}),
    })),
  }));
}

export function translateDiktTemaer(
  locale: Locale,
  text: Record<string, DiktTemaText>,
  // Nynorsk label → translated label, such as "juledikt" → "Christmas poem".
  workLabels: Record<string, string>,
): DiktTema[] {
  return nnContent.diktTemaer.map(({ slug, works, link }) => {
    const { linkLabel, ...words } = text[slug];
    return {
      slug,
      ...words,
      works: Object.fromEntries(
        Object.entries(works).map(([id, label]) => {
          if (!workLabels[label]) throw new Error(`Missing ${locale} translation of "${label}"`);
          return [id, workLabels[label]];
        }),
      ),
      link: { href: localePath(locale, link.href), label: linkLabel },
    };
  });
}
