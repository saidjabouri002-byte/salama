/** Mention affichée quand une information du programme n’a pas encore été fournie. */
export function ToConfirm({ children = "À confirmer" }: { children?: string }) {
  return (
    <span className="inline-block rounded-md whitespace-nowrap border border-dashed border-apricot-ink/50 bg-apricot/50 px-1.5 py-0.5 text-xs sm:px-2 sm:text-[0.8125rem] font-semibold text-apricot-ink">
      {children}
    </span>
  );
}
