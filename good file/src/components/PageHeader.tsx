import Link from "next/link";
import type { ReactNode } from "react";
import { Container, Eyebrow } from "./Container";

export function PageHeader({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <header className="bg-white pb-12 pt-8 sm:pb-16 lg:pb-20 lg:pt-12">
      <Container>
        <Link href="/" className="t-small inline-block py-2 text-muted hover:text-primary">← Home</Link>
        <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="t-display mt-5 max-w-[22ch]">{title}</h1>
          </div>
          {lead && <p className="t-lead max-w-prose text-muted lg:col-span-5">{lead}</p>}
        </div>
        {children}
      </Container>
    </header>
  );
}
