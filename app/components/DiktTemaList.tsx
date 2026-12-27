import Link from "next/link";
import type { DiktTema } from "../content";
import { getDictionary } from "../dictionary";
import { localePath } from "../i18n";
import { getLocale } from "../locale";

type DiktTemaListProps = {
  temaer: DiktTema[];
};

export async function DiktTemaList({ temaer }: DiktTemaListProps) {
  const locale = await getLocale();
  const { writtenWorks } = getDictionary(locale);

  return (
    <section className="written-list-group dikt-tema-list" aria-labelledby="dikt-tema">
      <p className="eyebrow">{writtenWorks.themeEyebrow}</p>
      <h2 id="dikt-tema">{writtenWorks.themes}</h2>
      <ul>
        {temaer.map((tema) => (
          <li key={tema.slug}>
            <Link href={localePath(locale, `/dikt-og-tekstar/tema/${tema.slug}`)}>{tema.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
