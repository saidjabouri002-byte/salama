import Image from "next/image";
import { ArrowRight, ClipboardCheck, FileText, Network, Warehouse } from "lucide-react";
import { outcomes, tazart } from "@/config/program";
import { cx } from "@/lib/cx";
import { Reveal } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const byId = Object.fromEntries(outcomes.items.map((item) => [item.id, item]));

function Text({ id, light }: { id: string; light?: boolean }) {
  const item = byId[id];
  return (
    <>
      <h3 className={cx("text-xl leading-snug font-extrabold tracking-tight", light && "text-white")}>{item.title}</h3>
      <p className={cx("mt-2 text-[0.9375rem]", light ? "text-white" : "text-ink/80")}>{item.text}</p>
    </>
  );
}

const card = "h-full rounded-card p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7";

export function Outcomes() {
  return (
    <Section labelledBy="titre-competences">
      <SectionHeading id="titre-competences" title={outcomes.title} description={outcomes.description} />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <Reveal as="li" className="sm:col-span-2">
          <div className={cx(card, "flex flex-col justify-between gap-8 bg-accent")}>
            <div aria-hidden className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-white xl:gap-2 xl:text-sm">
              {tazart.flow.slice(1).map((step, i) => (
                <span key={step} className="flex items-center gap-1.5 xl:gap-2">
                  {i > 0 && <ArrowRight className="size-4" />}
                  <span className="rounded-lg bg-white/15 px-2.5 py-2 xl:px-3">{step}</span>
                </span>
              ))}
            </div>
            <div><Text id="flux" light /></div>
          </div>
        </Reveal>
        <Reveal as="li" index={1}>
          <div className={cx(card, "bg-lavender")}>
            <Network aria-hidden className="mb-8 size-9 text-lavender-ink" />
            <Text id="organisation" />
          </div>
        </Reveal>
        <Reveal as="li" index={2}>
          <div className={cx(card, "bg-sky")}>
            <Warehouse aria-hidden className="mb-8 size-9 text-sky-ink" />
            <Text id="stocks" />
          </div>
        </Reveal>
        <Reveal as="li">
          <div className={cx(card, "bg-sage")}>
            <ClipboardCheck aria-hidden className="mb-8 size-9 text-sage-ink" />
            <Text id="tests" />
          </div>
        </Reveal>
        <Reveal as="li" index={1}>
          <div className={cx(card, "bg-apricot")}>
            <FileText aria-hidden className="mb-8 size-9 text-apricot-ink" />
            <Text id="documentation" />
          </div>
        </Reveal>
        <Reveal as="li" index={2} className="sm:col-span-2">
          <div className="grid h-full overflow-hidden rounded-card bg-fog sm:grid-cols-[1.15fr_1fr]">
            <div className="p-6 sm:p-7"><Text id="presentation" /></div>
            <div className="relative min-h-56">
              <Image
                src="/images/salama-rhilam-conference.jpg"
                alt="Salama Rhilam s’exprime devant un auditoire, un drapeau canadien derrière lui"
                fill
                sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 94vw"
                className="object-cover object-[45%_48%]"
              />
            </div>
          </div>
        </Reveal>
      </ul>
    </Section>
  );
}
