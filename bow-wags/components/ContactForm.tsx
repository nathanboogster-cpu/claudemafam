"use client";

import Link from "next/link";
import { useState } from "react";
import { business, PATHS } from "@/lib/site-data";
import { trackEvent } from "@/lib/track";
import { SMS_CONSENT_SERVICE, SMS_CONSENT_MARKETING } from "@/lib/sms-consent";

const input =
  "mt-1.5 block w-full rounded-xl border border-bw-border bg-white px-4 py-3 text-base font-normal text-bw-ink placeholder:text-bw-ink-soft/60 focus:border-bw-red-dark focus:outline-none focus:ring-2 focus:ring-bw-red-dark/20";

type State = "idle" | "sending" | "sent" | "email" | "error";

// "Send Us a Message": name, mobile, email and a message, plus the two
// separate, optional, unticked text message consent boxes carriers require.
// Rendered on the server (the home page and /contact), so a plain HTTP fetch
// of either page sees the whole form. Posts to /api/lead; if the CRM webhook
// isn't set yet, the visitor's email app opens with the message filled in,
// so nothing is lost and nothing pretends to be sent.
export function ContactForm({ id = "send-us-a-message", location }: { id?: string; location: string }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const smsConsentService = form.get("smsConsentService") === "on";
    const smsConsentMarketing = form.get("smsConsentMarketing") === "on";
    const data = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
      company: String(form.get("company") ?? ""),
      smsConsentService,
      smsConsentMarketing,
      pageUrl: window.location.href,
    };
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (json.ok) {
        trackEvent("bw_lead_submit", { location });
        setState("sent");
        return;
      }
      if (json.configured === false) {
        const lines = [
          data.message,
          "",
          `Name: ${data.name}`,
          `Mobile: ${data.phone}`,
          `Email: ${data.email}`,
          `Appointment texts (non-marketing): ${smsConsentService ? "yes" : "no"}`,
          `Marketing texts: ${smsConsentMarketing ? "yes" : "no"}`,
          `Page: ${data.pageUrl}`,
        ];
        const mail = document.createElement("a");
        mail.href = `mailto:${business.email}?subject=${encodeURIComponent("Message from the Bow Wags website")}&body=${encodeURIComponent(lines.join("\n"))}`;
        mail.click();
        setState("email");
        return;
      }
      setState("error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div id={id} role="status" className="rounded-3xl border border-bw-border bg-white p-8 text-center shadow-sm">
        <p className="font-bw-display text-2xl font-bold text-bw-ink">Thanks, we have your message.</p>
        <p className="mt-2 text-bw-ink-soft">We&rsquo;ll get back to you soon. For anything urgent, call {business.phoneDisplay}.</p>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      action="/api/lead"
      method="post"
      className="relative space-y-5 rounded-3xl border border-bw-border bg-white p-6 text-left shadow-sm sm:p-8"
    >
      <h2 className="font-bw-display text-2xl font-bold text-bw-ink sm:text-3xl">Send Us a Message</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-bw-ink">
          Name
          <input name="name" required autoComplete="name" className={input} />
        </label>
        <label className="block text-sm font-semibold text-bw-ink">
          Mobile phone
          <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={input} />
        </label>
      </div>
      <label className="block text-sm font-semibold text-bw-ink">
        Email <span className="font-normal text-bw-ink-soft">(optional)</span>
        <input name="email" type="email" autoComplete="email" className={input} />
      </label>
      <label className="block text-sm font-semibold text-bw-ink">
        Message
        <textarea name="message" required rows={4} className={input} />
      </label>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset className="space-y-3 text-sm text-bw-ink-soft">
        <legend className="mb-3 text-sm font-semibold text-bw-ink">Text message consent (optional)</legend>
        <label className="flex cursor-pointer gap-3">
          <input type="checkbox" name="smsConsentService" className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-bw-red-dark" />
          <span>{SMS_CONSENT_SERVICE}</span>
        </label>
        <label className="flex cursor-pointer gap-3">
          <input type="checkbox" name="smsConsentMarketing" className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-bw-red-dark" />
          <span>{SMS_CONSENT_MARKETING}</span>
        </label>
        <p>
          <Link href={PATHS.privacy} className="font-semibold text-bw-red-dark underline underline-offset-4">
            Privacy Policy
          </Link>
          {" | "}
          <Link href={PATHS.terms} className="font-semibold text-bw-red-dark underline underline-offset-4">
            Terms of Service
          </Link>
        </p>
        <p>Consent is not required to use our services.</p>
      </fieldset>

      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-bw-red-dark px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-bw-red-darker focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bw-red-dark disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? "Sending…" : "Send message"}
      </button>

      <p role="status" aria-live="polite" className="text-sm text-bw-ink-soft empty:hidden">
        {state === "email" &&
          `Your email app should have opened with your message ready to send to ${business.email}. If it didn't, call ${business.phoneDisplay}.`}
        {state === "error" && `That didn't go through. Please call ${business.phoneDisplay} and we'll help you right away.`}
      </p>
    </form>
  );
}
