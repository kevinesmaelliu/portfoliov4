import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinksGrid } from "@/components/contact-links-grid";

const description =
  "More of the story, outside the quick hero overview on the homepage.";

const storyParagraphs = [
  "The truth is we're all just looking for a job where we can do great work and a way to avoid eating cold beans over a sink. And to me, the brutally honest truth is what achieves a high standard of craft. It requires persistent and disciplined self-examination and the ability to communicate that truth in a way that gets people on your side. That's how design actually moves the needle.",
  "I've learned that a mix of honesty and negotiation is what gets me where I need to go, whether it's landing the projects that allow me to grow, or improving any other aspect of my life. There's a strange harmony between my work and my life: they are both fueled by the same cycles of trial, error, optimization, and creative thinking. They give me the perspective to solve design problems and they feed each other.",
  "Outside of work, I have four cats, a dog, and a habit of trying new things every few months to squeeze the most out of life.",
  "I took a windy and chaotic path to get here. From working as a construction laborer, studying architecture, playing video games competitively, mining cryptocurrency, and having a probably-higher-than-average risk tolerance, I've picked up many things along the way that make me approach design (and life) in a unique way.",
];

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Info", href: "/info" },
  { label: "Contact", href: "/contact" },
];

export const metadata: Metadata = {
  title: "Info · Kevin Liu",
  description,
  openGraph: {
    title: "Info · Kevin Liu",
    description,
  },
  twitter: {
    title: "Info · Kevin Liu",
    description,
  },
};

export default function InfoPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-4 pb-24 pt-16 sm:px-8 lg:px-0">
      <nav className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/60 bg-white/80 px-5 py-4 text-[0.75rem] uppercase tracking-[0.28em] text-stone-500 shadow-[0_20px_90px_rgba(17,12,8,0.1)] backdrop-blur">
        <span>Kevin Liu · Portfolio</span>
        <div className="flex flex-wrap gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              aria-current={link.label === "Info" ? "page" : undefined}
              className="transition hover:text-stone-900"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      <section className="space-y-6 rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_35px_140px_rgba(17,12,8,0.12)] backdrop-blur lg:p-12">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
            About Kevin
          </p>
          <h1 className="text-4xl font-semibold text-stone-900">
            Brutal honesty, practical optimism, and lots of iteration.
          </h1>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-stone-700">
          {storyParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="space-y-6 rounded-[32px] border border-white/60 bg-gradient-to-br from-[#fef5ec] via-[#fff2e3] to-[#fddfd0] p-8 shadow-[0_35px_130px_rgba(217,69,11,0.2)] lg:p-12">
        <div className="space-y-2 text-center sm:text-left">
          <p className="text-sm uppercase tracking-[0.28em] text-stone-600">
            i had a better footer, but i wanna get off on the{" "}
            <span className="font-serif italic text-stone-800">right foot.</span>
          </p>
          <p className="text-lg text-stone-700">- kev :)</p>
        </div>
        <ContactLinksGrid
          className="grid gap-4 md:grid-cols-3"
          cardClassName="group rounded-2xl border border-stone-200/70 bg-white/90 p-5 text-left shadow-[0_10px_60px_rgba(217,69,11,0.15)] transition hover:-translate-y-1"
        />
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-stone-600">
          <span>Prefer to read more work?</span>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-full border border-stone-900/10 bg-white/80 px-4 py-2 font-semibold text-stone-900"
          >
            Back to work
          </Link>
        </div>
      </section>
    </main>
  );
}
