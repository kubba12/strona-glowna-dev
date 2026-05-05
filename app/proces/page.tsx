import type { Metadata } from "next";
import Link from "next/link";
import { ProcessExperience } from "@/components/ProcessExperience";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Proces współpracy | Calantris",
  description:
    "Zobacz proces współpracy z Calantris: od poznania firmy, przez projekt strony, logo, hosting i SEO, aż po publikację online.",
  alternates: {
    canonical: "/proces"
  }
};

export default function ProcessPage() {
  return (
    <SiteShell>
      <SiteHeader />

      <section className="section-shell pt-32 sm:pt-40">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
            Proces współpracy
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-normal text-white sm:text-6xl">
            Sześć prostych etapów od pomysłu do opublikowanej strony.
          </h1>
          <p className="mt-7 text-base leading-8 text-steel sm:text-lg">
            Proces jest ułożony tak, żeby właściciel firmy wiedział, co dzieje
            się na każdym etapie i jaki efekt otrzymuje przed publikacją strony.
          </p>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-20">
        <ProcessExperience />
      </section>

      <section className="section-shell pb-24 sm:pb-28">
        <div className="glass grid gap-8 rounded-[26px] p-5 sm:rounded-[32px] sm:p-8 lg:grid-cols-[1fr_0.55fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
              Gotowy start
            </p>
            <h2 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">
              Po zakończeniu procesu masz stronę gotową do pokazania klientom.
            </h2>
            <p className="mt-5 text-sm leading-7 text-steel sm:text-base">
              Finalna strona może być używana w wizytówce Google, reklamach,
              social media, stopce maila i rozmowach sprzedażowych. Jeśli firma
              chce rozwijać stronę dalej, projekt można rozbudowywać o kolejne
              podstrony, portfolio, FAQ albo treści SEO.
            </p>
          </div>
          <div className="flex items-center lg:justify-end">
            <Link
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-midnight shadow-glow transition hover:bg-glacier sm:w-auto"
              href="/zbuduj-strone"
            >
              Zbuduj własną stronę
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </SiteShell>
  );
}
