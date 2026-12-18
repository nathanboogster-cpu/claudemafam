"use client";

import Link from "next/link";
import { useState } from "react";
import { business, PATHS } from "@/lib/site-data";
import { trackEvent } from "@/lib/track";
import { SMS_CONSENT_SERVICE, SMS_CONSENT_MARKETING } from "@/lib/sms-consent";

const input =
  "mt-1.5 block w-full rounded-xl border border-border bg-white px-4 py-3 text-base font-normal text-ink placeholder:text-ink-soft/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

type State = "idle" | "sending" | "sent" | "call" | "error";

// "Send Us a Message": name, mobile, email and a message, plus the two
// separate, optional, unticked text message consent boxes carriers require.
// Rendered on the server (on the home page), so a plain HTTP fetch sees the
// whole form. Posts to /api/lead; if the CRM webhook isn't set yet, the form
// asks the visitor to call or text instead. There's no email on file, so no
// mailto fallback, and nothing pretends to be sent.
export function ContactForm({ id = "send-us-a-message", location }: { id?: string; location: string }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
      company: String(form.get("company") ?? ""),
      smsConsentService: form.get("smsConsentService") === "on",
      smsConsentMarketing: form.get("smsConsentMarketing") === "on",
      pageUrl: window.location.href,
    };
    setState("sending");
    try {
      const res = await fetch("/api/lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (json.ok) {
        trackEvent("lead_submit", { location });
        setState("sent");
        return;
      }
      setState(json.configured === false ? "call" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div id={id} role="status" className="rounded-3xl border border-border bg-white p-8 text-center shadow-sm">
        <p className="font-display text-2xl font-extrabold text-ink">Thanks, we have your message.</p>
        <p className="mt-2 text-ink-soft">
          We&rsquo;ll get back to you soon. For anything urgent, call or text{" "}
          <a href={business.phone.href} className="font-semibold text-brand hover:underline">
            {business.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      action="/api/lead/"
      method="post"
      className="relative space-y-5 rounded-3xl border border-border bg-white p-6 text-left shadow-sm sm:p-8"
    >
      <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">Send Us a Message</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink">
          Name
          <input name="name" required autoComplete="name" className={input} />
        </label>
        <label className="block text-sm font-semibold text-ink">
          Mobile phone
          <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={input} />
        </label>
      </div>
      <label className="block text-sm font-semibold text-ink">
        Email <span className="font-normal text-ink-soft">(optional)</span>
        <input name="email" type="email" autoComplete="email" className={input} />
      </label>
      <label className="block text-sm font-semibold text-ink">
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

      <fieldset className="space-y-3 text-sm text-ink-soft">
        <legend className="mb-3 text-sm font-semibold text-ink">Text message consent (optional)</legend>
        <label className="flex cursor-pointer gap-3">
          <input type="checkbox" name="smsConsentService" className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-brand" />
          <span>{SMS_CONSENT_SERVICE}</span>
        </label>
        <label className="flex cursor-pointer gap-3">
          <input type="checkbox" name="smsConsentMarketing" className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-brand" />
          <span>{SMS_CONSENT_MARKETING}</span>
        </label>
        <p>
          <Link href={PATHS.privacy} className="font-semibold text-brand underline underline-offset-4">
            Privacy Policy
          </Link>
          {" | "}
          <Link href={PATHS.terms} className="font-semibold text-brand underline underline-offset-4">
            Terms of Service
          </Link>
        </p>
        <p>Consent is not required to use our services.</p>
      </fieldset>

      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-accent px-6 py-3 text-base font-bold text-on-accent shadow-md shadow-accent/25 transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? "Sending…" : "Send message"}
      </button>

      <p role="status" aria-live="polite" className="text-sm font-semibold text-ink empty:hidden">
        {state === "call" && (
          <>
            Please call or text{" "}
            <a href={business.phone.href} className="text-brand underline underline-offset-4">
              {business.phone.display}
            </a>
          </>
        )}
        {state === "error" && (
          <>
            That didn&rsquo;t go through. Please call or text{" "}
            <a href={business.phone.href} className="text-brand underline underline-offset-4">
              {business.phone.display}
            </a>{" "}
            and we&rsquo;ll help you right away.
          </>
        )}
      </p>
    </form>
  );
}
