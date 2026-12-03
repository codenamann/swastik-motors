"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { implementsData, hpFilterOptions } from "@/data/implements";
import { useLanguage } from "@/context/LanguageContext";

const GRID_ROWS = 10;
const GRID_COLS = 16;

export const DISINTEGRATION_TILES = Array.from(
  { length: GRID_ROWS * GRID_COLS },
  (_, index) => {
    const row = Math.floor(index / GRID_COLS);
    const col = index % GRID_COLS;
    const fromBottomRow = GRID_ROWS - 1 - row;
    const waveOffset = Math.abs(col - (GRID_COLS - 1) / 2) * 0.002;
    const jitter = ((col * 5 + row * 3) % 5) * 0.003;
    return {
      id: `tile-${row}-${col}`,
      // Normalized strictly inside Phase 3 (0.24 -> 0.41), row 9 (bottom) to row 0 (top)
      startTime: 0.242 + fromBottomRow * 0.013 + waveOffset + jitter,
    };
  }
);

function HpBadge({ label }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E31837]/20 bg-[#E31837]/12 px-2.5 py-0.5 font-sans text-[10px] font-semibold tracking-wider text-[#ff5c74] uppercase sm:py-1 sm:text-[10.5px]">
      <span className="h-1.5 w-1.5 rounded-[2px] bg-[#E31837]" />
      {label}
    </span>
  );
}

function ApplicationBadge({ label }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-0.5 font-sans text-[10px] font-medium tracking-wide text-zinc-300 sm:py-1 sm:text-[10.5px]">
      <Layers className="h-3 w-3 text-mahindra-gold" />
      {label}
    </span>
  );
}

/**
 * Individual implement bento card sized cleanly for the stationary 100vh stage,
 * with cursor-tracking metallic rim sheen and 2.5D image parallax container.
 */
function ImplementBentoCard({
  item,
  cardRef,
  exitRef,
  parallaxRef,
  activeFilter,
}) {
  const isFiltered = activeFilter !== "all";
  const isCompatible =
    !isFiltered || item.compatibleFilters.includes(activeFilter);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const gridClasses =
    item.layout === "featured"
      ? "col-span-2 lg:col-span-6 lg:row-span-2"
      : item.layout === "wide"
        ? "col-span-2 lg:col-span-6 lg:row-span-1"
        : "col-span-1 lg:col-span-3 lg:row-span-1";

  const stateClasses = !isFiltered
    ? "border-white/10 border-t-white/20 opacity-100"
    : isCompatible
      ? "border-[#E31837]/75 shadow-[0_0_32px_rgba(227,24,55,0.18)] opacity-100"
      : "border-white/[0.06] opacity-35 saturate-50 scale-[0.985]";

  return (
    <div
      ref={exitRef}
      className={`${gridClasses} min-h-0 will-change-transform`}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={`group relative h-full overflow-hidden rounded-2xl border bg-[#111114]/92 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${stateClasses}`}
        style={{
          "--mouse-x": "50%",
          "--mouse-y": "50%",
        }}
      >
        {/* Cursor-tracking metallic / crimson rim sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              isFiltered && isCompatible
                ? "radial-gradient(380px circle at var(--mouse-x) var(--mouse-y), rgba(227, 24, 55, 0.14), rgba(255, 255, 255, 0.04) 45%, transparent 72%)"
                : "radial-gradient(360px circle at var(--mouse-x) var(--mouse-y), rgba(255, 255, 255, 0.08), transparent 70%)",
          }}
        />

        {/* Subtle corner studio gradient inside card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.03) 0%, transparent 55%)",
          }}
        />

        {item.layout === "featured" ? (
          <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-6 lg:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <HpBadge label={item.hpBadge} />
              <ApplicationBadge label={item.application} />
            </div>

            <div className="relative my-2 flex flex-1 min-h-0 items-center justify-center sm:my-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 h-8 w-[70%] rounded-[100%] bg-black/75 blur-xl"
              />
              <div
                ref={parallaxRef}
                className="relative h-full w-full min-h-[100px] will-change-transform"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 92vw, 560px"
                  className="select-none object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-3">
              <h3 className="font-heading text-2xl font-extrabold tracking-tight text-white uppercase sm:text-3xl lg:text-4xl leading-none">
                {item.name}
              </h3>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase sm:mt-2 sm:text-xs">
                {item.specs.map((spec, idx) => (
                  <span key={spec} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span className="h-1 w-1 rounded-full bg-[#E31837]" />
                    )}
                    <span>{spec}</span>
                  </span>
                ))}
              </p>
            </div>
          </div>
        ) : item.layout === "wide" ? (
          <div className="relative z-10 flex h-full flex-row items-center justify-between gap-4 p-4 sm:p-5 lg:p-6">
            <div className="flex flex-1 flex-col items-start justify-between self-stretch min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <HpBadge label={item.hpBadge} />
                <ApplicationBadge label={item.application} />
              </div>

              <div className="mt-2 sm:mt-3">
                <h3 className="font-heading text-xl font-extrabold tracking-tight text-white uppercase sm:text-2xl lg:text-3xl leading-none">
                  {item.name}
                </h3>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[10px] font-medium tracking-[0.11em] text-zinc-400 uppercase sm:text-[11px]">
                  {item.specs.map((spec, idx) => (
                    <span key={spec} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span className="h-1 w-1 rounded-full bg-[#E31837]" />
                      )}
                      <span>{spec}</span>
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <div className="relative flex h-full w-[38%] shrink-0 items-center justify-center sm:w-[44%]">
              <div
                ref={parallaxRef}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 45vw, 280px"
                  className="select-none object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.88)] transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex h-full flex-col justify-between p-4 lg:p-5">
            <div className="flex items-center justify-between gap-2">
              <HpBadge label={item.hpBadge} />
            </div>

            <div className="relative my-1.5 flex flex-1 min-h-0 items-center justify-center">
              <div
                ref={parallaxRef}
                className="relative h-full w-full min-h-[56px] will-change-transform"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 42vw, 240px"
                  className="select-none object-contain drop-shadow-[0_16px_20px_rgba(0,0,0,0.88)] transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-2.5">
              <h3 className="font-heading text-lg font-extrabold tracking-tight text-white uppercase sm:text-xl lg:text-2xl leading-none">
                {item.name}
              </h3>
              <p className="mt-1 truncate font-sans text-[9.5px] font-medium tracking-[0.1em] text-zinc-400 uppercase sm:text-[10px]">
                {item.specs[0]}
              </p>
              <p className="mt-1 hidden items-center gap-1.5 font-sans text-[11px] font-medium text-zinc-300 sm:inline-flex">
                <Layers className="h-3 w-3 shrink-0 text-mahindra-gold" />
                <span className="truncate">{item.application}</span>
              </p>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

/**
 * Section 03 Layer: Heavy Implements & Attachments Bento Grid with
 * gapless solid #09090B pixel/block bottom-to-top disintegration mosaic.
 */
export default function ImplementsBento({
  sectionRef,
  headerEnterRef,
  headerExitRef,
  cardRefs,
  exitCardRefs,
  parallaxRefs,
  tileRefs,
  sparkRefs,
}) {
  const { language, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <section
      id="implements"
      ref={sectionRef}
      className="absolute inset-0 z-20 flex flex-col justify-center overflow-hidden bg-transparent pt-20 pb-4 sm:pt-24 sm:pb-6"
    >
      {/* Gapless solid #09090B bottom-to-top disintegration blocks with leading-edge crimson sparks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 grid grid-cols-16 grid-rows-10 gap-0"
      >
        {DISINTEGRATION_TILES.map((tile, idx) => (
          <div key={tile.id} className="relative overflow-visible">
            <div
              ref={(el) => {
                if (tileRefs) tileRefs.current[idx] = el;
              }}
              className="absolute -inset-[1px] bg-[#09090B] will-change-transform"
            />
            <div
              ref={(el) => {
                if (sparkRefs) sparkRefs.current[idx] = el;
              }}
              className="pointer-events-none absolute inset-0 border-t-2 border-[#E31837]/80 shadow-[0_-2px_10px_rgba(227,24,55,0.55)] will-change-transform"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        {/* Section Header + Dark Glass HP Range Filter Bar */}
        <div ref={headerExitRef} className="will-change-transform">
          <div
            ref={headerEnterRef}
            className="mb-4 flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-4 md:mb-6 md:flex-row md:items-end md:pb-5 will-change-transform"
          >
            <div>
              <h2
                className={`text-3xl font-extrabold tracking-tight text-white uppercase sm:text-[2.5rem] leading-none ${
                  language === "hi" ? "font-hindi font-bold" : "font-heading"
                }`}
              >
                {t.implementsSection.heading}
              </h2>
              <p
                className={`mt-1.5 text-xs font-medium tracking-[0.18em] text-zinc-400 uppercase sm:mt-2 sm:text-sm ${
                  language === "hi"
                    ? "font-hindi tracking-normal"
                    : "font-sans"
                }`}
              >
                {t.implementsSection.subheading}
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter implements by tractor horsepower"
              className="relative inline-flex self-start rounded-full border border-white/[0.08] bg-[#111114]/90 p-1 backdrop-blur-xl shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)] md:self-auto"
            >
              {hpFilterOptions.map((option) => {
                const selected = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveFilter(option.id)}
                    aria-pressed={selected}
                    className={`relative z-10 cursor-pointer rounded-full px-3 py-1.5 font-sans text-[11px] font-semibold tracking-wider uppercase transition-colors sm:px-4 sm:py-2 sm:text-xs ${
                      language === "hi" && option.id === "all"
                        ? "font-hindi"
                        : ""
                    } ${
                      selected
                        ? "text-white"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="implements-hp-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#E31837] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-2px_0_rgba(0,0,0,0.28)]"
                      />
                    )}
                    {language === "hi" ? option.labelHi : option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetric 4-Card Bento Grid */}
        <div className="grid grid-cols-2 gap-3 h-[clamp(370px,58vh,470px)] lg:grid-cols-12 lg:grid-rows-2 lg:gap-5 lg:h-[clamp(410px,62vh,545px)]">
          {implementsData.map((item, idx) => (
            <ImplementBentoCard
              key={item.id}
              item={item}
              activeFilter={activeFilter}
              exitRef={(el) => {
                if (exitCardRefs) exitCardRefs.current[idx] = el;
              }}
              cardRef={(el) => {
                if (cardRefs) cardRefs.current[idx] = el;
              }}
              parallaxRef={(el) => {
                if (parallaxRefs) parallaxRefs.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
