import Link from "next/link";
import AnimatedSection from "@/components/animated-section";
import type { Locale } from "@/locales";
import { getDictionary } from "@/locales";

type Params = { locale: string };

const heroShapes = [
  "w-72 h-72 top-[-120px] left-[-80px] bg-gradient-to-br from-[rgba(45,137,255,0.4)] to-[rgba(122,84,249,0.15)]",
  "w-56 h-56 bottom-[-140px] right-[-60px] bg-gradient-to-br from-[rgba(5,209,255,0.32)] to-[rgba(99,102,241,0.18)]",
  "w-48 h-48 top-[30%] right-[20%] bg-gradient-to-br from-[rgba(125,211,252,0.35)] to-[rgba(45,64,255,0.2)]",
];

function splitHighlight(text: string) {
  const separators = [") ", ". ", ": ", " — "];
  for (const sep of separators) {
    const idx = text.indexOf(sep);
    if (idx !== -1) {
      const end = sep.includes(")") ? idx + 1 : idx;
      return {
        title: text.slice(0, end).trim(),
        description: text.slice(end + (sep.includes(")") ? 1 : sep.length)).trim(),
      };
    }
  }
  const parts = text.split(" ");
  return {
    title: parts.slice(0, 2).join(" "),
    description: parts.slice(2).join(" "),
  };
}

export default async function HomePage({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const { home } = dict;

  return (
    <article className="page-container">
      <AnimatedSection className="relative overflow-hidden !pt-24">
        <div className="relative z-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <span className="tag">{home.badge}</span>
            <h1 className="section-title text-4xl md:text-5xl lg:text-6xl">{home.title}</h1>
            <p className="section-subtitle">{home.description}</p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#solutions" className="button-primary">
                {home.ctaLabel}
              </a>
              <Link href={`/${locale}/about`} className="button-secondary">
                {dict.common.nav.find((item) => item.href === "/about")?.label}
              </Link>
            </div>
          </div>

          <div className="glass-panel relative h-full overflow-hidden p-6">
            <div className="grid gap-4">
              {home.highlights.map((item) => {
                const { title, description } = splitHighlight(item);
                return (
                  <div
                    key={item}
                    className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(15,18,35,0.75)] p-4 shadow-[0_14px_40px_rgba(6,7,23,0.4)] transition-transform duration-300 hover:-translate-y-2 hover:border-[rgba(125,211,252,0.25)]"
                  >
                    <div className="text-sm uppercase tracking-[0.08em] text-[var(--accent)]">
                      {title}
                    </div>
                    <p className="mt-2 text-sm text-[var(--text-secondary)]">{description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {heroShapes.map((shape, idx) => (
          <div
            key={shape}
            className={`absolute rounded-full blur-[120px] ${shape}`}
            style={{ animation: `slow-shift ${24 + idx * 4}s ease-in-out infinite alternate` }}
          />
        ))}
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{home.whyTitle}</h2>
        <div className="grid gap-6 lg:grid-cols-3">
          {home.whyParagraphs.map((paragraph) => (
            <div
              key={paragraph}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-6 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {paragraph}
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-8" id="solutions">
        <div>
          <h2 className="section-title">{home.suiteTitle}</h2>
          <p className="section-subtitle">{home.suiteDescription}</p>
        </div>
        <div className="grid three">
          {home.suiteItems.map((item) => (
            <div
              key={item.title}
              className="glass-panel group flex flex-col justify-between border border-[rgba(255,255,255,0.08)] p-6"
            >
              <div>
                <div className="text-lg font-semibold text-white">{item.title}</div>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
              <Link href={`/${locale}${item.href}`} className="learn-more-link">
                {item.linkLabel}
              </Link>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-8">
        <h2 className="section-title">{home.schemeTitle}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {home.schemeItems.map((item, index) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-6 text-sm leading-7 text-[var(--text-secondary)]"
            >
              <div className="mb-2 text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                {index + 1 < 10 ? `0${index + 1}` : index + 1}
              </div>
              {item}
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{home.joinTitle}</h2>
        <div className="grid two">
          {home.joinItems.map((item) => (
            <div
              key={item.title}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-6"
            >
              <div className="text-lg font-semibold text-white">{item.title}</div>
              <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-4 pb-24 text-center">
        <h2 className="section-title">{home.clientsTitle}</h2>
        <p className="section-subtitle mx-auto">
          <Link href={`/${locale}/clients`} className="button-secondary mt-4 inline-flex">
            {dict.common.nav
              .find((item) => item.children)
              ?.children?.find((child) => child.href === "/clients")?.label ?? "Clients"}
          </Link>
        </p>
      </AnimatedSection>
    </article>
  );
}
