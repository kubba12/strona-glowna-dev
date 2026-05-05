import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { contactEmail, serviceCategories } from "@/lib/site-data";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteShell } from "@/components/SiteShell";

type ServicePageProps = {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    from?: string;
  }>;
};

export function generateStaticParams() {
  return serviceCategories.map((service) => ({
    slug: service.slug
  }));
}

export async function generateMetadata({
  params
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceCategories.find((item) => item.slug === slug);

  if (!service) {
    return {};
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: {
      canonical: `/uslugi/${service.slug}`
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      type: "article"
    }
  };
}

export default async function ServicePage({
  params,
  searchParams
}: ServicePageProps) {
  const { slug } = await params;
  const { from } = await searchParams;
  const service = serviceCategories.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const backHref = from === "services" ? "/uslugi" : "/";
  const backLabel = from === "services" ? "Powrót do usług" : "Powrót na start";

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: {
      "@type": "Organization",
      name: "Calantris",
      email: contactEmail
    },
    areaServed: "PL",
    serviceType: service.shortTitle
  };

  return (
    <SiteShell>
      <SiteHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article className="section-shell pt-32 sm:pt-40">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_0.55fr]">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
              {service.eyebrow}
            </p>
            <h1 className="text-4xl font-semibold tracking-normal text-white sm:text-6xl">
              {service.title}
            </h1>
            <p className="mt-7 text-base leading-8 text-steel sm:text-lg">
              {service.heroDescription}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-midnight shadow-glow transition hover:bg-glacier"
                href={`mailto:${contactEmail}`}
              >
                Zapytaj o projekt
              </a>
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] px-6 text-sm font-semibold text-white transition hover:border-electric/60 hover:bg-electric/10"
                href={backHref}
              >
                {backLabel}
              </Link>
            </div>
          </div>

          <aside className="glass rounded-[28px] p-6">
            <p className="mb-5 text-sm font-semibold text-electric">
              W ramach tej usługi
            </p>
            <div className="space-y-3">
              {service.outcomes.map((outcome) => (
                <div className="flex gap-3 text-sm leading-6 text-white" key={outcome}>
                  <span className="mt-2 h-2 w-2 rounded-full bg-electric shadow-glow" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.7fr_1fr]">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.035] p-6">
            <h2 className="text-2xl font-semibold text-white">
              Co warto wiedzieć?
            </h2>
            <div className="mt-6 space-y-5 text-sm leading-7 text-steel">
              {service.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            {service.sections.map((section) => (
              <section className="glass rounded-[28px] p-6" key={section.title}>
                <h2 className="text-2xl font-semibold text-white">{section.title}</h2>
                <p className="mt-4 text-sm leading-7 text-steel sm:text-base">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>

        <section className="py-20 sm:py-24">
          <div className="mb-10 max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
              Pytania i odpowiedzi
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Najczęstsze pytania o {service.shortTitle.toLowerCase()}.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {service.faq.map((item) => (
              <div
                className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5"
                key={item.question}
              >
                <h3 className="text-base font-semibold leading-7 text-white">
                  {item.question}
                </h3>
                <p className="mt-3 text-sm leading-7 text-steel">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      <SiteFooter />
    </SiteShell>
  );
}
