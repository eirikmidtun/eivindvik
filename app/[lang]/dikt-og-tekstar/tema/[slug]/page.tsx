import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWrittenWorkGroups } from "../../../../archive";
import { ButtonLink } from "../../../../components/ButtonLink";
import { JsonLd } from "../../../../components/JsonLd";
import { TranslationNote } from "../../../../components/TranslationNote";
import { authorPerson, type DiktTema, nnContent, siteName, siteUrl } from "../../../../content";
import { getContent, getDictionary } from "../../../../dictionary";
import { defaultLocale, type Locale, localePath } from "../../../../i18n";
import { pageMetadata, resolveLocale } from "../../../../metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return nnContent.diktTemaer.map((tema) => ({ slug: tema.slug }));
}

function findTema(locale: Locale, slug: string) {
  const tema = getContent(locale).diktTemaer.find((item) => item.slug === slug);
  if (!tema) notFound();
  return tema;
}

// The pieces in the order the theme lists them.
async function getTemaWorks(locale: Locale, tema: DiktTema) {
  const items = (await getWrittenWorkGroups(locale)).flatMap((group) => group.items);
  return Object.keys(tema.works).map((id) => {
    const work = items.find((item) => item.id === id);
    if (!work) throw new Error(`Unknown work "${id}" in theme "${tema.slug}"`);
    return work;
  });
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/dikt-og-tekstar/tema/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = resolveLocale(lang);
  const { title, description } = findTema(locale, slug);

  return pageMetadata(locale, `/dikt-og-tekstar/tema/${slug}`, { title, description, siteImage: true });
}

export default async function DiktTemaPage({ params }: PageProps<"/[lang]/dikt-og-tekstar/tema/[slug]">) {
  const { lang, slug } = await params;
  const locale = resolveLocale(lang);
  const ui = getDictionary(locale);
  const { writtenWorks } = ui;
  const tema = findTema(locale, slug);
  const works = await getTemaWorks(locale, tema);
  const path = `/dikt-og-tekstar/tema/${tema.slug}`;
  const absoluteUrl = (sitePath: string) => `${siteUrl}${localePath(locale, sitePath)}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: tema.title,
              description: tema.description,
              url: absoluteUrl(path),
              inLanguage: locale,
              author: authorPerson,
              isPartOf: { "@type": "WebSite", name: siteName, url: siteUrl },
              hasPart: works.map((work) => ({
                "@type": "CreativeWork",
                name: work.title,
                url: absoluteUrl(`/dikt-og-tekstar/${work.id}`),
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: ui.frontPage, item: absoluteUrl("/").replace(/\/$/, "") },
                { "@type": "ListItem", position: 2, name: writtenWorks.title, item: absoluteUrl("/dikt-og-tekstar") },
                { "@type": "ListItem", position: 3, name: tema.title, item: absoluteUrl(path) },
              ],
            },
          ],
        }}
      />
      <nav className="breadcrumbs" aria-label={ui.breadcrumbs}>
        <Link href={localePath(locale, "/")}>{writtenWorks.home}</Link>
        <span aria-hidden="true">/</span>
        <Link href={localePath(locale, "/dikt-og-tekstar")}>{writtenWorks.title}</Link>
        <span aria-hidden="true">/</span>
        <span>{tema.title}</span>
      </nav>
      <header className="written-intro">
        <p className="eyebrow">{writtenWorks.themes}</p>
        <h1>{tema.title}</h1>
        <p className="written-intro-byline">{writtenWorks.themeTotal(works.length)}</p>
        <p className="written-intro-copy">{tema.text}</p>
      </header>
      <TranslationNote
        isTranslated={locale !== defaultLocale && works.every((work) => work.language === locale)}
        originalPath={path}
      />
      <ol className="dikt-tema-works">
        {works.map((work) => (
          <li key={work.id}>
            <h2>
              <Link href={localePath(locale, `/dikt-og-tekstar/${work.id}`)}>{work.title}</Link>
            </h2>
            <div className="dikt-tema-excerpt">
              {work.lines.slice(0, 4).map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <ButtonLink href={tema.link.href} variant="text">{tema.link.label}</ButtonLink>
    </>
  );
}
