import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow, Section } from "@/components/Container";
import { JumpChips } from "@/components/JumpChips";
import { PageHeader } from "@/components/PageHeader";
import { company, notableProjects, projects } from "@/lib/content";
import { photo } from "@/lib/images";

export const metadata: Metadata = {
  title: "Projects",
  description: "Greenfil biodigesters and sewage treatment plants installed across Lagos, Ogun and Osun States, for churches, hotels, estates and homes.",
};

export default function ProjectsPage() {
  const chips = [...projects.map((p, i) => ({ id: p.id, label: `Project ${i + 1}` })), { id: "notable", label: "Notable" }];
  return (
    <>
      <PageHeader eyebrow="Projects" title="Notable projects" lead="Greenfil systems at work across Lagos, Ogun and Osun States. More photographs and details are added as they are approved." />
      <JumpChips items={chips} />

      {projects.map((p, i) => {
        const flip = i % 2 === 1;
        return (
          <Section key={p.id} id={p.id} tone={flip ? "surface" : "white"} className="!py-12 sm:!py-20 lg:!py-24" label={p.title}>
            <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
              <div className={`relative aspect-[4/3] overflow-hidden lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                <Image src={photo(p.photo)} alt={p.alt} fill sizes="(min-width:1024px) 55vw, 100vw" priority={i === 0} className="object-cover" />
              </div>
              <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                <p className="t-eyebrow">Project {String(i + 1).padStart(2, "0")}</p>
                <h2 className="t-h3 mt-3">{p.title}</h2>
                <p className="t-body mt-4 text-muted">{p.description}</p>
                <dl className="mt-6 border-t border-line text-[15px]">
                  {[["Location", p.location], ["Service delivered", p.service], ["System installed", p.system], ["Scope", p.scope]].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3"><dt className="font-medium">{k}</dt><dd className="text-muted">{v}</dd></div>
                  ))}
                </dl>
                <Link href={`/enquiry`} className="btn btn-link mt-4">Discuss a similar project →</Link>
              </div>
            </article>
          </Section>
        );
      })}

      <Section id="notable" tone="dark">
        <Eyebrow light>Notable projects</Eyebrow>
        <h2 className="t-h2 mt-4 max-w-[18ch]">Projects across Ogun and Osun States.</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {notableProjects.map((g) => (<div key={g.group}><h3 className="t-caption text-tint">{g.group}</h3><ul className="mt-4">{g.items.map((it) => (<li key={it} className="border-t border-leaf py-4 text-lg">{it}</li>))}</ul></div>))}
        </div>
      </Section>

      <section className="bg-tint py-16 sm:py-20"><Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div><h2 className="t-h2">Planning a similar project?</h2><p className="t-lead mt-3 max-w-xl text-muted">Tell us about your property and we will advise on the right system. Call {company.phones[0]}.</p></div>
        <Link href="/enquiry" className="btn btn-primary self-start lg:self-auto">Make an enquiry</Link></Container></section>
    </>
  );
}
