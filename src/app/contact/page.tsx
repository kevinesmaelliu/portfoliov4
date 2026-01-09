import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinksGrid } from "@/components/contact-links-grid";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Info", href: "/info" },
  { label: "Contact", href: "/contact" },
];

const description =
  "Prefer the longer version of the contact section? Here's everything in one place.";

export const metadata: Metadata = {
  title: "Contact · Kevin Liu",
  description,
  openGraph: {
    title: "Contact · Kevin Liu",
    description,
  },
  twitter: {
    title: "Contact · Kevin Liu",
    description,
  },
};

export default function ContactPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-4 pb-24 pt-16 sm:px-8 lg:px-0">
      <nav className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/60 bg-white/80 px-5 py-4 text-[0.75rem] uppercase tracking-[0.28em] text-stone-500 shadow-[0_20px_90px_rgba(17,12,8,0.1)] backdrop-blur">
        <span>Kevin Liu · Portfolio</span>
        <div className="flex flex-wrap gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              aria-current={link.label === "Contact" ? "page" : undefined}
              className="transition hover:text-stone-900"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      <section className="space-y-8 rounded-[32px] border border-white/60 bg-gradient-to-br from-[#fef5ec] via-[#fff2e3] to-[#fddfd0] px-6 py-10 shadow-[0_35px_130px_rgba(217,69,11,0.2)] sm:px-12 lg:px-16">
        <div className="space-y-4 text-center sm:text-left">
          <p className="text-sm uppercase tracking-[0.28em] text-stone-600">
            {"Let's build together"}
          </p>
          <h1 className="text-4xl font-semibold text-stone-900 sm:text-5xl">
            I had a better footer, but I wanna get off on the{" "}
            <span className="font-serif italic text-stone-800">right foot.</span>
          </h1>
          <p className="text-lg text-stone-700">- kev :)</p>
        </div>
        <ContactLinksGrid />
        <div className="rounded-2xl border border-white/70 bg-white/90 p-5 text-sm text-stone-600 shadow-[0_10px_45px_rgba(217,69,11,0.12)]">
          Prefer a different channel? Shoot me a note at{" "}
          <Link
            href="mailto:kevinesmaell@outlook.com"
            className="font-semibold text-stone-900 underline"
          >
            kevinesmaell@outlook.com
          </Link>{" "}
          with “Portfolio hello” in the subject so it floats to the top of my
          inbox.
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/60 pt-4 text-sm text-stone-700">
          <span>Going back up?</span>
          <Link
            href="/#top"
            className="inline-flex items-center gap-2 rounded-full border border-stone-900/10 bg-white/80 px-4 py-2 font-medium text-stone-900"
          >
            Back to top
          </Link>
        </div>
      </section>
    </main>
  );
}
