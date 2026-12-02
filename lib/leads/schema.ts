import { z } from "zod";
import type { CtaIntent } from "@/content/site";

/**
 * Design-partner application (and demo requests): one schema shared by the form (client-side
 * checks) and the server action (the real gate). Keep option lists here so both sides agree.
 */

export const intents = ["partner", "demo"] as const satisfies readonly CtaIntent[];

/** Alphabetical: EximFlow is global; no market is listed first. */
export const countries = [
  "Argentina", "Australia", "Bangladesh", "Belgium", "Brazil", "Canada", "Chile", "China", "Colombia",
  "Egypt", "France", "Germany", "Ghana", "India", "Indonesia", "Italy", "Japan", "Kenya", "Malaysia",
  "Mexico", "Morocco", "Netherlands", "New Zealand", "Nigeria", "Pakistan", "Peru", "Philippines",
  "Poland", "Saudi Arabia", "Singapore", "South Africa", "South Korea", "Spain", "Sri Lanka", "Tanzania",
  "Thailand", "Türkiye", "United Arab Emirates", "United Kingdom", "United States", "Vietnam", "Other",
] as const;

export const roles = ["Owner or director", "Operations or logistics", "Documentation", "Finance or accounts", "Sales", "Other"] as const;

export const trades = ["Export", "Import", "Both"] as const;

export const shipmentBands = ["1–10", "11–50", "51–200", "200+"] as const;

export const tools = ["Excel", "Tally", "Zoho", "QuickBooks", "Xero", "SAP", "Other"] as const;

export const leadLimits = { name: 100, email: 200, company: 120, message: 2000 } as const;

const requiredText = (max: number, empty: string, long: string) =>
  z.string().trim().min(1, { error: empty }).max(max, { error: long });

export const leadSchema = z.object({
  intent: z.enum(intents).catch("partner"),
  name: requiredText(leadLimits.name, "Enter your name.", "That name is too long.").pipe(
    z.string().min(2, { error: "Enter your full name." }),
  ),
  email: z
    .string()
    .trim()
    .min(1, { error: "Enter your work email." })
    .max(leadLimits.email, { error: "That email is too long." })
    .pipe(z.email({ error: "Enter a valid email address, like you@company.com." })),
  company: requiredText(leadLimits.company, "Enter your company name.", "That company name is too long."),
  country: z.enum(countries, { error: "Choose a country." }),
  role: z.enum(roles, { error: "Choose your role." }),
  trade: z.enum(trades, { error: "Choose export, import or both." }),
  shipments: z.enum(shipmentBands, { error: "Choose how many shipments you handle a month." }),
  tools: z.array(z.enum(tools)).max(tools.length).default([]),
  message: z
    .string()
    .trim()
    .max(leadLimits.message, { error: `Keep the message under ${leadLimits.message} characters.` })
    .optional()
    .transform((v) => (v ? v : undefined)),
  consent: z.literal(true, { error: "Tick the box so we can reply to you." }),
});

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;

/** Fields that can carry an inline error in the form. */
export type LeadField = Exclude<keyof Lead, "intent">;
export type LeadFieldErrors = Partial<Record<LeadField, string>>;

export const leadFields = [
  "name",
  "email",
  "company",
  "country",
  "role",
  "trade",
  "shipments",
  "tools",
  "message",
  "consent",
] as const satisfies readonly LeadField[];

/** Form field names that are not part of the lead itself. */
export const HONEYPOT_FIELD = "website";
export const TURNSTILE_FIELD = "cf-turnstile-response";

/** Reads the raw (untrusted) values out of a submitted form. */
export function leadFromFormData(fd: FormData): Record<keyof Lead, unknown> {
  const text = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" ? v : "";
  };
  return {
    intent: text("intent") || "partner",
    name: text("name"),
    email: text("email"),
    company: text("company"),
    country: text("country"),
    role: text("role"),
    trade: text("trade"),
    shipments: text("shipments"),
    tools: fd.getAll("tools").filter((v): v is string => typeof v === "string"),
    message: text("message"),
    consent: fd.get("consent") === "on" || fd.get("consent") === "true",
  };
}

export type LeadParseResult =
  | { ok: true; lead: Lead }
  | { ok: false; fieldErrors: LeadFieldErrors };

/** Validates raw values and returns the first message per field. */
export function parseLead(raw: unknown): LeadParseResult {
  const result = leadSchema.safeParse(raw);
  if (result.success) return { ok: true, lead: result.data };
  const fieldErrors: LeadFieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && (leadFields as readonly string[]).includes(key)) {
      const field = key as LeadField;
      fieldErrors[field] ??= issue.message;
    }
  }
  return { ok: false, fieldErrors };
}

export type LeadFormState =
  | { status: "idle" }
  | { status: "success"; intent: CtaIntent; name: string; email: string }
  | { status: "error"; message: string; fieldErrors?: LeadFieldErrors };

export const initialLeadState: LeadFormState = { status: "idle" };

export function isIntent(v: unknown): v is CtaIntent {
  return typeof v === "string" && (intents as readonly string[]).includes(v);
}
