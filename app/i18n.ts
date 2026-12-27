export const locales = ["nn", "en", "de"] as const;

export type Locale = (typeof locales)[number];

// Nynorsk is the original language and lives at the site root; the
// translations live under /en and /de.
export const defaultLocale: Locale = "nn";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// Turns a site path such as "/kapittel/namnet" into the path for the given locale.
export function localePath(locale: Locale, path: string) {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

// The inverse of localePath: the default-locale path for any localized path.
// It also strips the default locale, which appears in the route path that
// pages are prerendered under (/nn/kapittel/namnet is served at /kapittel/namnet).
export function stripLocale(path: string) {
  for (const locale of locales) {
    if (path === `/${locale}`) return "/";
    if (path.startsWith(`/${locale}/`)) return path.slice(locale.length + 1);
  }
  return path;
}

export const ogLocales: Record<Locale, string> = {
  nn: "nn_NO",
  en: "en_GB",
  de: "de_DE",
};

// Label and title of the link to each language, written in that language.
export const languageLinks: Record<Locale, { label: string; title: string }> = {
  nn: { label: "Norsk", title: "Les denne sida på nynorsk" },
  en: { label: "English", title: "Read this page in English" },
  de: { label: "Deutsch", title: "Diese Seite auf Deutsch lesen" },
};

// hreflang alternates for a default-locale path, shared by metadata and the sitemap.
export function languageAlternates(path: string) {
  return {
    ...(Object.fromEntries(locales.map((locale) => [locale, localePath(locale, path)])) as Record<Locale, string>),
    "x-default": localePath(defaultLocale, path),
  };
}
