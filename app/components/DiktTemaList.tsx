import Link from "next/link";
import type { DiktTema } from "../content";

type DiktTemaListProps = {
  temaer: DiktTema[];
};

export function DiktTemaList({ temaer }: DiktTemaListProps) {
  return (
    <section className="written-list-group dikt-tema-list" aria-labelledby="dikt-tema">
      <p className="eyebrow">Utval</p>
      <h2 id="dikt-tema">Dikt etter tema</h2>
      <ul>
        {temaer.map((tema) => (
          <li key={tema.slug}>
            <Link href={`/dikt-og-tekstar/tema/${tema.slug}`}>{tema.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
