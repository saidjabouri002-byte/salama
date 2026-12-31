"use client";

import Image from "next/image";
import { useState } from "react";
import * as m from "framer-motion/m";
import { Check } from "lucide-react";
import { pricing, program, type CurrencyCode } from "@/config/program";
import { cx } from "@/lib/cx";
import { RegisterButton } from "./Button";
import { Flag } from "./Flag";

const codes: CurrencyCode[] = ["EUR", "CAD"];

export function PricingCard() {
  const [currency, setCurrency] = useState<CurrencyCode>("EUR");
  const price = pricing.currencies[currency];

  return (
    <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-float sm:rounded-[2rem] lg:grid-cols-[1.1fr_1fr]">
      <div className="p-6 sm:p-10">
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-ink">Devise de paiement</legend>
          <div className="grid grid-cols-2 gap-1 rounded-2xl bg-fog p-1">
            {codes.map((code) => (
              <label
                key={code}
                className="relative flex min-h-12 cursor-pointer items-center justify-center rounded-xl px-2 text-center text-sm font-bold text-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
              >
                <input
                  type="radio"
                  name="currency"
                  value={code}
                  checked={currency === code}
                  onChange={() => setCurrency(code)}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={cx(
                    "absolute inset-0 rounded-xl bg-white shadow-sm transition-opacity duration-200",
                    currency === code ? "opacity-100" : "opacity-0",
                  )}
                />
                <span className="relative flex flex-col items-center gap-1.5 py-2 min-[400px]:flex-row min-[400px]:gap-2.5">
                  <Flag code={code} />
                  {pricing.currencies[code].label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div aria-live="polite">
        <m.div
          key={currency}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <p className="mt-9 text-5xl leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-ink sm:text-7xl">
            {price.total}
          </p>
          <p className="mt-3">Prix total du programme de {program.weeks} semaines</p>

          <dl className="mt-8 grid grid-cols-2 gap-3">
            {[
              { label: "Premier paiement", value: price.first },
              { label: "Deuxième paiement", value: price.second },
            ].map((row) => (
              <div key={row.label} className="rounded-2xl bg-fog p-4 sm:p-5">
                <dt className="text-sm">{row.label}</dt>
                <dd className="mt-1 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{row.value}</dd>
              </div>
            ))}
          </dl>
        </m.div>
        </div>

        <RegisterButton atPricing className="mt-8 w-full" />
        <p className="mt-4 text-center text-sm">Groupe limité à {program.maxParticipants} participants.</p>
      </div>

      <div className="bg-lavender p-6 sm:p-10">
        <h3 className="text-xl font-extrabold tracking-tight">Compris dans le prix</h3>
        {/* 1.875rem = icône + espace : la photo démarre au niveau du texte de la liste. */}
        <figure className="mt-5 max-w-80 pl-7.5">
          <Image
            src="/images/pack-programme-sap-mm.webp"
            alt="Salama Rhilam entouré du contenu du programme : modules, cahier, séances en direct, simulations et livrables"
            width={1548}
            height={929}
            sizes="288px"
            className="h-auto w-full"
          />
          <figcaption className="mt-2 text-xs">Visuel d’illustration</figcaption>
        </figure>
        <ul className="mt-6 space-y-4">
          {pricing.included.map((item) => (
            <li key={item} className="flex gap-3 leading-snug font-medium text-ink">
              <Check aria-hidden strokeWidth={3} className="mt-0.5 size-4.5 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
