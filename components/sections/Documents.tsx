import { documents } from "@/config/site";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { Reveal } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Documents() {
  return (
    <Section id="documents" boxed labelledBy="titre-documents">
      <SectionHeading
        id="titre-documents"
        title="Tous les détails, à lire à ton rythme"
        description="Choisis la version qui correspond à ta devise de paiement."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {documents.map((item, i) => (
          <Reveal as="li" index={i} key={item.id}><DocumentCard item={item} /></Reveal>
        ))}
      </ul>
    </Section>
  );
}
