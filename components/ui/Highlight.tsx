import { Fragment } from "react";

/** Affiche en bleu et en gras les passages placés entre `**`. */
export function Highlight({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 ? <strong key={i} className="font-extrabold text-accent">{part}</strong> : <Fragment key={i}>{part}</Fragment>,
  );
}

/** Même texte sans les marqueurs, pour les métadonnées. */
export const plainText = (text: string) => text.replaceAll("**", "");
