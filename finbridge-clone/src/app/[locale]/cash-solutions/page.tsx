import AnimatedSection from "@/components/animated-section";
import type { Locale } from "@/locales";
import { getDictionary } from "@/locales";

type Params = { locale: string };

export default async function CashSolutionsPage({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const content = dict.cashSolutions;

  return (
    <article className="page-container pb-20">
      <AnimatedSection className="space-y-6 pt-16">
        <span className="tag">{content.heroTitle}</span>
        <p className="section-subtitle">{content.heroSubtitle}</p>
      </AnimatedSection>

      <AnimatedSection className="space-y-4">
        <h2 className="section-title">{content.analysisTitle}</h2>
        <div className="space-y-4">
          {content.analysisParagraphs.map((paragraph) => (
            <div
              key={paragraph}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-5 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {paragraph}
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-5">
        <h2 className="section-title">{content.improvementsTitle}</h2>
        <div className="space-y-3">
          {content.improvementsList.map((item) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-4 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {item}
            </div>
          ))}
        </div>
        <div className="glass-panel border border-[rgba(255,255,255,0.08)] p-5 text-sm leading-7 text-[var(--text-secondary)]">
          {content.conclusion}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{content.staffTitle}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {content.staffPoints.map((item) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-4 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {item}
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{content.capabilitiesTitle}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {content.capabilitiesList.map((item) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-4 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {item}
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{content.securityTitle}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {content.securityList.map((item) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-4 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {item}
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{content.displayTitle}</h2>
        <div className="space-y-3">
          {content.displayList.map((item) => (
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
        <h2 className="section-title">{content.cashierSoftwareTitle}</h2>
        <div className="glass-panel border border-[rgba(255,255,255,0.08)] p-5 text-sm leading-7 text-[var(--text-secondary)]">
          {content.cashierSoftwareParagraph}
        </div>
        <div className="space-y-3">
          {content.cashierSoftwareList.map((item) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-4 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {item}
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{content.monitoringTitle}</h2>
        <div className="glass-panel space-y-4 border border-[rgba(255,255,255,0.08)] p-5 text-sm leading-7 text-[var(--text-secondary)]">
          <p>{content.monitoringDescription}</p>
          <p>{content.monitoringDetails}</p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{content.schemeTitle}</h2>
        <p className="section-subtitle">{content.schemeDescription}</p>
        <div className="glass-panel space-y-3 border border-[rgba(255,255,255,0.08)] p-6 text-sm leading-7 text-[var(--text-secondary)]">
          <p className="text-[var(--accent)]">{content.schemeAux}</p>
          {content.schemeItems.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="space-y-6 pb-16">
        <h2 className="section-title">{content.benefitsTitle}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {content.benefitsList.map((item) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-4 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {item}
            </div>
          ))}
        </div>
      </AnimatedSection>
    </article>
  );
}
