import { Boxes, Truck } from "lucide-react";
import { finalCta } from "@/config/program";
import { RegisterButton } from "@/components/ui/Button";
import { GhostIcon } from "@/components/ui/GhostIcon";

export function FinalCta() {
  return (
    <section aria-labelledby="titre-final" className="mx-auto w-full max-w-[82rem] px-2 py-4 sm:px-4 lg:px-6">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-accent px-5 py-16 text-center text-white sm:rounded-box sm:px-10 sm:py-24">
        <GhostIcon icon={Boxes} className="-bottom-16 -left-14 size-60 -rotate-12 text-white opacity-10 sm:size-80" />
        <GhostIcon icon={Truck} className="-top-12 -right-14 size-48 rotate-6 text-white opacity-10 max-sm:hidden sm:size-72" />
        <div className="relative mx-auto max-w-3xl">
          <h2 id="titre-final" className="text-[2rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">{finalCta.title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg">{finalCta.description}</p>
          <RegisterButton variant="inverse" className="mt-9 w-full sm:w-auto" />
          <p className="mt-5 text-sm font-semibold">{finalCta.note}</p>
        </div>
      </div>
    </section>
  );
}
