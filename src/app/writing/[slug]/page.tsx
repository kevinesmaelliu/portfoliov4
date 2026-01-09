import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { writing } from "@/data/portfolio";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return writing.map(({ href }) => ({
    slug: href.split("/").pop() ?? "",
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const entry = writing.find(
    (item) => item.href.split("/").pop() === params.slug,
  );

  if (!entry) {
    return {
      title: "Writing not found",
    };
  }

  return {
    title: `${entry.title} · Kevin Liu`,
    description: entry.summary,
  };
}

export default function WritingPage({ params }: Props) {
  const entry = writing.find(
    (item) => item.href.split("/").pop() === params.slug,
  );

  if (!entry) {
    notFound();
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-4 pb-24 pt-20 sm:px-8">
      <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
        Notebook
      </p>
      <h1 className="text-4xl font-semibold text-stone-900">{entry.title}</h1>
      <p className="text-lg text-stone-600">{entry.summary}</p>

      <div className="rounded-3xl border border-stone-200 bg-white/80 p-6 shadow-[0_15px_80px_rgba(18,10,6,0.08)]">
        <p className="text-sm text-stone-600">
          {"I'm still porting my essays over. If you want an early preview, send me a note and I'll share the Google Doc."}
        </p>
        <Link
          href="mailto:kevinesmaell@outlook.com"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-stone-900"
        >
          Email Kevin
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 19 19 5" />
            <path d="M9 5h10v10" />
          </svg>
        </Link>
      </div>

      <Link
        href="/#writing"
        className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900"
      >
        ← Back to writing
      </Link>
    </main>
  );
}
