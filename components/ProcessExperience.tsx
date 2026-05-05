"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { processDetails } from "@/lib/site-data";

export function ProcessExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileStepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeStep = processDetails[activeIndex];
  const translate = (1 - activeIndex) * (100 / processDetails.length);

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? processDetails.length - 1 : current - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((current) =>
      current === processDetails.length - 1 ? 0 : current + 1
    );
  };

  useEffect(() => {
    if (!window.matchMedia("(max-width: 1023px)").matches) {
      return;
    }

    mobileStepRefs.current[activeIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center"
    });
  }, [activeIndex]);

  return (
    <div className="space-y-8 sm:space-y-10">
      <div className="lg:hidden">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pr-1">
          {processDetails.map((step, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                className={`w-72 max-w-[78vw] shrink-0 snap-start rounded-[26px] border p-5 text-left transition sm:w-80 ${
                  isActive
                    ? "border-electric/60 bg-electric/[0.14] shadow-[0_20px_58px_rgba(14,165,233,0.18)]"
                    : "border-white/10 bg-white/[0.045] opacity-75 hover:border-electric/35 hover:opacity-100"
                }`}
                key={step.number}
                onClick={() => setActiveIndex(index)}
                ref={(element) => {
                  mobileStepRefs.current[index] = element;
                }}
                type="button"
              >
                <span className="text-sm font-semibold text-electric">
                  {step.number}
                </span>
                <h2 className="mt-6 text-xl font-semibold leading-7 text-white">
                  {step.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-steel">
                  {step.summary}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            aria-label="Poprzedni etap"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 px-4 text-sm font-semibold text-white transition hover:border-electric/40 hover:bg-electric/10"
            onClick={goToPrevious}
            type="button"
          >
            ← Poprzedni
          </button>
          <button
            aria-label="Następny etap"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 px-4 text-sm font-semibold text-white transition hover:border-electric/40 hover:bg-electric/10"
            onClick={goToNext}
            type="button"
          >
            Następny →
          </button>
        </div>
      </div>

      <div className="hidden rounded-[38px] border border-white/10 bg-slate-950/55 p-3 shadow-[0_28px_90px_rgba(2,8,23,0.42)] sm:p-5 lg:block">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.025] py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/5 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/5 bg-gradient-to-l from-slate-950 via-slate-950/80 to-transparent" />

          <motion.div
            animate={{ x: `${translate}%` }}
            className="flex w-[200%] gap-5 px-4"
            transition={{ type: "spring", stiffness: 190, damping: 28 }}
          >
            {processDetails.map((step, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  className={`min-h-[220px] basis-1/6 rounded-[30px] border p-6 text-left transition ${
                    isActive
                      ? "border-electric/60 bg-electric/[0.14] shadow-[0_20px_58px_rgba(14,165,233,0.18)]"
                      : "border-white/10 bg-white/[0.045] opacity-60 hover:border-electric/35 hover:opacity-90"
                  }`}
                  key={step.number}
                  onClick={() => setActiveIndex(index)}
                  type="button"
                >
                  <span className="text-sm font-semibold text-electric">{step.number}</span>
                  <h2 className="mt-8 text-2xl font-semibold leading-8 text-white">
                    {step.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-steel">{step.summary}</p>
                </button>
              );
            })}
          </motion.div>

          <button
            aria-label="Poprzedni etap"
            className="absolute left-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/90 text-white shadow-[0_12px_34px_rgba(2,8,23,0.45)] transition hover:border-electric/40 hover:bg-electric/10"
            onClick={goToPrevious}
            type="button"
          >
            ←
          </button>
          <button
            aria-label="Następny etap"
            className="absolute right-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/90 text-white shadow-[0_12px_34px_rgba(2,8,23,0.45)] transition hover:border-electric/40 hover:bg-electric/10"
            onClick={goToNext}
            type="button"
          >
            →
          </button>
        </div>
      </div>

      <motion.div
        className="glass mx-auto grid w-full max-w-[70rem] gap-6 rounded-[26px] p-5 sm:gap-8 sm:rounded-[34px] sm:p-8 lg:grid-cols-[1.05fr_0.75fr]"
        key={activeStep.number}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-electric">
            Aktywny etap {activeStep.number}
          </p>
          <h2 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">
            {activeStep.title}
          </h2>
          <p className="mt-5 text-sm leading-7 text-steel sm:text-base">
            {activeStep.details}
          </p>
        </div>

        <div className="relative min-h-[220px] overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-electric/16 via-indigo-500/10 to-slate-950 p-4 sm:min-h-[260px] sm:rounded-[28px] sm:p-5">
          <div className="absolute right-0 top-0 h-40 w-40 translate-x-1/3 -translate-y-1/3 rounded-full bg-electric/20 blur-3xl" />
          <div className="relative h-full rounded-[20px] border border-white/10 bg-slate-950/55 p-4 sm:rounded-[22px] sm:p-5">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
              <span className="h-3 w-24 rounded-full bg-electric/60 sm:w-28" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-steel">
                {activeStep.imageLabel}
              </span>
            </div>
            <div className="grid gap-4 sm:h-[150px] sm:grid-cols-[0.85fr_1.15fr]">
              <div className="rounded-2xl bg-white/[0.06] p-4">
                <div className="mb-5 h-10 w-10 rounded-2xl bg-electric/25" />
                <div className="space-y-2">
                  <div className="h-2.5 w-11/12 rounded-full bg-white/[0.28]" />
                  <div className="h-2.5 w-8/12 rounded-full bg-white/[0.18]" />
                  <div className="h-2.5 w-9/12 rounded-full bg-white/[0.14]" />
                </div>
              </div>
              <div className="grid min-h-[120px] grid-cols-2 gap-3 sm:min-h-0">
                {[0, 1, 2, 3].map((item) => (
                  <div className="rounded-2xl bg-white/[0.055]" key={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
