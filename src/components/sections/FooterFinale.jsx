"use client";

import { useEffect, useRef } from "react";
import { MapPin, Phone } from "lucide-react";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { dealership } from "@/data/dealership";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { scrollToSection } from "@/lib/scrollNavigation";
import SwastikLogo from "@/components/ui/SwastikLogo";
import SocialIcon from "@/components/ui/SocialIcon";

/**
 * Monumental pinned 100vh Footer finale with 4 strict scroll-scrubbed stages:
 *  1) 0%–15%   Minimal dark carbon stage & subtle architectural grid entry
 *  2) 15%–55%  Giant centered geometric Swastik stroke-by-stroke construction
 *  3) 55%–85%  Emblem dimming into watermark & monumental SWASTIK typography reveal
 *  4) 85%–100% Single-row bottom footer bar reveal
 */
export default function FooterFinale() {
  const { language, t } = useLanguage();
  const { scrollTo } = useSmoothScroll();

  const footerStageRef = useRef(null);
  const gridBackdropRef = useRef(null);
  const glowRef = useRef(null);
  const emblemWrapRef = useRef(null);
  const wordmarkTitleRef = useRef(null);
  const wordmarkRuleRef = useRef(null);
  const wordmarkSubRef = useRef(null);
  const bottomBarRef = useRef(null);

  useEffect(() => {
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const stageEl = footerStageRef.current;
      const emblemEl = emblemWrapRef.current;
      if (!stageEl || !emblemEl) return;

      const strokes = emblemEl.querySelectorAll("[data-swastik-stroke]");
      const accents = emblemEl.querySelectorAll("[data-swastik-accent]");
      const dots = emblemEl.querySelectorAll("[data-swastik-dot]");

      // Initialize clean baseline before scroll progression
      if (gridBackdropRef.current) {
        gsap.set(gridBackdropRef.current, { opacity: 0.55 });
      }
      if (glowRef.current) {
        gsap.set(glowRef.current, { opacity: 0, scale: 0.72 });
      }
      gsap.set(emblemEl, { opacity: 1, scale: 0.94 });

      if (strokes.length) {
        gsap.set(strokes, { strokeDasharray: 100, strokeDashoffset: 100 });
      }
      if (accents.length) {
        gsap.set(accents, { strokeDasharray: 100, strokeDashoffset: 100 });
      }
      if (dots.length) {
        gsap.set(dots, { opacity: 0, scale: 0.25, transformOrigin: "center" });
      }

      if (wordmarkTitleRef.current) {
        gsap.set(wordmarkTitleRef.current, { y: 34, scale: 0.95, opacity: 0 });
      }
      if (wordmarkRuleRef.current) {
        gsap.set(wordmarkRuleRef.current, { scaleX: 0, opacity: 0 });
      }
      if (wordmarkSubRef.current) {
        gsap.set(wordmarkSubRef.current, { y: 16, opacity: 0 });
      }
      if (bottomBarRef.current) {
        gsap.set(bottomBarRef.current, { y: 32, opacity: 0 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          id: "footer-finale",
          trigger: stageEl,
          pin: true,
          scrub: 0.75,
          start: "top top",
          end: "+=300%",
          invalidateOnRefresh: true,
        },
      });

      // Stage 1 (0% -> 15%): Clean dark carbon breathing room & crisp drafting grid wake
      if (gridBackdropRef.current) {
        tl.to(
          gridBackdropRef.current,
          { opacity: 1, duration: 0.14, ease: "none" },
          0.0
        );
      }

      // Stage 2 (15% -> 55%): Giant Swastik emblem stroke-by-stroke construction + Bindu corner dots
      tl.to(emblemEl, { scale: 1, duration: 0.36, ease: "power2.out" }, 0.15);

      if (strokes.length) {
        tl.to(
          strokes,
          {
            strokeDashoffset: 0,
            duration: 0.21,
            stagger: 0.06,
            ease: "power2.inOut",
          },
          0.15
        );
      }

      if (accents.length) {
        tl.to(
          accents,
          {
            strokeDashoffset: 0,
            duration: 0.18,
            stagger: 0.05,
            ease: "power2.out",
          },
          0.24
        );
      }

      if (dots.length) {
        tl.to(
          dots,
          {
            opacity: 1,
            scale: 1,
            duration: 0.09,
            stagger: 0.012,
            ease: "back.out(2)",
          },
          0.42
        );
      }

      if (glowRef.current) {
        tl.to(
          glowRef.current,
          { opacity: 0.45, scale: 1.05, duration: 0.14, ease: "sine.out" },
          0.4
        );
      }

      // Stage 3 (55% -> 85%): Dim completed emblem into watermark & reveal monumental SWASTIK typography
      tl.to(
        emblemEl,
        { opacity: 0.14, scale: 0.94, duration: 0.17, ease: "power2.inOut" },
        0.55
      );

      if (glowRef.current) {
        tl.to(
          glowRef.current,
          { opacity: 0.16, scale: 0.96, duration: 0.17, ease: "power2.inOut" },
          0.55
        );
      }

      if (wordmarkTitleRef.current) {
        tl.to(
          wordmarkTitleRef.current,
          { y: 0, scale: 1, opacity: 1, duration: 0.18, ease: "power3.out" },
          0.62
        );
      }

      if (wordmarkRuleRef.current) {
        tl.to(
          wordmarkRuleRef.current,
          { scaleX: 1, opacity: 1, duration: 0.12, ease: "power2.out" },
          0.69
        );
      }

      if (wordmarkSubRef.current) {
        tl.to(
          wordmarkSubRef.current,
          { y: 0, opacity: 1, duration: 0.13, ease: "power3.out" },
          0.72
        );
      }

      // Stage 4 (85% -> 100%): Anchor clean bottom footer bar
      if (bottomBarRef.current) {
        tl.to(
          bottomBarRef.current,
          { y: 0, opacity: 1, duration: 0.13, ease: "power2.out" },
          0.85
        );
      }

      // Guarantee timeline totalDuration equals 1.00 strictly
      tl.to({}, { duration: 0.02 }, 0.98);

      ScrollTrigger.refresh();
    }, footerStageRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleNavClick = (event, href) => {
    if (scrollToSection(scrollTo, href)) {
      event.preventDefault();
    }
  };

  return (
    <footer
      ref={footerStageRef}
      aria-label="Swastik Motors Finale Footer"
      className="relative z-10 flex h-screen w-full items-center justify-center overflow-hidden bg-[#09090B]"
    >
      {/* Subtle architectural drafting grid & vignette backdrop */}
      <div
        ref={gridBackdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-drafting-grid will-change-[opacity]"
      >
        <div className="mx-auto h-full max-w-7xl border-x border-white/[0.06]" />
        <div className="absolute left-1/2 top-0 bottom-0 hidden w-px -translate-x-1/2 bg-white/[0.05] lg:block" />
      </div>

      {/* Subtle Mahindra crimson ambient core */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[min(70vw,540px)] w-[min(70vw,540px)] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle at center, rgba(227,24,55,0.2) 0%, rgba(245,158,11,0.06) 36%, transparent 70%)",
        }}
      />

      {/* Centered Stage Layer: Giant Swastik Emblem + Monumental Wordmark */}
      <div className="relative z-10 flex w-full max-w-7xl items-center justify-center px-4 sm:px-6">
        {/* Stage 2 Emblem -> Stage 3 Dimmed Watermark */}
        <div
          ref={emblemWrapRef}
          className="pointer-events-none flex items-center justify-center will-change-transform"
        >
          <div className="h-[min(64vw,42vh)] w-[min(64vw,42vh)] sm:h-[min(46vw,52vh)] sm:w-[min(46vw,52vh)] max-w-[440px] max-h-[440px]">
            <SwastikLogo size="100%" animated />
          </div>
        </div>

        {/* Stage 3 Center Overlay Wordmark (positioned dead-center and slightly lower over emblem) */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 text-center">
          <div className="relative flex translate-y-4 flex-col items-center sm:translate-y-6">
            <h2
              ref={wordmarkTitleRef}
              className="font-brand text-[clamp(3rem,12.5vw,9.25rem)] font-bold tracking-[0.22em] pl-[0.22em] text-white uppercase leading-none drop-shadow-[0_14px_40px_rgba(0,0,0,0.9)] will-change-transform"
            >
              SWASTIK
            </h2>
            <div className="absolute top-full left-1/2 mt-3 flex w-max -translate-x-1/2 flex-col items-center sm:mt-4">
              <div
                ref={wordmarkRuleRef}
                className="h-[2px] w-16 origin-center bg-[#E31837] will-change-transform"
              />
              <p
                ref={wordmarkSubRef}
                className="mt-3 font-sans text-[11px] font-semibold tracking-[0.34em] pl-[0.34em] text-zinc-300 uppercase sm:mt-4 sm:text-sm will-change-transform"
              >
                MOTORS • SATNA, M.P.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stage 4 Single-Row Bottom Footer Bar */}
      <div
        ref={bottomBarRef}
        className="pointer-events-auto absolute inset-x-0 bottom-0 z-30 border-t border-white/[0.08] bg-[#09090B]/92 backdrop-blur-md will-change-transform"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          {/* Quick Section Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-1.5"
          >
            {t.showroomSection.footerNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-[11px] font-semibold tracking-[0.14em] text-zinc-400 uppercase transition-colors hover:text-white ${
                  language === "hi"
                    ? "font-hindi tracking-normal text-xs"
                    : "font-sans"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Compact Satna Contact Summary */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[11px] text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E31837]" />
              <span>Panna Road, Pateri, Satna 485001</span>
            </span>
            <span className="hidden text-zinc-700 sm:inline">•</span>
            <a
              href={dealership.contact.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-zinc-300 transition-colors hover:text-white"
            >
              <Phone className="h-3 w-3 shrink-0 text-mahindra-gold" />
              <span>{dealership.contact.primaryPhone}</span>
            </a>
          </div>

          {/* Social Icons & Copyright */}
          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            <div className="flex items-center gap-2">
              {dealership.contact.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#E31837]/60 hover:bg-[#E31837]/15 hover:text-white"
                >
                  <SocialIcon id={social.id} className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>

            <p className="font-sans text-[11px] text-zinc-500">
              © 2026 Swastik Motors, Satna • Authorized Mahindra Tractors Dealer
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

