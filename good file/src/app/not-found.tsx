import Link from "next/link";
import { Container, Eyebrow } from "@/components/Container";

export default function NotFound() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container>
        <Eyebrow>Page not found</Eyebrow>
        <h1 className="t-h1 mt-4 max-w-[18ch]">We can’t find that page.</h1>
        <p className="t-lead mt-5 max-w-lg text-muted">It may have moved. Try one of these instead.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">Back to home</Link>
          <Link href="/services" className="btn btn-secondary">Our services</Link>
          <Link href="/enquiry" className="btn btn-secondary">Make an enquiry</Link>
        </div>
      </Container>
    </section>
  );
}
