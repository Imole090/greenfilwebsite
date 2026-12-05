"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
];

/** Fixed bottom navigation for phones: five destinations, the current page marked, Enquire always a call to action. */
export function MobileTabBar() {
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] sm:hidden">
      <ul className="grid h-14 grid-cols-5">
        {tabs.map((t) => (
          <li key={t.href} className="contents">
            <Link href={t.href} aria-current={active(t.href) ? "page" : undefined}
              className={`flex items-center justify-center border-t-[3px] text-xs tracking-wide ${active(t.href) ? "border-primary font-semibold text-primary" : "border-transparent text-muted"}`}>
              {t.label}
            </Link>
          </li>
        ))}
        <li className="contents">
          <Link href="/enquiry" aria-current={pathname.startsWith("/enquiry") ? "page" : undefined}
            className="flex items-center justify-center bg-primary text-xs font-semibold tracking-wide text-white">Enquire</Link>
        </li>
      </ul>
    </nav>
  );
}
