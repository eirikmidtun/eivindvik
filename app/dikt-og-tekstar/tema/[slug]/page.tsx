import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWrittenWorkGroups } from "../../../archive";
import { ButtonLink } from "../../../components/ButtonLink";
import { JsonLd } from "../../../components/JsonLd";
import { author, type DiktTema, diktTemaer, siteName, siteUrl } from "../../../content";

export const dynamicParams = false;

export function generateStaticParams() {
  return diktTemaer.map((tema) => ({ slug: tema.slug }));
}

function findTema(slug: string) {
  const tema = diktTemaer.find((item) => item.slug === slug);
  if (!tema) notFound();
  return tema;
}

// The pieces in the order the theme lists them.
async function getTemaWorks(tema: DiktTema) {
  const items = (await getWrittenWorkGroups()).flatMap((group) => group.items);
  return Object.keys(tema.works).map((id) => {
    const work = items.find((item) => item.id === id);
    if (!work) throw new Error(`Unknown work "${id}" in theme "${tema.slug}"`);
    return work;
  });
}

export async function generateMetadata({ params }: PageProps<"/dikt-og-tekstar/tema/[slug]">): Promise<Metadata> {
  const tema = findTema((await params).slug);
  const url = `/dikt-og-tekstar/tema/${tema.slug}`;

  return {
    title: tema.title,
    description: tema.description,
    alternates: { canonical: url },
    openGraph: {
      title: tema.title,
      description: tema.description,
      siteName,
      locale: "nn_NO",
      type: "website",
      url,
      images: ["/opengraph-image"],
    },
  };
}

export default async function DiktTemaPage({ params }: PageProps<"/dikt-og-tekstar/tema/[slug]">) {
  const tema = findTema((await params).slug);
  const works = await getTemaWorks(tema);
  const url = `${siteUrl}/dikt-og-tekstar/tema/${tema.slug}`;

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
              url,
              inLanguage: "nn",
              author: { "@type": "Person", name: author },
              isPartOf: { "@type": "WebSite", name: siteName, url: siteUrl },
              hasPart: works.map((work) => ({
                "@type": "CreativeWork",
                name: work.title,
                url: `${siteUrl}/dikt-og-tekstar/${work.id}`,
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Framside", item: siteUrl },
                { "@type": "ListItem", position: 2, name: "Dikt og tekstar", item: `${siteUrl}/dikt-og-tekstar` },
                { "@type": "ListItem", position: 3, name: tema.title, item: url },
              ],
            },
          ],
        }}
      />
      <nav className="breadcrumbs" aria-label="Brødsmuler">
        <Link href="/">Heim</Link>
        <span aria-hidden="true">/</span>
        <Link href="/dikt-og-tekstar">Dikt og tekstar</Link>
        <span aria-hidden="true">/</span>
        <span>{tema.title}</span>
      </nav>
      <header className="written-intro">
        <p className="eyebrow">Dikt etter tema</p>
        <h1>{tema.title}</h1>
        <p className="written-intro-byline">
          {works.length} dikt av {author}
        </p>
        <p className="written-intro-copy">{tema.text}</p>
      </header>
      <ol className="dikt-tema-works">
        {works.map((work) => (
          <li key={work.id}>
            <h2>
              <Link href={`/dikt-og-tekstar/${work.id}`}>{work.title}</Link>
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
