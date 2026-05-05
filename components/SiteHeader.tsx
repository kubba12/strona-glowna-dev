"use client";

import Link from "next/link";
import { navItems, serviceCategories } from "@/lib/site-data";
import { BrandLogo } from "@/components/BrandLogo";

export function SiteHeader() {
  const regularItems = navItems.filter(
    (item) => item.label !== "Start" && item.label !== "Usługi"
  );

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.08] bg-midnight/86 backdrop-blur-2xl">
      <nav className="section-shell flex h-20 items-center justify-between gap-5">
        <BrandLogo />

        <div className="hidden items-center gap-5 text-sm text-steel lg:flex">
          <Link className="transition hover:text-white" href="/">
            Start
          </Link>

          <div className="group relative">
            <Link
              className="inline-flex h-20 items-center transition hover:text-white"
              href="/uslugi"
            >
              Usługi
            </Link>
            <div className="pointer-events-none absolute left-1/2 top-[72px] w-[380px] -translate-x-1/2 translate-y-2 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="rounded-[24px] border border-white/14 bg-slate-950/95 p-3 shadow-glow-soft backdrop-blur-2xl">
                {serviceCategories.map((service) => (
                  <Link
                    className="block rounded-2xl px-4 py-3 transition hover:bg-white/[0.12]"
                    href={`/uslugi/${service.slug}`}
                    key={service.slug}
                  >
                    <span className="block text-sm font-semibold text-white">
                      {service.shortTitle}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-steel">
                      {service.cardDescription}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {regularItems.map((item) => (
            <Link
              className="transition hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            className="hidden min-h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-midnight transition hover:bg-glacier sm:inline-flex"
            href="/zbuduj-strone"
          >
            Zbuduj stronę
          </Link>

          <details className="group/menu relative lg:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-white">
              Menu
            </summary>
            <div className="absolute right-0 top-14 w-[290px] rounded-[24px] border border-white/14 bg-slate-950/95 p-3 shadow-glow-soft backdrop-blur-2xl">
              {navItems.map((item) => (
                <Link
                  className="block rounded-2xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.1]"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-2 h-px bg-white/10" />
              {serviceCategories.map((service) => (
                <Link
                  className="block rounded-2xl px-4 py-2 text-sm text-steel transition hover:bg-white/[0.1] hover:text-white"
                  href={`/uslugi/${service.slug}`}
                  key={service.slug}
                >
                  {service.shortTitle}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
