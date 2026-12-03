"use client";

import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageSquarePlus,
  Navigation,
  Phone,
} from "lucide-react";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { dealership } from "@/data/dealership";
import { useLanguage } from "@/context/LanguageContext";
import SocialIcon from "@/components/ui/SocialIcon";

/**
 * Section 05: Satna Dealership Command Card, Dark-Framed Embedded Google Map & Industrial Footer.
 */
export default function ShowroomContactFooter() {
  const { language, t } = useLanguage();

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const commandCardRef = useRef(null);
  const mapCardRef = useRef(null);
  const detailRowsRef = useRef([]);

  useEffect(() => {
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const detailRows = detailRowsRef.current.filter(Boolean);

      if (headerRef.current) {
        gsap.set(headerRef.current, { y: 26, opacity: 0 });
      }
      gsap.set([commandCardRef.current, mapCardRef.current], {
        y: 36,
        scale: 0.97,
        opacity: 0,
      });
      if (detailRows.length) {
        gsap.set(detailRows, { y: 18, opacity: 0 });
      }

      const sectionTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      if (headerRef.current) {
        sectionTl.to(headerRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
        });
      }

      sectionTl.to(
        [commandCardRef.current, mapCardRef.current],
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: "power3.out",
        },
        "-=0.4"
      );

      if (detailRows.length) {
        sectionTl.to(
          detailRows,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.45"
        );
      }

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="showroom"
      ref={sectionRef}
      className="relative z-10 w-full bg-transparent pt-20 pb-20 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="mb-10 border-b border-white/[0.08] pb-6 will-change-transform"
        >
          <h2
            className={`text-3xl font-extrabold tracking-tight text-white uppercase sm:text-[2.5rem] leading-none ${
              language === "hi" ? "font-hindi font-bold" : "font-heading"
            }`}
          >
            {t.showroomSection.heading}
          </h2>
        </div>

        {/* 12-Col Dealership Command Card + Embedded Map */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Dealership Command Card */}
          <div
            ref={commandCardRef}
            className="flex flex-col justify-between rounded-2xl border border-white/10 border-t-white/20 bg-[#121215]/92 p-6 backdrop-blur-xl sm:p-8 lg:col-span-5 will-change-transform"
          >
            <div>
              <h3 className="font-heading text-2xl font-extrabold tracking-tight text-white uppercase sm:text-[1.75rem] leading-tight">
                {dealership.fullName}
              </h3>

              <div className="mt-6 space-y-5 border-t border-white/[0.08] pt-6">
                {/* Address */}
                <div
                  ref={(el) => {
                    detailRowsRef.current[0] = el;
                  }}
                  className="flex items-start gap-3.5 will-change-transform"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#E31837]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p
                      className={`text-[11px] font-semibold tracking-wider text-zinc-400 uppercase ${
                        language === "hi" ? "font-hindi" : "font-sans"
                      }`}
                    >
                      {t.showroomSection.addressLabel}
                    </p>
                    <p className="mt-1 font-sans text-sm leading-relaxed text-zinc-200">
                      {dealership.location.addressLine}
                    </p>
                    <p className="mt-0.5 font-sans text-xs text-zinc-400">
                      ({dealership.location.landmark})
                    </p>
                  </div>
                </div>

                {/* Operating Hours */}
                <div
                  ref={(el) => {
                    detailRowsRef.current[1] = el;
                  }}
                  className="flex items-start gap-3.5 will-change-transform"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-mahindra-gold">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p
                      className={`text-[11px] font-semibold tracking-wider text-zinc-400 uppercase ${
                        language === "hi" ? "font-hindi" : "font-sans"
                      }`}
                    >
                      {t.showroomSection.hoursLabel}
                    </p>
                    <p className="mt-1 font-sans text-sm font-medium text-zinc-200">
                      {dealership.hours.monSat}
                    </p>
                    <p className="mt-0.5 font-sans text-xs text-zinc-400">
                      {dealership.hours.sunday}
                    </p>
                  </div>
                </div>

                {/* Direct Phone Numbers */}
                <div
                  ref={(el) => {
                    detailRowsRef.current[2] = el;
                  }}
                  className="flex items-start gap-3.5 will-change-transform"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#E31837]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p
                      className={`text-[11px] font-semibold tracking-wider text-zinc-400 uppercase ${
                        language === "hi" ? "font-hindi" : "font-sans"
                      }`}
                    >
                      {t.showroomSection.phoneLabel}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <a
                        href={dealership.contact.primaryPhoneHref}
                        className="font-sans text-sm font-semibold tracking-wide text-white transition-colors hover:text-[#E31837]"
                      >
                        {dealership.contact.primaryPhone}
                      </a>
                      <span className="text-zinc-600">•</span>
                      <a
                        href={dealership.contact.secondaryPhoneHref}
                        className="font-sans text-sm font-semibold tracking-wide text-white transition-colors hover:text-[#E31837]"
                      >
                        {dealership.contact.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons & Social Row */}
            <div
              ref={(el) => {
                detailRowsRef.current[3] = el;
              }}
              className="mt-8 border-t border-white/[0.08] pt-6 will-change-transform"
            >
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={dealership.contact.primaryPhoneHref}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#E31837] px-5 py-2.5 font-sans text-xs font-semibold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-2px_0_rgba(0,0,0,0.28),0_4px_14px_rgba(0,0,0,0.45)] transition-all duration-200 hover:bg-[#cf1431] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.34),inset_0_-2px_0_rgba(0,0,0,0.3),0_6px_16px_rgba(227,24,55,0.24)] sm:text-sm"
                >
                  <Phone className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-12" />
                  <span>{t.showroomSection.callCta}</span>
                </a>

                <a
                  href={dealership.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 font-sans text-xs font-semibold tracking-wide text-zinc-100 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] sm:text-sm"
                >
                  <Navigation className="h-3.5 w-3.5 text-mahindra-gold" />
                  <span>{t.showroomSection.directionsCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={dealership.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-xs font-medium tracking-wide text-zinc-300 transition-colors hover:border-white/25 hover:text-white sm:text-sm"
                >
                  <MessageSquarePlus className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{t.showroomSection.reviewCta}</span>
                </a>
              </div>

              {/* Circular Social Links */}
              <div className="mt-5 flex items-center gap-2.5">
                {dealership.contact.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E31837]/60 hover:bg-[#E31837]/15 hover:text-white"
                  >
                    <SocialIcon id={social.id} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Dark-Framed Embedded Google Map */}
          <div
            ref={mapCardRef}
            className="relative min-h-[380px] overflow-hidden rounded-2xl border border-white/10 border-t-white/20 bg-[#121215]/92 p-2 lg:col-span-7 lg:min-h-full will-change-transform"
          >
            <div className="relative h-full min-h-[364px] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#0B0B0D]">
              <iframe
                title="Mahindra Tractors – Swastik Motors, Pateri, Satna Location Map"
                src={dealership.location.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[364px] border-0 [filter:grayscale(35%)_invert(92%)_contrast(92%)_hue-rotate(180deg)]"
                allowFullScreen
              />

              {/* Subtle floating dark location pin card */}
              <div className="pointer-events-none absolute bottom-4 left-4 z-10 rounded-lg border border-white/15 bg-[#111114]/90 px-3.5 py-2 backdrop-blur-md shadow-xl">
                <p className="flex items-center gap-2 font-sans text-xs font-semibold text-white">
                  <span className="h-2 w-2 rounded-full bg-[#E31837]" />
                  <span>Swastik Motors • Pateri, Panna Road</span>
                </p>
                <p className="mt-0.5 font-sans text-[10.5px] text-zinc-400">
                  Satna, Madhya Pradesh 485001
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

