import { NextResponse } from "next/server";
import { recordClick } from "@/lib/analytics-store";

// The site's own click counter for its conversion actions (calls, texts,
// directions, contact-form messages), kept alongside Vercel Analytics; see
// components/ConversionTracking.tsx. Vercel's Hobby plan caps custom events
// at 2,500 a month; this writes straight to Redis with no cap. It always
// answers { ok: true }, so a malformed or unconfigured request never shows
// up as an error to the visitor.
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const type = typeof body?.type === "string" ? body.type : "";
    const location = typeof body?.location === "string" ? body.location : "";
    await recordClick(type, location);
  } catch {
    // Malformed JSON, etc. — never let this break the caller.
  }

  return NextResponse.json({ ok: true });
}
