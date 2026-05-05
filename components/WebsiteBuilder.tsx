"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  builderSections,
  contactEmail,
  packages
} from "@/lib/site-data";

const defaultSections = ["Hero", "Nawigacja", "Oferta usług", "Kontakt"];
const sectionOrder = builderSections;
const sectionDependencies: Partial<Record<string, string[]>> = {
  "Bloki treści": ["Oferta usług"],
  Portfolio: ["Oferta usług"],
  FAQ: ["Kontakt"],
  Stopka: ["Kontakt"]
};
const zoomMin = 70;
const zoomMax = 140;
const zoomStep = 10;
const initialZoom = 100;

function normalizeSectionOrder(values: string[]) {
  return sectionOrder.filter((section) => values.includes(section));
}

function getDependents(section: string) {
  return sectionOrder.filter((item) => sectionDependencies[item]?.includes(section));
}

function removeWithDependents(values: string[], value: string): string[] {
  const toRemove = new Set([value]);

  let changed = true;
  while (changed) {
    changed = false;

    sectionOrder.forEach((section) => {
      if (toRemove.has(section)) {
        return;
      }

      const dependencies = sectionDependencies[section] ?? [];
      if (dependencies.some((dependency) => toRemove.has(dependency))) {
        toRemove.add(section);
        changed = true;
      }
    });
  }

  const next = values.filter((item) => !toRemove.has(item));
  return next.length ? normalizeSectionOrder(next) : values;
}

function addWithDependencies(values: string[], value: string) {
  const required = sectionDependencies[value] ?? [];
  const next = new Set(values);
  required.forEach((item) => next.add(item));
  next.add(value);
  return normalizeSectionOrder([...next]);
}

function toggleSection(values: string[], value: string) {
  if (values.includes(value)) {
    return removeWithDependents(values, value);
  }

  return addWithDependencies(values, value);
}

function BuilderIcon({ active = false }: { active?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-5 w-5 ${active ? "text-glacier" : "text-slate-500"}`}
      fill="none"
      viewBox="0 0 24 24"
    >
      <rect
        x="4"
        y="5"
        width="16"
        height="14"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M8 9h8M8 13h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Placeholder({ className = "" }: { className?: string }) {
  return <div className={`rounded-full bg-white/[0.22] ${className}`} />;
}

function PreviewSection({
  name,
  children,
  className = "",
  shouldAnimate = true
}: {
  name: string;
  children: ReactNode;
  className?: string;
  shouldAnimate?: boolean;
}) {
  return (
    <motion.div
      layout
      initial={shouldAnimate ? { opacity: 0, y: 16, scale: 0.98 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={shouldAnimate ? { opacity: 0, y: -10, scale: 0.98 } : { opacity: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={className}
      key={name}
    >
      {children}
    </motion.div>
  );
}

export function WebsiteBuilder() {
  const [selectedPackage, setSelectedPackage] = useState("Business");
  const [selectedSections, setSelectedSections] = useState<string[]>(
    normalizeSectionOrder(defaultSections)
  );
  const [previewZoom, setPreviewZoom] = useState(initialZoom);
  const [selectedPreviewCard, setSelectedPreviewCard] = useState(0);
  const [heroHighlight, setHeroHighlight] = useState(true);
  const [animatedSections, setAnimatedSections] = useState<string[]>([]);

  const mailBody = useMemo(() => {
    return [
      "Cześć Calantris,",
      "",
      "Chcę przygotować stronę dla mojej firmy. Wybrany zakres:",
      "",
      `Pakiet: ${selectedPackage}`,
      `Sekcje strony: ${selectedSections.join(", ") || "do ustalenia"}`,
      "",
      "Krótko o firmie:",
      "",
      "Dodatkowe uwagi:",
      "",
      "Proszę o kontakt i propozycję kolejnych kroków."
    ].join("\n");
  }, [selectedPackage, selectedSections]);

  const mailHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    `Zapytanie o stronę - pakiet ${selectedPackage}`
  )}&body=${encodeURIComponent(mailBody)}`;

  const isSectionActive = (section: string) => selectedSections.includes(section);
  const hasAnimatedSection = (section: string) => animatedSections.includes(section);
  const dependentSummary = useMemo(() => {
    return sectionOrder.reduce<Record<string, string[]>>((acc, section) => {
      const dependencies = sectionDependencies[section];
      if (dependencies?.length) {
        acc[section] = dependencies;
      }
      return acc;
    }, {});
  }, []);

  const zoomIn = () => setPreviewZoom((value) => Math.min(value + zoomStep, zoomMax));
  const zoomOut = () => setPreviewZoom((value) => Math.max(value - zoomStep, zoomMin));
  const resetZoom = () => setPreviewZoom(initialZoom);
  useEffect(() => {
    setAnimatedSections((current) => {
      const next = new Set(current);
      selectedSections.forEach((section) => next.add(section));
      return next.size === current.length ? current : [...next];
    });
  }, [selectedSections]);

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_320px]">
      <div className="space-y-6">
        <div className="grid gap-4 lg:grid-cols-3">
          {packages.map((item) => {
            const active = selectedPackage === item.name;

            return (
              <button
                className={`min-h-[190px] rounded-[28px] border p-6 text-left transition ${
                  active
                    ? "border-electric/60 bg-electric/[0.12] shadow-glow"
                    : "border-white/10 bg-white/[0.04] hover:border-electric/35 hover:bg-white/[0.07]"
                }`}
                key={item.name}
                onClick={() => setSelectedPackage(item.name)}
                type="button"
              >
                <span className="mb-8 flex h-11 w-11 items-center justify-center rounded-2xl border border-electric/30 bg-electric/12 text-glacier">
                  <BuilderIcon active={active} />
                </span>
                <span className="block text-2xl font-semibold text-white">
                  {item.name}
                </span>
                <span className="mt-3 block text-sm leading-6 text-steel">
                  {item.description}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-[34px] border border-white/10 bg-slate-950/70 p-4 shadow-glow-soft backdrop-blur-2xl sm:p-6">
          <div className="mb-5 flex items-center gap-3 rounded-[22px] border border-white/10 bg-white/[0.035] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-sky-400" />
            <span className="h-3 w-3 rounded-full bg-cyan-200/80" />
            <span className="h-3 w-3 rounded-full bg-slate-600" />
            <div className="ml-3 h-8 flex-1 rounded-full border border-white/10 bg-slate-900/80" />
          </div>

          <div className="relative min-h-[760px] overflow-hidden rounded-[30px] border border-white/10 bg-ink px-4 pb-20 pt-5 sm:px-6">
            <motion.div
              animate={{
                scale: previewZoom / 100
              }}
              className="mx-auto max-w-5xl origin-top"
              transition={{ type: "spring", stiffness: 170, damping: 22 }}
            >
              <div className="space-y-5 pb-8">
                <AnimatePresence initial={false}>
                  {isSectionActive("Nawigacja") ? (
                    <PreviewSection
                      name="Navigation"
                      shouldAnimate={!hasAnimatedSection("Nawigacja")}
                      className="flex items-center justify-between rounded-[22px] border border-white/10 bg-white/[0.035] px-5 py-4"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-glacier">
                        Nawigacja
                      </p>
                      <div className="flex gap-2">
                        {["Start", "Oferta", "Kontakt"].map((item) => (
                          <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] text-steel" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </PreviewSection>
                  ) : null}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                  {isSectionActive("Hero") ? (
                    <PreviewSection
                      name="Hero"
                      shouldAnimate={!hasAnimatedSection("Hero")}
                      className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-electric/20 via-sky-500/10 to-slate-950 px-8 py-16 text-center"
                    >
                      <motion.div
                        animate={{
                          opacity: heroHighlight ? 0.45 : 0.18,
                          scale: heroHighlight ? 1.08 : 1
                        }}
                        className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-electric/50 blur-3xl"
                        transition={{ duration: 0.6 }}
                      />
                      <button
                        className="relative z-10 mx-auto mb-6 h-16 w-16 rounded-full border border-electric/30 bg-electric/20 shadow-glow transition hover:scale-105"
                        onClick={() => setHeroHighlight((current) => !current)}
                        type="button"
                      />
                      <p className="relative z-10 mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-electric">
                        Sekcja Hero
                      </p>
                      <p className="relative z-10 mb-4 text-xl font-semibold text-white">
                        Profesjonalna strona dla Twojej firmy
                      </p>
                      <Placeholder className="relative z-10 mx-auto mb-3 h-4 w-7/12 bg-white/[0.38]" />
                      <Placeholder className="relative z-10 mx-auto h-3 w-5/12" />
                    </PreviewSection>
                  ) : null}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                  {isSectionActive("Oferta usług") ? (
                    <PreviewSection
                      name="Services"
                      shouldAnimate={!hasAnimatedSection("Oferta usług")}
                      className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5"
                    >
                      <div className="mb-5 flex items-center justify-between">
                        <p className="text-sm font-semibold text-white">Oferta usług</p>
                        <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-steel">
                          oferta
                        </span>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-3">
                        {[0, 1, 2].map((item) => (
                          <motion.button
                            className={`min-h-24 rounded-2xl border p-3 text-left transition ${
                              selectedPreviewCard === item
                                ? "border-electric/55 bg-electric/20"
                                : "border-white/10 bg-white/[0.04] hover:bg-white/[0.08]"
                            }`}
                            key={item}
                            onClick={() => setSelectedPreviewCard(item)}
                            type="button"
                            whileHover={{ y: -3 }}
                          >
                            <p className="mb-2 text-xs font-semibold text-white">
                              Usługa {item + 1}
                            </p>
                            <Placeholder className="mb-4 h-2.5 w-8/12" />
                            <Placeholder className="h-2 w-6/12" />
                          </motion.button>
                        ))}
                      </div>
                    </PreviewSection>
                  ) : null}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                  {isSectionActive("Bloki treści") ? (
                    <PreviewSection
                      name="ContentBlocks"
                      shouldAnimate={!hasAnimatedSection("Bloki treści")}
                      className="grid gap-4 rounded-[24px] border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-2"
                    >
                      {[0, 1].map((item) => (
                        <div className="rounded-2xl bg-white/[0.05] p-4" key={item}>
                          <p className="mb-2 text-xs font-semibold text-glacier">
                            Blok treści {item + 1}
                          </p>
                          <Placeholder className="mb-4 h-3 w-8/12" />
                          <Placeholder className="h-2.5 w-10/12" />
                        </div>
                      ))}
                    </PreviewSection>
                  ) : null}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                  {isSectionActive("Portfolio") ? (
                    <PreviewSection
                      name="Portfolio"
                      shouldAnimate={!hasAnimatedSection("Portfolio")}
                      className="grid grid-cols-2 gap-4 rounded-[24px] border border-white/10 bg-white/[0.035] p-5"
                    >
                      {[0, 1, 2, 3].map((item) => (
                        <motion.div
                          animate={{ opacity: selectedPreviewCard === item ? 1 : 0.78 }}
                          className="min-h-24 rounded-2xl bg-white/[0.07] p-4"
                          key={item}
                          transition={{ duration: 0.2 }}
                        >
                          <p className="mb-2 text-xs font-semibold text-white">Projekt {item + 1}</p>
                          <Placeholder className="mb-4 h-3 w-8/12" />
                          <Placeholder className="h-2.5 w-6/12" />
                        </motion.div>
                      ))}
                    </PreviewSection>
                  ) : null}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                  {isSectionActive("Kontakt") ? (
                    <PreviewSection
                      name="Contact"
                      shouldAnimate={!hasAnimatedSection("Kontakt")}
                      className="grid gap-4 lg:grid-cols-2"
                    >
                      <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-glacier">
                          Kontakt
                        </p>
                        <Placeholder className="mb-4 h-3 w-5/12" />
                        <Placeholder className="h-2.5 w-8/12" />
                      </div>
                      <button
                        className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 text-left transition hover:bg-white/[0.09]"
                        onClick={() => setSelectedPreviewCard(3)}
                        type="button"
                      >
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-glacier">
                          Formularz
                        </p>
                        <Placeholder className="mb-4 h-3 w-6/12" />
                        <Placeholder className="h-2.5 w-9/12" />
                      </button>
                    </PreviewSection>
                  ) : null}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                  {isSectionActive("FAQ") ? (
                    <PreviewSection
                      name="Faq"
                      shouldAnimate={!hasAnimatedSection("FAQ")}
                      className="rounded-[24px] border border-white/10 bg-white/[0.035] p-5"
                    >
                      {[0, 1, 2].map((item) => (
                        <motion.div
                          className="mb-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 last:mb-0"
                          key={item}
                          whileHover={{ x: 4 }}
                        >
                          <p className="mb-2 text-xs font-semibold text-white">Pytanie {item + 1}</p>
                          <Placeholder className="mb-2 h-2.5 w-7/12" />
                          <Placeholder className="h-2 w-10/12" />
                        </motion.div>
                      ))}
                    </PreviewSection>
                  ) : null}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                  {isSectionActive("Stopka") ? (
                    <PreviewSection
                      name="Footer"
                      shouldAnimate={!hasAnimatedSection("Stopka")}
                      className="flex items-center justify-between border-t border-white/10 pt-5"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
                        Stopka strony
                      </p>
                      <Placeholder className="h-3 w-32" />
                      <div className="flex gap-2">
                        <span className="h-4 w-4 rounded-full bg-white/[0.18]" />
                        <span className="h-4 w-4 rounded-full bg-white/[0.14]" />
                        <span className="h-4 w-4 rounded-full bg-white/[0.1]" />
                      </div>
                    </PreviewSection>
                  ) : null}
                </AnimatePresence>
              </div>
            </motion.div>

            <div className="absolute bottom-5 left-1/2 flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-slate-950/90 px-4 text-xs font-semibold text-steel shadow-glow-soft backdrop-blur-xl">
              <span className="h-4 w-4 rounded-md border border-electric/40" />
              <span className="h-4 w-4 rounded-full border border-white/20" />
              <span className="h-5 w-px bg-white/10" />
              <span>{previewZoom}%</span>
              <span className="h-5 w-px bg-white/10" />
              <button
                aria-label="Pomniejsz podgląd"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-lg leading-none transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
                disabled={previewZoom <= zoomMin}
                onClick={zoomOut}
                type="button"
              >
                −
              </button>
              <button
                aria-label="Powiększ podgląd"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-lg leading-none transition hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
                disabled={previewZoom >= zoomMax}
                onClick={zoomIn}
                type="button"
              >
                +
              </button>
              <button
                aria-label="Resetuj powiększenie podglądu"
                className="rounded-full border border-white/10 px-2 py-1 text-[10px] uppercase tracking-wide transition hover:bg-white/[0.08]"
                onClick={resetZoom}
                type="button"
              >
                reset
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <a
            className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-midnight shadow-glow transition hover:bg-glacier"
            href={mailHref}
          >
            Wyślij brief do Calantris
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <aside className="sticky top-28 h-fit min-h-[720px] overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/88 shadow-glow-soft backdrop-blur-2xl">
        <div className="p-5">
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-electric/30 bg-electric/12">
              <BuilderIcon active />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Calantris Kreator</p>
              <p className="text-xs text-steel">wersja 1.0</p>
            </div>
          </div>

          <p className="mb-4 border-l-2 border-electric pl-3 text-sm font-semibold text-glacier">
            Aktywne sekcje
          </p>
          <div className="space-y-3">
            {builderSections.map((section) => {
              const active = selectedSections.includes(section);
              const dependencies = dependentSummary[section] ?? [];
              const dependents = getDependents(section);
              const dependencyHint = dependencies.length
                ? `Wymaga: ${dependencies.join(", ")}`
                : dependents.length
                  ? `Usunie też: ${dependents.join(", ")}`
                  : null;

              return (
                <button
                  className={`flex w-full flex-wrap items-center gap-3 rounded-2xl border p-3 text-left transition ${
                    active
                      ? "border-electric/35 bg-electric/[0.12]"
                      : "border-white/10 bg-white/[0.035] hover:bg-white/[0.06]"
                  }`}
                  key={section}
                  onClick={() =>
                    setSelectedSections((current) => toggleSection(current, section))
                  }
                  type="button"
                >
                  <BuilderIcon active={active} />
                  <span className="min-w-0 flex-1 text-sm font-semibold text-white">
                    {section}
                  </span>
                  <span
                    className={`h-6 w-11 rounded-full border p-0.5 transition ${
                      active
                        ? "border-electric/60 bg-electric/45"
                        : "border-white/10 bg-slate-800"
                    }`}
                  >
                    <span
                      className={`block h-[18px] w-[18px] rounded-full bg-white transition ${
                        active ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </span>
                  {dependencyHint ? (
                    <span className="basis-full text-[11px] text-steel">{dependencyHint}</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}
