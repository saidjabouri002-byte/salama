import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { site } from "@/config/site";
import { mentor } from "@/config/program";
import { cx } from "@/lib/cx";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { Reveal } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";

export function Mentor() {
  return (
    <Section id="mentor" boxed labelledBy="titre-mentor">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Reveal>
          <figure>
            <div className="relative aspect-4/5 overflow-hidden rounded-[1.75rem]">
              <Image
                src="/images/salama-rhilam-senat-canada.jpg"
                alt="Salama Rhilam, en costume bleu marine, debout dans la chambre du Sénat du Canada"
                fill
                sizes="(min-width: 1024px) 480px, 92vw"
                className="origin-[52%_62%] scale-125 object-cover object-[52%_70%]"
              />
            </div>
            <figcaption className="mt-3 text-sm">Au Sénat du Canada</figcaption>
          </figure>
        </Reveal>

        <div>
          <h2 id="titre-mentor" className="text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-5xl lg:text-6xl">{mentor.name}</h2>
          <p className="mt-3 text-lg font-bold text-accent sm:text-xl">{mentor.role}</p>
          <div className="mt-6 space-y-4 text-base sm:text-lg">
            {mentor.bio.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {mentor.facts.map((fact) => (
              <div key={fact.value} className="grid gap-x-6 py-4 leading-snug sm:grid-cols-[10rem_1fr]">
                <dt className="font-extrabold text-ink">{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-col items-start gap-1">
            <a
              href={site.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2.5 font-bold text-ink transition-colors hover:text-accent"
            >
              <LinkedInIcon className="size-6 text-accent" />
              Voir son profil LinkedIn
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2.5 font-bold text-ink transition-colors hover:text-accent"
            >
              <InstagramIcon className="size-6 text-accent" />
              Voir son profil Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="mt-14 lg:mt-20">
        <h3 className="text-2xl leading-snug font-extrabold tracking-tight sm:text-3xl">{mentor.galleryTitle}</h3>
        <p className="mt-2 max-w-2xl">{mentor.galleryDescription}</p>
        <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-5 lg:grid-cols-3 lg:gap-5">
          {mentor.gallery.map((photo, i) => {
            const lead = i === 0;
            const last = i === mentor.gallery.length - 1;
            return (
              <Reveal
                as="li"
                index={i % 3}
                key={photo.src}
                className={cx(lead && "col-span-2 lg:row-span-2", last && "max-lg:col-span-2")}
              >
                <figure className="flex h-full flex-col">
                  <div
                    className={cx(
                      "group relative overflow-hidden rounded-2xl sm:rounded-card",
                      lead ? "aspect-3/2 lg:aspect-auto lg:flex-1" : "aspect-4/3 lg:aspect-16/10",
                      last && "max-lg:aspect-3/2",
                    )}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={lead ? "(min-width: 1024px) 740px, 94vw" : "(min-width: 1024px) 360px, 47vw"}
                      style={{ objectPosition: photo.position }}
                      className="object-cover transition-transform duration-500 group-hover:scale-104"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-[0.8125rem] leading-snug font-semibold text-ink sm:text-sm">{photo.caption}</figcaption>
                </figure>
              </Reveal>
            );
          })}
        </ul>
      </div>

      <h3 className="mt-14 text-xl font-extrabold tracking-tight lg:mt-20">Ses quatre certifications SAP</h3>
      <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {mentor.certifications.map((cert, i) => (
          <Reveal as="li" index={i} key={cert.name}>
            <div className="flex h-full flex-col rounded-card bg-white p-5 sm:p-6">
              <span className="flex items-center justify-between text-accent">
                <span className="text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">{cert.code}</span>
                <BadgeCheck aria-hidden className="size-6" />
              </span>
              <span className="mt-6 leading-snug font-bold text-ink">{cert.name}</span>
            </div>
          </Reveal>
        ))}
      </ul>

      <div className="mt-4 rounded-card bg-white p-6 sm:p-8">
        <h3 className="text-xl font-extrabold tracking-tight">Son parcours professionnel</h3>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-8 sm:gap-x-12 lg:justify-between lg:gap-x-6">
          {mentor.background.map((company) => (
            <li key={company.name}>
              <Image
                src={company.logo}
                alt={company.name}
                width={company.width}
                height={company.height}
                sizes="176px"
                className={cx("h-auto", company.size)}
              />
            </li>
          ))}
        </ul>
        <p className="mt-7 text-sm">{mentor.backgroundNotice}</p>
      </div>
    </Section>
  );
}
