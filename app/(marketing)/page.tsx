import { FilmStage } from "@/components/film/FilmStage";
import { OrganizationJsonLd, SoftwareApplicationJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { DesksSection } from "@/components/sections/Desks";
import { EveryDeskSection } from "@/components/sections/EveryDesk";
import { FaqSection } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { GlobalSection } from "@/components/sections/Global";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ProductTour } from "@/components/sections/ProductTour";
import { PurserSection } from "@/components/sections/Purser";
import { SecuritySection } from "@/components/sections/Security";
import { WorksWith } from "@/components/sections/WorksWith";

export const metadata = pageMetadata({ title: site.title, description: site.description, path: "/", absoluteTitle: true });

export default function Home() {
  return (
    <>
      <WebSiteJsonLd />
      <OrganizationJsonLd />
      <SoftwareApplicationJsonLd />
      <FilmStage />
      <HowItWorks />
      <ProductTour />
      <PurserSection />
      <DesksSection />
      <EveryDeskSection />
      <GlobalSection />
      <WorksWith />
      <SecuritySection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
