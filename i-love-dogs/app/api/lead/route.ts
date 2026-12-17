import { NextResponse } from "next/server";
import { business } from "@/lib/site-data";
import { SMS_CONSENT_MARKETING, SMS_CONSENT_SERVICE } from "@/lib/sms-consent";

// Receives the "Send Us a Message" form and passes it to the CRM. Set
// LEAD_WEBHOOK_URL (a GoHighLevel inbound webhook) in the Vercel project to
// switch it on. Until it is set, the route answers { configured: false } and
// the form opens the visitor's email app instead, so a message is never
// silently dropped and never shown as sent when it wasn't.
const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

async function readBody(request: Request): Promise<{ body: Record<string, unknown>; isForm: boolean } | null> {
  const type = request.headers.get("content-type") ?? "";
  try {
    if (type.includes("application/json")) return { body: await request.json(), isForm: false };
    // Plain HTML form post (no JavaScript): checkboxes arrive as "on".
    const form = await request.formData();
    const body: Record<string, unknown> = Object.fromEntries(
      [...form.entries()].map(([k, v]) => [k, typeof v === "string" ? v : ""]),
    );
    body.smsConsentService = form.get("smsConsentService") === "on";
    body.smsConsentMarketing = form.get("smsConsentMarketing") === "on";
    body.pageUrl = request.headers.get("referer") ?? "";
    return { body, isForm: true };
  } catch {
    return null;
  }
}

function reply(isForm: boolean, json: Record<string, unknown>, status = 200) {
  if (!isForm) return NextResponse.json(json, { status });
  const text = json.ok
    ? `Thanks, we have your message. For anything urgent, call ${business.phoneDisplay}.`
    : `Sorry, your message couldn't be sent from the website. Please call ${business.phoneDisplay} or email ${business.email}.`;
  return new NextResponse(text, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

export async function POST(request: Request) {
  const parsed = await readBody(request);
  if (!parsed || !parsed.body || typeof parsed.body !== "object") {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  const { body, isForm } = parsed;

  // Honeypot: real visitors never see or fill this field. Drop it quietly.
  if (clean(body.company, 200)) return reply(isForm, { ok: true });

  const lead = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 40),
    email: clean(body.email, 200),
    message: clean(body.message, 4000),
    smsConsentService: body.smsConsentService === true,
    smsConsentMarketing: body.smsConsentMarketing === true,
    // The consent wording the form shows, word for word.
    smsConsentServiceText: SMS_CONSENT_SERVICE,
    smsConsentMarketingText: SMS_CONSENT_MARKETING,
    pageUrl: clean(body.pageUrl, 500),
    source: `${business.name} website form`,
    submittedAt: new Date().toISOString(),
  };

  if (!lead.name || !lead.phone || !lead.message) {
    return reply(isForm, { ok: false, error: "missing_fields" }, 400);
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) return reply(isForm, { ok: false, configured: false }, isForm ? 503 : 200);

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
  } catch {
    return reply(isForm, { ok: false, configured: true }, 502);
  }

  return reply(isForm, { ok: true });
}
