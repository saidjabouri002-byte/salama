import Image from "next/image";
import {
  Award, Boxes, CalendarDays, FileCheck2, FolderOpen, Package, PackageCheck, Puzzle, ReceiptText, ShoppingCart, Truck,
  type LucideIcon,
} from "lucide-react";
import { Highlight } from "@/components/ui/Highlight";
import { hero } from "@/config/program";
import { tones, type Tone } from "@/lib/tones";
import { cx } from "@/lib/cx";
import { DownloadProgramButton, RegisterButton } from "@/components/ui/Button";
import { GhostIcon } from "@/components/ui/GhostIcon";
import { Reveal } from "@/components/ui/Motion";
import { VideoPlayer } from "@/components/ui/VideoPlayer";

const cycle: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: FileCheck2, title: "Demande d’achat", text: "Le besoin est exprimé" },
  { icon: ShoppingCart, title: "Commande", text: "Le fournisseur est engagé" },
  { icon: PackageCheck, title: "Réception", text: "La marchandise entre en stock" },
  { icon: ReceiptText, title: "Facture", text: "Les montants sont contrôlés" },
];

const floats: { icon: LucideIcon; tone: Tone; title: string; text: string; place: string; delay: string }[] = [
  { icon: CalendarDays, tone: "sky", title: "13 semaines", text: "d’accompagnement", place: "lg:-left-3 lg:top-14 xl:-left-10", delay: "0s" },
  { icon: Puzzle, tone: "apricot", title: "Projet intégrateur", text: "Tazart, cas simulé", place: "lg:-left-2 lg:-bottom-7 xl:-left-4", delay: "-2s" },
  { icon: Award, tone: "sage", title: "4 certifications SAP", text: "détenues par ton mentor", place: "lg:-right-3 lg:-top-7 xl:-right-10", delay: "-4s" },
  { icon: FolderOpen, tone: "lavender", title: "Portfolio professionnel", text: "12 livrables", place: "lg:-right-2 lg:-bottom-7 xl:-right-6", delay: "-5.5s" },
];

export function Hero() {
  return (
    <section id="accueil" aria-labelledby="titre-hero" className="relative overflow-hidden pt-8 pb-16 sm:pt-12 lg:pb-24">
      <GhostIcon icon={Boxes} className="-left-24 top-24 size-72 -rotate-12 text-lavender opacity-55 max-lg:hidden lg:-left-14 lg:size-88" />
      <GhostIcon icon={Truck} className="-right-20 top-64 size-56 rotate-6 text-lavender opacity-55 max-lg:hidden lg:-right-6" />
      <GhostIcon icon={Package} className="right-[5%] top-9 size-13 rotate-12 text-accent max-xl:hidden" />

      <div className="wrap relative">
        <div className="mx-auto max-w-6xl text-center">
          <p className="inline-block rounded-2xl bg-apricot px-4 py-2 text-sm font-bold text-apricot-ink">{hero.category}</p>
          <h1
            id="titre-hero"
            className="mt-5 text-[clamp(1.25rem,6vw,1.75rem)] sm:text-[4.3vw] leading-[1.15] font-extrabold tracking-[-0.035em] text-balance lg:text-[min(3.05vw,2.5rem)] lg:whitespace-nowrap"
          >
            {hero.titleLines.map((line, i) => (
              <span key={line} className="lg:block">
                <Highlight text={line} />
                {i < hero.titleLines.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-4 max-w-4xl text-[min(3.7vw,1.125rem)] leading-relaxed text-balance md:hidden"><Highlight text={hero.shortDescription} /></p>
          <p className="mx-auto mt-5 max-w-4xl text-[min(1.95vw,1.125rem)] text-balance max-md:hidden"><Highlight text={hero.description} /></p>
        </div>

        <div className="mx-auto mt-7 max-w-4xl lg:mt-9">
          <VideoPlayer />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <RegisterButton variant="accent" />
            <DownloadProgramButton />
          </div>
          <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-y-5 sm:grid-cols-4 sm:divide-x sm:divide-line">
            {hero.indicators.map((item) => (
              <li key={item.value} className="px-2 leading-snug">
                <strong className="block text-[1.0625rem] font-extrabold tracking-tight text-ink">{item.value}</strong>
                <span className="text-sm">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-14 max-w-5xl lg:mt-20">
          <div aria-hidden className="absolute inset-x-6 -top-4 h-1/2 rounded-[2rem] bg-accent sm:inset-x-10" />
          <div className="relative rounded-[1.75rem] bg-lavender p-2 sm:rounded-[2rem] sm:p-3.5">
            <div className="grid overflow-hidden rounded-[1.375rem] bg-white md:grid-cols-[1.25fr_1fr]">
              <div className="relative aspect-4/3 md:aspect-auto md:min-h-[29rem]">
                <Image
                  src="/images/salama-rhilam-ontario.jpg"
                  alt="Salama Rhilam prend la parole derrière un pupitre du gouvernement de l’Ontario"
                  fill
                  sizes="(min-width: 1100px) 560px, (min-width: 768px) 54vw, 94vw"
                  className="object-cover object-[55%_30%]"
                />
              </div>
              <div className="flex flex-col justify-center px-5 py-8 sm:px-9">
                <p className="text-lg leading-snug font-extrabold tracking-tight text-ink">Le cycle d’achat, au cœur de SAP MM</p>
                <ol className="mt-6">
                  {cycle.map(({ icon: Icon, title, text }, i) => (
                    <li key={title} className="relative flex gap-4 pb-5 last:pb-0">
                      {i < cycle.length - 1 && <span aria-hidden className="absolute top-11 bottom-0 left-5.5 w-0.5 -translate-x-1/2 bg-lavender" />}
                      <span className="grid size-11 shrink-0 place-items-center rounded-control bg-lavender text-accent">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <span className="leading-snug">
                        <strong className="block font-bold text-ink">{title}</strong>
                        <span className="text-sm">{text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-[0.8125rem]">Schéma pédagogique</p>
              </div>
            </div>
          </div>

          <ul className="mt-3 grid grid-cols-2 gap-3 lg:mt-0">
            {floats.map(({ icon: Icon, tone, title, text, place, delay }, i) => (
              <Reveal as="li" index={i} key={title} className={cx("lg:absolute", place)}>
                <div
                  style={{ animationDelay: delay }}
                  className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-white p-4 leading-snug sm:flex-row sm:items-center lg:animate-drift lg:border-transparent lg:pr-6 lg:shadow-float"
                >
                  <span className={cx("grid size-10 shrink-0 place-items-center rounded-control", tones[tone].bg, tones[tone].text)}>
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span>
                    <strong className="block text-[0.9375rem] font-bold text-ink">{title}</strong>
                    <span className="text-[0.8125rem]">{text}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
