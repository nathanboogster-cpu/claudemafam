import { NextResponse } from "next/server";
import { recordClick } from "@/lib/analytics-store";

// Receives the contact form and passes it to the CRM. Set LEAD_WEBHOOK_URL
// (a GoHighLevel inbound webhook) in the Vercel project to switch it on.
// Until it is set, the route answers { configured: false } and the form
// falls back to opening the visitor's email app, so a message is never
// silently dropped.
const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (clean(body.company, 200)) return NextResponse.json({ ok: true });

  const lead = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 40),
    email: clean(body.email, 200),
    message: clean(body.message, 2000),
    smsConsentService: body.smsConsentService === true,
    smsConsentMarketing: body.smsConsentMarketing === true,
    consentTextService: clean(body.consentTextService, 600),
    consentTextMarketing: clean(body.consentTextMarketing, 600),
    page: clean(body.page, 300),
    pageUrl: clean(body.pageUrl, 500),
    source: body.page === "/" ? "happypawsspa.com homepage form" : "happypawsspa.com contact form",
    submittedAt: new Date().toISOString(),
  };

  if (!lead.name || (!lead.phone && !lead.email)) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ ok: false, configured: false });

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
  } catch {
    return NextResponse.json({ ok: false, configured: true }, { status: 502 });
  }

  await recordClick("hp_lead_submit", "contact_form");
  return NextResponse.json({ ok: true });
}
