"use client";

import { useEffect, useMemo, useRef, useState } from "react";

function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

function parseAnimatedValue(raw: string) {
  const digits = raw.match(/\d+/)?.[0] ?? "0";
  const n = Number(digits);
  const i = raw.indexOf(digits);
  const prefix = i > 0 ? raw.slice(0, i) : "";
  const suffix = i >= 0 ? raw.slice(i + digits.length) : "";
  return { n: Number.isFinite(n) ? n : 0, prefix, suffix };
}

export function AnimatedStat({
  label,
  value,
  durationMs = 900,
}: {
  label: string;
  value: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { n, prefix, suffix } = useMemo(() => parseAnimatedValue(value), [value]);
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setVisible(true);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (prefersReducedMotion()) {
      setCurrent(n);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / durationMs);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setCurrent(Math.round(eased * n));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, n, durationMs]);

  return (
    <div ref={ref} className="panel rounded-xl">
      <div className="p-5">
        <div className="text-xs font-semibold tracking-[0.26em] text-white/55">{label}</div>
        <div className="mt-2 text-xl font-semibold text-white/92 sm:text-2xl">
          {prefix}
          {visible ? current : 0}
          {suffix}
        </div>
      </div>
    </div>
  );
}

