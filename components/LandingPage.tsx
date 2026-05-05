"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  audiences,
  benefits,
  miniBuilderSections,
  portfolioItems,
  serviceCategories
} from "@/lib/site-data";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteShell } from "@/components/SiteShell";

type DeviceMode = "mobile" | "desktop";
type MiniSectionId = (typeof miniBuilderSections)[number]["id"];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

function PhoneIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none">
      <rect
        x="7"
        y="3"
        width="10"
        height="18"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M10 18h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function DesktopIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none">
      <rect
        x="3"
        y="4"
        width="18"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M9 20h6M12 16v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      className="mx-auto mb-12 max-w-3xl text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      variants={fadeUp}
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-normal text-white sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-8 text-steel sm:text-lg">{description}</p>
      ) : null}
    </motion.div>
  );
}

function GlowButton({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-electric focus:ring-offset-2 focus:ring-offset-midnight";
  const styles =
    variant === "primary"
      ? "bg-white text-midnight shadow-glow hover:bg-glacier"
      : "border border-white/[0.14] bg-white/[0.04] text-white hover:border-electric/60 hover:bg-electric/10";

  return (
    <Link className={`${base} ${styles}`} href={href}>
      {children}
    </Link>
  );
}

function PlaceholderLine({ className = "" }: { className?: string }) {
  return <div className={`h-2.5 rounded-full bg-white/[0.28] ${className}`} />;
}

function PreviewBlock({
  id,
  children,
  className = ""
}: {
  id: MiniSectionId;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.96 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className={className}
      key={id}
    >
      {children}
    </motion.div>
  );
}

function MiniCreatorPreview({
  selectedSections,
  device
}: {
  selectedSections: MiniSectionId[];
  device: DeviceMode;
}) {
  const isSelected = (id: MiniSectionId) => selectedSections.includes(id);
  const isMobile = device === "mobile";
  const hasContact = isSelected("contact");
  const hasFaq = isSelected("faq");
  const hasSingleBottomSection = hasContact !== hasFaq;
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const previewSignature = `${device}:${selectedSections.join("|")}`;
  const [loadedPreviewSignature, setLoadedPreviewSignature] = useState(previewSignature);
  const [overflowY, setOverflowY] = useState(0);
  const isPreviewLoading = loadedPreviewSignature !== previewSignature;
  const shouldAutoScroll = overflowY > 2 && !isPreviewLoading;
  const slowScrollDuration = Math.min(12, Math.max(6, overflowY / 18));
  const scrollDuration = slowScrollDuration * 2;

  useEffect(() => {
    if (!isPreviewLoading) {
      return;
    }

    const loadingTimer = window.setTimeout(() => {
      setLoadedPreviewSignature(previewSignature);
    }, 760);

    return () => {
      window.clearTimeout(loadingTimer);
    };
  }, [isPreviewLoading, previewSignature]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;

    if (!viewport || !content) {
      return;
    }

    const updateOverflow = () => {
      setOverflowY(Math.ceil(Math.max(0, content.scrollHeight - viewport.clientHeight)));
    };

    updateOverflow();

    const resizeObserver = new ResizeObserver(updateOverflow);
    resizeObserver.observe(viewport);
    resizeObserver.observe(content);

    const animationTimer = window.setTimeout(updateOverflow, 360);

    return () => {
      resizeObserver.disconnect();
      window.clearTimeout(animationTimer);
    };
  }, [device, selectedSections]);

  return (
    <motion.div
      layout
      className="mx-auto overflow-hidden rounded-[26px] border border-electric/20 bg-slate-950 shadow-glow-soft"
      style={{
        width: isMobile ? "min(68%, 220px)" : "100%",
        aspectRatio: isMobile ? "9 / 16" : "16 / 11"
      }}
      transition={{ type: "spring", stiffness: 230, damping: 28 }}
    >
      <div ref={viewportRef} className="relative h-full overflow-hidden">
        <motion.div
          ref={contentRef}
          animate={shouldAutoScroll ? { y: [0, -overflowY, 0] } : { y: 0 }}
          className={`min-w-0 ${isMobile ? "p-2.5" : "p-4"}`}
          transition={
            shouldAutoScroll
              ? {
                  y: {
                    duration: scrollDuration,
                    ease: "linear",
                    repeat: Infinity,
                    repeatDelay: 0.8,
                    times: [0, 0.5, 1]
                  }
                }
              : { duration: 0.28, ease: "easeOut" }
          }
        >
          <AnimatePresence initial={false}>
            {isSelected("nav") ? (
              <PreviewBlock
                id="nav"
                className={`mb-4 flex min-w-0 items-center justify-between rounded-2xl border border-white/10 bg-white/[0.045] ${
                  isMobile ? "gap-2 px-2.5 py-2" : "gap-4 px-4 py-3"
                }`}
              >
                <div
                  className={`shrink-0 rounded-full bg-electric/70 ${
                    isMobile ? "h-2.5 w-8" : "h-3 w-20"
                  }`}
                />
                <div className={`flex min-w-0 flex-1 justify-end ${isMobile ? "gap-1" : "gap-2"}`}>
                  <span
                    className={`shrink rounded-full bg-white/[0.24] ${
                      isMobile ? "h-2 w-5" : "h-2.5 w-10"
                    }`}
                  />
                  <span
                    className={`shrink rounded-full bg-white/[0.2] ${
                      isMobile ? "h-2 w-4" : "h-2.5 w-8"
                    }`}
                  />
                  <span
                    className={`shrink rounded-full bg-white/[0.18] ${
                      isMobile ? "h-2 w-4" : "h-2.5 w-9"
                    }`}
                  />
                </div>
              </PreviewBlock>
            ) : null}
          </AnimatePresence>

          <AnimatePresence initial={false}>
            {isSelected("content") ? (
              <PreviewBlock
                id="content"
                className={`rounded-[24px] bg-gradient-to-br from-sky-400/18 via-indigo-500/10 to-slate-950 ${
                  isMobile ? "p-4" : "p-6"
                }`}
              >
                <div
                  className={`mx-auto rounded-full border border-electric/30 bg-electric/20 ${
                    isMobile ? "mb-4 h-10 w-10" : "mb-5 h-12 w-12"
                  }`}
                />
                <div className="mx-auto max-w-[78%] space-y-3">
                  <PlaceholderLine className="mx-auto h-3.5 w-full bg-white/[0.5]" />
                  <PlaceholderLine className="mx-auto w-8/12" />
                </div>
              </PreviewBlock>
            ) : null}
          </AnimatePresence>

          <div
            className={`mt-4 grid min-h-0 ${
              isMobile
                ? "auto-rows-min grid-cols-1 content-start gap-2"
                : `${hasSingleBottomSection ? "grid-cols-1" : "grid-cols-[0.8fr_1.2fr]"} content-start gap-4`
            }`}
          >
            <AnimatePresence initial={false}>
              {isSelected("contact") ? (
                <PreviewBlock
                  id="contact"
                  className={`rounded-2xl border border-white/10 bg-white/[0.045] ${
                    isMobile ? "p-3" : "p-4"
                  }`}
                >
                  <div
                    className={`rounded-2xl bg-electric/25 ${
                      isMobile ? "mb-2 h-6 w-6" : "mb-4 h-9 w-9"
                    }`}
                  />
                  <div className={isMobile ? "space-y-1.5" : "space-y-2"}>
                    <PlaceholderLine className={isMobile ? "h-2 w-10/12" : "w-10/12"} />
                    <PlaceholderLine className={isMobile ? "h-2 w-8/12" : "w-8/12"} />
                    <PlaceholderLine className={isMobile ? "h-2 w-7/12" : "w-7/12"} />
                  </div>
                </PreviewBlock>
              ) : null}
            </AnimatePresence>

            <AnimatePresence initial={false}>
              {isSelected("faq") ? (
                <PreviewBlock
                  id="faq"
                  className={`grid rounded-2xl border border-white/10 bg-white/[0.035] ${
                    isMobile ? "grid-cols-2 gap-1.5 p-2" : "grid-cols-2 gap-3 p-4"
                  }`}
                >
                  {[0, 1, 2, 3].map((item) => (
                    <div
                      className={`rounded-xl bg-white/[0.08] ${isMobile ? "p-2" : "p-3"}`}
                      key={item}
                    >
                      <PlaceholderLine className={isMobile ? "mb-1.5 h-1.5 w-9/12" : "mb-2 w-9/12"} />
                      <PlaceholderLine className={isMobile ? "h-1.5 w-6/12" : "w-6/12"} />
                    </div>
                  ))}
                </PreviewBlock>
              ) : null}
            </AnimatePresence>
          </div>

          <AnimatePresence initial={false}>
            {isSelected("footer") ? (
              <PreviewBlock
                id="footer"
                className={`flex shrink-0 min-w-0 items-center justify-between border-t border-white/10 ${
                  isMobile ? "mt-2 gap-2 pt-2" : "mt-4 gap-4 pt-4"
                }`}
              >
                <PlaceholderLine className={isMobile ? "min-w-0 flex-1" : "w-28"} />
                <div className={`flex shrink-0 ${isMobile ? "gap-1" : "gap-2"}`}>
                  <span
                    className={`rounded-full bg-white/[0.22] ${
                      isMobile ? "h-2.5 w-2.5" : "h-3 w-3"
                    }`}
                  />
                  <span
                    className={`rounded-full bg-white/[0.18] ${
                      isMobile ? "h-2.5 w-2.5" : "h-3 w-3"
                    }`}
                  />
                  <span
                    className={`rounded-full bg-white/[0.14] ${
                      isMobile ? "h-2.5 w-2.5" : "h-3 w-3"
                    }`}
                  />
                </div>
              </PreviewBlock>
            ) : null}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {isPreviewLoading ? (
            <motion.div
              className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/70 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <div className="flex items-end gap-1.5">
                {[0, 1, 2].map((item) => (
                  <motion.span
                    className="block h-2.5 w-2.5 rounded-full bg-glacier shadow-glow"
                    animate={{ y: [0, -8, 0], opacity: [0.45, 1, 0.45] }}
                    key={item}
                    transition={{
                      duration: 0.58,
                      ease: "easeInOut",
                      repeat: Infinity,
                      delay: item * 0.1
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function HeroMockup() {
  const [device, setDevice] = useState<DeviceMode>("desktop");
  const [selectedSections, setSelectedSections] = useState<MiniSectionId[]>([
    "content"
  ]);

  const toggleSection = (id: MiniSectionId) => {
    setSelectedSections((current) => {
      if (current.includes(id)) {
        return current.length === 1 ? current : current.filter((item) => item !== id);
      }

      return [...current, id];
    });
  };

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[660px]"
      initial={{ opacity: 0, x: 36, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.18 }}
    >
      <div className="absolute -inset-8 rounded-full bg-electric/20 blur-3xl" />
      <div className="glass relative overflow-hidden rounded-[30px] p-4 sm:p-5">
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            {[0, 1, 2].map((item) => (
              <motion.span
                animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.08, 0.9] }}
                className={`h-3 w-3 rounded-full ${
                  item === 0
                    ? "bg-sky-400"
                    : item === 1
                      ? "bg-cyan-200/80"
                      : "bg-slate-500"
                }`}
                key={item}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  delay: item * 0.25,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              aria-label="Widok telefonu"
              className={`flex h-10 w-10 items-center justify-center rounded-2xl border transition ${
                device === "mobile"
                  ? "border-electric/60 bg-electric/15 text-glacier shadow-glow"
                  : "border-white/10 bg-white/[0.04] text-steel hover:border-electric/35 hover:text-white"
              }`}
              onClick={() => setDevice("mobile")}
              type="button"
            >
              <PhoneIcon />
            </button>
            <button
              aria-label="Widok komputera"
              className={`flex h-10 w-10 items-center justify-center rounded-2xl border transition ${
                device === "desktop"
                  ? "border-electric/60 bg-electric/15 text-glacier shadow-glow"
                  : "border-white/10 bg-white/[0.04] text-steel hover:border-electric/35 hover:text-white"
              }`}
              onClick={() => setDevice("desktop")}
              type="button"
            >
              <DesktopIcon />
            </button>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1fr_0.38fr]">
          <div className="flex min-h-[420px] items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] p-4">
            <MiniCreatorPreview selectedSections={selectedSections} device={device} />
          </div>

          <div className="grid content-start gap-3">
            {miniBuilderSections.map((section) => {
              const active = selectedSections.includes(section.id);

              return (
                <button
                  className={`flex items-center justify-between rounded-2xl border px-4 py-4 text-left transition ${
                    active
                      ? "border-electric/50 bg-electric/[0.14] text-glacier"
                      : "border-white/10 bg-slate-950/55 text-white hover:border-electric/35 hover:bg-white/[0.08]"
                  }`}
                  key={section.id}
                  onClick={() => toggleSection(section.id)}
                  type="button"
                >
                  <span className="text-sm font-semibold">{section.label}</span>
                  <span
                    className={`h-5 w-9 rounded-full border p-0.5 transition ${
                      active
                        ? "border-electric/60 bg-electric/40"
                        : "border-white/10 bg-white/[0.05]"
                    }`}
                  >
                    <span
                      className={`block h-3.5 w-3.5 rounded-full bg-white transition ${
                        active ? "translate-x-3.5" : "translate-x-0"
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function LandingPage() {
  const firstPortfolioItem = portfolioItems[0];

  return (
    <SiteShell>
      <SiteHeader />

      <section className="relative pt-32 sm:pt-36 lg:pt-40">
        <div className="section-shell grid min-h-[calc(100vh-96px)] items-center gap-14 pb-20 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.12 }}
          >
            <motion.p
              className="mb-6 inline-flex rounded-full border border-electric/25 bg-electric/10 px-4 py-2 text-sm font-medium text-glacier"
              variants={fadeUp}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              Studio dla firm, które chcą wejść online bez chaosu
            </motion.p>
            <motion.h1
              className="max-w-4xl text-4xl font-semibold tracking-normal text-white sm:text-6xl lg:text-7xl"
              variants={fadeUp}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              Twój kompletny start online: strona, logo, hosting i SEO.
            </motion.h1>
            <motion.p
              className="mt-7 max-w-2xl text-base leading-8 text-steel sm:text-lg"
              variants={fadeUp}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              Projektujemy nowoczesne landing page&apos;e, tworzymy logo,
              konfigurujemy hosting i przygotowujemy stronę pod SEO, żeby Twoja
              firma mogła profesjonalnie pokazać się w internecie.
            </motion.p>
            <motion.div
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
              variants={fadeUp}
              transition={{ duration: 0.65, ease: "easeOut" }}
            >
              <GlowButton href="/zbuduj-strone">Zbuduj własną stronę</GlowButton>
              <GlowButton href="/uslugi" variant="secondary">
                Zobacz usługi
              </GlowButton>
              <GlowButton href="/kontakt" variant="secondary">
                Zacznij projekt
              </GlowButton>
            </motion.div>
          </motion.div>

          <HeroMockup />
        </div>
      </section>

      <section className="relative py-24 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Co robimy"
            title="Wybierz obszar, który chcesz uporządkować w swojej firmie."
            description="Każda usługa prowadzi do osobnej podstrony z rozwiniętym opisem, korzyściami i odpowiedziami na pytania."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.map((service, index) => (
              <motion.article
                className="glass group rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-electric/35"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                variants={fadeUp}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.06 }}
                key={service.slug}
              >
                <Link href={`/uslugi/${service.slug}`}>
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-electric/25 bg-electric/10 text-sm font-bold text-glacier">
                    0{index + 1}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{service.shortTitle}</h3>
                  <p className="mt-4 text-sm leading-7 text-steel">
                    {service.cardDescription}
                  </p>
                  <span className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-electric/30 bg-electric/10 px-4 text-sm font-semibold text-glacier transition group-hover:bg-electric group-hover:text-midnight">
                    Sprawdź, co zyskasz
                  </span>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="dla-kogo" className="relative py-24 sm:py-28">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={fadeUp}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
              Dla kogo
            </p>
            <h2 className="text-3xl font-semibold tracking-normal text-white sm:text-4xl">
              Dla firm, które chcą wyglądać profesjonalnie w internecie bez
              szukania osobno grafika, programisty i hostingu.
            </h2>
            <p className="mt-6 text-sm leading-7 text-steel sm:text-base">
              To rozwiązanie dla osób, które chcą uporządkować obecność online:
              mieć konkretną stronę, spójne logo, działający hosting i podstawy
              SEO bez samodzielnego składania całego procesu z wielu usług.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {audiences.map((item, index) => (
              <motion.div
                className="glass rounded-2xl px-5 py-5"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={fadeUp}
                transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.05 }}
                key={item}
              >
                <span className="mr-3 inline-block h-2.5 w-2.5 rounded-full bg-electric shadow-glow" />
                <span className="text-sm font-medium text-white">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Dlaczego Calantris"
            title="Porządek, estetyka i techniczne uruchomienie w jednym miejscu."
          />

          <div className="glass rounded-[32px] p-6 sm:p-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit, index) => (
                <motion.div
                  className="rounded-2xl border border-white/10 bg-white/[0.035] p-5"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.35 }}
                  variants={fadeUp}
                  transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.04 }}
                  key={benefit}
                >
                  <div className="mb-5 h-1 w-10 rounded-full bg-electric" />
                  <p className="text-sm font-medium leading-7 text-white">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 sm:py-28">
        <div className="section-shell">
          <div className="glass grid gap-8 rounded-[32px] p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
                Proces
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Zobacz, jak wygląda współpraca krok po kroku.
              </h2>
              <p className="mt-5 text-sm leading-7 text-steel sm:text-base">
                Proces ma osobną podstronę z interaktywnym sliderem i prostym
                opisem każdego etapu.
              </p>
              <div className="mt-7">
                <GlowButton href="/proces">Przejdź przez proces</GlowButton>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {["Brief", "Projekt", "Publikacja"].map((step, index) => (
                <div
                  className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-5"
                  key={step}
                >
                  <p className="text-sm font-semibold text-electric">0{index + 1}</p>
                  <p className="mt-10 text-lg font-semibold text-white">{step}</p>
                  {index < 2 ? (
                    <span className="absolute -right-3 top-1/2 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-electric/30 bg-midnight text-electric sm:flex">
                      →
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Usługi"
            title="Cztery elementy kompletnego startu online."
            description="Od strony i logo po domenę, hosting oraz SEO. Pakiety łączą te usługi w przejrzyste zakresy."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {serviceCategories.map((service, index) => (
              <motion.div
                className="glass rounded-[28px] p-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                variants={fadeUp}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.06 }}
                key={service.slug}
              >
                <p className="mb-4 text-sm font-semibold text-electric">
                  0{index + 1}
                </p>
                <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-steel">
                  {service.cardDescription}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <GlowButton href="/pakiety">Przeglądaj pakiety</GlowButton>
          </div>
        </div>
      </section>

      <section className="relative py-24 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Portfolio"
            title="Przykład nowoczesnego landing page przygotowanego w klimacie Calantris."
            description="Zobacz realizację demo i sprawdź, jak może wyglądać strona zaprojektowana z myślą o pierwszym profesjonalnym kontakcie klienta z firmą."
          />

          <motion.div
            className="glass overflow-hidden rounded-[32px] lg:grid lg:grid-cols-[1.05fr_0.95fr]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={fadeUp}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <Link
              className="relative block min-h-[260px] overflow-hidden bg-ink"
              href="/portfolio"
            >
              <Image
                src={firstPortfolioItem.image}
                alt={`Podgląd projektu ${firstPortfolioItem.title}`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition duration-500 hover:scale-[1.03]"
              />
            </Link>
            <div className="p-6 sm:p-8">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
                {firstPortfolioItem.category}
              </p>
              <h3 className="text-3xl font-semibold text-white">
                {firstPortfolioItem.title}
              </h3>
              <p className="mt-5 text-sm leading-7 text-steel sm:text-base">
                {firstPortfolioItem.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <GlowButton href="/portfolio">Zobacz portfolio</GlowButton>
                <a
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] px-6 text-sm font-semibold text-white transition hover:border-electric/60 hover:bg-electric/10"
                  href={firstPortfolioItem.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Otwórz demo
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-24 sm:py-28">
        <div className="section-shell">
          <motion.div
            className="glass relative overflow-hidden rounded-[36px] px-6 py-14 text-center sm:px-12 sm:py-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/20 blur-3xl" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-3xl font-semibold tracking-normal text-white sm:text-5xl">
                Zbudujmy stronę, która od pierwszego kliknięcia wygląda
                profesjonalnie.
              </h2>
              <p className="mt-6 text-base leading-8 text-steel sm:text-lg">
                Możesz od razu przeklikać zakres strony w kreatorze albo przejść
                do kontaktu i opisać, czego potrzebuje Twoja firma.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <GlowButton href="/zbuduj-strone">Zbuduj własną stronę</GlowButton>
                <GlowButton href="/kontakt" variant="secondary">
                  Kontakt
                </GlowButton>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <SiteFooter />
    </SiteShell>
  );
}
