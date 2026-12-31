import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export function SectionHeading({
  title,
  description,
  align = "center",
  id,
}: {
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  id?: string;
}) {
  return (
    <div className={cx("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <h2
        id={id}
        className="text-[1.75rem] leading-[1.15] font-extrabold tracking-[-0.025em] sm:text-4xl lg:text-[2.625rem]"
      >
        {title}
      </h2>
      {description && <p className="mt-4 text-base sm:text-lg">{description}</p>}
    </div>
  );
}
