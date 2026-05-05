import type { Metadata } from "next";
import Link from "next/link";
import { packageComparisonRows, packages } from "@/lib/site-data";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Pakiety Calantris | Start, Business i Pro",
  description:
    "Porównaj pakiety Calantris: Start, Business i Pro. Sprawdź, które usługi obejmują landing page, logo, domenę, hosting i SEO.",
  alternates: {
    canonical: "/pakiety"
  }
};

function CheckMark({
  active,
  className = ""
}: {
  active: boolean;
  className?: string;
}) {
  return (
    <span
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-bold sm:h-9 sm:w-9 ${className} ${
        active
          ? "border-electric/50 bg-electric/[0.16] text-glacier"
          : "border-white/10 bg-white/[0.035] text-slate-600"
      }`}
    >
      {active ? "✓" : "—"}
    </span>
  );
}

export default function PackagesPage() {
  return (
    <SiteShell>
      <SiteHeader />

      <section className="section-shell pt-32 sm:pt-40">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
            Pakiety
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-normal text-white sm:text-6xl">
            Porównaj zakres startu online.
          </h1>
          <p className="mt-7 text-base leading-8 text-steel sm:text-lg">
            Pakiety pokazują, które elementy są potrzebne na danym etapie firmy:
            od landing page i logo, przez domenę i hosting, aż po pozycjonowanie
            SEO.
          </p>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-20">
        <div className="grid gap-4 lg:hidden">
          {packages.map((item) => (
            <article
              className={`glass rounded-[26px] p-5 sm:p-6 ${
                item.recommended ? "border-electric/35 bg-electric/[0.05]" : ""
              }`}
              key={item.name}
            >
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-semibold text-white">{item.name}</h2>
                {item.recommended ? (
                  <span className="inline-flex rounded-full border border-electric/30 bg-electric/[0.12] px-3 py-1 text-xs font-semibold text-glacier">
                    Polecany
                  </span>
                ) : null}
              </div>
              <p className="mt-4 text-sm leading-7 text-steel">{item.bestFor}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {item.features.map((feature) => (
                  <li
                    className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-medium leading-6 text-white"
                    key={feature}
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:hidden">
          {packageComparisonRows.map((row) => (
            <article
              className="glass rounded-[26px] p-5 sm:p-6"
              key={row.label}
            >
              <h2 className="text-lg font-semibold text-white">{row.label}</h2>
              <p className="mt-2 text-sm leading-6 text-steel">
                {row.description}
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {packages.map((item) => (
                  <div
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-3 ${
                      item.recommended
                        ? "border-electric/25 bg-electric/[0.08]"
                        : "border-white/10 bg-white/[0.035]"
                    }`}
                    key={item.name}
                  >
                    <span className="text-sm font-semibold text-white">
                      {item.name}
                    </span>
                    <CheckMark
                      active={
                        row.availability[
                          item.name as keyof typeof row.availability
                        ]
                      }
                    />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="glass hidden overflow-hidden rounded-[34px] lg:block">
          <div className="grid grid-cols-[1.35fr_repeat(3,0.75fr)] border-b border-white/10 bg-white/[0.04]">
            <div className="p-5 text-sm font-semibold uppercase tracking-[0.18em] text-electric">
              Części usługi
            </div>
            {packages.map((item) => (
              <div
                className={`border-l border-white/10 p-5 text-center ${
                  item.recommended ? "bg-electric/[0.08]" : ""
                }`}
                key={item.name}
              >
                {item.recommended ? (
                  <span className="mb-3 inline-flex rounded-full border border-electric/30 bg-electric/[0.12] px-3 py-1 text-xs font-semibold text-glacier">
                    Polecany
                  </span>
                ) : null}
                <h2 className="text-2xl font-semibold text-white">{item.name}</h2>
                <p className="mt-3 text-xs leading-5 text-steel">{item.bestFor}</p>
              </div>
            ))}
          </div>

          <div>
            {packageComparisonRows.map((row) => (
              <div
                className="grid grid-cols-[1.35fr_repeat(3,0.75fr)] border-b border-white/10 last:border-b-0"
                key={row.label}
              >
                <div className="p-5">
                  <h3 className="text-base font-semibold text-white">{row.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-steel">
                    {row.description}
                  </p>
                </div>
                {packages.map((item) => (
                  <div
                    className={`flex items-center justify-center border-l border-white/10 p-5 text-center ${
                      item.recommended ? "bg-electric/[0.045]" : ""
                    }`}
                    key={item.name}
                  >
                    <CheckMark
                      active={
                        row.availability[
                          item.name as keyof typeof row.availability
                        ]
                      }
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-midnight shadow-glow transition hover:bg-glacier sm:w-auto"
            href="/zbuduj-strone"
          >
            Wybierz w kreatorze
          </Link>
          <Link
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] px-6 text-sm font-semibold text-white transition hover:border-electric/60 hover:bg-electric/10 sm:w-auto"
            href="/kontakt"
          >
            Zapytaj o zakres
          </Link>
        </div>
      </section>

      <SiteFooter />
    </SiteShell>
  );
}
