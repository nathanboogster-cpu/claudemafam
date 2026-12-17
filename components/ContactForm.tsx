"use client";

import Link from "next/link";
import { useState } from "react";
import { business, PATHS } from "@/lib/site-data";
import { trackEvent } from "@/lib/track";

const input =
  "mt-1.5 block w-full rounded-xl border border-border bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/60 focus:border-terracotta focus:outline-none";

type State = "idle" | "sending" | "sent" | "email" | "error";

// Name, mobile, email and a message, with the two optional, unticked text
// message consent boxes carriers require for A2P registration. The message
// goes to /api/lead; if the CRM webhook isn't connected yet, the visitor's
// email app opens with the message filled in, so nothing is lost.
export function ContactForm() {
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
      page: window.location.pathname,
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
        trackEvent("lead_submit", { location: "contact_form" });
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
          `Appointment texts: ${data.smsConsentService ? "yes" : "no"}`,
          `Offer texts: ${data.smsConsentMarketing ? "yes" : "no"}`,
        ];
        const mail = document.createElement("a");
        mail.href = `mailto:${business.email}?subject=${encodeURIComponent("Grooming question from the website")}&body=${encodeURIComponent(lines.join("\n"))}`;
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
      <div role="status" className="rounded-2xl border border-border bg-white p-8 text-center shadow-sm">
        <p className="font-display text-2xl font-bold text-ink">Thanks, we have your message.</p>
        <p className="mt-2 text-ink-soft">We&rsquo;ll get back to you soon. For anything urgent, call {business.phoneDisplay}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
      <h2 className="font-display text-2xl font-bold text-ink">Send Us a Message</h2>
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
        Email
        <input name="email" type="email" autoComplete="email" className={input} />
      </label>
      <label className="block text-sm font-semibold text-ink">
        Message
        <textarea name="message" required rows={4} placeholder="Your pet's breed, size and what they need" className={input} />
      </label>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <fieldset className="space-y-3 text-sm text-ink-soft">
        <legend className="sr-only">Text message consent (optional)</legend>
        <label className="flex gap-3">
          <input type="checkbox" name="smsConsentService" className="mt-1 h-5 w-5 shrink-0 accent-terracotta" />
          <span>
            I consent to receive non-marketing text messages from {business.dbaName} ({business.legalEntity}) about my appointments, such as
            appointment reminders, grooming updates and service confirmations. Message frequency may vary, up to 4 messages per month. Message
            &amp; data rates may apply. Text HELP for assistance, reply STOP to opt out.
          </span>
        </label>
        <label className="flex gap-3">
          <input type="checkbox" name="smsConsentMarketing" className="mt-1 h-5 w-5 shrink-0 accent-terracotta" />
          <span>
            I consent to receive marketing text messages from {business.dbaName} ({business.legalEntity}), such as grooming tips, seasonal offers
            and rebooking reminders. Message frequency may vary, up to 4 messages per month. Message &amp; data rates may apply. Text HELP for
            assistance, reply STOP to opt out.
          </span>
        </label>
        <p>
          <Link href={PATHS.privacy} className="font-semibold text-terracotta underline underline-offset-4">
            Privacy Policy
          </Link>
          {" | "}
          <Link href={PATHS.terms} className="font-semibold text-terracotta underline underline-offset-4">
            Terms of Service
          </Link>
        </p>
        <p>Consent is not required to use our services.</p>
      </fieldset>

      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-terracotta px-6 text-base font-semibold text-white hover:bg-terracotta-dark disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? "Sending…" : "Send message"}
      </button>

      <p role="status" aria-live="polite" className="text-sm text-ink-soft">
        {state === "email" &&
          `Your email app should have opened with your message ready to send. If it didn't, call ${business.phoneDisplay}.`}
        {state === "error" && `That didn't go through. Please call ${business.phoneDisplay} and we'll help you right away.`}
      </p>
    </form>
  );
}
