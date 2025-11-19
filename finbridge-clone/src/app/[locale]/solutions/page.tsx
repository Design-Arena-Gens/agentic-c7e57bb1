import Link from "next/link";
import AnimatedSection from "@/components/animated-section";
import type { Locale } from "@/locales";
import { getDictionary } from "@/locales";

type Params = { locale: string };

export default async function SolutionsPage({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const { home, solutionsPage } = dict;

  return (
    <article className="page-container pb-20">
      <AnimatedSection className="space-y-6 pt-16">
        <span className="tag">{solutionsPage.title}</span>
        <h1 className="section-title">{home.suiteTitle}</h1>
        <p className="section-subtitle">{solutionsPage.description}</p>
      </AnimatedSection>

      <AnimatedSection className="grid three gap-6">
        {home.suiteItems.map((item) => (
          <div
            key={item.title}
            className="glass-panel flex flex-col gap-4 border border-[rgba(255,255,255,0.08)] p-6"
          >
            <div className="text-lg font-semibold text-white">{item.title}</div>
            <p className="text-sm leading-7 text-[var(--text-secondary)]">{item.description}</p>
            <Link href={`/${locale}${item.href}`} className="learn-more-link mt-auto">
              {item.linkLabel}
            </Link>
          </div>
        ))}
      </AnimatedSection>

      <AnimatedSection className="space-y-6">
        <h2 className="section-title">{home.schemeTitle}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {home.schemeItems.map((item) => (
            <div
              key={item}
              className="glass-panel border border-[rgba(255,255,255,0.08)] p-6 text-sm leading-7 text-[var(--text-secondary)]"
            >
              {item}
            </div>
          ))}
        </div>
      </AnimatedSection>
    </article>
  );
}
