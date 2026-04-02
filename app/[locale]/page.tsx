import Link from "next/link";
import Image from "next/image";
import { ImageBreak } from "../ui/ImageBreak";
import { SectionHeader } from "../ui/components";
import { AnimatedStat } from "../ui/AnimatedStat";
import { IconBadge, IconBolt, IconShield, IconUsers } from "../ui/icons";
import { benefits, stats } from "../ui/siteData";
import { getCopy, normalizeLocale } from "../ui/i18n";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const c = getCopy(locale);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage: "url(/brand/photo-convoy.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[var(--bg2)]" />
        </div>

        <div className="container relative py-20 sm:py-24 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="eyebrow">{c.home.hero.eyebrow}</div>
              <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
                <span className="text-gradient">{c.home.hero.headlineA}</span> {c.home.hero.headlineB}
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-base leading-8 text-white/72">
                {c.home.hero.body}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#services" className="btn btn-primary">
                  {c.home.hero.primary}
                </a>
                <a href="#who" className="btn btn-secondary">
                  {c.home.hero.secondary}
                </a>
              </div>
              <div className="mt-10 text-sm text-white/58">{c.home.hero.trust}</div>
            </div>

            <div className="lg:col-span-5">
              <div className="hero-frame">
                <div className="p-7 sm:p-9">
                  <div className="eyebrow">{c.home.heroPanel.kicker}</div>
                  <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2">
                    {stats.map((s) => (
                      <AnimatedStat key={s.label} label={s.label} value={s.value} />
                    ))}
                  </div>
                  <div className="mt-8 rule" />
                  <div className="mt-6 grid gap-4">
                    {[
                      { icon: <IconUsers className="h-5 w-5" />, ...c.home.heroPanel.points[0] },
                      { icon: <IconShield className="h-5 w-5" />, ...c.home.heroPanel.points[1] },
                      { icon: <IconBolt className="h-5 w-5" />, ...c.home.heroPanel.points[2] },
                    ].map((x) => (
                      <div key={x.title} className="flex items-start gap-4">
                        <div className="grid h-10 w-10 place-items-center rounded-md border border-white/12 bg-white/4 text-[var(--accent)]">
                          {x.icon}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white/92">{x.title}</div>
                          <div className="mt-1 text-sm leading-7 text-white/65">{x.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About preview */}
      <section id="who" className="py-20 sm:py-24 scroll-mt-24">
        <div className="container">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <SectionHeader kicker={c.home.who.kicker} title={c.home.who.title} description={c.home.who.desc} />
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href="#services" className="btn btn-primary">
                  {c.home.who.primary}
                </a>
                <a href="#why" className="btn btn-secondary">
                  {c.home.who.secondary}
                </a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="panel-strong rounded-2xl">
                <div className="p-8 sm:p-10">
                  <div className="grid gap-10 sm:grid-cols-2">
                    <div>
                      <div className="eyebrow">{c.home.who.missionK}</div>
                      <p className="mt-5 text-sm leading-7 text-white/70">{c.home.whoData.mission}</p>
                    </div>
                    <div>
                      <div className="eyebrow">{c.home.who.valuesK}</div>
                      <ul className="mt-5 space-y-2 text-sm text-white/70">
                        {c.home.whoData.values.map((v) => (
                          <li key={v} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 rounded-sm bg-[var(--accent)]" />
                            <span>{v}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-10 rule" />
                  <div className="mt-8 grid gap-6 sm:grid-cols-3">
                    {c.home.whoPanel.bullets.map((x) => (
                      <div key={x.k}>
                        <div className="text-sm font-semibold text-white/92">{x.k}</div>
                        <div className="mt-2 text-sm leading-7 text-white/65">{x.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ImageBreak src="/brand/break-who-services.png" alt={c.home.imageBreaks.a1} />

      {/* Services (do not change layout) */}
      <section id="services" className="scroll-mt-24 border-y border-white/10 py-20 sm:py-24">
        <div className="container">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(320px,420px)_1fr] lg:gap-20">
            <div className="max-w-[420px]">
              <div className="eyebrow">{c.home.services.kicker}</div>
              <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {c.home.services.title}
              </h2>
              <p className="mt-6 text-base leading-8 text-white/72">
                {c.home.services.desc}
              </p>
              <div className="mt-8 space-y-3 text-sm leading-7 text-white/60">
                {c.home.services.bullets.map((t) => (
                  <div key={t} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-sm bg-[var(--accent)]" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-white/12 bg-white/5 text-[var(--accent)]">
                    <IconShield className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{c.home.services.blocks[0].title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/70">
                      {c.home.services.blocks[0].body}
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-white/12 bg-white/5 text-[var(--accent)]">
                    <IconUsers className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{c.home.services.blocks[1].title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/70">
                      {c.home.services.blocks[1].body}
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-white/12 bg-white/5 text-[var(--accent)]">
                    <IconBadge className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{c.home.services.blocks[2].title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/70">
                      {c.home.services.blocks[2].body}
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-white/12 bg-white/5 text-[var(--accent)]">
                    <IconBolt className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{c.home.services.blocks[3].title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/70">
                      {c.home.services.blocks[3].body}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="#industries" className="btn btn-primary">
                  {c.home.services.primary}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ImageBreak src="/brand/break-services-why.png" alt={c.home.imageBreaks.a4} />

      {/* Why TITANS */}
      <section id="why" className="py-20 sm:py-24 scroll-mt-24">
        <div className="container">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(340px,440px)_minmax(0,1fr)] lg:gap-20">
            <div className="max-w-[32rem]">
              <SectionHeader kicker={c.home.why.kicker} title={c.home.why.title} description={c.home.why.desc} />
            </div>
            <div className="space-y-10">
              <div className="grid gap-5 sm:grid-cols-2">
                {c.home.whyPoints.map((x) => (
                  <div key={x.k} className="panel rounded-2xl">
                    <div className="p-7 sm:p-8">
                      <div className="eyebrow">{x.k}</div>
                      <div className="mt-5 text-sm leading-7 text-white/70">{x.v}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="panel-strong rounded-2xl">
                <div className="p-8 sm:p-10">
                  <div className="eyebrow">{c.home.why.benefitsK}</div>
                  <p className="mt-5 max-w-4xl text-sm leading-7 text-white/70">
                    {locale === "fr"
                      ? benefits.description
                      : "With our well-trained staff, we offer quality service that meets international security standards and is fully tailored to your needs. In case of damage, we have taken out a professional liability insurance policy."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ImageBreak src="/brand/break-why-industries.png" alt={c.home.imageBreaks.a2} />

      {/* Industries */}
      <section id="industries" className="py-20 sm:py-24 scroll-mt-24 border-y border-white/10">
        <div className="container">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(340px,440px)_minmax(0,1fr)] lg:gap-20">
            <div className="max-w-[32rem]">
              <SectionHeader kicker={c.home.industries.kicker} title={c.home.industries.title} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {c.home.industries.items.map((x) => (
                <div key={x} className="panel rounded-2xl">
                  <div className="p-7 sm:p-8">
                    <div className="text-base font-semibold text-white/92">{x}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ImageBreak src="/brand/break-industries-projects.png" alt={c.home.imageBreaks.a3} />

      {/* Featured projects */}
      <section id="projects" className="py-20 sm:py-24 scroll-mt-24">
        <div className="container">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(340px,440px)_minmax(0,1fr)] lg:gap-20">
            <div className="max-w-[32rem]">
              <SectionHeader title={c.home.projects.title} description={c.home.projects.desc} />
            </div>
            <div className="space-y-7">
              {c.home.projects.items.map((p) => (
                <div key={p.title} className="hero-frame">
                  <div className="p-8 sm:p-10">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <div className="text-2xl font-semibold text-white/94">{p.title}</div>
                      <div className="text-sm text-white/55">{p.sector}</div>
                    </div>
                    <div className="mt-8 grid gap-8 xl:grid-cols-3">
                      <div>
                        <div className="eyebrow">{c.home.projects.challenge}</div>
                        <div className="mt-4 text-sm leading-7 text-white/70">{p.c}</div>
                      </div>
                      <div>
                        <div className="eyebrow">{c.home.projects.approach}</div>
                        <div className="mt-4 text-sm leading-7 text-white/70">{p.s}</div>
                      </div>
                      <div>
                        <div className="eyebrow">{c.home.projects.result}</div>
                        <div className="mt-4 text-sm leading-7 text-white/70">{p.r}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 sm:py-24 scroll-mt-24">
        <div className="container">
          <div className="max-w-3xl">
            <SectionHeader kicker={c.home.testimonials.kicker} title={c.home.testimonials.title} />
          </div>

          <div className="mt-10 hero-frame">
            <div className="p-7 sm:p-10">
              <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
                {[
                  { src: "/brand/clients/soficom-transfert.png", alt: "SOFICOM TRANSFERT" },
                  { src: "/brand/clients/bleu-sat.png", alt: "BLEU SAT" },
                  { src: "/brand/clients/congo-plus.png", alt: "CONGO Plus" },
                  { src: "/brand/clients/pepsi.png", alt: "PEPSI" },
                  { src: "/brand/clients/ok-plast.png", alt: "OK plast" },
                ].map((logo) => (
                  <div
                    key={logo.src}
                    className="grid h-28 place-items-center rounded-2xl border border-white/10 bg-white/[0.02] px-8"
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={420}
                      height={220}
                      className="h-20 w-auto max-w-[15rem] object-contain opacity-95 transition hover:opacity-100"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Presence (DRC map) */}
      <section className="py-20 sm:py-24 border-y border-white/10">
        <div className="container">
          <div className="max-w-3xl">
            <SectionHeader
              kicker={c.home.presence.kicker}
              title={c.home.presence.title}
              description={c.home.presence.description}
            />
          </div>

          <div className="mt-10 hero-frame">
            <div className="p-5 sm:p-7">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-black/40">
                <Image
                  src="/brand/presence-drc.png"
                  alt={c.home.presence.alt}
                  width={1920}
                  height={1080}
                  priority={false}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recruitment section removed per request */}
    </div>
  );
}

