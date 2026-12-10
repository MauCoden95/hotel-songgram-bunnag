"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  CloseXIcon,
  FullscreenIcon,
  PauseSolidIcon,
  PlayCircleIcon,
  PlaySolidIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from "./HeroIcons";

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

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const totalSeconds = Math.floor(seconds);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function resumeVideoAndReturnFocus(
  video: HTMLVideoElement | null,
  trigger: HTMLButtonElement | null,
  onPlay: () => void,
  onFail: () => void
) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (video && !prefersReducedMotion) {
    video.play().then(onPlay).catch(onFail);
  }
  trigger?.focus();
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
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const tourButtonRef = useRef<HTMLButtonElement>(null);
  const closeTourButtonRef = useRef<HTMLButtonElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    video
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, []);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isTourOpen) return;

    closeTourButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsTourOpen(false);
        resumeVideoAndReturnFocus(
          videoRef.current,
          tourButtonRef.current,
          () => setIsPlaying(true),
          () => setIsPlaying(false)
        );
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isTourOpen]);

  function handleTogglePlay() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  function handleToggleMute() {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  }

  function handleSeek(nextTime: number) {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  }

  async function handleToggleFullscreen() {
    const stage = stageRef.current;
    if (!stage) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (stage.requestFullscreen) {
        await stage.requestFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy; ignore gracefully.
    }
  }

  function handleOpenTour() {
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
      setIsPlaying(false);
    }
    setIsTourOpen(true);
  }

  function handleCloseTour() {
    setIsTourOpen(false);
    resumeVideoAndReturnFocus(
      videoRef.current,
      tourButtonRef.current,
      () => setIsPlaying(true),
      () => setIsPlaying(false)
    );
  }

  const progressPercent =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <>
      <div
        ref={stageRef}
        className="relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden bg-[#0e2238] sm:min-h-[600px] lg:min-h-[650px]"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={videoSrc}
          poster={posterSrc}
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onLoadedMetadata={(event) => {
            const mediaDuration = event.currentTarget.duration;
            if (Number.isFinite(mediaDuration)) {
              setDuration(mediaDuration);
            }
          }}
          onTimeUpdate={(event) => {
            setCurrentTime(event.currentTarget.currentTime);
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Scrim for high-contrast legible copy over bright coastal footage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#091b2e]/45 via-[#091b2e]/30 to-[#091b2e]/70"
        />

        {/* Centered Hero Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col items-center justify-center px-4 pb-6 pt-12 text-center sm:px-6 sm:pt-16 lg:px-10">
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

        {/* Bottom Video Preview Controls */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 pb-16 sm:px-6 sm:pb-20 lg:px-10">
          <div className="mb-3 flex items-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[10px] font-medium tracking-[0.13em] text-white/95 uppercase backdrop-blur-xs">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-white/90"
              />
              VIDEO PREVIEW
            </span>
          </div>

          {/* Interactive Scrubber */}
          <div className="relative flex h-4 items-center">
            <div className="pointer-events-none relative h-[3px] w-full rounded-full bg-white/35">
              <div
                className="h-full rounded-full bg-white/95"
                style={{ width: `${progressPercent}%` }}
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow"
                style={{ left: `${progressPercent}%` }}
              />
            </div>

            <input
              type="range"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.1}
              value={duration > 0 ? currentTime : 0}
              onChange={(event) => handleSeek(Number(event.target.value))}
              aria-label="Seek hero video preview"
              disabled={duration <= 0}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0 focus-visible:opacity-100"
            />
          </div>

          {/* Transport Row */}
          <div className="mt-1.5 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? "Pause background video" : "Play background video"}
                className="inline-flex size-8 items-center justify-center rounded-md text-white/95 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {isPlaying ? (
                  <PauseSolidIcon className="size-4" />
                ) : (
                  <PlaySolidIcon className="size-4" />
                )}
              </button>

              <span className="text-xs font-medium tabular-nums text-white/90">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? "Unmute background video" : "Mute background video"}
                className="inline-flex size-8 items-center justify-center rounded-md text-white/95 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {isMuted ? (
                  <VolumeOffIcon className="size-[18px]" />
                ) : (
                  <VolumeOnIcon className="size-[18px]" />
                )}
              </button>

              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                className="inline-flex size-8 items-center justify-center rounded-md text-white/95 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <FullscreenIcon className="size-[17px]" />
              </button>
            </div>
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
