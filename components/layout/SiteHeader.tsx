import Image from "next/image";
import Link from "next/link";
import { HeaderNav } from "./HeaderNav";
import { UserOutlineIcon } from "./HeaderIcons";
import { LanguageSelector } from "./LanguageSelector";
import { MobileMenu } from "./MobileMenu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f5589]"
        >
          <span className="size-14 overflow-hidden rounded-full shrink-0 sm:size-16">
            <Image
              src="/images/Logo.jpeg"
              alt="Songgram Bunnag Hotel emblem"
              width={64}
              height={64}
              priority
              className="size-full scale-[1.22] object-cover mix-blend-multiply"
            />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-[13px] font-medium tracking-[0.06em] text-[#152c4b] sm:text-[14.5px] leading-tight">
              SONGGRAM BUNNAG
            </span>
            <span className="mt-0.5 text-[8px] font-medium tracking-[0.15em] text-[#4c6078] sm:text-[9px]">
              HOTEL &bull; PHI PHI, THAILAND
            </span>
          </span>
        </Link>

        <HeaderNav />

        <div className="flex items-center gap-2 sm:gap-3.5">
          <Link
            href="/account"
            aria-label="Account"
            className="hidden sm:inline-flex items-center justify-center rounded-full p-2 text-[#2c3e55] transition-colors hover:bg-slate-100/80 hover:text-[#152c4b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589]"
          >
            <UserOutlineIcon className="size-[19px]" />
          </Link>

          <LanguageSelector />

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
