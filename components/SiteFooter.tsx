"use client";

import Link from "next/link";
import { contactEmail, navItems } from "@/lib/site-data";
import { BrandLogo } from "@/components/BrandLogo";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/10 py-10">
      <div className="section-shell grid gap-8 md:grid-cols-[1.1fr_1fr_1fr]">
        <div>
          <BrandLogo />
          <p className="mt-4 max-w-sm text-sm leading-7 text-steel">
            Landing page, logo, hosting i SEO dla firm.
          </p>
        </div>
        <div className="flex flex-wrap content-start gap-x-5 gap-y-3 text-sm text-steel">
          {navItems.map((item) => (
            <Link className="transition hover:text-white" href={item.href} key={item.href}>
              {item.label === "Strona główna" ? "Start" : item.label}
            </Link>
          ))}
        </div>
        <div className="text-sm text-steel md:text-right">
          <a className="transition hover:text-white" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          <p className="mt-3">
            © {new Date().getFullYear()} Calantris. Wszystkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
}
