import Link from "next/link";
import AnimatedSection from "@/components/animated-section";
import type { Locale } from "@/locales";
import { getDictionary } from "@/locales";

type Params = { locale: string };

export default async function ConsultingPage({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const content = dict.consultingPage;

  return (
    <article className="page-container pb-20">
      <AnimatedSection className="space-y-6 pt-16 text-center">
        <span className="tag">{content.title}</span>
        <h1 className="section-title">{content.title}</h1>
        <p className="section-subtitle mx-auto max-w-3xl">{content.description}</p>
        <Link href={`/${locale}/contact`} className="button-primary mx-auto">
          {dict.common.contact.title}
        </Link>
      </AnimatedSection>
    </article>
  );
}
