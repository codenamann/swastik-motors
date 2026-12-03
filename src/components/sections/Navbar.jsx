"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import SwastikLogo from "@/components/ui/SwastikLogo";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { scrollToSection } from "@/lib/scrollNavigation";

/**
 * Slim floating rounded glass navbar with brand identity, tucked dealership pill,
 * matched-height EN / हिं toggle, and inset-bevel Book Visit CTA.
 */
export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { scrollTo } = useSmoothScroll();

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-7xl rounded-2xl bg-gradient-to-b from-white/[0.08] to-[#111111]/85 backdrop-blur-xl border border-white/10 border-t-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.65)] px-3.5 py-2 sm:px-5 sm:py-2">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Swastik Logo + Brand Identity + Tucked Authorized Dealer Pill */}
          <a
            href="#hero"
            onClick={(e) => {
              const topEl = document.querySelector("#hero");
              if (topEl) {
                e.preventDefault();
                scrollTo(0);
              }
            }}
            className="flex items-center gap-2.5 sm:gap-3 min-w-0"
          >
            <SwastikLogo size={32} className="shrink-0" />

            <div className="flex flex-col leading-none">
              <span
                className={`text-base font-bold tracking-widest text-white sm:text-lg ${
                  language === "hi" ? "font-hindi" : "font-brand"
                }`}
              >
                {t.navbar.brandName}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-sans text-[9.5px] font-medium tracking-[0.16em] text-zinc-400 uppercase whitespace-nowrap">
                  {t.navbar.location}
                </span>
                <span className="hidden sm:inline-flex items-center rounded-sm bg-[#E31837] px-1.5 py-0.5 text-[9.5px] font-semibold tracking-wide text-white whitespace-nowrap">
                  {t.navbar.dealerBadge}
                </span>
              </div>
            </div>
          </a>

          {/* Center: Clean Section Anchor Links */}
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-6 lg:flex"
          >
            {t.navbar.links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(event) => {
                  if (scrollToSection(scrollTo, link.href)) {
                    event.preventDefault();
                  }
                }}
                className={`text-xs font-medium tracking-[0.16em] text-zinc-400 uppercase transition-colors hover:text-white ${
                  language === "hi"
                    ? "font-hindi tracking-normal text-sm"
                    : "font-sans"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Matched-Height Bilingual Toggle + Inset Book Visit CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="relative inline-flex h-9 items-center rounded-full border border-white/15 bg-white/[0.04] p-1 text-xs font-semibold shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]"
            >
              {[
                { code: "en", label: "EN" },
                { code: "hi", label: "हिं" },
              ].map((option) => {
                const selected = language === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => setLanguage(option.code)}
                    className={`relative z-10 flex h-7 cursor-pointer items-center justify-center rounded-full px-3 transition-colors ${
                      option.code === "hi" ? "font-devanagari" : ""
                    } ${
                      selected
                        ? "text-white"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                    aria-pressed={selected}
                  >
                    {selected && (
                      <motion.span
                        layoutId="language-pill-thumb"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-white/15 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                      />
                    )}
                    {option.label}
                  </button>
                );
              })}
            </div>

            <a
              href="#showroom"
              onClick={(event) => {
                const targetEl = document.querySelector("#showroom");
                if (targetEl) {
                  event.preventDefault();
                  scrollTo(targetEl, { offset: -96 });
                }
              }}
              className="group inline-flex h-9 items-center gap-2 rounded-full bg-[#E31837] px-4 text-xs font-semibold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-2px_0_rgba(0,0,0,0.28),0_2px_8px_rgba(0,0,0,0.45)] transition-all duration-200 hover:bg-[#cf1431] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.34),inset_0_-2px_0_rgba(0,0,0,0.3),0_4px_12px_rgba(227,24,55,0.22)] active:translate-y-px sm:px-5 sm:text-sm"
            >
              <Phone className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-12" />
              <span>{t.navbar.bookVisit}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
