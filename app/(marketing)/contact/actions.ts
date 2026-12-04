"use server";

import { headers } from "next/headers";
import { site } from "@/content/site";
import { forwardLead } from "@/lib/leads/forward";
import {
  HONEYPOT_FIELD,
  TURNSTILE_FIELD,
  leadFromFormData,
  parseLead,
  type LeadFormState,
} from "@/lib/leads/schema";
import { verifyTurnstile } from "@/lib/leads/turnstile";

const fallbackMessage = `Something went wrong on our side and your request was not sent. Please try again, or email us at ${site.email}.`;

/** Design-partner application or walkthrough request. Validates, checks Turnstile, then hands the lead to the enquiries service (stored + emailed). */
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

  try {
    await forwardLead(lead, { referrer: h.get("referer") ?? undefined, userAgent: h.get("user-agent") ?? undefined, ip });
  } catch (err) {
    console.error("[leads] forward failed", err);
    return { status: "error", message: fallbackMessage };
  }

  return { status: "success", intent: lead.intent, name: lead.name, email: lead.email };
}
