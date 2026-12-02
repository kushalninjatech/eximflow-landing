import { describe, expect, it } from "vitest";
import {
  countries,
  isIntent,
  leadFromFormData,
  leadSchema,
  parseLead,
  shipmentBands,
} from "@/lib/leads/schema";

const valid = {
  intent: "partner",
  name: "Priya Sharma",
  email: "priya@sharmaexports.in",
  company: "Sharma Exports Pvt Ltd",
  country: "India",
  role: "Owner or director",
  trade: "Both",
  shipments: "11–50",
  tools: ["Tally", "Excel"],
  message: "",
  consent: true,
};

function form(entries: [string, string][]) {
  const fd = new FormData();
  for (const [k, v] of entries) fd.append(k, v);
  return fd;
}

describe("leadSchema", () => {
  it("accepts a complete lead and normalises it", () => {
    const r = parseLead({ ...valid, name: "  Priya Sharma ", email: " priya@sharmaexports.in " });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.lead.name).toBe("Priya Sharma");
    expect(r.lead.email).toBe("priya@sharmaexports.in");
    expect(r.lead.message).toBeUndefined();
    expect(r.lead.tools).toEqual(["Tally", "Excel"]);
  });

  it("does not reject free-mail domains (format only)", () => {
    expect(parseLead({ ...valid, email: "priya.exports@gmail.com" }).ok).toBe(true);
  });

  it("returns one readable message per invalid field", () => {
    const r = parseLead({ ...valid, name: "", email: "not-an-email", company: " ", country: "Atlantis", role: "", trade: "Barter", shipments: "", consent: false });
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(Object.keys(r.fieldErrors).sort()).toEqual(["company", "consent", "country", "email", "name", "role", "shipments", "trade"]);
    expect(r.fieldErrors.email).toMatch(/valid email/i);
    expect(r.fieldErrors.name).toMatch(/name/i);
    expect(r.fieldErrors.consent).toMatch(/tick/i);
  });

  it("distinguishes an empty email from a malformed one", () => {
    const empty = parseLead({ ...valid, email: "" });
    const bad = parseLead({ ...valid, email: "priya@" });
    expect(!empty.ok && empty.fieldErrors.email).toMatch(/enter your work email/i);
    expect(!bad.ok && bad.fieldErrors.email).toMatch(/valid email/i);
  });

  it("enforces length limits", () => {
    const r = parseLead({ ...valid, message: "x".repeat(2001), company: "c".repeat(121) });
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.fieldErrors.message).toBeDefined();
    expect(r.fieldErrors.company).toBeDefined();
  });

  it("rejects unknown tools", () => {
    const r = parseLead({ ...valid, tools: ["Lotus 1-2-3"] });
    expect(r.ok).toBe(false);
  });

  it("falls back to the design-partner intent for anything unexpected", () => {
    const r = leadSchema.safeParse({ ...valid, intent: "<script>" });
    expect(r.success && r.data.intent).toBe("partner");
    expect(leadSchema.parse({ ...valid, intent: "demo" }).intent).toBe("demo");
  });

  it("lists countries alphabetically with Other last, and the four shipment bands", () => {
    const named = countries.slice(0, -1);
    expect([...named].sort((a, b) => a.localeCompare(b))).toEqual(named);
    expect(countries).toContain("India");
    expect(countries.at(-1)).toBe("Other");
    expect(shipmentBands).toEqual(["1–10", "11–50", "51–200", "200+"]);
  });
});

describe("leadFromFormData", () => {
  it("reads checkboxes, multi-value tools and missing fields", () => {
    const raw = leadFromFormData(
      form([
        ["name", "Priya Sharma"],
        ["email", "priya@sharmaexports.in"],
        ["company", "Sharma Exports"],
        ["country", "India"],
        ["role", "Documentation"],
        ["trade", "Export"],
        ["shipments", "200+"],
        ["tools", "Tally"],
        ["tools", "Zoho"],
        ["consent", "on"],
      ]),
    );
    expect(raw.intent).toBe("partner");
    expect(raw.tools).toEqual(["Tally", "Zoho"]);
    expect(raw.consent).toBe(true);
    expect(raw.message).toBe("");
    expect(parseLead(raw).ok).toBe(true);
  });

  it("treats a missing consent box as not given", () => {
    const raw = leadFromFormData(form([["name", "Priya"]]));
    expect(raw.consent).toBe(false);
  });
});

describe("isIntent", () => {
  it("accepts only known intents", () => {
    expect(isIntent("partner")).toBe(true);
    expect(isIntent("demo")).toBe(true);
    expect(isIntent("shipments")).toBe(false);
    expect(isIntent("pricing")).toBe(false);
    expect(isIntent(undefined)).toBe(false);
  });
});
