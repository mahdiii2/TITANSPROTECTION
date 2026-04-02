import Link from "next/link";
import Image from "next/image";
import { site } from "./siteData";
import { IconMail, IconPhone, IconPin } from "./icons";
import { getCopy, hrefWithLocale, type Locale } from "./i18n";

export function Footer({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  return (
    <footer id="contact" className="border-t border-white/10 scroll-mt-24">
      <div className="container py-12">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-md border border-white/14 bg-white/5 overflow-hidden">
                <Image
                  src="/brand/logo.png"
                  alt="TITANS PROTECTION logo"
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain"
                />
              </span>
              <div className="text-sm font-semibold tracking-[0.18em] text-white/90">
                {site.name}
              </div>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-7 text-white/65">
              Entreprise congolaise spécialisée dans la sécurité privée et le gardiennage.
              Une approche professionnelle, disciplinée et structurée pour des clients
              institutionnels, entreprises et particuliers.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm text-white/70">
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <IconPhone className="h-4 w-4 text-white/65" />
                {site.phone} : customer service
              </a>
              <a
                href={`tel:${site.phoneAlt.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <IconPhone className="h-4 w-4 text-white/65" />
                {site.phoneAlt} : commercial service
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <IconMail className="h-4 w-4 text-white/65" />
                {site.email}
              </a>
              <a
                href={`mailto:${site.emailAlt}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <IconMail className="h-4 w-4 text-white/65" />
                {site.emailAlt}
              </a>
              <div className="inline-flex items-center gap-2 text-white/60">
                <IconPin className="h-4 w-4 text-white/55" />
                {site.address}
              </div>
              <div className="mt-2 text-xs text-white/50">
                RCCM : {site.rccm}
                <br />
                National Identification: {site.nationalId}
                <br />
                NIF: {site.nif}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="text-xs font-semibold tracking-[0.2em] text-white/80">
              {copy.footer.linksTitle}
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {copy.nav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={hrefWithLocale(locale, l.href)}
                    className="text-white/65 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="text-xs font-semibold tracking-[0.2em] text-white/80">
              {copy.footer.servicesTitle}
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {copy.footer.serviceCategories.map((label) => (
                <li key={label} className="text-white/65">
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 self-start">
            <div className="text-xs font-semibold tracking-[0.2em] text-white/80">
              {copy.footer.contactTitle}
            </div>
            <div className="mt-4 panel-strong rounded-xl">
              <div className="p-5">
                <div className="text-sm font-semibold text-white/90">
                  {copy.footer.contactCardTitle}
                </div>
                <p className="mt-2 whitespace-pre-line text-sm leading-7 text-white/65">
                  {copy.footer.contactCardText}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary w-full"
                  >
                    {copy.footer.contactButton}
                  </a>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(
                      "Demande — TITANS PROTECTION",
                    )}`}
                    className="btn btn-secondary w-full"
                  >
                    {copy.footer.emailButton}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rule my-8" />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-white/50">
            © {new Date().getFullYear()} {site.name}. {copy.footer.rights}
          </div>
          <div className="text-xs text-white/45">
            {copy.footer.motto}
          </div>
        </div>
      </div>
    </footer>
  );
}

