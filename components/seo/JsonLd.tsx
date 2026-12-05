import type { Organization, SoftwareApplication, Thing, WebSite, WithContext } from "schema-dts";
import { company } from "@/content/legal";
import { site } from "@/content/site";

/** Renders structured data as a plain <script> (not next/script: it is data, not code). */
function JsonLd<T extends Thing>({ data }: { data: WithContext<T> }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so no string inside can close the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const orgId = `${site.url}/#organization`;

export const organizationJsonLd: WithContext<Organization> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": orgId,
  name: site.name,
  legalName: company.legalName,
  url: site.url,
  logo: `${site.url}/brand/icon-512.png`,
  email: site.email,
  description: site.description,
  areaServed: "Worldwide",
  ...(site.sameAs.length ? { sameAs: [...site.sameAs] } : {}),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.email,
    url: `${site.url}/contact`,
    availableLanguage: ["English"],
  },
};

export const softwareApplicationJsonLd: WithContext<SoftwareApplication> = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${site.url}/#software`,
  name: site.name,
  url: site.url,
  description: site.description,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Export documentation and shipment management",
  operatingSystem: "Web",
  featureList: [
    "Export and import trade documents drafted and checked against each other and the letter of credit",
    "Shipment, booking and cut-off tracking",
    "Payment follow-up, receivables and export incentive claims",
    "Country packs for customs ids, declarations, incentive schemes and dated rules",
    "Reads email and WhatsApp Business; drafts wait for approval",
    "Tally integration",
  ],
  image: `${site.url}/opengraph-image`,
  publisher: { "@id": orgId },
  // `offers` (with a real price) and `aggregateRating` are what Google needs for a
  // software rich result. Add them once pricing is public; a priceless Offer is flagged as an error.
};

export const webSiteJsonLd: WithContext<WebSite> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": orgId },
};

export function WebSiteJsonLd() {
  return <JsonLd data={webSiteJsonLd} />;
}

export function OrganizationJsonLd() {
  return <JsonLd data={organizationJsonLd} />;
}

export function SoftwareApplicationJsonLd() {
  return <JsonLd data={softwareApplicationJsonLd} />;
}
