/** Liste ce qui reste à fournir avant la mise en ligne : `npm run check:launch`. */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { documents, site, video } from "../config/site.ts";
import { faq, program, refund, roadmap } from "../config/program.ts";

const missing: string[] = [];
const need = (ok: unknown, label: string) => { if (!ok) missing.push(label); };
const inPublic = (path: string) => /^https?:/.test(path) || existsSync(join(process.cwd(), "public", path));

need(site.registrationUrl, "Lien d'inscription (config/site.ts, registrationUrl)");
need(!site.url.includes("localhost"), "Domaine final (NEXT_PUBLIC_SITE_URL, automatique sur Vercel)");
need(video.source, "Vidéo de présentation (config/site.ts, video.source)");
need(
  !(video.source?.kind === "youtube" && video.source.id === "Zv6SD4EVSHk"),
  "Vidéo provisoire à remplacer : guide marketing de Sabri Suby, sans lien avec le programme (config/site.ts)",
);
if (video.source?.kind === "file") need(inPublic(video.source.src), `Fichier vidéo introuvable : ${video.source.src}`);
for (const d of documents) {
  need(d.file, `PDF : ${d.title}, ${d.currency}`);
  if (d.file) need(inPublic(d.file), `PDF introuvable : ${d.file}`);
}
need(program.prerequisites, "Prérequis (config/program.ts, prerequisites)");
for (const p of roadmap.phases) need(p.weeks, `Semaines de la phase ${p.number}`);
for (const r of refund.rows) need(r.EUR && r.CAD, `Remboursement : ${r.label}`);
for (const f of faq.items) need(f.answer, `Réponse FAQ : ${f.question}`);
need(site.contactEmail, "Courriel de contact (config/site.ts, contactEmail)");
need(site.privacyUrl, "Politique de confidentialité, si elle existe");
need(site.legalUrl, "Mentions légales, si elles existent");

if (missing.length === 0) console.log("Tout est complet.");
else {
  console.log(`${missing.length} éléments à compléter :\n${missing.map((x) => `  - ${x}`).join("\n")}`);
  process.exitCode = 1;
}
