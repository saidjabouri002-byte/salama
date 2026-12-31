import { Download, FileText } from "lucide-react";
import type { DocumentItem } from "@/config/site";
import { ButtonLink } from "./Button";

export function DocumentCard({ item }: { item: DocumentItem }) {
  return (
    <article className="flex h-full flex-col rounded-card border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-float">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 rounded-lg bg-lavender px-3 py-2 text-sm font-bold text-lavender-ink">
          <FileText aria-hidden className="size-4.5" />
          PDF
        </span>
        <span className="text-sm font-bold text-ink">{item.currency}</span>
      </div>
      <h3 className="mt-6 text-lg leading-snug font-bold">{item.title}</h3>
      <p className="mt-2 mb-6 text-[0.9375rem]">{item.description}</p>
      {item.file ? (
        <ButtonLink href={item.file} download variant="secondary" className="mt-auto w-full">
          Télécharger
          <span className="sr-only">
            {item.title}, {item.currency}
          </span>
          <Download aria-hidden className="size-4.5" />
        </ButtonLink>
      ) : (
        <span className="mt-auto flex min-h-12 items-center justify-center rounded-control border border-dashed border-ink/25 bg-fog text-[0.9375rem] font-semibold">
          Bientôt disponible
        </span>
      )}
    </article>
  );
}
