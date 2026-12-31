import { Eye, Layers, Presentation, Puzzle, Repeat2, type LucideIcon } from "lucide-react";
import { method } from "@/config/program";
import { cx } from "@/lib/cx";
import { Reveal } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<string, LucideIcon> = {
  eye: Eye, repeat: Repeat2, layers: Layers, puzzle: Puzzle, presentation: Presentation,
};

/* Chaque marche est plus haute et plus soutenue : l’autonomie augmente. */
const steps = [
  { box: "bg-white", dark: false, height: "lg:min-h-64" },
  { box: "bg-lavender", dark: false, height: "lg:min-h-76" },
  { box: "bg-[#c3c9fa]", dark: false, height: "lg:min-h-88" },
  { box: "bg-[#4a5fe8]", dark: true, height: "lg:min-h-100" },
  { box: "bg-accent-deep", dark: true, height: "lg:min-h-112" },
];

export function Method() {
  return (
    <Section id="methode" boxed labelledBy="titre-methode">
      <SectionHeading id="titre-methode" title={method.title} description={method.description} />
      <p className="mt-10 text-sm font-bold text-ink lg:hidden">{method.start}</p>
      <ol className="mt-3 grid gap-3 lg:mt-4 lg:grid-cols-5 lg:items-end">
        {method.stages.map((stage, i) => {
          const Icon = icons[stage.icon];
          const { box, dark, height } = steps[i];
          return (
            <Reveal as="li" index={i} key={stage.title}>
              <div className={cx("flex flex-col rounded-card p-6", box, height)}>
                <div className={cx("flex items-center justify-between", dark ? "text-white" : "text-accent")}>
                  <Icon aria-hidden className="size-7" />
                  <span className="text-sm font-extrabold">{i + 1}</span>
                </div>
                <h3 className={cx("mt-5 text-xl font-extrabold tracking-tight", dark && "text-white")}>{stage.title}</h3>
                <p className={cx("mt-2 text-[0.9375rem] leading-relaxed", dark ? "text-white" : "text-ink/80")}>{stage.text}</p>
              </div>
            </Reveal>
          );
        })}
      </ol>
      <p className="mt-3 text-right text-sm font-bold text-ink lg:hidden">{method.end}</p>
      <div className="mt-6 flex items-center gap-5 text-sm font-bold text-ink max-lg:hidden">
        <span>{method.start}</span>
        <span aria-hidden className="h-1 flex-1 rounded-full bg-linear-to-r from-lavender to-accent-deep" />
        <span>{method.end}</span>
      </div>
    </Section>
  );
}
