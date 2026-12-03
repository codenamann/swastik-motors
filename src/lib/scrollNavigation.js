import { ScrollTrigger } from "@/lib/gsap";

/**
 * Smooth-scrolls to a section anchor, landing directly on the interactive dwell
 * or materialized editorial phase inside the unified pinned Implements/About stage.
 */
export function scrollToSection(scrollTo, href) {
  if (!href || !href.startsWith("#")) return false;

  if (href === "#hero") {
    scrollTo(0);
    return true;
  }

  if (href === "#implements" || href === "#about") {
    const stageTrigger = ScrollTrigger.getById("implements-about-stage");
    if (stageTrigger) {
      const span = Math.max(0, stageTrigger.end - stageTrigger.start);
      // 14% lands inside Phase 2 dwell; 44% triggers Section 04's staggered reveal cleanly
      const targetProgress = href === "#implements" ? 0.14 : 0.44;
      scrollTo(Math.round(stageTrigger.start + span * targetProgress));
      return true;
    }
  }

  const targetEl = document.querySelector(href);
  if (targetEl) {
    scrollTo(targetEl, { offset: href === "#fleet" ? 0 : -80 });
    return true;
  }

  return false;
}

