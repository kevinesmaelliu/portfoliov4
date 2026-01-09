import type { Metadata } from "next";
import Link from "next/link";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Info", href: "/info" },
  { label: "Contact", href: "/contact" },
];

const description =
  "Legal Entity Management at IGS Energy — a systems project focused on consolidating relationships for faster, safer deals.";

const introHighlights = [
  "IMA360 is meant to help Sales Reps manage relationships and sell IGS’ products to commercial and industrial customers.",
  "But when customers operate under multiple Legal Entity Names, IMA360 doesn’t recognize this.",
  "Faster deals, less risk — that was the bar for the redesigned experience.",
];

const contextDetails = [
  {
    title: "What does IGS Energy do?",
    body: "IGS is one of the largest independent energy suppliers in the U.S., supplying energy through utilities and pipelines across residential, commercial, and industrial sectors.",
  },
  {
    title: "My role as core product designer",
    body: "I joined IGS as a product design intern to start most of the discovery and initial designs for this project. After a summer at ServiceNow, I returned as a contract product designer to continue the roadmap.",
  },
  {
    title: "Years of continuity",
    body: "I was (and still am) the designer who has spent the most time working with legal entities at IGS Energy. Across the program, two other designers rotated in and I paired with both to keep the work moving.",
  },
  {
    title: "Partners I worked with",
    body: "Beyond design collaborators, I regularly synced with the product manager, our business analyst, and the developers owning IMA360.",
  },
];

export const metadata: Metadata = {
  title: "Legal Entity Management · Kevin Liu",
  description,
  openGraph: {
    title: "Legal Entity Management · Kevin Liu",
    description,
  },
  twitter: {
    title: "Legal Entity Management · Kevin Liu",
    description,
  },
};

export default function LeenCaseStudy() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-12 px-4 pb-24 pt-16 sm:px-8 lg:px-0">
      <nav className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/60 bg-white/80 px-5 py-4 text-[0.75rem] uppercase tracking-[0.28em] text-stone-500 shadow-[0_20px_90px_rgba(17,12,8,0.1)] backdrop-blur">
        <span>Kevin Liu · Portfolio</span>
        <div className="flex flex-wrap gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition hover:text-stone-900"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      <header className="space-y-6 rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-[0_35px_140px_rgba(17,12,8,0.12)] lg:p-12">
        <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
          IGS Energy · Case Study
        </p>
        <h1 className="text-4xl font-semibold text-stone-900">
          Legal Entity Management
        </h1>
        <p className="text-lg text-stone-700">
          Legal entities, mergers, and CRM cleanup for every enterprise account
          team touching IMA360.
        </p>
        <div className="space-y-3 rounded-2xl border border-stone-200/80 bg-stone-50/70 p-5">
          {introHighlights.map((point) => (
            <p key={point} className="text-sm leading-relaxed text-stone-700">
              {point}
            </p>
          ))}
        </div>
      </header>

      <section className="space-y-6 rounded-[32px] border border-stone-200 bg-white/80 p-8 shadow-[0_25px_120px_rgba(18,10,6,0.09)] lg:p-12">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
            Introduction
          </p>
          <h2 className="text-3xl font-semibold text-stone-900">
            Faster deals, less risk.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {contextDetails.map((detail) => (
            <article
              key={detail.title}
              className="rounded-2xl border border-stone-200/70 bg-white/70 p-6"
            >
              <h3 className="text-lg font-semibold text-stone-900">
                {detail.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {detail.body}
              </p>
            </article>
          ))}
        </div>
        <p className="text-sm text-stone-600">
          Apart from other designers, I regularly collaborated with the product
          manager, our business analyst, and developers to land the systems
          work.
        </p>
      </section>

      <section className="space-y-4 rounded-[32px] border border-white/60 bg-white/90 p-8 shadow-[0_35px_140px_rgba(17,12,8,0.12)] lg:p-12">
        <div className="grid gap-4 md:grid-cols-2">
          {["Figure 1: IMA360 Merge Tool", "Figure 2: IMA360 Dashboard"].map(
            (label) => (
              <div
                key={label}
                className="flex h-56 flex-col justify-between rounded-2xl border border-stone-200 bg-gradient-to-br from-stone-50 to-white p-5 text-sm text-stone-600 shadow-inner"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
                  Artifact
                </p>
                <p className="font-semibold text-stone-900">{label}</p>
                <p>
                  Screenshot placeholders while Framer-to-Next migrations wrap
                  up. Happy to walk through the real flows live.
                </p>
              </div>
            ),
          )}
        </div>
        <div className="rounded-2xl border border-stone-200 bg-stone-50/80 p-5 text-sm text-stone-600">
          Need the full write-up right away?{" "}
          <Link
            href="mailto:kevinesmaell@outlook.com"
            className="font-semibold text-stone-900 underline"
          >
            {"Let's talk."}
          </Link>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-stone-700">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 rounded-full border border-stone-900/10 bg-white/80 px-4 py-2 font-semibold text-stone-900"
        >
          ← Back to selected work
        </Link>
        <Link
          href="/contact"
          className="text-sm font-semibold text-stone-900 underline"
        >
          Chat about the project
        </Link>
      </div>
    </main>
  );
}
