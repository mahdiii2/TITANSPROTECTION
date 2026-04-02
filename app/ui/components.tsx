import Link from "next/link";
import type { ReactNode } from "react";

export function SectionHeader({
  kicker,
  title,
  description,
  align = "left",
}: {
  kicker?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={["flex flex-col gap-3", alignCls].join(" ")}>
      {kicker ? <div className="eyebrow">{kicker}</div> : null}
      <h2 className="text-balance text-2xl font-semibold tracking-tight text-white/92 sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-pretty text-sm leading-7 text-white/65 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Stat({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="panel rounded-xl">
      <div className="p-5">
        <div className="text-xs font-semibold tracking-[0.26em] text-white/55">{label}</div>
        <div className="mt-2 text-xl font-semibold text-white/92 sm:text-2xl">{value}</div>
        {note ? <div className="mt-2 text-sm text-white/60">{note}</div> : null}
      </div>
    </div>
  );
}

export function IconCard({
  icon,
  title,
  description,
  href,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  href?: string;
}) {
  const inner = (
    <div className="group border-b border-white/10 py-6">
      <div className="flex items-start gap-4">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-white/12 bg-white/4 text-[var(--accent)]">
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex items-baseline justify-between gap-4">
            <div className="text-base font-semibold text-white/92">{title}</div>
            {href ? (
              <span className="text-sm font-semibold text-white/55 group-hover:text-white/80 transition-colors">
                →{/* subtle */}
              </span>
            ) : null}
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-white/65">{description}</p>
        </div>
      </div>
    </div>
  );

  return href ? <Link href={href}>{inner}</Link> : inner;
}

export function QuoteCard({
  quote,
  name,
  org,
}: {
  quote: string;
  name: string;
  org: string;
}) {
  return (
    <div className="panel rounded-xl h-full">
      <div className="p-7">
        <p className="text-sm leading-7 text-white/78">“{quote}”</p>
        <div className="mt-6 rule" />
        <div className="mt-5">
          <div className="text-sm font-semibold text-white/92">{name}</div>
          <div className="text-xs text-white/55">{org}</div>
        </div>
      </div>
    </div>
  );
}

export function CTASection({
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
}) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container">
        <div className="hero-frame">
          <div className="relative overflow-hidden rounded-[1rem]">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(900px 280px at 12% 0%, rgba(139, 92, 246, 0.14), transparent 60%), linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
              }}
            />
            <div className="relative p-7 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <h3 className="text-balance text-2xl font-semibold tracking-tight text-white/92 sm:text-3xl">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                    {description}
                  </p>
                </div>
                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:min-w-[230px]">
                    <Link href={primaryHref} className="btn btn-primary w-full">
                      {primaryLabel}
                    </Link>
                    <Link href={secondaryHref} className="btn btn-secondary w-full">
                      {secondaryLabel}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

