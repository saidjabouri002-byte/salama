import { faq } from "@/config/program";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faq() {
  return (
    <Section id="faq" labelledBy="titre-faq">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="titre-faq" align="left" title={faq.title} />
        </div>
        <FaqAccordion items={faq.items} />
      </div>
    </Section>
  );
}
