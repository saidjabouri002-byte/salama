import { refund } from "@/config/program";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ToConfirm } from "@/components/ui/ToConfirm";

export function Refund() {
  return (
    <Section id="remboursement" labelledBy="titre-remboursement" className="pt-4! sm:pt-4! lg:pt-4!">
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="titre-remboursement" align="left" title={refund.title} description={refund.description} />
        <table className="mt-8 w-full table-fixed text-left leading-snug sm:text-lg">
          <thead>
            <tr className="border-b-2 border-ink text-ink">
              <th scope="col" className="w-[40%] py-4 pr-3 font-bold">Élément</th>
              <th scope="col" className="py-4 pr-3 font-bold">EUR</th>
              <th scope="col" className="py-4 font-bold">CAD</th>
            </tr>
          </thead>
          <tbody>
            {refund.rows.map((row) => (
              <tr key={row.label} className="border-b border-line">
                <th scope="row" className="py-4 pr-3 font-semibold text-ink sm:py-5">{row.label}</th>
                <td className="py-4 pr-3 font-bold text-ink">{row.EUR ?? <ToConfirm />}</td>
                <td className="py-4 font-bold text-ink">{row.CAD ?? <ToConfirm />}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 max-w-3xl text-[0.9375rem]">
          {refund.legal}{" "}
          <a href="#documents" className="font-bold text-accent underline underline-offset-4">Consulter les conditions d’inscription</a>
        </p>
      </div>
    </Section>
  );
}
