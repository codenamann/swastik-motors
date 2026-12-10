"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Gauge, Weight } from "lucide-react";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { tractors } from "@/data/tractors";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const R_INNER = 310;
const R_TRACK = 380;
const R_PATH = 415;
const R_OUTER = 500;
const STEP_ANGLE_RAD = (39 * Math.PI) / 180;
const TOTAL_TRACTORS = tractors.length;

// Deterministic SVG radial degree tick marks inside the 620x620 (R_inner = 310) dial
const DIAL_TICKS = Array.from({ length: 61 }, (_, i) => {
  const angleDeg = -180 + (i / 60) * 180;
  const rad = (angleDeg * Math.PI) / 180;
  const isMajor = i % 5 === 0;
  const rOuter = 300;
  const rInner = isMajor ? 278 : 289;
  return {
    key: `dial-tick-${i}`,
    isMajor,
    x1: (R_INNER + Math.cos(rad) * rInner).toFixed(2),
    y1: (R_INNER + Math.sin(rad) * rInner).toFixed(2),
    x2: (R_INNER + Math.cos(rad) * rOuter).toFixed(2),
    y2: (R_INNER + Math.sin(rad) * rOuter).toFixed(2),
  };
});

/**
 * Section 02: Pinned 100vh continuous circular tachometer-dial showcase.
 * - Inner Circle (R=310px): Crimson tachometer dial framing the HUD card.
 * - Outer Circle (R=500px): Compact semicircular track band wrapping closely outside the dial.
 * - Continuous wrap-around delta keeps 2 tractors flanking left & 2 right at every scroll position.
 */
export default function TractorDialShowcase({ onSelectTractor }) {
  const { language, t } = useLanguage();
  const { scrollTo } = useSmoothScroll();

  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef(null);
  const transitionWrapperRef = useRef(null);
  const arcLeftRef = useRef(null);
  const arcRightRef = useRef(null);
  const tractorRefs = useRef([]);
  const spotlightRefs = useRef([]);
  const pinTriggerRef = useRef(null);
  const activeProgressRef = useRef(0);
  const lastIndexRef = useRef(0);

  useEffect(() => {
    registerGsapPlugins();

    const updateOrbitalPositions = (activeProgress) => {
      tractors.forEach((_, index) => {
        const el = tractorRefs.current[index];
        if (!el) return;

        // Shortest signed circular distance in [-TOTAL/2, +TOTAL/2] for continuous loop
        let delta = (index - activeProgress) % TOTAL_TRACTORS;
        if (delta > TOTAL_TRACTORS / 2) delta -= TOTAL_TRACTORS;
        if (delta < -TOTAL_TRACTORS / 2) delta += TOTAL_TRACTORS;

        const dist = Math.abs(delta);
        const theta = delta * STEP_ANGLE_RAD;

        const x = Math.sin(theta) * R_PATH;
        const y = -Math.cos(theta) * R_PATH;

        const scale = Math.max(0.46, 1.08 - dist * 0.31);
        // Smooth fade right across the +/-2.5 bottom wrap seam (below horizon)
        const opacity =
          dist > 2.35
            ? 0
            : dist > 2.05
              ? ((2.35 - dist) / 0.3) * 0.42
              : Math.max(0.42, 1 - dist * 0.28);
        const zIndex = Math.round(30 - dist * 10);
        const brightness = Math.max(0.62, 1 - dist * 0.18);

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -62%) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.filter = `brightness(${brightness.toFixed(2)})`;
        el.style.pointerEvents = opacity > 0.05 ? "auto" : "none";

        const spotEl = spotlightRefs.current[index];
        if (spotEl) {
          spotEl.style.opacity = Math.max(0, 1 - dist * 1.8).toFixed(3);
        }
      });
    };

    const ctx = gsap.context(() => {
      // Initial angled mechanical tilt state before pinning
      gsap.set(transitionWrapperRef.current, {
        rotateX: 30,
        scale: 0.9,
        opacity: 0,
        transformPerspective: 1200,
        transformOrigin: "center bottom",
      });

      gsap.set([arcLeftRef.current, arcRightRef.current], {
        strokeDasharray: 1,
        strokeDashoffset: 1,
      });

      updateOrbitalPositions(0);

      // 1. Mechanical tilt-up entrance scrub as section enters viewport
      const tiltTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top top",
          scrub: 0.6,
        },
      });

      tiltTl
        .to(
          transitionWrapperRef.current,
          {
            rotateX: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
          },
          0
        )
        .to(
          [arcLeftRef.current, arcRightRef.current],
          {
            strokeDashoffset: 0,
            ease: "power2.inOut",
          },
          0.1
        );

      // 2. Pinned 5-tractor orbital scroll choreography with smooth snap
      const orbitState = { progress: 0 };
      const pinTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.8,
          start: "top top",
          end: "+=3600",
          snap: {
            snapTo: 1 / (TOTAL_TRACTORS - 1),
            directional: false,
            duration: { min: 0.25, max: 0.5 },
            delay: 0.15,
            inertia: false,
            ease: "power2.inOut",
          },
          onUpdate: (self) => {
            const nextProgress = self.progress * (TOTAL_TRACTORS - 1);
            activeProgressRef.current = nextProgress;
            updateOrbitalPositions(nextProgress);

            const nearest = Math.round(nextProgress);
            if (nearest !== lastIndexRef.current) {
              lastIndexRef.current = nearest;
              setActiveIndex(nearest);
            }
          },
        },
      });

      pinTl.to(orbitState, {
        progress: TOTAL_TRACTORS - 1,
        ease: "none",
      });

      pinTriggerRef.current = pinTl.scrollTrigger;

      const handleResize = () => {
        updateOrbitalPositions(activeProgressRef.current);
        ScrollTrigger.refresh();
      };

      window.addEventListener("resize", handleResize);
      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleJumpToModel = (targetIndex) => {
    const st = pinTriggerRef.current;
    if (!st) return;
    const targetProgress = targetIndex / (TOTAL_TRACTORS - 1);
    const targetScroll = st.start + (st.end - st.start) * targetProgress;
    scrollTo(targetScroll);
  };

  const activeTractor = tractors[activeIndex] ?? tractors[0];

  return (
    <section
      id="fleet"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-transparent perspective-[1200px]"
    >
      {/* 3D Mechanical Tilt-Up Stage */}
      <div
        ref={transitionWrapperRef}
        className="relative h-full w-full will-change-transform"
      >
        {/* Clean neutral studio spotlight behind top-center tractor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 34% 34% at 50% 38%, rgba(255, 255, 255, 0.055) 0%, rgba(255, 255, 255, 0.015) 45%, transparent 72%)",
          }}
        />

        {/* Vertical Right Outline SWASTIK Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 -rotate-90 select-none lg:block"
        >
          <span
            className="font-display text-[5.5rem] font-extrabold tracking-[0.1em] text-transparent uppercase"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.065)" }}
          >
            SWASTIK
          </span>
        </div>

        {/* Giant Dynamic HP Watermark centered behind top-center tractor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18%] left-1/2 z-[12] -translate-x-1/2 select-none overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={activeTractor.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="block whitespace-nowrap font-heading text-[20vw] font-extrabold leading-none tracking-tight text-white/[0.045] uppercase sm:text-[12rem] lg:text-[14rem]"
            >
              {activeTractor.hpLabel}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Pinned Header Bar at top-24 (below floating Navbar, clearly above outer track) */}
        <div className="relative z-40 mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-24 lg:px-8">
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-3.5">
            <h2
              className={`text-3xl font-extrabold tracking-tight text-white uppercase sm:text-[2.5rem] ${
                language === "hi" ? "font-hindi font-bold" : "font-heading"
              }`}
            >
              {t.lineup.heading}
            </h2>

            {/* Step Slider Bars */}
            <div
              role="tablist"
              aria-label="Tractor lineup selector"
              className="flex items-center gap-2"
            >
              {tractors.map((tractor, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={tractor.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View ${tractor.name}`}
                    onClick={() => handleJumpToModel(idx)}
                    className="group flex cursor-pointer items-center py-2"
                  >
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        isActive
                          ? "h-1.5 w-9 bg-[#E31837]"
                          : "h-1 w-5 bg-white/20 group-hover:bg-white/40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Single Shared Center Origin (0, 0) Clipped at Bottom Edge */}
        <div className="pointer-events-none absolute left-1/2 bottom-[-20px] z-20 h-0 w-0 scale-[0.6] sm:scale-[0.84] lg:scale-100">
          {/* Compact Outer Track Circle (R_outer = 500px, diameter = 1000px) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border border-white/15"
            style={{
              left: `${-R_OUTER}px`,
              top: `${-R_OUTER}px`,
              width: `${R_OUTER * 2}px`,
              height: `${R_OUTER * 2}px`,
              background:
                "radial-gradient(circle, transparent 0%, transparent 61.5%, rgba(255,255,255,0.035) 62.5%, rgba(24,22,28,0.88) 76%, rgba(15,15,18,0.94) 97%, rgba(227,24,55,0.12) 99.5%, transparent 100%)",
            }}
          >
            {/* Dashed circular track line directly beneath tractor tires (R_track = 380px) */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.1]"
              style={{ width: `${R_TRACK * 2}px`, height: `${R_TRACK * 2}px` }}
            />
          </div>

          {/* Inner Dial Circle (R_inner = 310px, diameter = 620px) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full bg-[#0E0E11]/96 shadow-[0_0_45px_rgba(227,24,55,0.15)]"
            style={{
              left: `${-R_INNER}px`,
              top: `${-R_INNER}px`,
              width: `${R_INNER * 2}px`,
              height: `${R_INNER * 2}px`,
            }}
          >
            <svg
              viewBox={`0 0 ${R_INNER * 2} ${R_INNER * 2}`}
              className="h-full w-full overflow-visible"
              fill="none"
            >
              <defs>
                <filter
                  id="inner-dial-glow"
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Concentric metallic dial rings */}
              <circle
                cx={R_INNER}
                cy={R_INNER}
                r={R_INNER - 1}
                stroke="rgba(227,24,55,0.3)"
                strokeWidth="1.5"
              />
              <circle
                cx={R_INNER}
                cy={R_INNER}
                r={264}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <circle
                cx={R_INNER}
                cy={R_INNER}
                r={218}
                stroke="rgba(227,24,55,0.18)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />

              {/* Radial degree tick graduations */}
              {DIAL_TICKS.map((tick) => (
                <line
                  key={tick.key}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  stroke={
                    tick.isMajor
                      ? "rgba(227,24,55,0.9)"
                      : "rgba(255,255,255,0.18)"
                  }
                  strokeWidth={tick.isMajor ? "2" : "1"}
                />
              ))}

              {/* Glowing Mahindra Crimson tachometer rim arcs */}
              <path
                ref={arcLeftRef}
                pathLength="1"
                d={`M ${R_INNER} 2 A ${R_INNER - 2} ${R_INNER - 2} 0 0 0 2 ${R_INNER}`}
                stroke="#E31837"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#inner-dial-glow)"
              />
              <path
                ref={arcRightRef}
                pathLength="1"
                d={`M ${R_INNER} 2 A ${R_INNER - 2} ${R_INNER - 2} 0 0 1 ${R_INNER * 2 - 2} ${R_INNER}`}
                stroke="#E31837"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#inner-dial-glow)"
              />
            </svg>
          </div>

          {/* 5 Tractors Orbiting Continuously Along the Compact Track (R_path = 415px) */}
          {tractors.map((tractor, index) => (
            <div
              key={tractor.id}
              ref={(el) => {
                tractorRefs.current[index] = el;
              }}
              onClick={() => handleJumpToModel(index)}
              className="absolute left-0 top-0 h-[220px] w-[240px] cursor-pointer will-change-transform"
            >
              {/* Attached Crimson Elliptical Spotlight Platform & Tire Shadow */}
              <div
                ref={(el) => {
                  spotlightRefs.current[index] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-[8%] -bottom-[6%] h-[25%]"
              >
                <div
                  className="h-full w-full rounded-[100%]"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(10,10,12,0.95) 0%, rgba(227,24,55,0.16) 52%, transparent 78%)",
                  }}
                />
                <div className="absolute inset-0 rounded-[100%] border-[1.5px] border-[#E31837]/85 shadow-[0_0_20px_rgba(227,24,55,0.5),inset_0_0_12px_rgba(227,24,55,0.2)]" />
              </div>

              <Image
                src={tractor.image}
                alt={tractor.name}
                width={1100}
                height={1010}
                priority={index === 0}
                quality={90}
                sizes="(max-width: 768px) 220px, 340px"
                className="relative z-10 h-full w-full select-none object-contain object-bottom drop-shadow-[0_18px_22px_rgba(0,0,0,0.92)]"
              />
            </div>
          ))}
        </div>

        {/* Telemetry HUD Card centered inside the Inner Semicircle Dial */}
        <div className="pointer-events-auto absolute bottom-7 left-1/2 z-40 w-max max-w-[92vw] -translate-x-1/2 scale-90 origin-bottom sm:scale-100">
          <div className="rounded-xl border border-white/15 border-t-white/25 bg-[#151518]/92 px-5 py-3.5 text-center backdrop-blur-xl shadow-[0_18px_45px_rgba(0,0,0,0.85)] sm:px-7 sm:py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTractor.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                <h3 className="font-heading text-xl font-extrabold tracking-tight text-white uppercase sm:text-2xl leading-none">
                  {activeTractor.name}
                </h3>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-sans text-[11px] font-medium tracking-wider text-zinc-300 uppercase sm:text-xs">
                  <span className="inline-flex items-center gap-1">
                    <Gauge className="h-3.5 w-3.5 text-zinc-400" />
                    <span>{activeTractor.hpLabel}</span>
                  </span>
                  <span className="h-1.5 w-1.5 rounded-[1px] bg-[#E31837]" />
                  <span>{activeTractor.cylinders}</span>
                  <span className="text-zinc-500">•</span>
                  <span className="inline-flex items-center gap-1">
                    <Weight className="h-3.5 w-3.5 text-zinc-400" />
                    <span>{activeTractor.lift}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTractor?.(activeTractor)}
                  className="group mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E31837] px-5 py-2 font-sans text-xs font-semibold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-2px_0_rgba(0,0,0,0.28),0_4px_12px_rgba(0,0,0,0.45)] transition-all duration-200 hover:bg-[#cf1431] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.34),inset_0_-2px_0_rgba(0,0,0,0.3),0_6px_16px_rgba(227,24,55,0.22)]"
                >
                  <span>{t.lineup.ctaPrice}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
