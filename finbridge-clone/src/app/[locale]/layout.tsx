import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Locale, getDictionary, locales } from "@/locales";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

type LayoutParams = { locale: string };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<LayoutParams> }) {
  const { locale: rawLocale } = await params;
  if (!locales.includes(rawLocale as Locale)) {
    return {};
  }
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  return {
    title: `${dict.common.brand} — ${dict.common.tagline}`,
    description: dict.home.description,
    alternates: {
      canonical: `/${locale}`,
      languages: locales.reduce<Record<string, string>>((acc, lng) => {
        acc[lng] = `/${lng}`;
        return acc;
      }, {}),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<LayoutParams>;
}) {
  const { locale: rawLocale } = await params;
  if (!locales.includes(rawLocale as Locale)) {
    notFound();
  }
  const locale = rawLocale as Locale;
  const dictionary = getDictionary(locale);
  const { common } = dictionary;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader locale={locale} common={common} />
      <main>{children}</main>
      <SiteFooter common={common}>
        <div className="mt-6 text-xs text-[var(--text-muted)]">
          &copy; {new Date().getFullYear()} {common.brand}.{" "}
          <Link href={`/${locale}/contact`} className="underline-offset-4 hover:underline">
            {common.contact.title}
          </Link>
        </div>
      </SiteFooter>
    </div>
  );
}
