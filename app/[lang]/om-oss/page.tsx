import type { Metadata } from "next";
import { ButtonLink } from "../../components/ButtonLink";
import { CaptionedImage } from "../../components/CaptionedImage";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import { PageHero } from "../../components/PageHero";
import { authorPerson, siteName, siteUrl } from "../../content";
import { getContent, getDictionary } from "../../dictionary";
import { localePath } from "../../i18n";
import { pageMetadata, resolveLocale } from "../../metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/om-oss">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);

  return pageMetadata(locale, "/om-oss", {
    title: getDictionary(locale).omOssTitle,
    description: getContent(locale).omOssPage.description,
    siteImage: true,
  });
}

export default async function OmOssPage({ params }: PageProps<"/[lang]/om-oss">) {
  const locale = resolveLocale((await params).lang);
  const { omOssPage } = getContent(locale);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: getDictionary(locale).omOssTitle,
          description: omOssPage.description,
          url: `${siteUrl}${localePath(locale, "/om-oss")}`,
          inLanguage: locale,
          mainEntity: authorPerson,
          isPartOf: { "@type": "WebSite", name: siteName, url: siteUrl },
        }}
      />
      <main>
        <PageHero image={omOssPage.heroImage} variant="banner" />
        <div className="content-page">
          <header className="kapittel-page-heading">
            <p className="eyebrow">{omOssPage.eyebrow}</p>
            <h1>{omOssPage.title}</h1>
            <p className="section-text">{omOssPage.text}</p>
          </header>
          <div className="kapittel-text">
            {omOssPage.sections.map((section, index) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {index === 0 && (
                  <div className="about-portrait about-portrait-desktop">
                    <CaptionedImage image={omOssPage.image} caption={omOssPage.caption} sizes="(max-width: 520px) 100vw, 350px" />
                  </div>
                )}
                {section.paragraphs[0] && <p>{section.paragraphs[0]}</p>}
                {index === 0 && (
                  <div className="about-portrait about-portrait-mobile">
                    <CaptionedImage image={omOssPage.image} caption={omOssPage.caption} sizes="(max-width: 520px) 100vw, 350px" />
                  </div>
                )}
                {section.paragraphs.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
          <ButtonLink href={omOssPage.originalSiteLink.href} variant="text">
            {omOssPage.originalSiteLink.label}
          </ButtonLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
