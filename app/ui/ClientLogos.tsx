"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

type Logo = {
  src: string;
  alt: string;
  /** Wide / landscape mark (e.g. logo + wordmark) — scales to card width */
  fit?: "default" | "wide";
};

export function ClientLogos({ logos }: { logos: Logo[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  /** Default true so first client paint matches SSR (no window on server). Real value set after mount. */
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setActive(true);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const trackLogos = reduced ? logos : [...logos, ...logos];
  const sliderVars = { ["--client-count" as string]: logos.length } as CSSProperties;

  return (
    <div ref={ref} className={["hero-frame", "client-frame", active ? "is-active" : ""].join(" ")}>
      <div className="p-7 sm:p-10">
        <div className="client-slider" style={sliderVars}>
          <div className={["client-slider-track", active && !reduced ? "is-running" : ""].join(" ")}>
            {trackLogos.map((logo, idx) => {
              const duplicate = !reduced && idx >= logos.length;
              return (
                <div key={`${logo.src}-${idx}`} className="client-tile client-slide-item" aria-hidden={duplicate}>
                  <Image
                    src={logo.src}
                    alt={duplicate ? "" : logo.alt}
                    width={logo.fit === "wide" ? 640 : 520}
                    height={logo.fit === "wide" ? 200 : 260}
                    className={["client-logo", logo.fit === "wide" ? "client-logo--wide" : ""].filter(Boolean).join(" ")}
                    priority={idx < 4}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

