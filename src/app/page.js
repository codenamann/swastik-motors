"use client";

import { useCallback, useState } from "react";
import Preloader from "@/components/sections/Preloader";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import TractorDialShowcase from "@/components/sections/TractorDialShowcase";
import ImplementsAboutStage from "@/components/sections/ImplementsAboutStage";
import ShowroomContactFooter from "@/components/sections/ShowroomContactFooter";
import FooterFinale from "@/components/sections/FooterFinale";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export default function Home() {
  const [heroReady, setHeroReady] = useState(false);
  const [selectedTractor, setSelectedTractor] = useState(null);
  const { scrollTo } = useSmoothScroll();

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleSelectTractor = useCallback(
    (tractor) => {
      setSelectedTractor(tractor);
      const targetEl =
        document.querySelector("#kisan-emi") ||
        document.querySelector("#showroom");
      if (targetEl) {
        scrollTo(targetEl, { offset: -80 });
      }
    },
    [scrollTo]
  );

  return (
    <div className="relative flex min-h-screen flex-col bg-[#0C0C0E]">
      {/* Continuous page-wide architectural drafting grid shared seamlessly across all sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-drafting-grid"
      >
        <div className="mx-auto h-full max-w-7xl border-x border-white/[0.06]" />
        <div className="absolute left-1/2 top-0 bottom-0 hidden w-px -translate-x-1/2 bg-white/[0.05] lg:block" />
      </div>

      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar />
      <main
        className="relative z-10 flex-1"
        data-selected-tractor={selectedTractor?.id ?? ""}
      >
        <Hero canAnimate={heroReady} />
        <TractorDialShowcase onSelectTractor={handleSelectTractor} />
        <ImplementsAboutStage />
        <ShowroomContactFooter />
        <FooterFinale />
      </main>
    </div>
  );
}
