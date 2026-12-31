import { cx } from "@/lib/cx";

/** Logo : monogramme SR vectoriel et nom en texte. Fichier isolé : /logos/salama-rhilam-mark.svg. */
export function Brand({ className }: { className?: string }) {
  return (
    <span className={cx("flex items-center gap-3 leading-none", className)}>
      <svg viewBox="0 6 140.5 78" aria-hidden className="h-8 w-auto shrink-0 sm:h-9">
        <g transform="translate(38.5 0) skewX(-30)" fill="none" strokeWidth={15}>
          <path className="stroke-accent" d="M58 14H27a15.5 15.5 0 0 0 0 31h16a15.5 15.5 0 0 1 0 31H10" />
          <path className="stroke-ink" d="M70 14h22a15.5 15.5 0 0 1 0 31H70" />
          <path className="fill-ink" d="M79 45h18l38 38.5h-18.5z" />
        </g>
      </svg>
      <span className="whitespace-nowrap">
        <span className="block text-[1.0625rem] font-extrabold leading-none tracking-[-0.03em] text-ink sm:text-lg/none">Salama Rhilam</span>
        <span className="block text-xs/none font-semibold text-body">Programme SAP{"\u00a0"}MM</span>
      </span>
    </span>
  );
}
