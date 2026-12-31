import { navigation, site } from "@/config/site";
import { independence } from "@/config/program";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { Brand } from "./Brand";

export function Footer() {
  const info = [
    { label: "Conditions d’inscription", href: "#documents" },
    site.privacyUrl && { label: "Politique de confidentialité", href: site.privacyUrl },
    site.legalUrl && { label: "Mentions légales", href: site.legalUrl },
    site.contactEmail && { label: site.contactEmail, href: `mailto:${site.contactEmail}` },
  ].filter((x): x is { label: string; href: string } => Boolean(x));

  const link = "inline-block py-1.5 text-[0.9375rem] font-medium text-ink transition-colors hover:text-accent";

  return (
    <footer className="wrap pt-14 pb-10">
      <div className="grid gap-10 sm:grid-cols-[1.6fr_1fr_1.2fr]">
        <div>
          <Brand />
          <div className="mt-6 flex flex-col items-start gap-1">
            <a
              href={site.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-bold text-ink transition-colors hover:text-accent"
            >
              <LinkedInIcon className="size-5 text-accent" />
              Profil LinkedIn de Salama
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-bold text-ink transition-colors hover:text-accent"
            >
              <InstagramIcon className="size-5 text-accent" />
              Profil Instagram de Salama
            </a>
          </div>
        </div>
        <nav aria-label="Pied de page">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={link}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ul>
          {info.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={link}>{item.label}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-12 border-t border-line pt-6 text-sm">
        <p className="max-w-4xl">{independence}</p>
        <p className="mt-4">© {site.name}</p>
      </div>
    </footer>
  );
}
