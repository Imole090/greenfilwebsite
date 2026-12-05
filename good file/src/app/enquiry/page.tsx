import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Container, Eyebrow, Section } from "@/components/Container";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JumpChips } from "@/components/JumpChips";
import { company, telHref, whatsappHref } from "@/lib/content";
import { photo } from "@/lib/images";

export const metadata: Metadata = {
  title: "Make an enquiry",
  description: "Tell Greenfil about your property or project. Call, send a message or use the enquiry form. We are open 24 hours, every day.",
};

const chips = [{ id: "form", label: "Enquiry form" }, { id: "visit", label: "Visit us" }];
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent("1A Aderonke Elegbede Street, Ipaja, Lagos, Nigeria")}&output=embed`;

export default function EnquiryPage() {
  return (
    <>
      <header className="bg-white pb-10 pt-8 sm:pb-14 lg:pb-16 lg:pt-12">
        <Container>
          <Link href="/" className="t-small inline-block py-2 text-muted hover:text-primary">← Home</Link>
          <div className="mt-4 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Eyebrow>Enquiry</Eyebrow>
              <h1 className="t-h1 mt-5 max-w-[16ch]">Tell us about your property or project.</h1>
              <p className="t-lead mt-6 max-w-[32rem] text-muted">Share a few details and Greenfil will advise on the right system. We are open 24 hours, every day.</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden lg:col-span-6"><Image src={photo(15)} alt="Concrete dome digester with a block-walled chamber in an excavation" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></div>
          </div>
        </Container>
      </header>
      <JumpChips items={chips} />

      <Section id="form" tone="surface" className="!pt-12 sm:!pt-16">
        <div className="grid items-start lg:grid-cols-12">
          <div className="border border-line bg-white p-6 sm:p-10 lg:col-span-8 lg:p-14">
            <h2 className="t-h3 mb-8">Your enquiry</h2>
            <Suspense fallback={null}><EnquiryForm /></Suspense>
          </div>
          <aside className="on-dark bg-ink p-6 text-white sm:p-10 lg:col-span-4 lg:h-full lg:p-10">
            <p className="t-eyebrow !text-leaf">Prefer to talk?</p>
            <h2 className="t-h3 mt-3">Call or message us any time.</h2>
            <div className="mt-6 border-t border-primary pt-4"><p className="t-caption text-leaf">Call</p>{company.phones.map((p) => (<a key={p} href={telHref(p)} className="mt-1 block py-1 text-lg">{p}</a>))}</div>
            <div className="mt-4 border-t border-primary pt-4"><p className="t-caption text-leaf">Email</p><a href={`mailto:${company.email}`} className="mt-1 block break-all py-1 text-lg">{company.email}</a></div>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-inverse mt-6 w-full sm:w-auto">Chat on WhatsApp ↗</a>
            <div className="mt-8 border-t border-primary pt-6"><p className="t-caption text-leaf">What happens next</p>
              <ol className="mt-4 space-y-3 text-[15px]">{["Tell us what you need", "We get back to you", "We advise on the right system"].map((s, i) => (<li key={s} className="flex gap-4"><span className="text-leaf">0{i + 1}</span>{s}</li>))}</ol></div>
          </aside>
        </div>
      </Section>

      <Section id="visit">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <iframe title="Map showing the Greenfil head office in Ipaja, Lagos" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[4/3] w-full border border-line lg:aspect-[16/10]" />
          </div>
          <div className="lg:col-span-5">
            <Eyebrow>Visit us</Eyebrow>
            <h2 className="t-h2 mt-4">Our offices</h2>
            <dl className="mt-8 text-[17px]">
              {[["Head office", company.headOffice], ["Additional address", company.additionalAddress], ["Opening hours", company.hours]].map(([k, v]) => (
                <div key={k} className="border-t border-line py-5"><dt className="t-caption text-link">{k}</dt><dd className="mt-2">{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </Section>
    </>
  );
}
