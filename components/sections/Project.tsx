import { ArrowRight, Building2, Check, ClipboardCheck, FileText, Handshake, PackageCheck, ReceiptText, ShoppingCart, Warehouse, type LucideIcon } from "lucide-react";
import { tazart } from "@/config/program";
import { cx } from "@/lib/cx";
import { Reveal } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: LucideIcon[] = [Handshake, ShoppingCart, PackageCheck, Warehouse, ReceiptText];

function Band({ icon: Icon, title, text, className }: { icon: LucideIcon; title: string; text: string; className: string }) {
  return (
    <div className={cx("flex items-center gap-4 rounded-2xl p-5 leading-snug", className)}>
      <Icon aria-hidden className="size-7 shrink-0" />
      <p>
        <strong className="block font-extrabold">{title}</strong>
        <span className="text-sm">{text}</span>
      </p>
    </div>
  );
}

export function Project() {
  return (
    <Section boxed labelledBy="titre-projet">
      <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <SectionHeading id="titre-projet" align="left" title={tazart.title} description={tazart.description} />
        <ul className="space-y-3">
          {tazart.points.map((point) => (
            <li key={point} className="flex gap-3 leading-snug font-semibold text-ink">
              <Check aria-hidden strokeWidth={3} className="mt-0.5 size-4.5 shrink-0 text-accent" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <Reveal className="mt-12">
        <figure className="rounded-[1.75rem] bg-white p-4 sm:p-8">
          <div className="grid gap-3 sm:grid-cols-2">
            <Band icon={ClipboardCheck} title="Tests" text="Vérifier chaque processus" className="bg-sage text-sage-ink" />
            <Band icon={FileText} title="Documentation" text="Garder une trace de chaque choix" className="bg-apricot text-apricot-ink" />
          </div>
          <ol className="my-3 grid gap-3 lg:grid-cols-5">
            {tazart.flow.map((step, i) => {
              const Icon = icons[i];
              return (
                <li key={step} className="relative flex items-center gap-4 rounded-2xl bg-lavender p-5 text-ink lg:flex-col lg:py-9 lg:text-center">
                  <Icon aria-hidden className="size-7 text-accent lg:size-9" />
                  <span className="font-extrabold">{step}</span>
                  {i < tazart.flow.length - 1 && (
                    <span aria-hidden className="absolute z-10 grid size-8 place-items-center rounded-full bg-accent text-white max-lg:right-5 max-lg:-bottom-5.5 max-lg:rotate-90 lg:top-1/2 lg:-right-5.5 lg:-translate-y-1/2">
                      <ArrowRight className="size-4" />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
          <Band icon={Building2} title="Organisation" text="La structure de Tazart, sur laquelle reposent tous les processus" className="bg-ink text-white" />
          <figcaption className="mt-6 text-sm">{tazart.notice}</figcaption>
        </figure>
      </Reveal>
    </Section>
  );
}
