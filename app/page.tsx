import type { Metadata } from "next";
import { AuthorSection } from "./components/AuthorSection";
import { EivindvikSection } from "./components/EivindvikSection";
import { Footer } from "./components/Footer";
import { HomeHero } from "./components/HomeHero";
import { JsonLd } from "./components/JsonLd";
import { KorsSection } from "./components/KorsSection";
import { TemaSection } from "./components/TemaSection";
import { TusenaarsstadSection } from "./components/TusenaarsstadSection";
import {
  author,
  authorIntro,
  hero,
  homeTitle,
  kors,
  korsIntro,
  omEivindvik,
  siteDescription,
  siteName,
  siteUrl,
  temaer,
  tusenaarsstad,
  utforsk,
} from "./content";

export const metadata: Metadata = {
  title: { absolute: `${homeTitle} | ${siteName}` },
  alternates: { canonical: "/" },
  openGraph: {
    title: `${homeTitle} | ${siteName}`,
    description: siteDescription,
    siteName,
    locale: "nn_NO",
    type: "website",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", name: siteName, url: siteUrl, inLanguage: "nn" },
            {
              "@type": "CollectionPage",
              name: siteName,
              url: siteUrl,
              inLanguage: "nn",
              author: { "@type": "Person", name: author },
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
