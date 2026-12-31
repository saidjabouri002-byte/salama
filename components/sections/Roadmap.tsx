import { roadmap } from "@/config/program";
import { tones, type Tone } from "@/lib/tones";
import { cx } from "@/lib/cx";
import { DownloadProgramButton, RegisterButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ToConfirm } from "@/components/ui/ToConfirm";

const order: Tone[] = ["sky", "lavender", "sage", "apricot"];

export function Roadmap() {
  return (
    <Section id="programme" labelledBy="titre-programme">
      <SectionHeading id="titre-programme" title={roadmap.title} description={roadmap.description} />
      <ol className="mx-auto mt-12 max-w-5xl">
        {roadmap.phases.map((phase, i) => {
          const tone = tones[order[i]];
          return (
            <Reveal as="li" key={phase.number} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 pb-6 last:pb-0 sm:grid-cols-[4.5rem_1fr] sm:gap-x-8">
              {i < roadmap.phases.length - 1 && (
                <span aria-hidden className="absolute top-6 bottom-0 left-6 w-0.5 -translate-x-1/2 bg-line sm:left-9" />
              )}
              <span className={cx("relative grid size-12 place-items-center rounded-2xl text-lg font-extrabold sm:size-18 sm:rounded-card sm:text-2xl", tone.bg, tone.text)}>
                {phase.number}
              </span>
              <div className="rounded-card border border-line p-5 sm:p-8 lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-10">
                <div>
                  <h3 className="text-lg leading-snug font-extrabold tracking-tight min-[360px]:text-xl sm:text-2xl">{phase.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-ink">
                    {phase.weeks ?? <ToConfirm>Semaines à confirmer</ToConfirm>}
                  </p>
                  <p className="mt-4">{phase.objective}</p>
                </div>
                <ul className="mt-5 flex flex-wrap content-start gap-2 lg:mt-1">
                  {phase.topics.map((topic) => (
                    <li key={topic} className={cx("rounded-lg px-3 py-1.5 text-sm font-semibold", tone.bg, tone.text)}>{topic}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </ol>
      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <DownloadProgramButton />
        <RegisterButton />
      </div>
    </Section>
  );
}
