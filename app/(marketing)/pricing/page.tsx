import type { Metadata } from "next";
import { pricing } from "@/content/pricing";
import { FaqSection } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { PricingSection } from "@/components/sections/Pricing";

export const metadata: Metadata = {
  title: pricing.pageMeta.title,
  description: pricing.pageMeta.description,
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PricingSection standalone />
      <FaqSection />
      <FinalCta />
    </>
  );
}
