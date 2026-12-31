/** Associe un fond pastel à une couleur de texte assez contrastée. */
export const tones = {
  lavender: { bg: "bg-lavender", text: "text-lavender-ink" },
  sky: { bg: "bg-sky", text: "text-sky-ink" },
  sage: { bg: "bg-sage", text: "text-sage-ink" },
  apricot: { bg: "bg-apricot", text: "text-apricot-ink" },
} as const;

export type Tone = keyof typeof tones;
