import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow, Section } from "@/components/Container";
import { JumpChips } from "@/components/JumpChips";
import { PageHeader } from "@/components/PageHeader";
import { company, edge, products } from "@/lib/content";
import { photo } from "@/lib/images";

export const metadata: Metadata = {
  title: "Services and solutions",
  description: "Anaerobic sewage treatment plants, household biogas systems, the Greenfil biodigester and industrial biogas systems, designed, installed and maintained by Greenfil.",
};

export default function ServicesPage() {
  const chips = [...products.map((p) => ({ id: p.slug, label: p.name.replace("Anaerobic sewage treatment plant", "Sewage treatment").replace("Household biogas system", "Household biogas").replace("Greenfil biodigester", "Biodigester").replace("Industrial biogas systems", "Industrial biogas") })), { id: "edge", label: "Our edge" }];
  return (
    <>
      <PageHeader eyebrow="Services" title="Our core products" lead="Greenfil designs, installs and maintains waste treatment and biogas systems. Choose the product that fits your property, then make an enquiry." />
      <JumpChips items={chips} />

      {products.map((p, i) => {
        const flip = i % 2 === 1;
        return (
          <Section key={p.slug} id={p.slug} tone={flip ? "surface" : "white"} label={p.name}>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-20">
              <div className={flip ? "lg:order-2" : ""}>
                <p className="t-eyebrow">{p.number} · {p.tag}</p>
                <h2 className="t-h1 mt-4">{p.name}</h2>
                <p className="t-lead mt-6 max-w-xl text-muted">{p.intro}</p>
                {p.figures.length > 0 && (
                  <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-12">
                    {p.figures.map((f) => (<div key={f.label}><dt className="font-serif text-3xl text-primary lg:text-4xl">{f.value}</dt><dd className="t-small mt-1 max-w-[11rem] text-muted">{f.label}</dd></div>))}
                  </dl>
                )}
                {p.lists.map((l) => (
                  <div key={l.title} className="mt-9">
                    <h3 className="t-eyebrow">{l.title}</h3>
                    <ul className="mt-3 border-t border-line">{l.items.map((it) => (<li key={it} className="border-b border-line py-3 text-[15px] leading-6">{it}</li>))}</ul>
                  </div>
                ))}
                <Link href={`/enquiry?product=${encodeURIComponent(p.slug === "sewage-treatment" ? "Anaerobic sewage treatment plant" : p.slug === "household-biogas" ? "Household biogas system" : p.slug === "biodigester" ? "Greenfil biodigester" : "Industrial biogas systems")}`} className="btn btn-primary mt-9">{p.cta}</Link>
              </div>
              <div className={`relative aspect-[4/5] overflow-hidden ${flip ? "lg:order-1" : ""}`}>
                <Image src={photo(p.photo)} alt={p.photoAlt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
              </div>
            </div>
          </Section>
        );
      })}

      <Section id="edge" tone="dark">
        <Eyebrow light>Technical and environmental edge</Eyebrow>
        <h2 className="t-h2 mt-4 max-w-[20ch]">Built around a circular economy.</h2>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {edge.map((e) => (<div key={e.title} className="border-t-2 border-leaf pt-5"><h3 className="t-h4">{e.title}</h3><p className="t-small mt-3 text-tint">{e.text}</p></div>))}
        </div>
      </Section>

      <section className="bg-tint py-16 sm:py-20">
        <Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div><h2 className="t-h2">Not sure which system fits?</h2><p className="t-lead mt-3 max-w-xl text-muted">Tell us about your property and we will advise. Call {company.phones[0]} or send an enquiry.</p></div>
          <Link href="/enquiry" className="btn btn-primary self-start lg:self-auto">Make an enquiry</Link>
        </Container>
      </section>
    </>
  );
}
