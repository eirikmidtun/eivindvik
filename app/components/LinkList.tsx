import Link from "next/link";
import type { NavLink } from "../content";

type LinkListProps = {
  links: NavLink[];
};

export function LinkList({ links }: LinkListProps) {
  return (
    <ul className="link-list">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href}>{link.label}</Link>
        </li>
      ))}
    </ul>
  );
}
