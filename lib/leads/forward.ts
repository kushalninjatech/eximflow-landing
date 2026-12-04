import type { Lead } from "./schema";

/**
 * Hands a validated lead to the enquiries service (services/enquiries), which stores it in SQLite
 * and emails the team. Without ENQUIRIES_URL (local dev, previews) the lead is logged and dropped.
 */

export type LeadMeta = { referrer?: string; userAgent?: string; ip?: string };
export type ForwardResult = { status: "stored"; id: number; email: string } | { status: "skipped" };

export async function forwardLead(lead: Lead, meta: LeadMeta = {}): Promise<ForwardResult> {
  const url = process.env.ENQUIRIES_URL;
  if (!url) {
    console.info("[leads] ENQUIRIES_URL not set; lead not stored", {
      intent: lead.intent,
      country: lead.country,
      role: lead.role,
      trade: lead.trade,
    });
    return { status: "skipped" };
  }

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.ENQUIRIES_TOKEN ?? ""}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...lead, _meta: meta }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Enquiries service responded ${res.status}: ${detail.slice(0, 300)}`);
  }
  const body = (await res.json()) as { id: number; email: string };
  return { status: "stored", id: body.id, email: body.email };
}
