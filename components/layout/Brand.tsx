import Image from "next/image";
import { cx } from "@/lib/cx";

/** Logo officiel. Le texte alternatif reprend les mots inscrits dans l’image. */
export function Brand({ className, eager = false }: { className?: string; eager?: boolean }) {
  return (
    <Image
      src="/logos/salama-rhilam-sap-mm.png"
      alt="Salama Rhilam, Programme SAP MM"
      width={1704}
      height={398}
      sizes="224px"
      loading={eager ? "eager" : "lazy"}
      className={cx("h-11 w-auto sm:h-13", className)}
    />
  );
}
