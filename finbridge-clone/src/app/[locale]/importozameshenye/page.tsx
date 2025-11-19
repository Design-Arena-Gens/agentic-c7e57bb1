import AnimatedSection from "@/components/animated-section";
import type { Locale } from "@/locales";
import { getDictionary } from "@/locales";

type Params = { locale: string };

export default async function ImportSubstitutionPage({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const content = dict.importSubstitution;

  return (
    <article className="page-container pb-20">
      <AnimatedSection className="space-y-6 pt-16">
        <span className="tag">{content.heroTitle}</span>
        <p className="section-subtitle">{content.heroDescription}</p>
      </AnimatedSection>

      <AnimatedSection className="space-y-5">
        <h2 className="section-title">{content.reasonsTitle}</h2>
        <div className="space-y-3">
          {content.reasonsList.map((item) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-5 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {item}
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{content.productsTitle}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {content.productsList.map((item) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-5 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {item}
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{content.casesTitle}</h2>
        <div className="glass-panel border border-[rgba(255,255,255,0.08)] p-6 text-sm leading-7 text-[var(--text-secondary)]">
          {content.casesDescription}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{content.supportTitle}</h2>
        <div className="glass-panel border border-[rgba(255,255,255,0.08)] p-6 text-sm leading-7 text-[var(--text-secondary)]">
          {content.supportDescription}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6 pb-20 text-center">
        <h2 className="section-title">{content.contactTitle}</h2>
        <p className="section-subtitle mx-auto max-w-3xl">{content.contactDescription}</p>
        <a href={`mailto:${dict.common.contact.email}`} className="button-primary mx-auto">
          {content.contactButton}
        </a>
      </AnimatedSection>
    </article>
  );
}
