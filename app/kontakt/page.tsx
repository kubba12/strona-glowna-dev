import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail } from "@/lib/site-data";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Kontakt | Calantris",
  description:
    "Skontaktuj się z Calantris i opowiedz, jakiej strony, logo, hostingu lub podstaw SEO potrzebuje Twoja firma.",
  alternates: {
    canonical: "/kontakt"
  }
};

export default function ContactPage() {
  const mailHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    "Zapytanie o projekt Calantris"
  )}`;

  return (
    <SiteShell>
      <SiteHeader />

      <section className="section-shell pt-32 sm:pt-40">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_0.65fr]">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
              Kontakt
            </p>
            <h1 className="text-4xl font-semibold tracking-normal text-white sm:text-6xl">
              Opowiedz, czego potrzebuje Twoja firma.
            </h1>
            <p className="mt-7 text-base leading-8 text-steel sm:text-lg">
              Napisz do Calantris, jeśli chcesz stworzyć landing page, logo,
              hosting, publikację strony lub podstawowe SEO w jednym spójnym
              projekcie. Przygotujemy prosty plan wejścia online.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-midnight shadow-glow transition hover:bg-glacier"
                href={mailHref}
              >
                Napisz maila
              </a>
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] px-6 text-sm font-semibold text-white transition hover:border-electric/60 hover:bg-electric/10"
                href="/zbuduj-strone"
              >
                Przygotuj brief
              </Link>
            </div>
          </div>

          <aside className="glass rounded-[32px] p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-electric">
              Email
            </p>
            <a
              className="mt-4 block break-words text-2xl font-semibold text-white transition hover:text-glacier"
              href={mailHref}
            >
              {contactEmail}
            </a>
            <div className="mt-8 space-y-4 text-sm leading-7 text-steel">
              <p>W wiadomości możesz opisać branżę, zakres projektu i termin.</p>
              <p>
                Jeśli nie masz jeszcze gotowego opisu, użyj konfiguratora. Strona
                przygotuje treść maila z wybranymi wymaganiami.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-shell py-20 sm:py-24">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            "landing page dla firmy",
            "logo i spójny start marki",
            "hosting, domena i podstawowe SEO"
          ].map((item) => (
            <div
              className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6"
              key={item}
            >
              <div className="mb-6 h-1 w-10 rounded-full bg-electric" />
              <p className="text-lg font-semibold text-white">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </SiteShell>
  );
}
