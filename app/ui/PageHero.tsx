import Link from "next/link";

export function PageHero({
  kicker,
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  kicker?: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(1000px 520px at 70% 10%, rgba(139, 92, 246, 0.16), transparent 60%), radial-gradient(900px 520px at 0% 0%, rgba(167, 139, 250, 0.10), transparent 60%)",
        }}
      />
      <div className="container relative py-14 sm:py-16">
        {kicker ? <div className="pill">{kicker}</div> : null}
        <h1 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-white/95 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-sm leading-7 text-white/70 sm:text-base">
          {description}
        </p>
        {primaryHref && primaryLabel ? (
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href={primaryHref} className="btn btn-primary">
              {primaryLabel}
            </Link>
            {secondaryHref && secondaryLabel ? (
              <Link href={secondaryHref} className="btn btn-secondary">
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

