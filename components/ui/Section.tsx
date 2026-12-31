import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/** `boxed` place le contenu dans le grand conteneur gris arrondi. */
export function Section({
  id,
  labelledBy,
  boxed = false,
  children,
  className,
}: {
  id?: string;
  labelledBy?: string;
  boxed?: boolean;
  children: ReactNode;
  className?: string;
}) {
  if (!boxed) {
    return (
      <section id={id} aria-labelledby={labelledBy} className={cx("wrap py-14 sm:py-20 lg:py-24", className)}>
        {children}
      </section>
    );
  }
  return (
    <section id={id} aria-labelledby={labelledBy} className="mx-auto w-full max-w-[82rem] px-2 py-4 sm:px-4 lg:px-6">
      <div className={cx("relative overflow-hidden rounded-[1.75rem] bg-fog px-4 py-14 sm:rounded-box sm:px-8 sm:py-20 lg:px-14 lg:py-24", className)}>
        <div className="relative mx-auto max-w-[70rem]">{children}</div>
      </div>
    </section>
  );
}
