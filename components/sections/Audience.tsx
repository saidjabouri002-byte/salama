import { Check, X } from "lucide-react";
import { audience, program } from "@/config/program";
import { Reveal } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ToConfirm } from "@/components/ui/ToConfirm";

export function Audience() {
  return (
    <Section boxed labelledBy="titre-public">
      <SectionHeading id="titre-public" title={audience.title} />
      <div className="mt-12 grid gap-4 md:grid-cols-[1.2fr_1fr] lg:gap-5">
        <Reveal>
          <div className="h-full rounded-[1.75rem] bg-sage p-6 sm:p-9">
            <h3 className="text-xl leading-snug font-extrabold tracking-tight sm:text-2xl">{audience.fit.title}</h3>
            <ul className="mt-7 space-y-4">
              {audience.fit.items.map((item) => (
                <li key={item} className="flex gap-3.5 leading-snug font-medium text-ink">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sage-ink text-white">
                    <Check aria-hidden strokeWidth={3} className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal index={1}>
          <div className="h-full rounded-[1.75rem] border border-ink/10 bg-white p-6 sm:p-9">
            <h3 className="text-xl leading-snug font-extrabold tracking-tight sm:text-2xl">{audience.unfit.title}</h3>
            <ul className="mt-7 space-y-4">
              {audience.unfit.items.map((item) => (
                <li key={item} className="flex gap-3.5 leading-snug">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#d92d20] text-white">
                    <X aria-hidden strokeWidth={3} className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
      <dl className="mt-4 grid gap-x-10 gap-y-6 rounded-[1.75rem] bg-white p-6 sm:grid-cols-2 sm:p-9 lg:mt-5">
        <div>
          <dt className="font-extrabold text-ink">Prérequis</dt>
          <dd className="mt-2">
            {program.prerequisites ? (
              <ul className="list-disc space-y-1 pl-5">
                {program.prerequisites.map((p) => <li key={p}>{p}</li>)}
              </ul>
            ) : (
              <ToConfirm />
            )}
          </dd>
        </div>
        <div>
          <dt className="font-extrabold text-ink">Engagement</dt>
          <dd className="mt-2">{program.weeklyHours} par semaine, pendant {program.weeks} semaines</dd>
        </div>
      </dl>
    </Section>
  );
}
