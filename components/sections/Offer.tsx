import { BookOpen, MessagesSquare, MonitorCog, Rocket } from "lucide-react";
import { offer } from "@/config/program";
import { tones, type Tone } from "@/lib/tones";
import { cx } from "@/lib/cx";
import { Reveal } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Une icône par carte, dans l’ordre de `offer.groups`. */
const icons = [BookOpen, MonitorCog, MessagesSquare, Rocket];

export function Offer() {
  return (
    <Section labelledBy="titre-offre">
      <SectionHeading id="titre-offre" title={offer.title} description={offer.description} />
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-5">
        {offer.groups.map((group, i) => {
          const tone = tones[group.tone as Tone];
          const Icon = icons[i];
          return (
            <Reveal as="li" index={i % 2} key={group.title}>
              <div className={cx("h-full rounded-[1.75rem] p-6 sm:p-9", tone.bg)}>
                <h3 className={cx("flex items-center gap-3 text-lg font-extrabold tracking-tight", tone.text)}>
                  {group.title}
                  {Icon && (
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/75">
                      <Icon aria-hidden strokeWidth={2.25} className="size-5" />
                    </span>
                  )}
                </h3>
                <ul className="mt-4 divide-y divide-ink/10">
                  {group.items.map((item) => (
                    <li key={item.label} className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-baseline gap-3 min-[360px]:grid-cols-[6.5rem_minmax(0,1fr)] py-4 last:pb-0 sm:grid-cols-[9.5rem_1fr]">
                      <span className="text-2xl leading-none min-[360px]:text-3xl font-extrabold tracking-[-0.04em] whitespace-nowrap text-ink sm:text-[2.75rem]">{item.value}</span>
                      <span className="leading-snug font-semibold break-words hyphens-auto text-ink">{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
