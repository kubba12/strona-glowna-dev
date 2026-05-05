import type { Metadata } from "next";
import Link from "next/link";
import { serviceCategories } from "@/lib/site-data";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Usługi Calantris | Landing page, logo, domena, hosting i SEO",
  description:
    "Poznaj usługi Calantris: stworzenie landing page, stworzenie logo, rejestracja domeny z hostingiem oraz pozycjonowanie SEO.",
  alternates: {
    canonical: "/uslugi"
  }
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <SiteHeader />

      <section className="section-shell pt-32 sm:pt-40">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
            Usługi Calantris
          </p>
          <h1 className="text-4xl font-semibold tracking-normal text-white sm:text-6xl">
            Cztery elementy, które składają się na profesjonalny start online.
          </h1>
          <p className="mt-7 text-base leading-8 text-steel sm:text-lg">
            Tworzymy landing page, logo, domenę z hostingiem oraz podstawy SEO w
            jednym uporządkowanym procesie. Dzięki temu firma nie musi osobno
            szukać grafika, programisty i osoby od wdrożenia strony.
          </p>
        </div>
      </section>

      <section className="section-shell py-20 sm:py-24">
        <div className="grid gap-5 md:grid-cols-2">
          {serviceCategories.map((service, index) => (
            <Link
              className="glass group rounded-[28px] p-6 transition duration-300 hover:-translate-y-1 hover:border-electric/45"
              href={`/uslugi/${service.slug}?from=services`}
              key={service.slug}
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-electric/25 bg-electric/10 text-sm font-bold text-glacier">
                  0{index + 1}
                </span>
                <span className="rounded-full border border-electric/30 bg-electric/10 px-4 py-2 text-sm font-semibold text-glacier transition group-hover:bg-electric group-hover:text-midnight">
                  Poznaj usługę
                </span>
              </div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-electric">
                {service.eyebrow}
              </p>
              <h2 className="text-2xl font-semibold text-white">{service.title}</h2>
              <p className="mt-4 text-sm leading-7 text-steel">
                {service.cardDescription}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {service.keywords.slice(0, 3).map((keyword) => (
                  <span
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-steel"
                    key={keyword}
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell pb-24 sm:pb-28">
        <div className="glass rounded-[32px] p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
                Jeden spójny proces
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Strona, logo, domena i SEO działają najlepiej, gdy powstają razem.
              </h2>
            </div>
            <div className="space-y-5 text-sm leading-7 text-steel sm:text-base">
              <p>
                Landing page porządkuje ofertę, logo buduje rozpoznawalność,
                domena i hosting uruchamiają stronę online, a SEO pomaga
                wyszukiwarce zrozumieć temat strony.
              </p>
              <p>
                Taki podział ułatwia też wybór pakietu. Możesz zacząć prosto albo
                od razu wybrać pełny zakres startu online dla swojej firmy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </SiteShell>
  );
}
