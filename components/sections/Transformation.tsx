import { Check } from "lucide-react";
import { transformation as t } from "@/config/program";
import { Reveal } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Transformation() {
  return (
    <Section labelledBy="titre-transformation">
      <SectionHeading id="titre-transformation" title={t.title} />

      {/* Ordinateur : deux colonnes continues */}
      <Reveal className="mt-14 max-md:hidden">
        <table className="w-full table-fixed border-separate border-spacing-0 text-left">
          <thead>
            <tr>
              <td className="w-[22%] lg:w-[17%]" />
              <th scope="col" className="rounded-t-card bg-ink px-8 pt-8 pb-3 text-xl font-extrabold tracking-tight text-white">{t.before}</th>
              <td className="w-4" />
              <th scope="col" className="rounded-t-card bg-accent px-8 pt-8 pb-3 text-xl font-extrabold tracking-tight text-white">{t.after}</th>
            </tr>
          </thead>
          <tbody>
            {t.pairs.map((pair, i) => {
              const last = i === t.pairs.length - 1;
              return (
                <tr key={pair.topic} className="align-top leading-snug">
                  <th scope="row" className="border-t border-line py-5 pr-4 font-bold text-ink">{pair.topic}</th>
                  <td className={`bg-ink px-8 pt-5 text-white ${last ? "rounded-b-card pb-9" : "pb-5"}`}>{pair.before}</td>
                  <td />
                  <td className={`bg-accent px-8 pt-5 font-medium text-white ${last ? "rounded-b-card pb-9" : "pb-5"}`}>
                    <span className="flex gap-3">
                      <Check aria-hidden strokeWidth={3} className="mt-0.5 size-4.5 shrink-0" />
                      {pair.after}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Reveal>

      {/* Mobile : une carte par thème */}
      <ul className="mt-10 space-y-4 md:hidden">
        {t.pairs.map((pair) => (
          <Reveal as="li" key={pair.topic}>
            <div className="overflow-hidden rounded-card bg-ink leading-snug text-white">
              <h3 className="px-5 pt-5 text-lg font-extrabold tracking-tight text-white">{pair.topic}</h3>
              <p className="px-5 pt-3 pb-5">
                <span className="mb-1 block text-sm font-bold">{t.before}</span>
                {pair.before}
              </p>
              <p className="bg-accent p-5 text-white">
                <span className="mb-1 flex items-center gap-2 text-sm font-bold">
                  <Check aria-hidden strokeWidth={3} className="size-4" />
                  {t.after}
                </span>
                {pair.after}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
