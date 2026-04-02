import type { ReactNode } from "react";
import { Footer } from "../ui/Footer";
import { Navbar } from "../ui/Navbar";
import { normalizeLocale, type Locale } from "../ui/i18n";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw) as Locale;

  return (
    <>
      <Navbar locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </>
  );
}

