"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { Container, Eyebrow } from "@/components/Container";
import { company, whatsappHref } from "@/lib/content";

type Last = { name: string; location: string; product: string; message: string; phone: string };

export default function EnquirySentPage() {
  // read the saved enquiry summary (sessionStorage is not available while rendering on the server)
  const raw = useSyncExternalStore(
    () => () => {},
    () => { try { return sessionStorage.getItem("greenfil:lastEnquiry"); } catch { return null; } },
    () => null,
  );
  const last = useMemo<Last | null>(() => { try { return raw ? (JSON.parse(raw) as Last) : null; } catch { return null; } }, [raw]);

  const message = last
    ? `Hello Greenfil, my name is ${last.name}. I have just sent an enquiry on your website about ${last.product} (${last.location}). ${last.message}`
    : "Hello Greenfil, I have just sent an enquiry on your website.";

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl">
          <div aria-hidden className="grid size-[4.5rem] place-items-center rounded-full bg-tint font-serif text-3xl text-primary">✓</div>
          <Eyebrow className="mt-8">Enquiry sent</Eyebrow>
          <h1 className="t-h1 mt-4">Thank you. Your enquiry has been sent.</h1>
          <p className="t-lead mt-5 text-muted">Greenfil will get back to you. For a faster reply, send the same details on WhatsApp, or call {company.phones[0]}. We are open 24 hours, every day.</p>

          {last && (
            <dl className="mt-8 divide-y divide-line border-y border-line text-[15px]">
              {[["Name", last.name], ["Location", last.location], ["Product", last.product]].map(([k, val]) => (
                <div key={k} className="flex gap-4 py-3"><dt className="w-28 shrink-0 text-muted">{k}</dt><dd className="font-medium">{val}</dd></div>
              ))}
            </dl>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Send these details on WhatsApp ↗</a>
            <Link href="/" className="btn btn-secondary">Back to home</Link>
            <Link href="/projects" className="btn btn-link">See our projects →</Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
