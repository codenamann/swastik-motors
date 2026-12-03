"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, MapPin, ShieldCheck, Star, Wrench, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const METRIC_ICONS = [Star, Wrench, MapPin];

/**
 * Interactive widescreen showroom photo frame with horizontal inner parallax,
 * click-to-upload local image preview, and quick reset button.
 */
function ShowroomPhotoFrame({
  index,
  label,
  hoverLabel,
  previewUrl,
  isHighlighted,
  onSelectFile,
  onClear,
  frameRef,
  innerParallaxRef,
}) {
  const inputRef = useRef(null);
  const frameNumber = String(index + 1).padStart(2, "0");

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      onSelectFile(index, file);
    }
    event.target.value = "";
  };

  return (
    <div
      ref={frameRef}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${label} — ${hoverLabel}`}
      className={`group relative aspect-[16/10] w-[84vw] shrink-0 cursor-pointer overflow-hidden rounded-2xl border bg-[#121215]/92 transition-colors duration-300 will-change-transform sm:w-[68vw] md:w-[54vw] lg:w-[46vw] max-w-[660px] ${
        isHighlighted
          ? "border-[#E31837]/65 shadow-[0_24px_60px_rgba(0,0,0,0.75),0_0_28px_rgba(227,24,55,0.16)]"
          : "border-white/10 border-t-white/20 hover:border-[#E31837]/50"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Horizontal parallax inner layer */}
      <div
        ref={innerParallaxRef}
        className="relative h-full w-full will-change-transform"
      >
        {previewUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt={label}
              className="h-full w-[108%] max-w-none -translate-x-[4%] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
            style={{
              background:
                "radial-gradient(circle at 50% 40%, rgba(255,255,255,0.045) 0%, transparent 65%)",
            }}
          >
            {/* Architectural drafting corner marks */}
            <span className="absolute left-5 top-5 h-4 w-4 border-l border-t border-white/15" />
            <span className="absolute right-5 top-5 h-4 w-4 border-r border-t border-white/15" />

            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors duration-300 group-hover:border-[#E31837]/50 group-hover:text-white">
              <ImagePlus className="h-5 w-5" />
            </div>
            <span className="mt-3 font-sans text-xs font-medium tracking-wide text-zinc-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {hoverLabel}
            </span>
          </div>
        )}
      </div>

      {/* Reset photo button when uploaded */}
      {previewUrl && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClear(index);
          }}
          aria-label={`Remove ${label} photo`}
          className="absolute right-4 top-4 z-20 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-black/75 text-zinc-200 backdrop-blur-md transition-colors hover:border-[#E31837] hover:bg-[#E31837] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {/* Hover action prompt when photo is loaded */}
      {previewUrl && (
        <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-md border border-white/10 bg-black/70 px-3 py-1 font-sans text-[10.5px] font-medium text-zinc-200 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
          {hoverLabel}
        </div>
      )}

      {/* Bottom Frame Caption & Index */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 border-t border-white/[0.06] bg-black/45 px-5 py-3.5 backdrop-blur-md">
        <span className="font-sans text-xs font-semibold tracking-wide text-zinc-100 sm:text-sm">
          {label}
        </span>
        <span className="rounded-md border border-white/[0.08] bg-white/[0.05] px-2.5 py-0.5 font-sans text-[11px] font-semibold tracking-widest text-zinc-300">
          {frameNumber}
        </span>
      </div>
    </div>
  );
}

const DEFAULT_SHOWROOM_PHOTOS = [
  "/images/showroom/showroom-2.jpg",
  "/images/showroom/showroom-1.jpg",
  "/images/showroom/showroom-3.jpg",
  "/images/showroom/showroom-4.jpg",
];

/**
 * Section 04 Layer: Materializes on the exact stationary 100vh stage after Section 03
 * disintegrates, then glides horizontally right-to-left across 4 interactive gallery frames.
 */
export default function AboutShowroom({
  sectionRef,
  trackRef,
  editorialItemsRef,
  frameRefs,
  innerParallaxRefs,
  progressWrapRef,
  progressBarRef,
  activeFrame = 0,
}) {
  const { language, t } = useLanguage();
  const [photos, setPhotos] = useState(DEFAULT_SHOWROOM_PHOTOS);
  const activeUrlsRef = useRef([null, null, null, null]);

  const handleSelectFile = (index, file) => {
    const objectUrl = URL.createObjectURL(file);
    const prevUrl = activeUrlsRef.current[index];
    if (prevUrl) {
      URL.revokeObjectURL(prevUrl);
    }
    activeUrlsRef.current[index] = objectUrl;
    setPhotos((prev) => {
      const next = [...prev];
      next[index] = objectUrl;
      return next;
    });
  };

  const handleClearPhoto = (index) => {
    const prevUrl = activeUrlsRef.current[index];
    if (prevUrl) {
      URL.revokeObjectURL(prevUrl);
      activeUrlsRef.current[index] = null;
    }
    setPhotos((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
  };

  useEffect(() => {
    const urlsRef = activeUrlsRef;
    return () => {
      urlsRef.current.forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="pointer-events-none absolute inset-0 z-30 flex items-center overflow-hidden bg-[#09090B]"
    >
      {/* Horizontal Scrolling Track (Right-to-Left) */}
      <div
        ref={trackRef}
        className="flex w-max shrink-0 flex-nowrap items-center gap-8 pl-4 pr-6 pt-14 pb-10 will-change-transform sm:gap-10 sm:pl-6 sm:pr-8 lg:gap-12 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {/* Panel 0: Opening Editorial Block (left column alongside Frame 01 on desktop) */}
        <div className="w-[88vw] shrink-0 sm:w-[500px] lg:w-[540px] xl:w-[570px]">
          <div
            ref={(el) => {
              if (editorialItemsRef) editorialItemsRef.current[0] = el;
            }}
          >
            <h2
              className={`text-3xl font-extrabold tracking-tight text-white uppercase sm:text-[2.5rem] leading-none ${
                language === "hi" ? "font-hindi font-bold" : "font-heading"
              }`}
            >
              {t.aboutSection.heading}
            </h2>
            <p
              className={`mt-2.5 text-xs font-semibold tracking-[0.16em] text-[#E31837] uppercase sm:text-sm ${
                language === "hi" ? "font-hindi tracking-normal" : "font-sans"
              }`}
            >
              {t.aboutSection.subtitle}
            </p>
          </div>

          <div
            ref={(el) => {
              if (editorialItemsRef) editorialItemsRef.current[1] = el;
            }}
            className={`mt-5 space-y-3.5 text-sm leading-relaxed text-zinc-400 sm:text-[15px] ${
              language === "hi" ? "font-hindi" : "font-sans"
            }`}
          >
            <p>{t.aboutSection.storyP1}</p>
            <p>{t.aboutSection.storyP2}</p>
          </div>

          {/* 3 Clean Metric Cards */}
          <div
            ref={(el) => {
              if (editorialItemsRef) editorialItemsRef.current[2] = el;
            }}
            className="mt-6 grid grid-cols-1 gap-3 sm:mt-7 sm:grid-cols-3"
          >
            {t.aboutSection.metrics.map((metric, idx) => {
              const Icon = METRIC_ICONS[idx] ?? ShieldCheck;
              return (
                <div
                  key={metric.title}
                  className="rounded-xl border border-white/10 border-t-white/20 bg-[#121215]/92 p-3.5 backdrop-blur-md sm:p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-lg font-extrabold tracking-tight text-white uppercase ${
                        language === "hi" ? "font-hindi" : "font-heading"
                      }`}
                    >
                      {metric.value}
                    </span>
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        idx === 0
                          ? "fill-mahindra-gold text-mahindra-gold"
                          : "text-[#E31837]"
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-1.5 text-xs font-semibold text-zinc-200 ${
                      language === "hi" ? "font-hindi" : "font-sans"
                    }`}
                  >
                    {metric.title}
                  </p>
                  <p
                    className={`mt-0.5 text-[11px] text-zinc-400 ${
                      language === "hi" ? "font-hindi" : "font-sans"
                    }`}
                  >
                    {metric.sub}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Panels 1–4: Sequential Widescreen Showroom Gallery Frames */}
        {t.aboutSection.galleryFrames.map((frameLabel, idx) => (
          <ShowroomPhotoFrame
            key={idx}
            index={idx}
            label={frameLabel}
            hoverLabel={t.aboutSection.hoverUpload}
            previewUrl={photos[idx]}
            isHighlighted={idx === activeFrame}
            onSelectFile={handleSelectFile}
            onClear={handleClearPhoto}
            frameRef={(el) => {
              if (frameRefs) frameRefs.current[idx] = el;
            }}
            innerParallaxRef={(el) => {
              if (innerParallaxRefs) innerParallaxRefs.current[idx] = el;
            }}
          />
        ))}
      </div>

      {/* Bottom Horizontal Progress Bar & Step Counter (01 — 04) */}
      <div
        ref={progressWrapRef}
        className="pointer-events-none absolute inset-x-0 bottom-6 z-30 will-change-transform"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="font-heading text-lg font-extrabold tracking-wider text-white sm:text-xl">
              <span className="text-[#E31837]">
                {String(activeFrame + 1).padStart(2, "0")}
              </span>
              <span className="mx-1.5 text-zinc-600">—</span>
              <span className="text-zinc-400">04</span>
            </span>
            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />
            <span className="hidden font-sans text-xs font-medium tracking-wide text-zinc-400 sm:inline-block">
              {t.aboutSection.galleryFrames[activeFrame]}
            </span>
          </div>

          <div className="h-[3px] flex-1 max-w-xs overflow-hidden rounded-full bg-white/10">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-[#E31837]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
