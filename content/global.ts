/**
 * "Global" (#global): country packs, languages (right to left included), currencies, port time zones and
 * dark mode, in one screen. The pack list and currencies follow the web app (Settings → Country packs);
 * the amounts and cut-offs are the demo workspace's synthetic data.
 */

export type Pack = {
  /** ISO 3166 code (EU for the European Union); picks the flag. */
  code: string;
  name: string;
  currency: string;
  home?: boolean;
};

export const global = {
  kicker: "Global",
  title: "Built for every country you trade with.",
  lede: "Switch on the packs for the countries you trade with, work in your team's own language, keep every amount in its own currency and count every cut-off in its port's time.",

  packs: {
    title: "Country packs",
    body: "A country pack holds a country's ids, declarations, incentive schemes and dated rules; countries without one use the global pack. Rule changes are read from regulators' notices and wait for a person to approve them.",
    listLabel: "Country packs available in EximFlow, with their currencies",
    home: "Home pack in the sample workspace",
    homeShort: "Home",
    items: [
      { code: "IN", name: "India", currency: "INR", home: true },
      { code: "EU", name: "European Union", currency: "EUR" },
      { code: "AE", name: "United Arab Emirates", currency: "AED" },
      { code: "GB", name: "United Kingdom", currency: "GBP" },
      { code: "US", name: "United States", currency: "USD" },
      { code: "BR", name: "Brazil", currency: "BRL" },
      { code: "CN", name: "China", currency: "CNY" },
      { code: "JP", name: "Japan", currency: "JPY" },
      { code: "KE", name: "Kenya", currency: "KES" },
      { code: "MX", name: "Mexico", currency: "MXN" },
      { code: "ZA", name: "South Africa", currency: "ZAR" },
      { code: "TR", name: "Türkiye", currency: "TRY" },
      { code: "VN", name: "Vietnam", currency: "VND" },
    ] satisfies Pack[],
  },

  languages: {
    title: "Seven languages, right to left included.",
    body: "Each person works in their own language. Here, the Operations home in Arabic, mirrored right to left, in the dark theme for late shifts.",
    listLabel: "Languages of the EximFlow app",
    items: [
      { lang: "en", name: "English" },
      { lang: "ar", name: "العربية", dir: "rtl" },
      { lang: "es", name: "Español" },
      { lang: "fr", name: "Français" },
      { lang: "pt", name: "Português" },
      { lang: "de", name: "Deutsch" },
      { lang: "zh", name: "中文" },
    ],
    shot: {
      name: "operations-ar-dark",
      alt: "The EximFlow Operations home in Arabic and dark mode: the whole layout mirrored right to left, with the next hard cut-off, documents ready to ship, money in motion and shipments at risk.",
    },
  },

  money: {
    title: "Every currency, kept apart.",
    figureLabel: "Money in motion shown per currency, as on the EximFlow Payments overview",
    label: "Money in motion",
    rows: [
      { amount: "10,800.00", currency: "EUR" },
      { amount: "21,340.00", currency: "GBP" },
      { amount: "4,860,000", currency: "JPY" },
      { amount: "129,880.00", currency: "USD" },
    ],
    note: "8 invoices",
  },

  time: {
    title: "Cut-offs in the port's time.",
    figureLabel: "Two cut-offs, each in its port's time zone",
    items: [
      { what: "DG declaration cut-off", port: "INNSA", when: "3 Dec, 06:42 IST" },
      { what: "SI cut-off", port: "CNNGB", when: "18 Nov, 13:10 GMT+8" },
    ],
  },
} as const;
