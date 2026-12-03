"use client";

import { createContext, useContext, useEffect, useMemo, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";

const SmoothScrollContext = createContext({
  scrollTo: () => {},
  getLenis: () => null,
});

/**
 * Access Lenis smooth-scroll helpers from client components.
 */
export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/**
 * Initializes Lenis smooth scrolling and synchronizes its frame loop with GSAP ScrollTrigger.
 */
export default function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    registerGsapPlugins();

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const contextValue = useMemo(
    () => ({
      scrollTo: (target, options) => {
        lenisRef.current?.scrollTo(target, options);
      },
      getLenis: () => lenisRef.current,
    }),
    []
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

