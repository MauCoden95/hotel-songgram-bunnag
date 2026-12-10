"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CloseXIcon, PlayCircleIcon } from "./HeroIcons";

const HERO_VIDEO_PLAYBACK_RATE = 0.7;

type HeroVideoStageProps = {
  videoSrc: string;
  posterSrc: string;
  eyebrow: string;
  titleLineOne: string;
  titleLineTwo: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
};

function resumeBackgroundVideo(video: HTMLVideoElement | null) {
  if (!video) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) return;

  video.defaultPlaybackRate = HERO_VIDEO_PLAYBACK_RATE;
  video.playbackRate = HERO_VIDEO_PLAYBACK_RATE;
  video.play().catch(() => {
    // Autoplay may be blocked by browser policy; poster image remains visible.
  });
}

export function HeroVideoStage({
  videoSrc,
  posterSrc,
  eyebrow,
  titleLineOne,
  titleLineTwo,
  subtitle,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
}: HeroVideoStageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const tourButtonRef = useRef<HTMLButtonElement>(null);
  const closeTourButtonRef = useRef<HTMLButtonElement>(null);

  const [isTourOpen, setIsTourOpen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultPlaybackRate = HERO_VIDEO_PLAYBACK_RATE;
    video.playbackRate = HERO_VIDEO_PLAYBACK_RATE;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    video.play().catch(() => {
      // Autoplay may be blocked by browser policy; poster image remains visible.
    });
  }, []);

  useEffect(() => {
    if (!isTourOpen) return;

    closeTourButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsTourOpen(false);
        resumeBackgroundVideo(videoRef.current);
        tourButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isTourOpen]);

  function handleOpenTour() {
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }
    setIsTourOpen(true);
  }

  function handleCloseTour() {
    setIsTourOpen(false);
    resumeBackgroundVideo(videoRef.current);
    tourButtonRef.current?.focus();
  }

  return (
    <>
      <div className="relative flex min-h-[540px] w-full flex-col justify-center overflow-hidden bg-[#0e2238] sm:min-h-[600px] lg:min-h-[650px]">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={videoSrc}
          poster={posterSrc}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onLoadedMetadata={(event) => {
            event.currentTarget.defaultPlaybackRate = HERO_VIDEO_PLAYBACK_RATE;
            event.currentTarget.playbackRate = HERO_VIDEO_PLAYBACK_RATE;
          }}
        />

        {/* Scrim for high-contrast legible copy over bright coastal footage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#091b2e]/45 via-[#091b2e]/30 to-[#091b2e]/65"
        />

        {/* Centered Hero Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col items-center justify-center px-4 pb-16 pt-12 text-center sm:px-6 sm:pb-20 sm:pt-16 lg:px-10">
          <p className="inline-flex items-center rounded-full bg-[#efe6cf]/95 px-4 py-1.5 text-[10px] font-semibold tracking-[0.15em] text-[#222933] uppercase shadow-sm backdrop-blur-xs sm:text-[11px]">
            {eyebrow}
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-[34px] font-semibold leading-[1.12] tracking-[-0.01em] text-white drop-shadow-[0_2px_14px_rgba(8,20,36,0.5)] sm:text-5xl lg:text-[60px]">
            {titleLineOne}
            <br className="hidden sm:inline" />{" "}
            {titleLineTwo}
          </h1>

          <p className="mt-4 max-w-[590px] text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_8px_rgba(8,20,36,0.55)] sm:mt-5 sm:text-[15.5px]">
            {subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:mt-8 sm:gap-4">
            <Link
              href={primaryCtaHref}
              className="inline-flex items-center justify-center rounded-[5px] bg-[#1868a8] px-6 py-3 text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-md transition-colors hover:bg-[#13558a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7 sm:py-3.5 sm:text-[11.5px]"
            >
              {primaryCtaLabel}
            </Link>

            <button
              ref={tourButtonRef}
              type="button"
              onClick={handleOpenTour}
              className="inline-flex items-center justify-center gap-2 rounded-[5px] border border-white/75 bg-black/25 px-6 py-3 text-[11px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-xs transition-colors hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7 sm:py-3.5 sm:text-[11.5px]"
            >
              <PlayCircleIcon className="size-4 text-white" />
              <span>{secondaryCtaLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full Tour Modal */}
      {isTourOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Songgram Bunnag Hotel video tour"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06101c]/85 p-4 backdrop-blur-sm sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseTour();
            }
          }}
        >
          <div className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white sm:px-5">
              <span className="font-serif text-sm font-medium tracking-wide">
                Songgram Bunnag &bull; Koh Phi Phi Tour
              </span>
              <button
                ref={closeTourButtonRef}
                type="button"
                onClick={handleCloseTour}
                aria-label="Close video tour"
                className="inline-flex size-8 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <CloseXIcon className="size-5" />
              </button>
            </div>

            <video
              src={videoSrc}
              poster={posterSrc}
              controls
              autoPlay
              playsInline
              className="aspect-video w-full bg-black object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
