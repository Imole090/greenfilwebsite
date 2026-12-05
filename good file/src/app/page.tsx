import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow, Section } from "@/components/Container";
import { HeroCarousel } from "@/components/HeroCarousel";
import { Faq } from "@/components/Faq";
import { company, faqs, problems, products, projects, steps, trustFacts, values, telHref } from "@/lib/content";
import { heroSlides, photo } from "@/lib/images";

export default function HomePage() {
  const featured = [projects[3], projects[4], projects[2]];
  return (
    <>
      <HeroCarousel slides={heroSlides.map((s) => ({ src: photo(s.n), alt: s.alt, position: s.position, mobilePosition: s.mobilePosition }))}>
        <Eyebrow light>{company.tagline}</Eyebrow>
        <h1 className="t-display mt-5 max-w-[16ch] sm:mt-6">Turning waste into clean, usable energy.</h1>
        <p className="t-lead mt-5 max-w-[34rem] text-white sm:mt-7">
          <span className="sm:hidden">Practical biogas and sewage treatment systems.</span>
          <span className="hidden sm:inline">Biodigesters, sewage treatment and biogas plants for homes, estates and businesses.</span>
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 sm:mt-9">
          <Link href="/enquiry" className="btn btn-inverse">Make an enquiry</Link>
          <Link href="/services" className="btn btn-link-light">Explore Our Options →</Link>
        </div>
        <p className="t-small mt-7 hidden text-tint lg:block">Or call <a className="underline" href={telHref(company.phones[0])}>{company.phones[0]}</a> · {company.hours}</p>
      </HeroCarousel>

      <section aria-label="Greenfil at a glance" className="border-b border-line bg-surface">
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4 lg:py-12">
            {trustFacts.map((f) => (
              <div key={f.label} className="border-t-2 border-primary pt-4">
                <dt className="font-serif text-2xl text-primary lg:text-3xl">{f.value}</dt>
                <dd className="t-small mt-1 text-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* About + mission & vision */}
      <Section id="about" tone="tint">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden lg:col-span-5 lg:aspect-[4/5]">
            <Image src={photo(10)} alt="Workers building a concrete dome digester in an excavation" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>About Greenfil</Eyebrow>
            <h2 className="t-h2 mt-4 max-w-[20ch]">Practical systems that turn waste into a resource.</h2>
            <p className="t-lead mt-6 max-w-[40rem] text-muted">Greenfil Services Limited designs, installs and maintains biodigesters, sewage treatment systems and biogas plants for homes, estates and businesses in Lagos, Ogun and Osun States.</p>
            <div className="mt-8 grid gap-6 border-t border-line pt-8 sm:grid-cols-2 sm:gap-10">
              <div><h3 className="t-eyebrow">Our mission</h3><p className="t-body mt-2 text-muted">Affordable, reliable and environmentally sustainable waste management and renewable energy solutions.</p></div>
              <div><h3 className="t-eyebrow">Our vision</h3><p className="t-body mt-2 text-muted">To become a leading waste management and bioenergy solutions provider in Africa.</p></div>
            </div>
            <p className="t-small mt-6 text-muted">{values.map((v) => v.title).join(" · ")}</p>
            <Link href="/about" className="btn btn-primary mt-8">Learn More About Us</Link>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Problems we solve</Eyebrow>
            <h2 className="t-h2 mt-4 max-w-[18ch]">Waste is a problem. With the right system, it is also a resource.</h2>
          </div>
          <ul className="lg:col-span-7">
            {problems.map((p) => (
              <li key={p.title} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8">
                <h3 className="t-h4">{p.title}</h3><p className="t-body text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="solutions" tone="surface">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div><Eyebrow>What we offer</Eyebrow><h2 className="t-h2 mt-4">Our core products</h2></div>
          <p className="t-small text-muted">Designed, installed and maintained by Greenfil</p>
        </div>
        <ul className="mt-10 sm:mt-12">
          {products.map((p) => (
            <li key={p.slug} className="border-t border-line">
              <Link href={`/services#${p.slug}`} className="group grid gap-4 py-8 sm:grid-cols-[3rem_minmax(0,1fr)] lg:grid-cols-[3rem_minmax(0,22rem)_minmax(0,1fr)_12rem] lg:items-start lg:gap-8">
                <span className="t-small font-medium text-link">{p.number}</span>
                <div><h3 className="t-h3 group-hover:text-primary">{p.name}</h3><p className="t-caption mt-2 text-muted">{p.tag}</p></div>
                <p className="t-body text-muted sm:col-start-2 lg:col-start-3">{p.short}</p>
                {p.figures[0] && <div className="sm:col-start-2 lg:col-start-4 lg:text-right"><p className="font-serif text-xl text-primary lg:text-2xl">{p.figures[0].value}</p><p className="t-small text-muted">{p.figures[0].label}</p></div>}
              </Link>
            </li>
          ))}
        </ul>
        <div className="border-t border-line pt-8"><Link href="/services" className="btn btn-secondary">Compare the products and make an enquiry →</Link></div>
      </Section>

      <Section id="how" tone="dark">
        <Eyebrow light>How a Greenfil system works</Eyebrow>
        <h2 className="t-h2 mt-4 max-w-[22ch]">Every waste stream becomes a resource.</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-leaf pt-5">
              <div className="relative mb-6 aspect-[4/3] overflow-hidden"><Image src={photo(s.photo)} alt={s.alt} fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover" /></div>
              <p className="t-small text-tint">0{i + 1}</p>
              <h3 className="t-h3 mt-1">{s.title}</h3>
              <p className="t-body mt-3 text-tint">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="projects">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div><Eyebrow>Our work</Eyebrow><h2 className="t-h2 mt-4">Selected projects</h2></div>
          <p className="t-small text-muted">Notable projects across Lagos, Ogun and Osun States</p>
        </div>
        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0">
          {featured.map((p, i) => (
            <li key={p.id} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <Link href={`/projects#${p.id}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden"><Image src={photo(p.photo)} alt={p.alt} fill sizes="(min-width:640px) 33vw, 80vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" /></div>
                <p className="t-caption mt-5 text-link">Project 0{i + 1}</p>
                <h3 className="t-h3 mt-2 group-hover:text-primary">{p.title}</h3>
                <p className="t-small mt-2 text-muted">{p.location}. {p.system}.</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="t-small mt-3 text-muted sm:hidden" aria-hidden>Swipe to see more →</p>
        <p className="t-body mt-10 max-w-3xl text-muted">Notable projects include Chido Poly Factory Ltd, Top Crowns Hotel, RCCG Osun Province 1 HQ, RCCG Praise Parish, Power line Estate and Isheri Estate.</p>
        <Link href="/projects" className="btn btn-secondary mt-8">View all projects →</Link>
      </Section>

      <Section id="faq" tone="surface">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4"><Eyebrow>Questions</Eyebrow><h2 className="t-h2 mt-4 max-w-[14ch]">Common questions</h2><p className="t-body mt-5 max-w-sm text-muted">Can't find your answer? Call {company.phones[0]}. We are open 24 hours, every day.</p></div>
          <div className="lg:col-span-8"><Faq items={faqs} /></div>
        </div>
      </Section>

      <section className="on-dark relative isolate overflow-hidden bg-ink py-20 text-white sm:py-28">
        <Image src={photo(6)} alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/80" />
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl"><h2 className="t-h2">Tell us about your property or project.</h2>
            <p className="t-lead mt-4 text-tint">Call {company.phones.join(", ")} or send an enquiry and we will get back to you.</p></div>
          <Link href="/enquiry" className="btn btn-inverse self-start lg:self-auto">Make an enquiry</Link>
        </Container>
      </section>
    </>
  );
}
