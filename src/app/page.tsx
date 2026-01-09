import Link from "next/link";
import {
  caseStudies,
  contactLinks,
  testimonials,
  writing,
} from "@/data/portfolio";

const navLinks = [
  { label: "Info", href: "#info" },
  { label: "Contact", href: "#contact" },
];

const heroHighlights = ["IGS Energy", "CarMax", "ServiceNow", "SCAD"];

const focusAreas = [
  {
    title: "Currently",
    detail:
      "Product designer at IGS Energy pairing revenue operations, AI enablement, and design systems.",
  },
  {
    title: "Also",
    detail:
      "Tutor + student at SCAD, coaching UX students on research rigor and storytelling.",
  },
  {
    title: "Previously",
    detail:
      "Partnered with CarMax, ServiceNow, Twilio, Google, Porsche Digital, and personal ventures.",
  },
];

export default function Home() {
  const featured = caseStudies.filter((item) => item.featured);
  const supporting = caseStudies.filter((item) => !item.featured);

  return (
    <div className="min-h-screen bg-transparent text-base text-stone-900">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 pb-24 pt-12 sm:px-6 lg:px-10 lg:pb-32">
        <section
          id="top"
          className="rounded-[32px] border border-white/60 bg-white/80 px-6 py-8 shadow-[0_25px_120px_rgba(17,12,8,0.12)] backdrop-blur-md sm:px-10 sm:py-12"
        >
          <nav className="flex flex-col gap-4 text-[0.75rem] uppercase tracking-[0.28em] text-stone-500 sm:flex-row sm:items-center sm:justify-between">
            <span>Kevin Liu · Portfolio</span>
            <div className="flex gap-6">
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
          <div className="mt-10 space-y-8">
            <p className="text-3xl font-semibold leading-tight text-stone-900 sm:text-4xl">
              {"Hey! I'm Kevin. I'm a product designer at IGS Energy, previously at CarMax and ServiceNow. I also tutor and study UX Design @ SCAD."}
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-stone-600">
              {heroHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-stone-200/80 bg-white/90 px-4 py-1"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="grid gap-4 rounded-2xl border border-stone-200 bg-stone-50/60 p-4 sm:grid-cols-3">
              {focusAreas.map((area) => (
                <div key={area.title} className="space-y-2">
                  <span className="text-xs uppercase tracking-[0.28em] text-stone-500">
                    {area.title}
                  </span>
                  <p className="text-sm leading-relaxed text-stone-700">
                    {area.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="space-y-6">
          <SectionHeader
            kicker="Selected work"
            title="Where I build durable, human-centered systems."
            summary="Enterprise journeys, AI workflows, and consumer experiments—shipped alongside researchers, PMs, engineers, and operators."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((caseStudy) => (
              <CaseStudyCard key={caseStudy.slug} {...caseStudy} />
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {supporting.map((caseStudy) => (
              <CaseStudyTile key={caseStudy.slug} {...caseStudy} />
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeader
            kicker="Testimonials"
            title="People I've learned a lot from."
            summary="Feedback from design leads, engineers, and collaborators who trusted me with their hardest problems."
            actionLabel="View all testimonials"
            actionHref="https://magenta-stick-914728.framer.app/testimonials"
          />
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((entry) => (
              <article
                key={entry.name}
                className="flex h-full flex-col justify-between rounded-3xl border border-stone-200/70 bg-white/80 p-6 text-stone-700 shadow-[0_20px_70px_rgba(15,10,6,0.08)]"
              >
                <p className="text-lg leading-relaxed text-stone-900">
                  {entry.quote}
                </p>
                <div className="mt-6">
                  <p className="font-semibold text-stone-900">{entry.name}</p>
                  <p className="text-sm text-stone-500">{entry.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="writing" className="space-y-6">
          <SectionHeader
            kicker="What I've been thinking about"
            title="Writing & research notes."
            summary="Long-form reflections on tooling, processes, and the future of AI-enabled experiences."
          />
          <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
            {writing.map((entry, index) => (
              <article
                key={entry.title}
                className={`rounded-3xl border border-stone-200/70 bg-white/80 p-6 shadow-[0_10px_60px_rgba(18,10,6,0.07)] ${
                  index === 0 ? "lg:col-span-1 lg:row-span-2" : ""
                }`}
              >
                <span className="text-xs uppercase tracking-[0.28em] text-stone-500">
                  {entry.label}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-stone-900">
                  {entry.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {entry.summary}
                </p>
                <Link
                  href={entry.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-stone-900"
                >
                  {index === 0 ? "Learn about what I'm researching" : "Read more"}
                  <ArrowIcon />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section
          id="info"
          className="grid gap-6 rounded-[32px] border border-white/60 bg-white/80 px-6 py-8 shadow-[0_25px_120px_rgba(17,12,8,0.12)] backdrop-blur-md sm:px-10 sm:py-12 lg:grid-cols-[1.2fr,0.8fr]"
        >
          <div className="space-y-5">
            <SectionHeader
              kicker="About"
              title="I help teams unblock complex systems work."
              summary="I'm equal parts researcher, writer, and builder—obsessed with getting enterprise-grade ideas into the hands of real people."
            />
            <ul className="space-y-3 text-sm leading-relaxed text-stone-700">
              <li>
                • Infusing AI into operational tools so humans stay in the loop.
              </li>
              <li>• Building design systems that respect messy business logic.</li>
              <li>
                • Coaching new designers on how to turn research into crisp
                storytelling.
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-stone-50/60 p-5">
            <h3 className="text-sm uppercase tracking-[0.28em] text-stone-500">
              Focus areas
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {[
                "Enterprise SaaS",
                "AI co-pilots",
                "Design systems",
                "Mobile tools",
                "Service design",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-stone-200 bg-white/90 px-3 py-1 text-xs font-medium text-stone-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="space-y-8 rounded-[32px] border border-white/60 bg-gradient-to-br from-[#fef5ec] via-[#fff2e3] to-[#fddfd0] px-6 py-10 shadow-[0_35px_130px_rgba(217,69,11,0.2)] sm:px-12"
        >
          <div className="space-y-4 text-center sm:text-left">
            <p className="text-sm uppercase tracking-[0.28em] text-stone-600">
              {"Let's build together"}
            </p>
            <h2 className="text-3xl font-semibold text-stone-900 sm:text-4xl">
              I had a better footer, but I wanna get off on the{" "}
              <span className="font-serif italic text-stone-800">right foot.</span>
            </h2>
            <p className="text-lg text-stone-700">- kev :)</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {contactLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group rounded-2xl border border-white/70 bg-white/90 p-5 shadow-[0_10px_60px_rgba(217,69,11,0.15)] transition hover:-translate-y-1"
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
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/60 pt-4 text-sm text-stone-700">
            <span>Going back up?</span>
            <Link
              href="#top"
              className="inline-flex items-center gap-2 rounded-full border border-stone-900/10 bg-white/80 px-4 py-2 font-medium text-stone-900"
            >
              Back to top <ArrowIcon />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

type CaseStudyProps = (typeof caseStudies)[number];

function CaseStudyCard(props: CaseStudyProps) {
  return (
    <Link
      href={`/work/${props.slug}`}
      className="group block h-full"
      prefetch={false}
    >
      <article
        className="flex h-full flex-col justify-between rounded-3xl border border-white/15 p-6 text-white shadow-[0_35px_120px_rgba(0,0,0,0.25)]"
        style={{ backgroundImage: props.gradient }}
      >
        <div className="space-y-3">
          <span className="text-xs uppercase tracking-[0.28em] text-white/70">
            {props.company}
          </span>
          <h3 className="text-2xl font-semibold">{props.title}</h3>
          <p className="text-sm text-white/80">{props.summary}</p>
        </div>
        <div className="mt-8 flex items-center justify-between text-sm font-semibold">
          <span>View project</span>
          <ArrowIcon />
        </div>
      </article>
    </Link>
  );
}

function CaseStudyTile(props: CaseStudyProps) {
  return (
    <Link
      href={`/work/${props.slug}`}
      className="group block rounded-2xl border border-stone-200/80 bg-white/80 p-5 shadow-[0_15px_70px_rgba(15,10,6,0.08)] transition hover:-translate-y-1"
      prefetch={false}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
            {props.company}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-stone-900">
            {props.title}
          </h3>
        </div>
        <ArrowIcon className="text-stone-900" />
      </div>
      <p className="mt-3 text-sm text-stone-600">{props.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {props.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-stone-200 px-2 py-0.5 text-xs text-stone-600"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}

type SectionHeaderProps = {
  kicker: string;
  title: string;
  summary: string;
  actionLabel?: string;
  actionHref?: string;
};

function SectionHeader({
  kicker,
  title,
  summary,
  actionHref,
  actionLabel,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
          {kicker}
        </p>
        <h2 className="text-3xl font-semibold text-stone-900">{title}</h2>
        <p className="text-sm text-stone-600">{summary}</p>
      </div>
      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900"
        >
          {actionLabel}
          <ArrowIcon />
        </Link>
      ) : null}
    </div>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={`h-4 w-4 ${className ?? ""}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 19 19 5" />
      <path d="M9 5h10v10" />
    </svg>
  );
}
