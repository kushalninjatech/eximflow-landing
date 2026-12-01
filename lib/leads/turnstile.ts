/**
 * Server-side Cloudflare Turnstile check.
 * Without TURNSTILE_SECRET_KEY verification is skipped (logged) so local and preview
 * submissions still work; the honeypot field remains as a minimal filter.
 */

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export type TurnstileResult =
  | { ok: true; skipped: boolean }
  | { ok: false; reason: "missing-token" | "rejected" | "unavailable"; codes?: string[] };

type SiteverifyResponse = { success: boolean; "error-codes"?: string[]; hostname?: string; action?: string };

export async function verifyTurnstile(token: string | null | undefined, remoteIp?: string): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.info("[leads] TURNSTILE_SECRET_KEY not set; spam check skipped");
    return { ok: true, skipped: true };
  }
  if (!token) return { ok: false, reason: "missing-token" };

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  try {
    const res = await fetch(VERIFY_URL, { method: "POST", body, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return { ok: false, reason: "unavailable" };
    const data = (await res.json()) as SiteverifyResponse;
    return data.success ? { ok: true, skipped: false } : { ok: false, reason: "rejected", codes: data["error-codes"] };
  } catch (err) {
    console.error("[leads] Turnstile verification failed", err);
    return { ok: false, reason: "unavailable" };
  }
}
