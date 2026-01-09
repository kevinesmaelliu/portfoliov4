import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/portfolio";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const caseStudy = caseStudies.find((item) => item.slug === params.slug);

  if (!caseStudy) {
    return {
      title: "Case study not found",
    };
  }

  return {
    title: `${caseStudy.title} · Kevin Liu`,
    description: caseStudy.summary,
  };
}

export default function CaseStudyPage({ params }: Props) {
  const caseStudy = caseStudies.find((item) => item.slug === params.slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-4 pb-24 pt-20 sm:px-8">
      <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
        Case study preview
      </p>
      <h1 className="text-4xl font-semibold text-stone-900">{caseStudy.title}</h1>
      <p className="text-lg text-stone-600">{caseStudy.summary}</p>

      <div className="flex flex-wrap gap-2 text-sm text-stone-600">
        {caseStudy.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-stone-200 px-3 py-1 text-xs"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="rounded-3xl border border-stone-200 bg-white/80 p-6 shadow-[0_15px_80px_rgba(18,10,6,0.08)]">
        <p className="text-sm text-stone-600">
          Full write-ups are in progress while I migrate everything from Framer.
          Need the details right away?{" "}
          <Link
            href="mailto:kevinesmaell@outlook.com"
            className="font-semibold text-stone-900 underline"
          >
            {"Let's talk."}
          </Link>
        </p>
      </div>

      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900"
      >
        ← Back to selected work
      </Link>
    </main>
  );
}
