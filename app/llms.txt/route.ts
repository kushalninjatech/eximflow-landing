import { faq } from "@/content/faq";
import { global } from "@/content/global";
import { integrations } from "@/content/integrations";
import { site } from "@/content/site";

/**
 * /llms.txt (llmstxt.org): a plain-text summary for AI assistants and tools that read it.
 * Built from the same content files as the pages, so it never drifts from the site.
 * No search engine is known to rank on it; it is cheap, and it keeps the facts in one readable place.
 */
export function GET() {
  const packs = global.packs.items.map((p) => p.name).join(", ");
  const tools = integrations.tools.map((t) => `- ${t.name}: ${t.line}`).join("\n");
  const answers = faq.items.map((i) => `### ${i.q}\n\n${i.a}`).join("\n\n");

  const body = `# ${site.name}

> ${site.description}

${site.name} is software for exporters, importers and merchant traders in any country, from a handful of people to a couple of hundred. It keeps one record per trade from enquiry to cash: orders, trade documents, letters of credit, bookings, shipment cut-offs, payments and export incentives. AI reads incoming email and WhatsApp Business messages, drafts the next step and checks documents against each other; people approve what leaves the company.

Status: pre-launch. Design partners use it on their own shipments through the early-access programme.

## Key facts

- Country packs (ids, declarations, incentive schemes and dated rules): ${packs}. Other countries use the global pack.
- App languages: English, Arabic (right to left), Spanish, French, Portuguese, German, Chinese.
- Every amount stays in its own currency; cut-offs are counted in each port's time zone.
- Data is stored in the region the customer chooses, isolated per company, encrypted, and never used to train AI models.

## Works with

${tools}
- Coming soon: ${integrations.soon.names}.

## Pages

- [Home](${site.url}/): what ${site.name} does and how it works
- [Security](${site.url}/security): how traders' data is protected
- [Apply for early access](${site.url}/contact?intent=partner)
- [Legal centre](${site.url}/legal): terms, privacy policy, DPA, AI addendum, sub-processors

## Frequently asked questions

${answers}

## Contact

${site.email}
`;

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
