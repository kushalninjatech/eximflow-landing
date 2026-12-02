import { FilmStage } from "@/components/film/FilmStage";
import { OrganizationJsonLd, SoftwareApplicationJsonLd } from "@/components/seo/JsonLd";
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

export default function Home() {
  return (
    <>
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
