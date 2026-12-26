import type { KapittelSummary as KapittelSummaryProps } from "../content";
import { LinkList } from "./LinkList";

export function KapittelSummary({ title, text, links }: KapittelSummaryProps) {
  return (
    <aside className="kapittel-summary" aria-labelledby="kapittel-summary-title">
      <h2 id="kapittel-summary-title">{title}</h2>
      <p>{text}</p>
      <LinkList links={links} />
    </aside>
  );
}
