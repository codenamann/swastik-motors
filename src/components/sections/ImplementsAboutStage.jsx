"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import ImplementsBento, {
  DISINTEGRATION_TILES,
} from "@/components/sections/ImplementsBento";
import AboutShowroom from "@/components/sections/AboutShowroom";

const GLIDE_START = 0.46;
const GLIDE_DUR = 0.54;

/**
 * Coordinates Section 03 (#implements) and Section 04 (#about) inside one stationary
 * 100vh stage pinned over +=310% scroll with 4 crisp phases:
 *  1) 0%–10%   Complete Section 03 entrance
 *  2) 10%–24%  Brief interactive viewing dwell
 *  3) 24%–41%  Clean bottom-to-top disintegration into solid #09090B
 *  4) 41%–100% Staggered Section 04 entrance in place & right-to-left glide stopping on Frame 04
 */
export default function ImplementsAboutStage() {
  const [activeFrame, setActiveFrame] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);

  const stageRef = useRef(null);

  // Section 03 refs
  const implementsSectionRef = useRef(null);
  const headerEnterRef = useRef(null);
  const headerExitRef = useRef(null);
  const cardRefs = useRef([]);
  const exitCardRefs = useRef([]);
  const parallaxRefs = useRef([]);
  const tileRefs = useRef([]);
  const sparkRefs = useRef([]);

  // Section 04 refs
  const aboutSectionRef = useRef(null);
  const trackRef = useRef(null);
  const editorialItemsRef = useRef([]);
  const frameRefs = useRef([]);
  const innerParallaxRefs = useRef([]);
  const progressWrapRef = useRef(null);
  const progressBarRef = useRef(null);
  const lastFrameRef = useRef(0);
  const hasEnteredAboutRef = useRef(false);

  useEffect(() => {
    let lastWidth = window.innerWidth;
    let timerId = null;

    const handleResize = () => {
      if (Math.abs(window.innerWidth - lastWidth) < 4) return;
      clearTimeout(timerId);
      timerId = setTimeout(() => {
        lastWidth = window.innerWidth;
        setViewportWidth(lastWidth);
      }, 160);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timerId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const stageEl = stageRef.current;
      const implementsEl = implementsSectionRef.current;
      const aboutEl = aboutSectionRef.current;
      const trackEl = trackRef.current;
      if (!stageEl || !implementsEl || !aboutEl || !trackEl) return;

      const headerEnterEl = headerEnterRef.current;
      const headerExitEl = headerExitRef.current;
      const featuredCard = cardRefs.current[0];
      const rightCards = cardRefs.current.slice(1).filter(Boolean);
      const exitCards = exitCardRefs.current;
      const parallaxEls = parallaxRefs.current.filter(Boolean);
      const tiles = tileRefs.current.filter(Boolean);
      const sparks = sparkRefs.current.filter(Boolean);

      const editorialItems = editorialItemsRef.current.filter(Boolean);
      const frames = frameRefs.current.filter(Boolean);
      const innerEls = innerParallaxRefs.current.filter(Boolean);

      // Subtle 2.5D vertical equipment depth while rising into the pinned stage
      parallaxEls.forEach((el, idx) => {
        const shift = idx === 0 ? 16 : 10;
        gsap.fromTo(
          el,
          { y: shift },
          {
            y: -shift,
            ease: "none",
            scrollTrigger: {
              trigger: stageEl,
              start: "top bottom",
              end: "top top",
              scrub: 1,
            },
          }
        );
      });

      // Reset track to x = 0 before measuring frame positions across the horizontal strip
      gsap.set(trackEl, { x: 0 });
      const vw = window.innerWidth;
      const frameLeft0s = frames.map(
        (frameEl) => frameEl.getBoundingClientRect().left
      );
      const lastFrame = frames[frames.length - 1];
      const rightInset = vw >= 1024 ? Math.max(32, (vw - 1280) / 2 + 32) : 20;
      const totalDist = lastFrame
        ? Math.max(0, lastFrame.getBoundingClientRect().right - (vw - rightInset))
        : Math.max(0, trackEl.scrollWidth - vw);

      const initialVisibleFrames = frames.filter(
        (_, idx) => frameLeft0s[idx] < vw - 100
      );

      // Initial visual baseline for Phase 1 entry & hidden Phase 3/4 elements
      if (headerEnterEl) gsap.set(headerEnterEl, { y: 20, opacity: 0.3 });
      if (featuredCard) gsap.set(featuredCard, { x: -28, opacity: 0.2 });
      if (rightCards.length) gsap.set(rightCards, { y: 28, opacity: 0.15 });

      if (headerExitEl) {
        gsap.set(headerExitEl, { clipPath: "inset(0% 0% 0% 0%)", y: 0, opacity: 1 });
      }
      exitCards.filter(Boolean).forEach((el) => {
        gsap.set(el, {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          opacity: 1,
        });
      });

      gsap.set(implementsEl, { pointerEvents: "auto" });
      gsap.set(tiles, { opacity: 0, scale: 0.78 });
      gsap.set(sparks, { opacity: 0 });

      gsap.set(aboutEl, { opacity: 0, pointerEvents: "none" });
      gsap.set(editorialItems, { y: 34, opacity: 0 });
      if (progressWrapRef.current) {
        gsap.set(progressWrapRef.current, { y: 14, opacity: 0 });
      }
      frames.forEach((frameEl, idx) => {
        const isInitiallyVisible = frameLeft0s[idx] < vw - 100;
        gsap.set(
          frameEl,
          isInitiallyVisible
            ? { x: 32, y: 24, scale: 0.94, opacity: 0 }
            : { x: 72, y: 0, scale: 0.91, opacity: 0.15 }
        );
      });
      gsap.set(innerEls, { x: 24 });

      // Smooth time-based staggered entrance for Section 04 (restores mechanical rise instead of sudden pop)
      hasEnteredAboutRef.current = false;
      const revealTargets = [
        ...editorialItems,
        ...initialVisibleFrames,
        progressWrapRef.current,
      ].filter(Boolean);

      const aboutEnterTl = gsap.timeline({ paused: true });
      aboutEnterTl.to(revealTargets, {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.72,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Single 310% pinned 4-phase master timeline (0.00 -> 1.00 maps directly to 0% -> 100%)
      const masterTl = gsap.timeline({
        scrollTrigger: {
          id: "implements-about-stage",
          trigger: stageEl,
          pin: true,
          scrub: 0.65,
          start: "top top",
          end: "+=310%",
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const isAboutInteractive = p >= 0.41;

            implementsEl.style.pointerEvents = isAboutInteractive
              ? "none"
              : "auto";
            aboutEl.style.pointerEvents = isAboutInteractive ? "auto" : "none";

            if (p >= 0.41 && !hasEnteredAboutRef.current) {
              hasEnteredAboutRef.current = true;
              if (p > 0.75) {
                aboutEnterTl.progress(1);
              } else {
                aboutEnterTl.play();
              }
            } else if (p < 0.39 && hasEnteredAboutRef.current) {
              hasEnteredAboutRef.current = false;
              if (p < 0.1) {
                aboutEnterTl.progress(0);
              } else {
                aboutEnterTl.reverse();
              }
            }

            const glideProgress = Math.min(
              1,
              Math.max(0, (p - GLIDE_START) / GLIDE_DUR)
            );
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${glideProgress.toFixed(4)})`;
            }

            const nextStep = Math.min(
              3,
              Math.max(0, Math.floor(glideProgress * 3.99))
            );
            if (nextStep !== lastFrameRef.current) {
              lastFrameRef.current = nextStep;
              setActiveFrame(nextStep);
            }
          },
        },
      });

      // PHASE 1 (0% -> 10%): Complete Section 03 entrance cleanly inside the locked viewport
      if (headerEnterEl) {
        masterTl.to(
          headerEnterEl,
          { y: 0, opacity: 1, duration: 0.055, ease: "power2.out" },
          0.0
        );
      }
      if (featuredCard) {
        masterTl.to(
          featuredCard,
          { x: 0, opacity: 1, duration: 0.075, ease: "power3.out" },
          0.01
        );
      }
      if (rightCards.length) {
        masterTl.to(
          rightCards,
          {
            y: 0,
            opacity: 1,
            duration: 0.06,
            stagger: 0.012,
            ease: "power3.out",
          },
          0.02
        );
      }

      // PHASE 2 (10% -> 24%): Compact interactive dwell — nothing mutates so user can inspect & filter

      // PHASE 3 (24% -> 42%): Bleed-free bottom-to-top disintegration into solid #09090B
      const bottomRowCards = [exitCards[2], exitCards[3]].filter(Boolean);
      const featuredExitEl = exitCards[0];
      const wideExitEl = exitCards[1];

      if (bottomRowCards.length) {
        masterTl.to(
          bottomRowCards,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            y: -20,
            opacity: 0,
            duration: 0.065,
            stagger: 0.01,
            ease: "power2.in",
          },
          0.245
        );
      }

      if (featuredExitEl) {
        masterTl.to(
          featuredExitEl,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            y: -24,
            opacity: 0,
            duration: 0.115,
            ease: "power1.in",
          },
          0.25
        );
      }

      if (wideExitEl) {
        masterTl.to(
          wideExitEl,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            y: -24,
            opacity: 0,
            duration: 0.065,
            ease: "power2.in",
          },
          0.295
        );
      }

      if (headerExitEl) {
        masterTl.to(
          headerExitEl,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            y: -18,
            opacity: 0,
            duration: 0.055,
            ease: "power2.in",
          },
          0.34
        );
      }

      // Solid opaque #09090B blocks claim screen bottom-to-top with zero cracks, edged by brief crimson sparks
      DISINTEGRATION_TILES.forEach((tile, idx) => {
        const tileEl = tiles[idx];
        const sparkEl = sparks[idx];

        if (tileEl) {
          masterTl.to(
            tileEl,
            {
              opacity: 1,
              scale: 1,
              duration: 0.02,
              ease: "power2.out",
            },
            tile.startTime
          );
        }

        if (sparkEl) {
          masterTl.to(
            sparkEl,
            { opacity: 0.88, duration: 0.01, ease: "none" },
            tile.startTime
          );
          masterTl.to(
            sparkEl,
            { opacity: 0, duration: 0.014, ease: "none" },
            tile.startTime + 0.01
          );
        }
      });

      // Swap onto solid #09090B canvas right as Section 03 finishes clearing at 0.408 (elements rise via aboutEnterTl)
      masterTl.set(aboutEl, { opacity: 1 }, 0.408);

      // PHASE 4 (46% -> 100%): Glide Section 04 right-to-left cleanly stopping with Frame 04 visible
      masterTl.to(
        trackEl,
        {
          x: -totalDist,
          duration: GLIDE_DUR,
          ease: "none",
        },
        GLIDE_START
      );

      frames.forEach((frameEl, idx) => {
        const frameLeft0 = frameLeft0s[idx];
        const isInitiallyVisible = frameLeft0 < vw - 100;
        const innerEl = innerEls[idx];

        if (isInitiallyVisible) {
          if (innerEl) {
            masterTl.to(
              innerEl,
              {
                x: -24,
                duration: GLIDE_DUR * 0.6,
                ease: "none",
              },
              GLIDE_START
            );
          }
          return;
        }

        const enterDist = Math.max(0, frameLeft0 - vw - 16);
        const settleDist = Math.min(
          totalDist,
          Math.max(enterDist + vw * 0.34, frameLeft0 - vw * 0.46)
        );
        const exitDist = Math.min(
          totalDist,
          frameLeft0 + frameEl.offsetWidth
        );

        const tEnter =
          GLIDE_START +
          (totalDist > 0 ? (enterDist / totalDist) * GLIDE_DUR : 0);
        const tSettle = Math.min(
          1,
          GLIDE_START +
            (totalDist > 0
              ? (settleDist / totalDist) * GLIDE_DUR
              : GLIDE_DUR * 0.25)
        );
        const tExit = Math.min(
          1,
          GLIDE_START +
            (totalDist > 0 ? (exitDist / totalDist) * GLIDE_DUR : GLIDE_DUR)
        );

        masterTl.to(
          frameEl,
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: Math.max(0.028, tSettle - tEnter),
            ease: "power2.out",
          },
          tEnter
        );

        if (innerEl) {
          masterTl.to(
            innerEl,
            {
              x: -24,
              duration: Math.max(0.035, tExit - tEnter),
              ease: "none",
            },
            tEnter
          );
        }
      });

      ScrollTrigger.refresh();
    }, stageRef);

    return () => {
      ctx.revert();
    };
  }, [viewportWidth]);

  return (
    <div
      ref={stageRef}
      className="relative z-10 h-screen w-full overflow-hidden bg-transparent"
    >
      <ImplementsBento
        sectionRef={implementsSectionRef}
        headerEnterRef={headerEnterRef}
        headerExitRef={headerExitRef}
        cardRefs={cardRefs}
        exitCardRefs={exitCardRefs}
        parallaxRefs={parallaxRefs}
        tileRefs={tileRefs}
        sparkRefs={sparkRefs}
      />
      <AboutShowroom
        sectionRef={aboutSectionRef}
        trackRef={trackRef}
        editorialItemsRef={editorialItemsRef}
        frameRefs={frameRefs}
        innerParallaxRefs={innerParallaxRefs}
        progressWrapRef={progressWrapRef}
        progressBarRef={progressBarRef}
        activeFrame={activeFrame}
      />
    </div>
  );
}
