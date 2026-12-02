"use server";

import { headers } from "next/headers";
import { site } from "@/content/site";
import { notifyTeam } from "@/lib/leads/notify";
import {
  HONEYPOT_FIELD,
  TURNSTILE_FIELD,
  leadFromFormData,
  parseLead,
  type LeadFormState,
} from "@/lib/leads/schema";
import { storeLead } from "@/lib/leads/store";
import { verifyTurnstile } from "@/lib/leads/turnstile";

const fallbackMessage = `Something went wrong on our side and your request was not sent. Please try again, or email us at ${site.email}.`;

/** Design-partner application or walkthrough request. Validates, checks Turnstile, stores the lead and emails the team. */
export async function submitLead(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  const raw = leadFromFormData(formData);

  // Honeypot: real people never see this field. Pretend it worked so bots learn nothing.
  const trap = formData.get(HONEYPOT_FIELD);
  if (typeof trap === "string" && trap.trim() !== "") {
    console.info("[leads] honeypot tripped; dropped");
    return { status: "success", intent: raw.intent === "demo" ? "demo" : "partner", name: "", email: "" };
  }

  const parsed = parseLead(raw);
  if (!parsed.ok) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: parsed.fieldErrors };
  }
  const lead = parsed.lead;

  const h = await headers();
  const ip = h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? undefined;
  const token = formData.get(TURNSTILE_FIELD);
  const check = await verifyTurnstile(typeof token === "string" ? token : null, ip);
  if (!check.ok) {
    return {
      status: "error",
      message:
        check.reason === "unavailable"
          ? "We could not complete the spam check. Please try again in a moment."
          : "Please complete the verification and send again.",
    };
  }

  const [stored, emailed] = await Promise.allSettled([
    storeLead(lead, { referrer: h.get("referer") ?? undefined, userAgent: h.get("user-agent") ?? undefined }),
    notifyTeam(lead),
  ]);
  if (stored.status === "rejected") console.error("[leads] store failed", stored.reason);
  if (emailed.status === "rejected") console.error("[leads] notify failed", emailed.reason);

  // The lead is safe if it landed in at least one place, or if both sinks are unconfigured (preview).
  const landed =
    (stored.status === "fulfilled" && stored.value.status === "stored") ||
    (emailed.status === "fulfilled" && emailed.value.status === "sent");
  const anyConfigured = Boolean(process.env.DATABASE_URL || process.env.RESEND_API_KEY);
  if (anyConfigured && !landed) {
    return { status: "error", message: fallbackMessage };
  }

  return { status: "success", intent: lead.intent, name: lead.name, email: lead.email };
}
