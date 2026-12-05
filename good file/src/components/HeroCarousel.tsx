"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { Container } from "./Container";

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => { const m = window.matchMedia(query); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
function useTabHidden() {
  return useSyncExternalStore(
    (cb) => { document.addEventListener("visibilitychange", cb); return () => document.removeEventListener("visibilitychange", cb); },
    () => document.hidden,
    () => false,
  );
}

export type HeroSlide = { src: string; alt: string; position: string; mobilePosition: string };

/**
 * Full-screen, self-advancing hero. The text layer is fixed; only the photograph changes.
 * - advances automatically (default 4 s, clamped to 2-5 s) with a ~1 s crossfade
 * - loads the first photograph first, the others one at a time
 * - pauses while the tab is hidden
 * - has per-photograph buttons for manual navigation
 */
export function HeroCarousel({ slides, interval = 4000, fade = 1000, children }: { slides: HeroSlide[]; interval?: number; fade?: number; children: ReactNode }) {
  const iv = Math.min(5000, Math.max(2000, interval));
  const [active, setActive] = useState(0);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const tabHidden = useTabHidden();
  const [rendered, setRendered] = useState<number[]>([0, 1]);
  const n = slides.length;

  const go = useCallback((i: number) => {
    const next = ((i % n) + n) % n;
    setActive(next);
    setRendered((r) => Array.from(new Set([...r, next, (next + 1) % n])));
  }, [n]);

  useEffect(() => {
    if (reducedMotion || tabHidden) return;
    const t = setTimeout(() => go(active + 1), iv);
    return () => clearTimeout(t);
  }, [active, reducedMotion, tabHidden, iv, go]);

  return (
    <section aria-roledescription="carousel" aria-label="Greenfil project photographs"
      className="on-dark relative isolate flex min-h-[32.5rem] flex-col overflow-hidden bg-ink text-white sm:min-h-[44rem] lg:min-h-[calc(100svh-5rem)]">
      <div className="absolute inset-0 -z-10">
        {slides.map((s, i) => (
          <div key={s.src} data-active={i === active} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`} aria-hidden={i !== active}
            className="hero-slide absolute inset-0 transition-opacity ease-in-out" style={{ opacity: i === active ? 1 : 0, transitionDuration: `${fade}ms` }}>
            {rendered.includes(i) && (
              <Image src={s.src} alt={s.alt} fill sizes="100vw" priority={i === 0} quality={80}
                className="hero-img object-cover" style={{ "--pd": s.position, "--pm": s.mobilePosition } as CSSProperties} />
            )}
          </div>
        ))}
        {/* readability: strongest behind the text */}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgba(15,42,26,.95)_0%,rgba(15,42,26,.82)_46%,rgba(15,42,26,.3)_78%,rgba(15,42,26,.55)_100%)] lg:bg-[linear-gradient(90deg,rgba(15,42,26,.9)_0%,rgba(15,42,26,.84)_38%,rgba(15,42,26,.45)_68%,rgba(15,42,26,.22)_100%)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-72 bg-gradient-to-t from-ink/70 to-transparent lg:block" />
      </div>

      <Container className="flex flex-1 flex-col justify-end pb-24 pt-10 sm:pb-28 lg:justify-center lg:pb-24">
        {children}
      </Container>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <Container className="flex items-center gap-4 pb-6 sm:pb-8">
          <div role="group" aria-label="Choose a photograph" className="flex flex-1 gap-1.5 sm:max-w-[28.75rem]">
            {slides.map((s, i) => (
              <button key={s.src} type="button" aria-label={`Show photograph ${i + 1} of ${n}`} aria-current={i === active} onClick={() => go(i)} className="group relative h-7 flex-1">
              </button>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
