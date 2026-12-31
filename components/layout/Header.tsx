"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { Menu, X } from "lucide-react";
import { navigation } from "@/config/site";
import { RegisterButton } from "@/components/ui/Button";
import { Brand } from "./Brand";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <a href="#accueil" aria-label="Salama Rhilam, Programme SAP MM, retour en haut de page">
          <Brand eager />
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="py-2 text-[0.9375rem] font-semibold text-ink transition-colors hover:text-accent">
              {item.label}
            </a>
          ))}
          <RegisterButton className="min-h-11 px-5 py-2.5">S’inscrire</RegisterButton>
        </nav>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen(!open)}
          className="grid size-12 place-items-center rounded-control bg-fog text-ink lg:hidden"
        >
          {open ? <X aria-hidden className="size-5.5" /> : <Menu aria-hidden className="size-5.5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="menu-mobile"
            aria-label="Navigation mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-white px-5 pt-2 pb-6 shadow-float lg:hidden"
            onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="flex min-h-14 items-center border-b border-line text-lg font-bold text-ink">
                {item.label}
              </a>
            ))}
            <RegisterButton className="mt-6 w-full">S’inscrire</RegisterButton>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
