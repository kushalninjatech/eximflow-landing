import type { Organization, SoftwareApplication, Thing, WithContext } from "schema-dts";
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
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.email,
    url: `${site.url}/contact`,
    availableLanguage: ["English", "Hindi"],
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
  image: `${site.url}/opengraph-image`,
  publisher: { "@id": orgId },
  // `offers` (with a real price) and `aggregateRating` are what Google needs for a
  // software rich result. Add them once pricing is public; a priceless Offer is flagged as an error.
};

export function OrganizationJsonLd() {
  return <JsonLd data={organizationJsonLd} />;
}

export function SoftwareApplicationJsonLd() {
  return <JsonLd data={softwareApplicationJsonLd} />;
}
