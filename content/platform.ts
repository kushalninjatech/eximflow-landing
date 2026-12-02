/**
 * "Every desk" (#platform): the web app organised by the people who use it, each with a real screenshot
 * (product/shots*.json). Module names are the app's own navigation labels.
 */

export type RoleId = "owner" | "sales" | "purchasing" | "operations" | "finance";

export type Role = {
  id: RoleId;
  /** Label in the role switcher. */
  label: string;
  body: string;
  modules: string[];
  shot: { name: string; alt: string };
};

export const platform = {
  kicker: "Every desk",
  title: "One record per trade, from enquiry to cash.",
  lede: "Sales, purchasing, operations and finance work on the same record, so nobody chases an order number across three inboxes. Exports and imports run side by side.",
  refsLabel: "An export and an import in the same shipments list",
  refs: [
    { ref: "EXP-0418", route: "INNSA → DEHAM", kind: "Export" },
    { ref: "IMP-0052", route: "CNNGB → INNSA", kind: "Import" },
  ],
  switchLabel: "Show the screens for",
  modulesLabel: "In EximFlow",
  roles: [
    {
      id: "owner",
      label: "Owner",
      body: "The next hard cut-off, documents not ready to ship, money owed and the shipments at risk, on one page.",
      modules: ["Operations home", "Waiting for you", "Reports and dashboards", "Ask in words"],
      shot: {
        name: "reports",
        alt: "The Reports page in EximFlow: the owner overview dashboard with balance, overdue receivables, outstanding and exports this quarter, an export register chart, delayed balance by buyer and pending documents.",
      },
    },
    {
      id: "sales",
      label: "Sales",
      body: "Enquiries from email, WhatsApp, phone or the buyer portal move through one pipeline to a costed quotation and a sales order.",
      modules: ["Pipeline", "Enquiries", "Quotations and cost sheets", "Sales orders", "Proforma invoices"],
      shot: {
        name: "pipeline",
        alt: "The Pipeline board in EximFlow: enquiries, quotations and sales orders in columns, with buyers from several countries and amounts in JPY, USD and GBP.",
      },
    },
    {
      id: "purchasing",
      label: "Purchasing",
      body: "Buy against sales orders, chase suppliers before the cargo-ready date and know which lots are free to ship.",
      modules: ["Purchase orders", "Supplier RFQs", "Goods receipts", "Stock, lots and COAs"],
      shot: {
        name: "purchase-orders",
        alt: "The Purchase orders list in EximFlow: suppliers, status, linked sales order, cargo-ready dates and totals in INR, EUR and USD.",
      },
    },
    {
      id: "operations",
      label: "Operations",
      body: "Exports and imports in one list, as a table, board, timeline, calendar or map, each with its booking, documents, customs and tracking.",
      modules: ["Shipments", "Documents", "Customs", "Letters of credit", "Bank submissions", "Compliance and licences"],
      shot: {
        name: "shipments",
        alt: "The Shipments list in EximFlow: export and import shipments with route, status lanes, risk, departure and arrival dates, and totals per currency.",
      },
    },
    {
      id: "finance",
      label: "Finance",
      body: "Invoices, receipts and reminders in every currency, with export proceeds, incentives and the margin on each shipment.",
      modules: ["Invoices and receipts", "Ageing and reminders", "Proceeds", "Incentives", "Forward contracts", "Margin and costs"],
      shot: {
        name: "payments",
        alt: "The Payments overview in EximFlow: overdue, money in motion and unmatched receipts in EUR, GBP, JPY and USD, receivables by age, invoices due this week and recent receipts.",
      },
    },
  ] satisfies Role[],
} as const;
