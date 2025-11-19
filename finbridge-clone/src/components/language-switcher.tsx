'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale, LocaleContent } from "@/locales";

type Props = {
  locale: Locale;
  languageNames: LocaleContent["common"]["languageNames"];
};

const orderedLocales: Locale[] = ["ru", "uz", "en"];

export default function LanguageSwitcher({ locale, languageNames }: Props) {
  const pathname = usePathname();
  const segments = pathname?.split("/") ?? [];

  const buildHref = (target: Locale) => {
    const rest = segments.slice(2).join("/");
    const suffix = rest ? `/${rest}` : "";
    return `/${target}${suffix}`;
  };

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(15,17,33,0.8)] px-2 py-1">
      {orderedLocales.map((lng) => (
        <Link
          key={lng}
          href={buildHref(lng)}
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] transition ${
            lng === locale
              ? "bg-gradient-to-r from-[var(--gradient-1)] to-[var(--gradient-3)] text-white shadow-[0_8px_24px_rgba(35,104,255,0.35)]"
              : "text-[var(--text-muted)] hover:text-white"
          }`}
        >
          {languageNames[lng]}
        </Link>
      ))}
    </div>
  );
}
