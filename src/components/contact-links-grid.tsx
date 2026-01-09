import Link from "next/link";
import { contactLinks } from "@/data/portfolio";
import { ArrowIcon } from "@/components/arrow-icon";

type ContactLinksGridProps = {
  className?: string;
  cardClassName?: string;
};

export function ContactLinksGrid({
  className = "grid gap-4 md:grid-cols-3",
  cardClassName = "group rounded-2xl border border-white/70 bg-white/90 p-5 shadow-[0_10px_60px_rgba(217,69,11,0.15)] transition hover:-translate-y-1",
}: ContactLinksGridProps) {
  return (
    <div className={className}>
      {contactLinks.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={cardClassName}
        >
          <p className="text-sm uppercase tracking-[0.28em] text-stone-500">
            {link.label}
          </p>
          <p className="mt-3 font-semibold text-stone-900">
            {link.description}
          </p>
          <ArrowIcon className="mt-4 text-stone-900" />
        </Link>
      ))}
    </div>
  );
}
