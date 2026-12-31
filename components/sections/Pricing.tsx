import { pricing } from "@/config/program";
import { PricingCard } from "@/components/ui/PricingCard";
import { Reveal } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Pricing() {
  return (
    <Section id="tarifs" labelledBy="titre-tarifs">
      <SectionHeading id="titre-tarifs" title={pricing.title} description={pricing.description} />
      <Reveal className="mt-10 sm:mt-14"><PricingCard /></Reveal>
    </Section>
  );
}
