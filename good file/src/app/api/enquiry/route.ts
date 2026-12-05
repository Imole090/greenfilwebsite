import { NextResponse } from "next/server";
import { company, productOptions } from "@/lib/content";

export const runtime = "nodejs";

// Best-effort rate limit (per server instance). Use a shared store such as Upstash for strict limits.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(); const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now); hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many enquiries from this connection. Please try again later." }, { status: 429 });

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  if (clean(body.website, 200)) return NextResponse.json({ ok: true }); // honeypot: pretend success, send nothing

  const d = {
    name: clean(body.name, 120), email: clean(body.email, 160), phone: clean(body.phone, 40),
    location: clean(body.location, 160), product: clean(body.product, 120), message: clean(body.message, 4000),
  };
  if (d.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) || d.location.length < 2 || d.message.length < 10 || !([...productOptions] as string[]).includes(d.product)) {
    return NextResponse.json({ error: "Please check the highlighted fields." }, { status: 400 });
  }

  const to = process.env.ENQUIRY_TO_EMAIL || company.email;
  const from = process.env.ENQUIRY_FROM_EMAIL || "Greenfil Website <onboarding@resend.dev>";
  const subject = `New enquiry: ${d.product} (${d.location})`;
  const text = [`Name: ${d.name}`, `Email: ${d.email}`, `Phone/WhatsApp: ${d.phone || "not given"}`, `Location: ${d.location}`, `Product: ${d.product}`, "", d.message].join("\n");
  const html = `<h2 style="font-family:Arial">New website enquiry</h2><table style="font-family:Arial;font-size:15px;border-collapse:collapse">${
    [["Name", d.name], ["Email", d.email], ["Phone/WhatsApp", d.phone || "not given"], ["Location", d.location], ["Product", d.product]]
      .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#4a5f52">${k}</td><td style="padding:6px 0"><strong>${escapeHtml(v)}</strong></td></tr>`).join("")}</table><p style="font-family:Arial;font-size:15px;white-space:pre-wrap">${escapeHtml(d.message)}</p>`;

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV === "production") {
      console.error("RESEND_API_KEY is not set: enquiry could not be emailed.");
      return NextResponse.json({ error: "Our enquiry service is not available right now." }, { status: 503 });
    }
    console.log("[dev] enquiry (email not sent, no RESEND_API_KEY):\n" + text);
    return NextResponse.json({ ok: true, dev: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: d.email, subject, text, html }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "We could not send your enquiry." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
