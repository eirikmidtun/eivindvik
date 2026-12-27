"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { languageLinks, type Locale, localePath, locales, stripLocale } from "../i18n";

type LanguageSwitchProps = {
  currentLocale: Locale;
};

// A list item with links to the current page in the other languages.
export function LanguageSwitch({ currentLocale }: LanguageSwitchProps) {
  const path = stripLocale(usePathname());

  return (
    <li className="language-switch">
      {locales
        .filter((locale) => locale !== currentLocale)
        .map((locale) => (
          <Link
            key={locale}
            href={localePath(locale, path)}
            hrefLang={locale}
            lang={locale}
            title={languageLinks[locale].title}
          >
            {languageLinks[locale].label}
          </Link>
        ))}
    </li>
  );
}
