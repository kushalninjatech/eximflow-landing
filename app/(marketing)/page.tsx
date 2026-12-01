import { FilmStage } from "@/components/film/FilmStage";
import { OrganizationJsonLd, SoftwareApplicationJsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Handles } from "@/components/sections/Handles";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PricingSection } from "@/components/sections/Pricing";
import { ProductTour } from "@/components/sections/ProductTour";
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
      <Handles />
      <WorksWith />
      <SecuritySection />
      <PricingSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
