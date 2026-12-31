import type { LucideIcon } from "lucide-react";
import { cx } from "@/lib/cx";

/** Grande icône en filigrane, purement décorative. */
export function GhostIcon({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return <Icon aria-hidden strokeWidth={2.4} className={cx("pointer-events-none absolute", className)} />;
}
