import type { Metadata } from "next";
import { WebsiteBuilder } from "@/components/WebsiteBuilder";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Zbuduj własną stronę | Kreator Calantris",
  description:
    "Wybierz pakiet, sekcje strony i wyślij do Calantris gotowy brief projektu landing page.",
  alternates: {
    canonical: "/zbuduj-strone"
  }
};

export default function BuildWebsitePage() {
  return (
    <SiteShell>
      <SiteHeader />

      <section className="section-shell pt-32 sm:pt-40">
        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
            Kreator główny
          </p>
          <h1 className="text-4xl font-semibold tracking-normal text-white sm:text-6xl">
            Zbuduj własną stronę i wyślij gotowy brief do Calantris.
          </h1>
          <p className="mt-7 text-base leading-8 text-steel sm:text-lg">
            Wybierz pakiet, przełącz sekcje strony i zobacz uproszczony podgląd
            układu. Na końcu możesz wysłać wiadomość z gotowymi wymaganiami.
          </p>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-20">
        <WebsiteBuilder />
      </section>

      <SiteFooter />
    </SiteShell>
  );
}
