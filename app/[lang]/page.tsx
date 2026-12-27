import type { Metadata } from "next";
import { AuthorSection } from "../components/AuthorSection";
import { EivindvikSection } from "../components/EivindvikSection";
import { Footer } from "../components/Footer";
import { HomeHero } from "../components/HomeHero";
import { JsonLd } from "../components/JsonLd";
import { KorsSection } from "../components/KorsSection";
import { TemaSection } from "../components/TemaSection";
import { TusenaarsstadSection } from "../components/TusenaarsstadSection";
import { author, authorPerson, siteName, siteUrl } from "../content";
import { getContent } from "../dictionary";
import { localePath } from "../i18n";
import { pageMetadata, resolveLocale } from "../metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { homeTitle, siteDescription } = getContent(locale);

  // The layout's title template doesn't apply to a page in the same segment.
  return pageMetadata(locale, "/", { title: `${homeTitle} | ${siteName}`, description: siteDescription });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const locale = resolveLocale((await params).lang);
  const { authorIntro, hero, kors, korsIntro, omEivindvik, temaer, tusenaarsstad, utforsk } = getContent(locale);
  const url = `${siteUrl}${localePath(locale, "/")}`.replace(/\/$/, "");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", name: siteName, url, inLanguage: locale },
            {
              "@type": "CollectionPage",
              name: siteName,
              url,
              inLanguage: locale,
              author: authorPerson,
              about: {
                "@type": "Place",
                name: "Eivindvik",
                containedInPlace: { "@type": "AdministrativeArea", name: "Gulen, Vestland" },
              },
            },
          ],
        }}
      />
      <main>
        <HomeHero {...hero} />
        <EivindvikSection {...omEivindvik} />
        <TusenaarsstadSection {...tusenaarsstad} />
        <KorsSection {...korsIntro} kors={kors} />
        <TemaSection {...utforsk} temaer={temaer} />
        <AuthorSection {...authorIntro} name={author} />
      </main>
      <Footer />
    </>
  );
}
