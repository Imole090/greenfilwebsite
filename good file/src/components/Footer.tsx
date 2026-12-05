import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { company, nav, products, telHref, whatsappHref } from "@/lib/content";

export function Footer() {
  return (
    <footer className="on-dark bg-ink pb-[calc(4.5rem+env(safe-area-inset-bottom))] pt-16 text-white sm:pb-8 sm:pt-20 lg:pt-24">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Greenfil, home" className="inline-block bg-white px-4 py-3">
              <Image src="/images/brand/greenfil-logo.png" alt="Greenfil" width={619} height={180} className="h-10 w-auto" />
            </Link>
            <p className="t-h4 mt-5 max-w-sm">{company.tagline}</p>
            <p className="t-body mt-3 max-w-sm text-tint">{company.description}</p>
          </div>

          <FooterColumn title="Pages" className="lg:col-span-2">
            {nav.map((n) => (<li key={n.href}><Link href={n.href} className="inline-block py-1.5 hover:underline">{n.label}</Link></li>))}
            <li><Link href="/enquiry" className="inline-block py-1.5 hover:underline">Enquiry</Link></li>
          </FooterColumn>

          <FooterColumn title="Solutions" className="lg:col-span-2">
            {products.map((p) => (<li key={p.slug}><Link href={`/services#${p.slug}`} className="inline-block py-1.5 hover:underline">{p.name}</Link></li>))}
          </FooterColumn>

          <FooterColumn title="Talk to us" className="lg:col-span-4">
            {company.phones.map((p) => (<li key={p}><a href={telHref(p)} className="inline-block py-1.5 hover:underline">{p}</a></li>))}
            <li><a href={`mailto:${company.email}`} className="inline-block break-all py-1.5 hover:underline">{company.email}</a></li>
            <li className="pt-3"><a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-inverse">Chat on WhatsApp ↗</a></li>
          </FooterColumn>
        </div>

        <div className="mt-14 grid gap-8 border-t border-primary pt-10 sm:grid-cols-3 lg:gap-10">
          <Block title="Head office">{company.headOffice}</Block>
          <Block title="Additional address">{company.additionalAddress}</Block>
          <Block title="Opening hours">{company.hours}</Block>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-primary pt-6 text-sm text-tint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p>RC {company.rc} · also operating as {company.alsoOperatingAs}</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="t-caption text-leaf">{title}</h2>
      <ul className="mt-4 space-y-1 text-[15px]">{children}</ul>
    </div>
  );
}
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (<div><h2 className="t-caption text-leaf">{title}</h2><p className="mt-3 text-[15px] leading-6">{children}</p></div>);
}
