import Image from "next/image";
import AnimatedSection from "@/components/animated-section";
import type { Locale } from "@/locales";
import { getDictionary } from "@/locales";

type Params = { locale: string };

export default async function ClientsPage({ params }: { params: Promise<Params> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const content = dict.clientsPage;

  return (
    <article className="page-container pb-20">
      <AnimatedSection className="space-y-6 pt-16 text-center">
        <span className="tag">{content.title}</span>
        <h1 className="section-title">{content.title}</h1>
        <p className="section-subtitle mx-auto max-w-3xl">{content.intro}</p>
      </AnimatedSection>

      <AnimatedSection className="grid gap-8">
        {content.clients.map((client) => (
          <div
            key={client.name}
            className="glass-panel grid gap-6 border border-[rgba(255,255,255,0.08)] p-6 md:grid-cols-[180px,1fr]"
          >
            <div className="flex items-center justify-center">
              <div className="relative h-24 w-40">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  sizes="160px"
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
            <div className="space-y-3 text-sm leading-7 text-[var(--text-secondary)]">
              <div className="text-lg font-semibold text-white">{client.name}</div>
              <p>{client.summary}</p>
              {client.details && <p>{client.details}</p>}
              {client.extra && <p>{client.extra}</p>}
              {client.highlight && <p>{client.highlight}</p>}
              {client.repeated && <p>{client.repeated}</p>}
            </div>
          </div>
        ))}
      </AnimatedSection>
    </article>
  );
}
