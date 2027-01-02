import Link from "next/link";
import type { ContextualLink } from "@/lib/ranking-content";

export function ContextualLinks({ links }: { links: ContextualLink[] }) {
  if (links.length === 0) return null;

  return (
    <section className="mt-8 max-w-3xl">
      <h2 className="font-serif text-2xl text-slate">Related local guides</h2>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-ink">
        {links.map((link) => {
          const [before, after] = link.sentence.split("{link}");
          return (
            <li key={`${link.href}-${link.anchor}`}>
              {before}
              <Link href={link.href} className="text-copper hover:text-copper-dark">
                {link.anchor}
              </Link>
              {after}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
