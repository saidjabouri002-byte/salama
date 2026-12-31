"use client";

import { useId, useState } from "react";
import * as m from "framer-motion/m";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/config/program";
import { cx } from "@/lib/cx";
import { ToConfirm } from "./ToConfirm";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(1);
  const base = useId();

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={`${base}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-5 py-5 text-left text-[1.0625rem] leading-snug font-bold text-ink transition-colors hover:text-accent sm:py-6 sm:text-lg"
              >
                {item.question}
                <span
                  className={cx(
                    "grid size-9 shrink-0 place-items-center rounded-full transition duration-300",
                    isOpen ? "rotate-45 bg-accent text-white" : "bg-lavender text-lavender-ink",
                  )}
                >
                  <Plus aria-hidden className="size-4.5" />
                </span>
              </button>
            </h3>
            <m.div
              id={`${base}-a${i}`}
              role="region"
              aria-labelledby={`${base}-q${i}`}
              inert={!isOpen}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="max-w-[60ch] pr-12 pb-6">
                {item.answer ?? <ToConfirm>Réponse à confirmer avant publication</ToConfirm>}
              </p>
            </m.div>
          </div>
        );
      })}
    </div>
  );
}
