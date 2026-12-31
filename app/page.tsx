import { Audience } from "@/components/sections/Audience";
import { Documents } from "@/components/sections/Documents";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Mentor } from "@/components/sections/Mentor";
import { Method } from "@/components/sections/Method";
import { Offer } from "@/components/sections/Offer";
import { Outcomes } from "@/components/sections/Outcomes";
import { Pricing } from "@/components/sections/Pricing";
import { Problems } from "@/components/sections/Problems";
import { Project } from "@/components/sections/Project";
import { Refund } from "@/components/sections/Refund";
import { Roadmap } from "@/components/sections/Roadmap";
import { Transformation } from "@/components/sections/Transformation";
import { structuredData } from "@/lib/structured-data";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Problems />
      <Transformation />
      <Method />
      <Outcomes />
      <Project />
      <Roadmap />
      <Mentor />
      <Offer />
      <Audience />
      <Pricing />
      <Refund />
      <Documents />
      <Faq />
      <FinalCta />
    </>
  );
}
