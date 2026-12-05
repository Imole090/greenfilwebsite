"use client";

import { useEffect, useState } from "react";

/** Sticky "Jump to" row for phones and tablets so long pages can be navigated without endless scrolling. */
export function JumpChips({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }); },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav aria-label="Jump to a section" className="sticky top-16 z-30 border-b border-line bg-white lg:hidden">
      <ul className="no-scrollbar mx-auto flex max-w-[1440px] items-center gap-2 overflow-x-auto px-5 py-2 sm:px-10">
        <li className="shrink-0 pr-1 text-xs font-medium text-muted">Jump to</li>
        {items.map((i) => (
          <li key={i.id} className="shrink-0">
            <a href={`#${i.id}`} onClick={go(i.id)} aria-current={active === i.id ? "true" : undefined}
              className={`block rounded-full border px-3.5 py-2 text-[13px] font-medium ${active === i.id ? "border-primary bg-primary text-white" : "border-line bg-surface text-primary"}`}>
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
