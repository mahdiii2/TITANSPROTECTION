"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { site } from "./siteData";
import { getCopy, hrefWithLocale, type Locale } from "./i18n";

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY || 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return y;
}

export function Navbar({ locale }: { locale: Locale }) {
  const y = useScrollY();
  const isRaised = y > 12;
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const copy = useMemo(() => getCopy(locale), [locale]);
  const topLinks = useMemo(() => copy.nav, [copy.nav]);

  function switchLocale(next: Locale) {
    const rawHash = typeof window !== "undefined" ? window.location.hash : "";
    // Ensure we only ever keep a single hash segment (e.g. "#who"), not "#who#why".
    const cleanHash = rawHash ? `#${rawHash.slice(1).split("#")[0]}` : "";
    router.push(`/${next}${cleanHash}`);
  }

  return (
    <header
      className={[
        "sticky top-0 z-50",
        "bg-black/70 supports-[backdrop-filter]:bg-black/55 supports-[backdrop-filter]:backdrop-blur",
        isRaised ? "border-b border-white/10" : "border-b border-transparent",
      ].join(" ")}
    >
      <div className="container">
        <div className="flex items-center justify-between py-5">
          <Link href={`/${locale}`} className="group inline-flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-md border border-white/14 bg-white/5 overflow-hidden">
              <Image
                src="/brand/logo.png"
                alt="TITANS PROTECTION logo"
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
                priority
              />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-[0.18em] text-white/92">
                {site.name}
              </div>
              <div className="text-xs text-white/55">{copy.ui.brandTagline}</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {topLinks.map((l) => (
              <Link
                key={l.href}
                href={hrefWithLocale(locale, l.href)}
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <Link href={hrefWithLocale(locale, "#contact")} className="btn btn-primary px-4">
              {copy.cta.primary}
            </Link>
            <div className="flex items-center gap-1 rounded-md border border-white/12 bg-white/4 p-1">
              <button
                type="button"
                onClick={() => switchLocale("fr")}
                className={[
                  "px-2.5 py-1 text-xs font-semibold tracking-[0.18em] transition-colors rounded",
                  locale === "fr" ? "bg-white/7 text-white/85" : "text-white/55 hover:text-white/75",
                ].join(" ")}
                aria-pressed={locale === "fr"}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => switchLocale("en")}
                className={[
                  "px-2.5 py-1 text-xs font-semibold tracking-[0.18em] transition-colors rounded",
                  locale === "en" ? "bg-white/7 text-white/85" : "text-white/55 hover:text-white/75",
                ].join(" ")}
                aria-pressed={locale === "en"}
              >
                EN
              </button>
            </div>
          </nav>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-md border border-white/14 bg-white/5 px-3 py-2 text-sm text-white/85 hover:bg-white/7 transition-colors"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1.5">
              <span className="h-px w-5 bg-white/80" />
              <span className="h-px w-5 bg-white/65" />
              <span className="h-px w-5 bg-white/50" />
            </span>
          </button>
        </div>

        {open ? (
          <div className="pb-5 lg:hidden">
            <div className="panel-strong rounded-xl">
              <div className="p-4 flex flex-col gap-2">
                {topLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={hrefWithLocale(locale, l.href)}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/6 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                ))}
                <div className="rule my-2" />
                <Link
                  href={hrefWithLocale(locale, "#contact")}
                  onClick={() => setOpen(false)}
                  className="btn btn-primary w-full"
                >
                  {copy.cta.primary}
                </Link>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="btn btn-secondary w-full"
                >
                  Call {site.phone}
                </a>
                <div className="mt-2 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => switchLocale("fr")}
                    className={[
                      "text-xs font-semibold tracking-[0.18em] px-3 py-1 rounded-md border border-white/12",
                      locale === "fr" ? "bg-white/7 text-white/85" : "text-white/55 hover:text-white/75",
                    ].join(" ")}
                  >
                    FR
                  </button>
                  <button
                    type="button"
                    onClick={() => switchLocale("en")}
                    className={[
                      "text-xs font-semibold tracking-[0.18em] px-3 py-1 rounded-md border border-white/12",
                      locale === "en" ? "bg-white/7 text-white/85" : "text-white/55 hover:text-white/75",
                    ].join(" ")}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}

