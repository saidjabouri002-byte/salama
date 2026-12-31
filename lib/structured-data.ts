import { plainText } from "@/components/ui/Highlight";
import { faq, hero, mentor, pricing, program } from "@/config/program";
import { site } from "@/config/site";

const person = {
  "@type": "Person",
  name: mentor.name,
  jobTitle: mentor.role,
  image: `${site.url}/images/salama-rhilam-senat-canada.jpg`,
  sameAs: [site.linkedinUrl, site.instagramUrl],
};

/** Données vérifiées uniquement : aucune note, aucun avis, aucune date inventée. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      name: "Programme SAP MM",
      description: plainText(hero.description),
      inLanguage: "fr",
      provider: person,
      offers: Object.entries(pricing.currencies).map(([code, price]) => ({
        "@type": "Offer",
        category: "Paid",
        price: price.amount,
        priceCurrency: code,
        url: `${site.url}/#tarifs`,
      })),
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "Online",
        courseSchedule: {
          "@type": "Schedule",
          repeatFrequency: "Weekly",
          repeatCount: program.weeks,
        },
        maximumAttendeeCapacity: program.maxParticipants,
        instructor: person,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.items
        .filter((item) => item.answer)
        .map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
    },
  ],
};
