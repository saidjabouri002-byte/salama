import type { ReactNode } from "react";
import { ArrowRight, Download } from "lucide-react";
import { site } from "@/config/site";
import { cx } from "@/lib/cx";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-control px-6 py-3 text-center text-[0.9375rem] leading-tight font-bold transition duration-200 ease-out";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-deep active:translate-y-px",
  secondary: "border border-ink/15 bg-white text-ink hover:border-accent hover:text-accent",
  inverse: "bg-white text-accent-deep hover:bg-lavender active:translate-y-px",
};

type Variant = keyof typeof variants;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  download?: boolean;
}) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      download={download || undefined}
      className={cx(base, variants[variant], className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/**
 * Bouton d’inscription, identique partout.
 * Sans lien d’inscription, il mène aux tarifs ; dans la section Tarifs
 * (`atPricing`), il indique que les inscriptions ne sont pas encore ouvertes.
 */
export function RegisterButton({
  variant = "primary",
  className,
  atPricing = false,
  children = "S’inscrire au programme",
}: {
  variant?: Variant;
  className?: string;
  atPricing?: boolean;
  children?: ReactNode;
}) {
  if (!site.registrationUrl && atPricing) {
    return (
      <span className={cx(base, "border border-dashed border-ink/30 bg-fog text-body", className)}>
        Ouverture prochaine des inscriptions
      </span>
    );
  }
  return (
    <ButtonLink href={site.registrationUrl ?? "#tarifs"} variant={variant} className={className}>
      {children}
      <ArrowRight aria-hidden className="size-4.5 shrink-0" />
    </ButtonLink>
  );
}

export function DownloadProgramButton({ className }: { className?: string }) {
  return (
    <ButtonLink href="#documents" variant="secondary" className={className}>
      Télécharger le programme
      <Download aria-hidden className="size-4.5 shrink-0" />
    </ButtonLink>
  );
}
