import { site } from "@/content/site";
import type { Lead } from "./schema";

/**
 * Emails the team about a new lead through Resend's REST API (plain fetch, no SDK).
 * Without RESEND_API_KEY the email is logged and skipped so previews keep working.
 */

export type NotifyResult = { status: "sent"; id?: string } | { status: "skipped" };

const RESEND_URL = "https://api.resend.com/emails";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Plain fields for the email body, in reading order. */
export function leadSummary(lead: Lead): [label: string, value: string][] {
  return [
    ["Intent", lead.intent === "partner" ? "Design-partner application" : "Walkthrough request"],
    ["Name", lead.name],
    ["Email", lead.email],
    ["Company", lead.company],
    ["Country", lead.country],
    ["Role", lead.role],
    ["Trade", lead.trade],
    ["Shipments / month", lead.shipments],
    ["Tools", lead.tools.length ? lead.tools.join(", ") : "—"],
    ["Message", lead.message ?? "—"],
  ];
}

export async function notifyTeam(lead: Lead): Promise<NotifyResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info("[leads] RESEND_API_KEY not set; team email skipped");
    return { status: "skipped" };
  }

  const to = (process.env.LEADS_TO_EMAIL || site.email)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const from = process.env.LEADS_FROM_EMAIL || `${site.name} <leads@${site.domain}>`;
  const rows = leadSummary(lead);
  const subject = `${lead.intent === "partner" ? "Design-partner application" : "Walkthrough request"}: ${lead.company} (${lead.country}, ${lead.trade.toLowerCase()})`;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    `<table cellpadding="6" style="font:14px/1.45 system-ui,sans-serif;border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><th align="left" valign="top" style="color:#52525b;font-weight:500;padding-right:16px">${escapeHtml(k)}</th>` +
          `<td style="color:#1f2a3a;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
      )
      .join("") +
    `</table>`;

  const res = await fetch(RESEND_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, text, html, reply_to: lead.email }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Resend responded ${res.status}: ${detail.slice(0, 300)}`);
  }
  const body = (await res.json().catch(() => ({}))) as { id?: string };
  return { status: "sent", id: body.id };
}
