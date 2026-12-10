import { BookingSearchBar } from "./BookingSearchBar";
import { ArrowDownIcon } from "./HeroIcons";
import { HeroVideoStage } from "./HeroVideoStage";

export function HeroSection() {
  return (
    <section
      aria-label="Songgram Bunnag Hotel hero"
      className="relative bg-white pb-8 sm:pb-10"
    >
      <HeroVideoStage
        videoSrc="/videos/Hero.mp4"
        posterSrc="/images/Banner.jpeg"
        eyebrow="WELCOME TO KOH PHI PHI, THAILAND"
        titleLineOne="Where Andaman Waves"
        titleLineTwo="Meet Untamed Paradise"
        subtitle="Discover an exclusive beachfront sanctuary on Koh Phi Phi. Luxury oceanfront villas, crystal waters, and timeless Thai hospitality."
        primaryCtaLabel="EXPLORE OUR VILLAS"
        primaryCtaHref="/accommodation"
        secondaryCtaLabel="WATCH THE TOUR"
      />

      <BookingSearchBar />

      <div className="mt-7 flex justify-center px-4 sm:mt-8">
        <a
          href="#sanctuary"
          className="inline-flex items-center gap-2 rounded-md px-2 py-1 text-xs font-medium tracking-[0.02em] text-[#4c6078] transition-colors hover:text-[#152c4b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589]"
        >
          <span>Scroll to explore our sanctuary</span>
          <ArrowDownIcon className="size-3.5" />
        </a>
      </div>
    </section>
  );
}
