import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

/**
 * Safely registers GSAP plugins on the client once.
 */
export function registerGsapPlugins() {
  if (typeof window !== "undefined" && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isRegistered = true;
  }
}

registerGsapPlugins();

export { gsap, ScrollTrigger };
export default gsap;

