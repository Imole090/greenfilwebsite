import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow, Section } from "@/components/Container";
import { JumpChips } from "@/components/JumpChips";
import { PageHeader } from "@/components/PageHeader";
import { capabilities, company, mission, values, vision } from "@/lib/content";
import { photo } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Greenfil",
  description: "Greenfil Services Limited is a waste management and bioenergy solutions company turning waste into valuable resources and making clean, affordable energy accessible.",
};

const chips = [{ id: "who", label: "Who we are" }, { id: "what", label: "What we do" }, { id: "approach", label: "Approach" }, { id: "mission", label: "Mission & vision" }, { id: "company", label: "Company" }];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About us" title="About Greenfil" lead="Greenfil Services Limited is a waste management and bioenergy solutions company committed to turning waste into valuable resources, and to making clean, affordable energy accessible." />
      <JumpChips items={chips} />

      <Container><div className="relative aspect-[16/9] overflow-hidden sm:aspect-[21/9]"><Image src={photo(10)} alt="Workers building a concrete dome digester in an excavation on a construction site" fill priority sizes="100vw" className="object-cover" /></div></Container>

      <Section id="who">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Eyebrow className="lg:col-span-3">Who we are</Eyebrow>
          <div className="space-y-6 lg:col-span-9">
            <p className="t-h3 max-w-3xl">We provide innovative, efficient and environmentally responsible solutions that help individuals, businesses, residential estates, institutions and industries manage waste effectively and harness the energy potential of organic waste.</p>
            <p className="t-lead max-w-3xl text-muted">We believe waste is not merely a problem to be discarded. It is a valuable resource that can become useful products, renewable energy and sustainable environmental solutions.</p>
            <p className="t-lead max-w-3xl text-muted">{company.name}, also operating as {company.alsoOperatingAs}, is a registered Nigerian company (RC {company.rc}).</p>
          </div>
        </div>
      </Section>

      <Section id="what" tone="surface">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5"><Eyebrow>What we do</Eyebrow><h2 className="t-h2 mt-4 max-w-[18ch]">Design, installation and maintenance of waste treatment and biogas systems.</h2></div>
          <ul className="lg:col-span-7">{capabilities.map((c) => (<li key={c.title} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[minmax(0,16rem)_1fr] sm:gap-8"><h3 className="t-h4">{c.title}</h3><p className="t-body text-muted">{c.text}</p></li>))}</ul>
        </div>
        <div className="mt-14 grid grid-cols-3 gap-3 sm:gap-6">
          {[10, 12, 5].map((n) => (<div key={n} className="relative aspect-[3/4] overflow-hidden"><Image src={photo(n)} alt="Greenfil installation in progress" fill sizes="(min-width:1024px) 30vw, 33vw" className="object-cover" /></div>))}
        </div>
      </Section>

      <Section id="approach">
        <Eyebrow>Our approach</Eyebrow>
        <p className="t-h1 mt-5 max-w-4xl">Technical expertise, innovation and environmental responsibility, applied to the needs of each project.</p>
      </Section>

      <Section id="mission" tone="dark">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-10">
            <div><Eyebrow light>Our mission</Eyebrow><p className="t-h3 mt-4">{mission}</p></div>
            <div><Eyebrow light>Our vision</Eyebrow><p className="t-h3 mt-4">{vision}</p></div>
          </div>
          <ul>{values.map((v) => (<li key={v.title} className="grid gap-1 border-t border-leaf py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"><h3 className="t-h4">{v.title}</h3><p className="t-small text-tint">{v.text}</p></li>))}</ul>
        </div>
      </Section>

      <Section id="company">
        <dl className="grid gap-8 sm:grid-cols-3">
          {[["Company registration", `RC ${company.rc}`], ["Also operating as", company.alsoOperatingAs], ["Headquarters", company.headOffice]].map(([k, v]) => (
            <div key={k} className="border-t border-line pt-5"><dt className="t-eyebrow">{k}</dt><dd className="t-h4 mt-3">{v}</dd></div>
          ))}
        </dl>
      </Section>

      <section className="bg-tint py-16 sm:py-20"><Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div><h2 className="t-h2">Tell us about your property or project.</h2><p className="t-lead mt-3 max-w-xl text-muted">Call {company.phones[0]} or send an enquiry and we will get back to you.</p></div>
        <Link href="/enquiry" className="btn btn-primary self-start lg:self-auto">Make an enquiry</Link></Container></section>
    </>
  );
}
