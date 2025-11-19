import AnimatedSection from "@/components/animated-section";
import type { Locale } from "@/locales";
import { getDictionary } from "@/locales";

type Params = { locale: string };

export default async function ContactPage({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const content = dict.contactPage;
  const contact = dict.common.contact;

  return (
    <article className="page-container pb-20">
      <AnimatedSection className="space-y-6 pt-16">
        <span className="tag">{dict.common.contact.title}</span>
        <h1 className="section-title">{content.heroTitle}</h1>
      </AnimatedSection>

      <AnimatedSection className="grid gap-6 md:grid-cols-2">
        <div className="glass-panel space-y-3 border border-[rgba(255,255,255,0.08)] p-6 text-sm text-[var(--text-secondary)]">
          <div>
            <strong className="block text-sm text-white">{content.addressLabel}</strong>
            <span>{contact.address}</span>
          </div>
          <div>
            <strong className="block text-sm text-white">{content.emailLabel}</strong>
            <span>{contact.email}</span>
          </div>
          <div>
            <strong className="block text-sm text-white">{content.phoneLabel}</strong>
            <div>{contact.phonePrimary}</div>
            <div>{contact.phoneSecondary}</div>
          </div>
        </div>

        <div className="glass-panel space-y-3 border border-[rgba(255,255,255,0.08)] p-6 text-sm text-[var(--text-secondary)]">
          <strong className="block text-sm text-white">{content.formTitle}</strong>
          <p>{content.formNote}</p>
        </div>
      </AnimatedSection>
    </article>
  );
}
