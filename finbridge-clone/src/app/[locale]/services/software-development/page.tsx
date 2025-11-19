import AnimatedSection from "@/components/animated-section";
import type { Locale } from "@/locales";
import { getDictionary } from "@/locales";

type Params = { locale: string };

export default async function SoftwareDevelopmentPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const content = dict.softwareDevelopment;

  return (
    <article className="page-container pb-20">
      <AnimatedSection className="space-y-6 pt-16">
        <span className="tag">{content.heroTitle}</span>
        <h1 className="section-title">{content.heroSubtitle}</h1>
        <p className="section-subtitle">{content.overview}</p>
      </AnimatedSection>

      <AnimatedSection className="grid gap-4 md:grid-cols-3">
        {content.values.map((value) => (
          <div
            key={value}
            className="glass-panel border border-[rgba(255,255,255,0.08)] p-5 text-sm leading-7 text-[var(--text-secondary)]"
          >
            {value}
          </div>
        ))}
      </AnimatedSection>

      <AnimatedSection className="space-y-4">
        <div className="section-title text-2xl">{content.servicesIntro}</div>
        <div className="space-y-3">
          {content.servicesList.map((item) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-5 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {item}
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-4">
        <h2 className="section-title">{content.technologiesTitle}</h2>
        <div className="glass-panel border border-[rgba(255,255,255,0.08)] p-6 text-sm leading-7 text-[var(--text-secondary)]">
          {content.technologiesList[0]}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-4 pb-20">
        <h2 className="section-title">{content.offerTitle}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {content.offerList.map((item) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-5 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {item}
            </div>
          ))}
        </div>
      </AnimatedSection>
    </article>
  );
}
