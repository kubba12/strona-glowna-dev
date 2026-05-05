import type { Metadata } from "next";
import Image from "next/image";
import { portfolioItems } from "@/lib/site-data";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Portfolio Calantris | Realizacje stron internetowych",
  description:
    "Portfolio Calantris: landing page, strony firmowe i projekty online tworzone z myślą o nowoczesnym wizerunku firm.",
  alternates: {
    canonical: "/portfolio"
  }
};

export default function PortfolioPage() {
  return (
    <SiteShell>
      <SiteHeader />

      <section className="section-shell pt-32 sm:pt-40">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
            Portfolio
          </p>
          <h1 className="text-4xl font-semibold tracking-normal text-white sm:text-6xl">
            Realizacje i przykładowe strony przygotowane przez Calantris.
          </h1>
          <p className="mt-7 text-base leading-8 text-steel sm:text-lg">
            Zobacz projekty pokazujące, jak może wyglądać nowoczesny landing
            page dla firmy: czytelny, responsywny, estetyczny i przygotowany do
            profesjonalnej komunikacji online.
          </p>
        </div>
      </section>

      <section className="section-shell py-20 sm:py-24">
        <div className="grid gap-6">
          {portfolioItems.map((item) => (
            <article
              className="glass overflow-hidden rounded-[32px] lg:grid lg:grid-cols-[1.05fr_0.95fr]"
              key={item.slug}
            >
              <a
                className="relative block min-h-[280px] overflow-hidden bg-ink"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                <Image
                  src={item.image}
                  alt={`Podgląd projektu ${item.title}`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-500 hover:scale-[1.03]"
                />
              </a>

              <div className="p-6 sm:p-8">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
                  {item.category}
                </p>
                <h2 className="text-3xl font-semibold text-white">{item.title}</h2>
                <p className="mt-5 text-sm leading-7 text-steel sm:text-base">
                  {item.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-steel"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-midnight shadow-glow transition hover:bg-glacier"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Otwórz realizację
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </SiteShell>
  );
}
