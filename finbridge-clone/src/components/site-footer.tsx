import Link from "next/link";
import { FaFacebookF, FaTwitter } from "react-icons/fa";
import type { PropsWithChildren } from "react";
import type { LocaleContent } from "@/locales";

type Props = PropsWithChildren<{
  common: LocaleContent["common"];
}>;

export default function SiteFooter({ common, children }: Props) {
  return (
    <footer className="mt-24 border-t border-[rgba(255,255,255,0.06)] bg-[rgba(8,10,23,0.86)]">
      <div className="mx-auto flex w-[min(1200px,94vw)] flex-col gap-12 py-12 lg:flex-row lg:justify-between">
        <div className="max-w-md space-y-4">
          <div className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
            {common.tagline}
          </div>
          <div className="text-3xl font-semibold text-white">{common.brand}</div>
          <div className="flex items-center gap-3 text-[var(--text-muted)]">
            <span>{common.contact.address}</span>
          </div>
          <div className="text-sm text-[var(--text-secondary)]">
            <div>{common.contact.phonePrimary}</div>
            <div>{common.contact.phoneSecondary}</div>
            <div>{common.contact.email}</div>
          </div>
          <div className="flex items-center gap-3 pt-4">
            <a
              href={common.social[0]?.href ?? "#"}
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(14,16,34,0.6)] text-white transition hover:border-[rgba(125,211,252,0.4)]"
            >
              <FaFacebookF size={16} />
            </a>
            <a
              href={common.social[1]?.href ?? "#"}
              aria-label="Twitter"
              className="grid h-10 w-10 place-items-center rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(14,16,34,0.6)] text-white transition hover:border-[rgba(125,211,252,0.4)]"
            >
              <FaTwitter size={16} />
            </a>
          </div>
        </div>

        <div className="grid flex-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="mb-3 text-sm font-semibold text-white uppercase tracking-[0.14em]">
              {common.quickLinksTitle}
            </div>
            <ul className="flex flex-col gap-2 text-sm text-[var(--text-secondary)]">
              {common.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href.startsWith("/") ? link.href : `/${link.href}`}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-3 text-sm font-semibold text-white uppercase tracking-[0.14em]">
              {common.contact.title}
            </div>
            <div className="space-y-2 text-sm text-[var(--text-secondary)]">
              <p>{common.contact.address}</p>
              <p>{common.contact.phonePrimary}</p>
              <p>{common.contact.phoneSecondary}</p>
              <p>{common.contact.email}</p>
            </div>
          </div>
          <div>
            <div className="mb-3 text-sm font-semibold text-white uppercase tracking-[0.14em]">
              Finbridge
            </div>
            <p className="text-sm text-[var(--text-secondary)]">{common.tagline}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-[rgba(255,255,255,0.04)] bg-[rgba(5,7,18,0.8)] py-6 text-center text-sm text-[var(--text-muted)]">
        {children}
      </div>
    </footer>
  );
}
