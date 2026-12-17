"use client";

import Link from "next/link";
import { useState } from "react";
import { business, PATHS } from "@/lib/site-data";
import { reportEvent } from "./ConversionTracking";

const input =
  "mt-1.5 block w-full rounded-2xl border-2 border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-soft/60 focus:border-denim focus:outline-none";

type State = "idle" | "sending" | "sent" | "email" | "error";

// Name, mobile, email and a message, with the two optional, unticked text
// message consent boxes carriers require. The message goes to /api/lead; if
// the CRM webhook isn't connected yet, the visitor's email app opens with the
// message filled in, so nothing is lost.
// The consent wording is built as single strings so the server HTML carries
// each label as one unbroken sentence, which is what carrier and CRM
// compliance checkers read.
const consentService = `I consent to receive non-marketing text messages from ${business.name} (${business.legalEntity}) about my appointments, such as appointment reminders, grooming updates and service confirmations. Message frequency may vary, up to 4 messages per month. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out.`;
const consentMarketing = `I consent to receive marketing text messages from ${business.name} (${business.legalEntity}), such as grooming tips, seasonal offers and rebooking reminders. Message frequency may vary, up to 4 messages per month. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out.`;

export function ContactForm({ showConsentHeading = false }: { showConsentHeading?: boolean }) {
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
      pageUrl: window.location.href,
      consentTextService: consentService,
      consentTextMarketing: consentMarketing,
    };
    setState("sending");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (json.ok) {
        reportEvent("hp_lead_submit", "contact_form");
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
        mail.href = `${business.emailHref}?subject=${encodeURIComponent("Grooming question from the website")}&body=${encodeURIComponent(lines.join("\n"))}`;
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
      <div role="status" className="rounded-3xl border-2 border-denim/20 bg-sky p-8 text-center">
        <p className="font-display text-2xl font-semibold text-ink">Thanks, we have your message.</p>
        <p className="mt-2 text-ink-soft">
          We reply during salon hours, {business.hoursLong}. For anything urgent, call {business.phoneDisplay}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-3xl border border-line bg-paper p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-bold text-ink">
          Name
          <input name="name" required autoComplete="name" className={input} />
        </label>
        <label className="block text-sm font-bold text-ink">
          Mobile phone
          <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={input} />
        </label>
      </div>
      <label className="block text-sm font-bold text-ink">
        Email
        <input name="email" type="email" autoComplete="email" className={input} />
      </label>
      <label className="block text-sm font-bold text-ink">
        Message
        <textarea name="message" required rows={4} placeholder="Your pet's breed, size and what they need" className={input} />
      </label>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <fieldset className="space-y-3 text-sm text-ink-soft">
        <legend className={showConsentHeading ? "mb-1 text-sm font-bold text-ink" : "sr-only"}>Text message consent (optional)</legend>
        <label className="flex gap-3">
          <input type="checkbox" name="smsConsentService" className="mt-1 h-5 w-5 shrink-0 accent-denim" />
          <span>{consentService}</span>
        </label>
        <label className="flex gap-3">
          <input type="checkbox" name="smsConsentMarketing" className="mt-1 h-5 w-5 shrink-0 accent-denim" />
          <span>{consentMarketing}</span>
        </label>
        <p>
          <Link href={PATHS.privacy} className="font-semibold text-denim underline underline-offset-4">Privacy Policy</Link>
          {" | "}
          <Link href={PATHS.terms} className="font-semibold text-denim underline underline-offset-4">Terms of Service</Link>
        </p>
        <p>Consent is not required to use our services.</p>
      </fieldset>

      <button type="submit" disabled={state === "sending"} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-denim px-6 text-base font-bold text-white hover:bg-denim-deep disabled:opacity-60 sm:w-auto">
        {state === "sending" ? "Sending…" : "Send message"}
      </button>

      <p role="status" aria-live="polite" className="text-sm text-ink-soft">
        {state === "email" && `Your email app should have opened with your message ready to send. If it didn't, call ${business.phoneDisplay} or text ${business.textDisplay}.`}
        {state === "error" && `That didn't go through. Please call ${business.phoneDisplay} or text ${business.textDisplay} and we'll help you right away.`}
      </p>
    </form>
  );
}
