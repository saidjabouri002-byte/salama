import { BookOpen, FolderOpen, Languages, LifeBuoy, Lock, Shuffle, type LucideIcon } from "lucide-react";
import { problems } from "@/config/program";
import { tones, type Tone } from "@/lib/tones";
import { cx } from "@/lib/cx";
import { GhostIcon } from "@/components/ui/GhostIcon";
import { Reveal } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<string, LucideIcon> = {
  book: BookOpen, lock: Lock, shuffle: Shuffle, languages: Languages, help: LifeBuoy, folder: FolderOpen,
};
const order: Tone[] = ["apricot", "lavender", "sky", "sky", "apricot", "lavender"];

export function Problems() {
  return (
    <Section boxed labelledBy="titre-problemes">
      <SectionHeading id="titre-problemes" title={problems.title} description={problems.description} />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {problems.items.map((item, i) => {
          const Icon = icons[item.icon];
          const tone = tones[order[i]];
          return (
            <Reveal as="li" index={i % 3} key={item.title}>
              <div className={cx("relative h-full overflow-hidden rounded-card p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7", tone.bg)}>
                <GhostIcon icon={Icon} className={cx("-right-7 -bottom-8 size-32 opacity-[0.07]", tone.text)} />
                <Icon aria-hidden className={cx("size-8", tone.text)} />
                <h3 className="mt-6 text-lg leading-snug font-bold">{item.title}</h3>
                <p className="relative mt-2 text-[0.9375rem] text-ink/80">{item.text}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>
      <Reveal className="mt-5">
        <p className="rounded-card bg-ink px-6 py-8 text-center text-xl leading-snug font-bold tracking-tight text-white sm:px-10 sm:text-2xl">
          {problems.statement}
        </p>
      </Reveal>
    </Section>
  );
}
