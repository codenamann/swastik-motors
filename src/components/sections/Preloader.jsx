"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import SwastikLogo from "@/components/ui/SwastikLogo";

/**
 * Full-screen industrial drafting preloader with stroke-drawn Swastik emblem
 * and split-shutter reveal triggering Hero entrance on split start.
 */
export default function Preloader({ onComplete }) {
  const [isDone, setIsDone] = useState(false);
  const rootRef = useRef(null);
  const topPanelRef = useRef(null);
  const bottomPanelRef = useRef(null);
  const centerStageRef = useRef(null);
  const glowRef = useRef(null);
  const percentRef = useRef(null);
  const hindiRef = useRef(null);
  const metaRowRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    registerGsapPlugins();

    const counter = { value: 0 };
    let completedTriggered = false;

    const ctx = gsap.context(() => {
      const strokes = rootRef.current?.querySelectorAll("[data-swastik-stroke]");
      const accents = rootRef.current?.querySelectorAll("[data-swastik-accent]");
      const dots = rootRef.current?.querySelectorAll("[data-swastik-dot]");

      if (strokes?.length) {
        gsap.set(strokes, { strokeDasharray: 100, strokeDashoffset: 100 });
      }
      if (accents?.length) {
        gsap.set(accents, { strokeDasharray: 100, strokeDashoffset: 100 });
      }
      if (dots?.length) {
        gsap.set(dots, { opacity: 0, scale: 0.3, transformOrigin: "center" });
      }

      gsap.set(glowRef.current, { opacity: 0.15, scale: 0.8 });
      gsap.set(hindiRef.current, { opacity: 0, y: 10 });
      gsap.set(metaRowRef.current, { opacity: 0.7 });

      const tl = gsap.timeline({
        onComplete: () => {
          setIsDone(true);
        },
      });

      // 1. Draw Swastik geometric strokes
      if (strokes?.length) {
        tl.to(strokes, {
          strokeDashoffset: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.inOut",
        });
      }

      if (accents?.length) {
        tl.to(
          accents,
          {
            strokeDashoffset: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.65"
        );
      }

      // 2. Reveal sacred Bindu dots
      if (dots?.length) {
        tl.to(
          dots,
          {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            stagger: 0.06,
            ease: "back.out(2)",
          },
          "-=0.3"
        );
      }

      // 3. Pulse crimson radial glow & count 00% -> 100%
      tl.to(
        glowRef.current,
        {
          opacity: 0.72,
          scale: 1.18,
          duration: 0.55,
          yoyo: true,
          repeat: 1,
          ease: "sine.inOut",
        },
        0.2
      );

      tl.to(
        counter,
        {
          value: 100,
          duration: 1.25,
          ease: "power2.inOut",
          onUpdate: () => {
            if (percentRef.current) {
              const formatted = String(Math.round(counter.value)).padStart(
                2,
                "0"
              );
              percentRef.current.textContent = `${formatted}%`;
            }
          },
        },
        0.1
      );

      // 4. Fade in Hindi dealership subtitle
      tl.to(
        hindiRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out",
        },
        "-=0.55"
      );

      // Brief crisp hold at 100%
      tl.to({}, { duration: 0.18 });

      // 5. Fade center content & split charcoal shutter panels open
      tl.to(centerStageRef.current, {
        opacity: 0,
        scale: 0.96,
        duration: 0.28,
        ease: "power2.in",
      });

      tl.to(
        [topPanelRef.current, bottomPanelRef.current],
        {
          yPercent: (index) => (index === 0 ? -100 : 100),
          duration: 0.9,
          ease: "expo.inOut",
          onStart: () => {
            if (!completedTriggered) {
              completedTriggered = true;
              onCompleteRef.current?.();
            }
          },
        },
        "-=0.1"
      );
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 overflow-hidden pointer-events-auto"
      aria-hidden="true"
    >
      {/* Top matte-charcoal shutter panel */}
      <div
        ref={topPanelRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#090909] bg-drafting-grid border-b border-white/[0.06]"
      />

      {/* Bottom matte-charcoal shutter panel */}
      <div
        ref={bottomPanelRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#090909] bg-drafting-grid border-t border-white/[0.04]"
      />

      {/* Center emblem, telemetry readout & Hindi greeting */}
      <div
        ref={centerStageRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center"
      >
        <div className="relative flex items-center justify-center">
          {/* Crimson radial pulse */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute h-44 w-44 rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(227,24,55,0.55) 0%, rgba(227,24,55,0.12) 48%, transparent 75%)",
            }}
          />
          <SwastikLogo size={88} animated className="relative z-10" />
        </div>

        <div
          ref={metaRowRef}
          className="mt-7 flex items-center gap-3 font-sans text-xs tracking-[0.22em] text-zinc-300 uppercase"
        >
          <span className="font-brand tracking-[0.14em] text-white">
            SWASTIK MOTORS
          </span>
          <span className="text-zinc-500">•</span>
          <span>SATNA</span>
          <span className="text-mahindra-red">•</span>
          <span
            ref={percentRef}
            className="min-w-[3.2ch] text-right font-semibold text-mahindra-gold"
          >
            00%
          </span>
        </div>

        <p
          ref={hindiRef}
          className="mt-3 font-hindi text-sm font-medium tracking-wide text-zinc-400 sm:text-base"
        >
          स्वास्तिक मोटर्स, सतना
        </p>
      </div>
    </div>
  );
}

