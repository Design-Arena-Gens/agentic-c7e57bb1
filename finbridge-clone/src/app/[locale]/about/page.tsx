import AnimatedSection from "@/components/animated-section";
import type { Locale } from "@/locales";
import { getDictionary } from "@/locales";

type Params = { locale: string };

export default async function AboutPage({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const { about } = dict;

  return (
    <article className="page-container pb-20">
      <AnimatedSection className="space-y-6 pt-16">
        <span className="tag">{about.title}</span>
        <h1 className="section-title">{about.introTitle}</h1>
        <div className="glass-panel space-y-4 border border-[rgba(255,255,255,0.08)] p-6 text-[var(--text-secondary)]">
          {about.introParagraphs.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-7">
              {paragraph}
            </p>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{about.missionTitle}</h2>
        <div className="space-y-4">
          {about.missionParagraphs.map((paragraph) => (
            <div
              key={paragraph}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-5 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {paragraph}
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{dict.home.joinTitle}</h2>
        <div className="grid two">
          {about.highlights.map((highlight) => (
            <div
              key={highlight.title}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-6"
            >
              <div className="text-lg font-semibold text-white">{highlight.title}</div>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </article>
  );
}
