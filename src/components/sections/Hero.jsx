"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, Calculator, Gauge, Weight } from "lucide-react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

/**
 * Full-bleed studio Hero section for Swastik Motors, Satna.
 * Matte obsidian backdrop with crisp architectural drafting grid, neutral studio
 * rim lighting, sharp crimson floor ellipse with mirrored reflection, CAD leader
 * lines to condensed HUD cards, and GSAP + Lenis scroll choreography.
 */
export default function Hero({ canAnimate = false }) {
  const { language, t } = useLanguage();
  const { scrollTo } = useSmoothScroll();

  const sectionRef = useRef(null);
  const leftParallaxRef = useRef(null);
  const tractorParallaxRef = useRef(null);
  const hudScrollRef = useRef(null);

  const headlineLinesRef = useRef([]);
  const welcomeRef = useRef(null);
  const ctaGroupRef = useRef(null);
  const indicatorRef = useRef(null);
  const tractorEnterRef = useRef(null);
  const hudPillsRef = useRef([]);
  const cadLinesRef = useRef([]);
  const cadDotsRef = useRef([]);

  // Set initial pre-entrance states & wire ScrollTrigger scrub choreography
  useEffect(() => {
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const lines = headlineLinesRef.current.filter(Boolean);
      const hudPills = hudPillsRef.current.filter(Boolean);
      const cadLines = cadLinesRef.current.filter(Boolean);
      const cadDots = cadDotsRef.current.filter(Boolean);

      gsap.set(lines, { yPercent: 105 });
      gsap.set(
        [welcomeRef.current, ctaGroupRef.current, indicatorRef.current],
        {
          opacity: 0,
          y: 22,
        },
      );
      gsap.set(tractorEnterRef.current, {
        x: 65,
        scale: 0.96,
        opacity: 0,
      });
      if (hudPills[0]) {
        gsap.set(hudPills[0], {
          clipPath: "inset(0 100% 0 0)",
          scaleX: 0.9,
          transformOrigin: "left center",
          opacity: 0,
        });
      }
      if (hudPills[1]) {
        gsap.set(hudPills[1], {
          clipPath: "inset(0 0 0 100%)",
          scaleX: 0.9,
          transformOrigin: "right center",
          opacity: 0,
        });
      }
      if (cadLines.length) {
        gsap.set(cadLines, { strokeDasharray: 1, strokeDashoffset: 1 });
      }
      if (cadDots.length) {
        gsap.set(cadDots, { opacity: 0, scale: 0, transformOrigin: "center" });
      }

      // ScrollTrigger scrub choreography decoupled onto outer wrappers
      gsap.to(leftParallaxRef.current, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.fromTo(
        tractorParallaxRef.current,
        { scale: 1 },
        {
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        },
      );

      gsap.to(hudScrollRef.current, {
        opacity: 0,
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "10% top",
          end: "65% top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Entrance timeline triggered the instant Preloader curtains split
  useEffect(() => {
    if (!canAnimate) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const lines = headlineLinesRef.current.filter(Boolean);
      const hudPills = hudPillsRef.current.filter(Boolean);
      const cadLines = cadLinesRef.current.filter(Boolean);
      const cadDots = cadDotsRef.current.filter(Boolean);

      const tl = gsap.timeline({ defaults: { overwrite: "auto" } });

      tl.to(lines, {
        yPercent: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power4.out",
      })
        .to(
          tractorEnterRef.current,
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 1.05,
            ease: "power4.out",
          },
          "-=0.75",
        )
        .to(
          [welcomeRef.current, ctaGroupRef.current, indicatorRef.current],
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.65",
        );

      if (cadLines.length) {
        tl.to(
          cadLines,
          {
            strokeDashoffset: 0,
            duration: 0.55,
            stagger: 0.12,
            ease: "power2.out",
          },
          "-=0.45",
        );
      }

      if (cadDots.length) {
        tl.to(
          cadDots,
          {
            opacity: 1,
            scale: 1,
            duration: 0.25,
            stagger: 0.1,
            ease: "back.out(2)",
          },
          "-=0.4",
        );
      }

      // HUD 1 expands Left -> Right, HUD 2 expands Right -> Left (vice versa)
      if (hudPills[0]) {
        tl.to(
          hudPills[0],
          {
            clipPath: "inset(0 0% 0 0)",
            scaleX: 1,
            opacity: 1,
            duration: 0.65,
            ease: "power4.out",
          },
          "-=0.45",
        );
      }

      if (hudPills[1]) {
        tl.to(
          hudPills[1],
          {
            clipPath: "inset(0 0 0 0%)",
            scaleX: 1,
            opacity: 1,
            duration: 0.65,
            ease: "power4.out",
          },
          "-=0.48",
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [canAnimate]);

  const handleAnchorScroll = (event, selector) => {
    const targetEl =
      document.querySelector(selector) || document.querySelector("#showroom");
    if (targetEl) {
      event.preventDefault();
      scrollTo(targetEl, { offset: selector === "#fleet" ? 0 : -80 });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0C0C0E] pt-28 pb-14 sm:pt-32 sm:pb-16"
    >
      {/* Crisp architectural drafting grid & container structural lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-drafting-grid"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-0 mx-auto max-w-7xl border-x border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 bottom-0 hidden w-px bg-white/[0.06] lg:block"
      />

      {/* Neutral studio overhead spotlight behind tractor (zero muddy red haze) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 70% 50%, rgba(255, 255, 255, 0.055) 0%, rgba(255, 255, 255, 0.018) 38%, transparent 68%)",
        }}
      />

      {/* Subtle architectural corner reticle bottom-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-6 hidden h-20 w-20 border border-white/[0.06] opacity-60 sm:block"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.09) 1px, transparent 1px)",
          backgroundSize: "10px 10px",
        }}
      />

      {/* Oversized SWASTIK watermark behind the H1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 select-none overflow-hidden"
      >
        <span className="block font-display text-[17vw] font-extrabold leading-none tracking-tight text-white/[0.03] lg:text-[12rem]">
          SWASTIK
        </span>
      </div>

      {/* 12-Column Responsive Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-4 lg:px-8">
        {/* Left Column (6 cols): Clean Editorial H1, Hindi Welcome, Dual CTAs, 3-Dash Indicator */}
        <div
          ref={leftParallaxRef}
          className="relative z-20 flex flex-col items-start text-left lg:col-span-6"
        >
          <h1
            className={`uppercase leading-[0.92] tracking-[-0.02em] text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] font-extrabold text-white ${
              language === "hi" ? "font-hindi font-bold" : "font-heading"
            }`}
          >
            {t.hero.headlineLines.map((line, index) => (
              <span key={index} className="block overflow-hidden py-[0.03em]">
                <span
                  ref={(el) => {
                    headlineLinesRef.current[index] = el;
                  }}
                  className={`block will-change-transform ${
                    index === 0 ? "lg:whitespace-nowrap" : ""
                  } ${index === 1 ? "text-[#E31837]" : "text-white"}`}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          {/* Hindi welcome subtitle */}
          <p
            ref={welcomeRef}
            className="mt-5 max-w-xl font-hindi text-base font-medium leading-relaxed text-zinc-300 sm:text-lg"
          >
            {t.hero.welcomeDevanagari}
          </p>

          {/* Dual CTA buttons */}
          <div
            ref={ctaGroupRef}
            className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#fleet"
              onClick={(event) => handleAnchorScroll(event, "#fleet")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#E31837] px-7 py-3.5 font-sans text-sm font-semibold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-2px_0_rgba(0,0,0,0.28),0_4px_14px_rgba(0,0,0,0.45)] transition-all duration-200 hover:bg-[#cf1431] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.34),inset_0_-2px_0_rgba(0,0,0,0.3),0_6px_16px_rgba(227,24,55,0.22)]"
            >
              <span>{t.hero.ctaExplore}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#kisan-emi"
              onClick={(event) => handleAnchorScroll(event, "#kisan-emi")}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 font-sans text-sm font-semibold tracking-wide text-zinc-100 backdrop-blur-md transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08]"
            >
              <Calculator className="h-4 w-4 text-mahindra-gold transition-transform duration-200 group-hover:scale-110" />
              <span>{t.hero.ctaEmi}</span>
            </a>
          </div>

          {/* Minimal 3-segment slider indicator bar */}
          <div
            ref={indicatorRef}
            aria-hidden="true"
            className="mt-10 flex items-center gap-2"
          >
            <span className="h-1 w-12 rounded-full bg-white/25" />
            <span className="h-1 w-4 rounded-full bg-white/10" />
            <span className="h-1 w-4 rounded-full bg-white/10" />
          </div>
        </div>

        {/* Right Column (6 cols): Studio Tractor Stage + Sharp Crimson Floor Ring + CAD Callouts */}
        <div
          ref={tractorParallaxRef}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          {/* Vertical outline SWASTIK watermark on the left edge of the tractor stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 top-[44%] hidden -translate-y-1/2 -rotate-90 select-none lg:block"
          >
            <span
              className="font-display text-[6.25rem] font-extrabold leading-none tracking-[0.06em] text-transparent uppercase"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.085)" }}
            >
              SWASTIK
            </span>
          </div>

          <div
            ref={tractorEnterRef}
            className="relative w-full max-w-[560px] aspect-square flex items-center justify-center"
          >
            {/* Precision CAD drafting connector lines & nodes linking HUD cards to tractor */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 600"
              className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full sm:block"
              fill="none"
            >
              {/* Leader line from HUD 1 (57 HP • 4 CYL) toward exhaust tip */}
              <path
                ref={(el) => {
                  cadLinesRef.current[0] = el;
                }}
                pathLength="1"
                d="M 410 38 L 260 38 L 244 54 L 185 54"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1"
              />
              <circle
                ref={(el) => {
                  cadDotsRef.current[0] = el;
                }}
                cx="185"
                cy="54"
                r="2.5"
                fill="rgba(255,255,255,0.28)"
              />

              {/* Leader line from HUD 2 (2200 KG HYDRAULICS) down toward steering/platform */}
              <path
                ref={(el) => {
                  cadLinesRef.current[1] = el;
                }}
                pathLength="1"
                d="M 380 98 L 348 98 L 348 164"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1"
              />
              <circle
                ref={(el) => {
                  cadDotsRef.current[1] = el;
                }}
                cx="348"
                cy="164"
                r="2.5"
                fill="rgba(255,255,255,0.28)"
              />
            </svg>

            {/* Scaled Tractor + Studio Floor Ellipse + Glossy Reflection */}
            <div className="relative w-full aspect-[3/2] flex items-center justify-center scale-105 lg:scale-115 origin-center">
              {/* Matte dark studio floor disc */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-[6%] -bottom-[10%] h-[34%] rounded-[100%]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(30,30,34,0.88) 0%, rgba(16,16,19,0.75) 65%, transparent 100%)",
                }}
              />

              {/* Razor-sharp #E31837 crimson elliptical ring on the floor */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-[6%] -bottom-[10%] h-[34%] rounded-[100%] border-[1.5px] border-[#E31837]/85 shadow-[0_0_18px_rgba(227,24,55,0.5),inset_0_0_14px_rgba(227,24,55,0.18)]"
              />

              {/* Glossy dark floor reflection beneath the tractor tires */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[92%] h-[38%] overflow-hidden [mask-image:linear-gradient(to_bottom,black_0%,transparent_75%)]"
              >
                <Image
                  src="/images/hero-tractor-transparent2.webp"
                  alt=""
                  width={1536}
                  height={1024}
                  quality={75}
                  sizes="(max-width: 1024px) 92vw, 760px"
                  className="h-auto w-full object-contain scale-y-[-1] opacity-25 blur-[1.5px]"
                />
              </div>

              {/* Static lossless tractor cutout */}
              <div className="relative z-10 w-full">
                <Image
                  src="/images/hero-tractor-transparent2.webp"
                  alt={t.hero.tractorAlt}
                  width={1536}
                  height={1024}
                  priority
                  quality={90}
                  sizes="(max-width: 1024px) 92vw, 760px"
                  className="h-auto w-full select-none object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.92)]"
                />
              </div>
            </div>

            {/* Static Telemetry HUD Cards (positioned cleanly above steering/seat) */}
            <div
              ref={hudScrollRef}
              className="pointer-events-none absolute inset-0 z-20"
            >
              {/* HUD 1: 57 HP • 4 CYL (expands left-to-right) */}
              <div
                ref={(el) => {
                  hudPillsRef.current[0] = el;
                }}
                className="absolute right-0 top-[2%] sm:right-2 sm:top-[3%]"
              >
                <div className="flex items-center gap-3.5 rounded-lg border border-white/15 border-t-white/25 bg-[#19191C]/88 px-4 py-2 backdrop-blur-md shadow-[0_12px_28px_rgba(0,0,0,0.55)]">
                  <span className="flex items-center gap-2 font-sans text-sm font-medium tracking-wider text-white uppercase leading-none sm:text-[15px]">
                    <span>{t.hero.hudPower.split("•")[0].trim()}</span>
                    <span className="h-1.5 w-1.5 rounded-[1px] bg-[#E31837]" />
                    <span className="text-zinc-200">
                      {t.hero.hudPower.split("•")[1]?.trim() ?? "4 CYL"}
                    </span>
                  </span>
                  <Gauge className="h-4 w-4 stroke-[1.5] text-zinc-400" />
                </div>
              </div>

              {/* HUD 2: 2200 KG HYDRAULICS (expands right-to-left) */}
              <div
                ref={(el) => {
                  hudPillsRef.current[1] = el;
                }}
                className="absolute right-0 top-[12%] sm:right-2 sm:top-[13%]"
              >
                <div className="flex items-center gap-3.5 rounded-lg border border-white/15 border-t-white/25 bg-[#19191C]/88 px-4 py-2 backdrop-blur-md shadow-[0_12px_28px_rgba(0,0,0,0.55)]">
                  <span className="font-sans text-sm font-medium tracking-wider text-zinc-100 uppercase leading-none sm:text-[15px]">
                    {t.hero.hudHydraulics}
                  </span>
                  <Weight className="h-4 w-4 stroke-[1.5] text-zinc-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
