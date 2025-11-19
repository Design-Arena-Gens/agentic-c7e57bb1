import AnimatedSection from "@/components/animated-section";
import type { Locale } from "@/locales";
import { getDictionary } from "@/locales";

type Params = { locale: string };

export default async function AdmPage({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const content = dict.admPage;

  return (
    <article className="page-container pb-24">
      <AnimatedSection className="space-y-6 pt-20 text-center">
        <span className="tag">{content.title}</span>
        <h1 className="section-title">{content.redirectNote}</h1>
        <p className="section-subtitle mx-auto max-w-2xl">{content.redirectDescription}</p>
        <a
          className="button-primary mx-auto"
          href={content.target}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content.target}
        </a>
      </AnimatedSection>
    </article>
  );
}
