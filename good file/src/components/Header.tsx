"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "./Container";
import { company, nav, telHref, whatsappHref } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white pt-[env(safe-area-inset-top)]">
      <Container className="flex h-16 items-center gap-6 lg:h-20">
        <Link href="/" aria-label={`${company.name}, home`} className="shrink-0">
          <Image src="/images/brand/greenfil-logo.png" alt="Greenfil" width={619} height={180} priority className="h-9 w-auto lg:h-11" />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}
              className={`border-b-2 py-2 text-[15px] font-medium transition-colors ${isActive(item.href) ? "border-primary text-primary" : "border-transparent hover:border-leaf"}`}>
              {item.label}
            </Link>
          ))}
          <Link href="/enquiry" className="btn btn-primary">Make an enquiry</Link>
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:hidden">
          <Link href="/enquiry" className="btn btn-primary hidden sm:inline-flex">Enquire</Link>
          <button type="button" className="btn btn-secondary" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[calc(4rem+env(safe-area-inset-top))] z-40 overflow-y-auto bg-white lg:hidden">
          <Container className="py-6">
            <ul>
              {nav.map((item) => (
                <li key={item.href} className="border-t border-line first:border-t-0">
                  <Link href={item.href} onClick={() => setOpen(false)} aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block py-4 font-serif text-2xl ${isActive(item.href) ? "text-primary" : ""}`}>{item.label}</Link>
                </li>
              ))}
              <li className="border-t border-line">
                <Link href="/enquiry" onClick={() => setOpen(false)} className="block py-4 font-serif text-2xl">Enquiry</Link>
              </li>
            </ul>
            <div className="mt-6 space-y-3 border-t border-line pt-6">
              {company.phones.map((p) => (<a key={p} href={telHref(p)} className="block py-1 text-lg">{p}</a>))}
              <a href={`mailto:${company.email}`} className="block py-1 text-muted">{company.email}</a>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-3 w-full">Chat on WhatsApp ↗</a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
