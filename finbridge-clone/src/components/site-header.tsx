'use client';

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import type { Locale, LocaleContent } from "@/locales";
import LanguageSwitcher from "@/components/language-switcher";

type Props = {
  locale: Locale;
  common: LocaleContent["common"];
};

export default function SiteHeader({ locale, common }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setOpen(false);
  const isActive = (href: string) => pathname?.startsWith(`/${locale}${href === "/" ? "" : href}`);

  const renderNavItems = () =>
    common.nav.map((item) => (
      <div key={item.label} className="relative group">
        <Link
          href={`/${locale}${item.href}`}
          className={`px-4 py-2 rounded-full transition-colors ${
            isActive(item.href)
              ? "bg-[rgba(125,211,252,0.18)] text-[var(--accent)]"
              : "text-[var(--text-secondary)] hover:text-white"
          }`}
          onClick={closeMenu}
        >
          {item.label}
        </Link>
        {item.children && (
          <div className="absolute left-0 mt-2 hidden min-w-[220px] flex-col gap-1 rounded-2xl border border-[rgba(255,255,255,0.065)] bg-[rgba(17,19,36,0.92)] p-3 backdrop-blur-lg shadow-xl group-hover:flex">
            {item.children.map((child) => (
              <Link
                key={child.label}
                href={`/${locale}${child.href}`}
                className="rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[rgba(125,211,252,0.15)] hover:text-white"
                onClick={closeMenu}
              >
                {child.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    ));

  return (
    <header className="sticky top-0 z-50 backdrop-blur-2xl">
      <div className="mx-auto flex w-[min(1200px,94vw)] items-center justify-between rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[rgba(10,12,25,0.72)] px-6 py-4 shadow-[0_16px_64px_rgba(6,7,23,0.55)]">
        <Link href={`/${locale}`} className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--gradient-1)] via-[var(--gradient-3)] to-[var(--gradient-2)] blur-sm opacity-80" />
            <div className="relative grid h-11 w-11 place-items-center rounded-full bg-[rgba(12,14,30,0.85)] text-lg font-semibold text-white">
              FB
            </div>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold tracking-wider text-white uppercase">
              {common.brand}
            </span>
            <span className="text-xs text-[var(--text-muted)]">{common.tagline}</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">{renderNavItems()}</nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher locale={locale} languageNames={common.languageNames} />
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(255,255,255,0.15)] text-white lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-3 w-[min(420px,92vw)] rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[rgba(10,12,25,0.92)] p-6 shadow-[0_18px_60px_rgba(6,7,23,0.5)] lg:hidden"
          >
            <div className="flex flex-col gap-2 text-base text-white">
              {common.nav.map((item) => (
                <div key={item.label} className="flex flex-col gap-2">
                  <Link
                    href={`/${locale}${item.href}`}
                    className="rounded-2xl border border-transparent px-4 py-2 text-[var(--text-secondary)] transition hover:border-[rgba(125,211,252,0.3)] hover:bg-[rgba(125,211,252,0.12)] hover:text-white"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 flex flex-col gap-1 border-l border-[rgba(255,255,255,0.08)] pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={`/${locale}${child.href}`}
                          className="rounded-xl px-3 py-2 text-sm text-[var(--text-muted)] transition hover:bg-[rgba(125,211,252,0.12)] hover:text-white"
                          onClick={closeMenu}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6">
              <LanguageSwitcher locale={locale} languageNames={common.languageNames} />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
