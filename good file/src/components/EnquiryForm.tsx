"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { company, productOptions, telHref } from "@/lib/content";

type Values = { name: string; email: string; phone: string; location: string; product: string; message: string; website: string };
type Errors = Partial<Record<keyof Values, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!emailRe.test(v.email.trim())) e.email = "Enter a valid email address, for example name@company.com";
  if (v.phone.trim() && !/^[+\d][\d\s()-]{6,}$/.test(v.phone.trim())) e.phone = "Enter a valid phone number, or leave this blank.";
  if (v.location.trim().length < 2) e.location = "Tell us the town and state where the project is.";
  if (!v.product) e.product = "Choose the product you are interested in, or “Not sure yet”.";
  if (v.message.trim().length < 10) e.message = "Add a few details about your property or project (at least 10 characters).";
  return e;
}

export function EnquiryForm() {
  const router = useRouter();
  const params = useSearchParams();
  const initialProduct = productOptions.find((p) => p === params.get("product")) ?? "";
  const [v, setV] = useState<Values>({ name: "", email: "", phone: "", location: "", product: initialProduct, message: "", website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...v, [k]: e.target.value };
    setV(next);
    if (touched[k]) setErrors(validate(next));     // errors clear as soon as the field is fixed
  };
  const blur = (k: keyof Values) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrors(validate(v)); };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(v);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, location: true, product: true, message: true });
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      (document.getElementById(`f-${first}`) as HTMLElement | null)?.focus();     // focus moves to the first error
      return;
    }
    setStatus("sending"); setServerError("");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Something went wrong.");
      sessionStorage.setItem("greenfil:lastEnquiry", JSON.stringify({ name: v.name, location: v.location, product: v.product, message: v.message, phone: v.phone }));
      router.push("/enquiry/sent");
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const field = "mt-2 block w-full min-h-[3.25rem] border bg-white px-4 py-3 text-base text-ink placeholder:text-muted/80 focus:outline-none";
  const cls = (k: keyof Values) => `${field} ${errors[k] ? "border-danger border-2" : "border-field focus:border-primary focus:border-2"}`;
  const err = (k: keyof Values) => errors[k] ? <p id={`e-${k}`} className="mt-2 text-sm text-danger">{errors[k]}</p> : null;
  const aria = (k: keyof Values) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `e-${k}` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10">
      <fieldset className="space-y-6">
        <legend className="t-eyebrow mb-6">Your details</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <div><label htmlFor="f-name" className="text-sm font-medium">Full name</label>
            <input id="f-name" name="name" autoComplete="name" value={v.name} onChange={set("name")} onBlur={blur("name")} placeholder="Your name" className={cls("name")} {...aria("name")} />{err("name")}</div>
          <div><label htmlFor="f-email" className="text-sm font-medium">Email address</label>
            <input id="f-email" name="email" type="email" inputMode="email" autoComplete="email" value={v.email} onChange={set("email")} onBlur={blur("email")} placeholder="name@example.com" className={cls("email")} {...aria("email")} />{err("email")}</div>
          <div><label htmlFor="f-phone" className="text-sm font-medium">Phone or WhatsApp <span className="font-normal text-muted">(optional)</span></label>
            <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} onBlur={blur("phone")} placeholder="+234" className={cls("phone")} {...aria("phone")} />{err("phone")}</div>
          <div><label htmlFor="f-location" className="text-sm font-medium">Location</label>
            <input id="f-location" name="location" autoComplete="address-level2" value={v.location} onChange={set("location")} onBlur={blur("location")} placeholder="Town and state" className={cls("location")} {...aria("location")} />{err("location")}</div>
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="t-eyebrow mb-6">Your property or project</legend>
        <div><label htmlFor="f-product" className="text-sm font-medium">Product you are interested in</label>
          <select id="f-product" name="product" value={v.product} onChange={set("product")} onBlur={blur("product")} className={cls("product")} {...aria("product")}>
            <option value="">Select a product</option>
            {productOptions.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>{err("product")}</div>
        <div><label htmlFor="f-message" className="text-sm font-medium">Tell us about your property or project</label>
          <textarea id="f-message" name="message" rows={6} value={v.message} onChange={set("message")} onBlur={blur("message")} placeholder="For example: property type, what you want to achieve, and any timeline." className={`${cls("message")} resize-y`} {...aria("message")} />{err("message")}</div>
      </fieldset>

      {/* spam trap: real visitors never see or fill this */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} name="website" /></label></div>

      {status === "error" && (
        <div role="alert" className="border-2 border-danger bg-white p-4 text-sm text-danger">
          <p className="font-medium">We could not send your enquiry. {serverError}</p>
          <p className="mt-1">Please try again or call <a className="underline" href={telHref(company.phones[0])}>{company.phones[0]}</a>. Your details are kept, so nothing needs retyping.</p>
        </div>
      )}

      <div>
        <p className="t-small mb-5 max-w-prose text-muted">By sending this enquiry you agree that Greenfil may contact you about it.</p>
        <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full sm:w-auto">{status === "sending" ? "Sending…" : "Send enquiry"}</button>
      </div>
    </form>
  );
}
