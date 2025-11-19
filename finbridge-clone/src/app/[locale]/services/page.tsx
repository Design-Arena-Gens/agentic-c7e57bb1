import Link from "next/link";
import AnimatedSection from "@/components/animated-section";
import type { Locale } from "@/locales";
import { getDictionary } from "@/locales";

type Params = { locale: string };

export default async function ServicesIndexPage({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);

  return (
    <article className="page-container pb-20">
      <AnimatedSection className="space-y-6 pt-16 text-center">
        <span className="tag">{dict.common.nav.find((item) => item.href === "/services")?.label}</span>
        <h1 className="section-title">
          {dict.softwareDevelopment.heroTitle} / {dict.consultingPage.title}
        </h1>
      </AnimatedSection>

      <AnimatedSection className="grid gap-6 md:grid-cols-2">
        <div className="glass-panel flex flex-col gap-4 border border-[rgba(255,255,255,0.08)] p-6">
          <div className="text-lg font-semibold text-white">{dict.softwareDevelopment.heroTitle}</div>
          <p className="text-sm leading-7 text-[var(--text-secondary)]">
            {dict.softwareDevelopment.heroSubtitle}
          </p>
          <Link href={`/${locale}/services/software-development`} className="learn-more-link mt-auto">
            {dict.softwareDevelopment.heroTitle}
          </Link>
        </div>
        <div className="glass-panel flex flex-col gap-4 border border-[rgba(255,255,255,0.08)] p-6">
          <div className="text-lg font-semibold text-white">{dict.consultingPage.title}</div>
          <p className="text-sm leading-7 text-[var(--text-secondary)]">
            {dict.consultingPage.description}
          </p>
          <Link href={`/${locale}/services/consulting`} className="learn-more-link mt-auto">
            {dict.consultingPage.title}
          </Link>
        </div>
      </AnimatedSection>
    </article>
  );
}
