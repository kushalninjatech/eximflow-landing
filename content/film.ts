/**
 * Film overlay copy and timings (docs/LANDING_PROMPT.md §4).
 * `p` values are progress inside a shot (0..1). An item is visible from `in` until `out`.
 * Components read everything from here; never hard-code film copy in JSX.
 */

export type Window = { in: number; out: number };

export type ShotKey = "sunrise" | "documents" | "port" | "sail" | "clouds" | "arrival";

export type Shot = {
  key: ShotKey;
  /** Basename in film/ and public/frames (e.g. "01-sunrise"). */
  file: string;
  /** Header chapter label. */
  label: string;
  /** Scroll length in viewport heights. */
  scrollVh: { desktop: number; phone: number };
  /** Progress used for the reduced-motion poster and the static composition. */
  staticP: number;
  /** Fade through navy over the last part of this shot (covers a footage seam). */
  fadeOutToNavy?: boolean;
  /** Where the header chapter rail jumps to (shot progress with the headline on screen). */
  jumpP: number;
  /** 3×3 luminance-grid cells (row-major, 0 = top-left) behind this shot's copy. */
  toneCells: number[];
  /** Allow the copy to switch to navy over bright frames (shot 5's white-out only). */
  lightTone?: boolean;
};

export const shots: Shot[] = [
  { key: "sunrise", file: "01-sunrise", label: "At sea", scrollVh: { desktop: 3.5, phone: 3.25 }, staticP: 0.02, jumpP: 0, toneCells: [1, 4] },
  { key: "documents", file: "02-documents", label: "Documents", scrollVh: { desktop: 4.5, phone: 4 }, staticP: 0.86, jumpP: 0.3, toneCells: [3] },
  { key: "port", file: "03-port", label: "Cut-offs", scrollVh: { desktop: 4.5, phone: 4 }, staticP: 0.8, fadeOutToNavy: true, jumpP: 0.32, toneCells: [5] },
  { key: "sail", file: "04-sail", label: "Tracking", scrollVh: { desktop: 3.5, phone: 3.25 }, staticP: 0.8, jumpP: 0.3, toneCells: [0] },
  { key: "clouds", file: "05-clouds", label: "Payments", scrollVh: { desktop: 4.5, phone: 4 }, staticP: 0.9, jumpP: 0.25, toneCells: [3, 4], lightTone: true },
  { key: "arrival", file: "06-arrival", label: "Arrival", scrollVh: { desktop: 3.5, phone: 3 }, staticP: 0.96, jumpP: 0.8, toneCells: [1] },
];

export const chapters = shots.map((s) => ({ id: s.key, label: s.label }));

/** Fraction of a shot's scroll spent fading through navy when `fadeOutToNavy` is set (≈0.3 s of scroll). */
export const NAVY_FADE = 0.07;

export const filmDescription =
  "A short film follows one EximFlow container from sunrise at sea, into the container where documents are read and checked, " +
  "out to the port where cut-offs run on a live clock, across the ocean while the ship is tracked port to port, " +
  "up through the clouds while payments and incentives are collected, and back down to arrival at the destination port.";

export const sunrise = {
  eyebrow: { text: "The AI back office for exporters and importers", in: 0, out: 0.33 },
  /** `breakAfter`: on wider screens the headline breaks after this word (two balanced lines). */
  h1: { words: ["Stop", "chasing", "documents,", "cut-offs", "and", "payments."], breakAfter: 2, in: 0, out: 0.35 },
  sub: {
    text: "EximFlow reads your email and WhatsApp, prepares and checks every trade document, watches every cut-off and follows up on payments, in any country you trade with. Your team approves everything before it goes out.",
    in: 0,
    out: 0.34,
  },
  ctas: { in: 0, out: 0.32 },
  trust: { text: "Nothing leaves without your approval. Every action is logged.", in: 0, out: 0.3 },
  containerChip: { code: "EXP-0418", party: "Rhein Chemie", lane: "INNSA → DEHAM", in: 0.7, out: 0.99 },
  scrollHint: { text: "Scroll", in: 0, out: 0.02 },
} as const;

export const documents = {
  h2a: { text: "Reads every email, chat and PDF.", in: 0.15, out: 0.52 },
  sheets: {
    in: 0.4,
    out: 0.96,
    items: [
      { label: "Proforma invoice", status: "green" },
      { label: "Packing list", status: "green" },
      { label: "BL draft", status: "coral" },
      { label: "Certificate of origin", status: "cyan" },
      { label: "COA", status: "green" },
    ],
  },
  h2b: { text: "Builds every document, checked.", in: 0.55, out: 0.97 },
  evidence: {
    field: "Consignee",
    value: "RHEIN CHEMIE HANDELS GMBH",
    confidence: "99%",
    source: "page 1",
    in: 0.65,
    out: 0.97,
  },
  finding: {
    doc: "BL draft v2",
    text: "HS code 2915.39 should be 2915.31",
    in: 0.8,
    out: 0.97,
  },
} as const;

/** Countdown chips. `start` is seconds remaining at `tick.in`; the clock runs `elapsed` seconds by `tick.out`. */
export const port = {
  h2: { text: "Every cut-off on a live clock.", in: 0.2, out: 0.92 },
  countdowns: {
    in: 0.35,
    out: 0.92,
    tick: { in: 0.35, out: 0.85, elapsed: 8 * 3600 },
    items: [
      { label: "SI", start: 31 * 3600 + 12 * 60 + 4 },
      { label: "VGM", start: 37 * 3600 + 10 * 60 + 51 },
      { label: "DG declaration", start: 13 * 3600 + 58 * 60 + 20 },
      { label: "Gate-in", start: 2 * 86400 + 4 * 3600, days: true },
      { label: "LEO", status: "pending" },
    ],
  },
  reminder: {
    text: "Reminder sent to BlueWave",
    meta: "approved by you · 07:52",
    in: 0.75,
    out: 0.92,
  },
} as const;

/** Coral threshold for countdowns. */
export const URGENT_SECONDS = 24 * 3600;

export const sail = {
  h2: { text: "Tracked from port to port.", in: 0.12, out: 0.97 },
  pin: { vessel: "Northern Lark 0471W", eta: "ETA Hamburg 17 Dec", in: 0.3, out: 0.97 },
  route: { in: 0.55, out: 0.97, events: ["Gate-in", "Loaded", "Departed", "Transhipment"] },
  alert: { text: "ETA moved +2 days", meta: "buyer update drafted", in: 0.75, out: 0.97 },
} as const;

export const clouds = {
  h2: { text: "Get paid. Claim every incentive.", in: 0.1, out: 0.97 },
  chips: {
    in: 0.45,
    out: 0.97,
    items: [
      { text: "INV-26-0371 · 26 days late · reminder ready", tone: "coral" },
      { text: "Payment matched · USD 48,200", tone: "green" },
      { text: "FIRA matched", tone: "green" },
      { text: "e-BRC filed", tone: "green" },
      { text: "RoDTEP ₹2.1L", tone: "cyan" },
    ],
  },
  realisation: {
    in: 0.78,
    out: 0.97,
    fill: { in: 0.8, out: 0.95 },
    steps: ["Paid", "FIRA", "e-BRC filed", "e-BRC issued"],
  },
} as const;

export const arrival = {
  logo: { in: 0.62, out: 2 },
  h2: { text: "Run your trade like a team twice your size.", in: 0.55, out: 2 },
  ctas: { in: 0.7, out: 2 },
} as const;
