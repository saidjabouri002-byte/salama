import type { CurrencyCode } from "@/config/program";
import { cx } from "@/lib/cx";

const star = "M0-1 .2245-.309H.9511L.3633.118.5878.809 0 .382-.5878.809-.3633.118-.9511-.309H-.2245Z";

/** Drapeaux en SVG : les emojis drapeaux ne s’affichent pas sous Windows. */
export function Flag({ code, className }: { code: CurrencyCode; className?: string }) {
  const shared = cx("h-4 w-auto shrink-0 rounded-[3px] ring-1 ring-ink/10", className);

  if (code === "EUR") {
    return (
      <svg viewBox="0 0 27 18" aria-hidden className={shared}>
        <path fill="#039" d="M0 0h27v18H0z" />
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * Math.PI) / 6;
          const x = (13.5 + 6 * Math.sin(angle)).toFixed(2);
          const y = (9 - 6 * Math.cos(angle)).toFixed(2);
          return <path key={i} fill="#fc0" d={star} transform={`translate(${x} ${y})`} />;
        })}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 9600 4800" aria-hidden className={shared}>
      <path fill="#d52b1e" d="M0 0h9600v4800H0z" />
      <path
        fill="#fff"
        d="M2400 0h4800v4800h-4800zm2490 4430-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z"
      />
    </svg>
  );
}
