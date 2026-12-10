"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon, UserOutlineIcon } from "./HeaderIcons";
import { HEADER_NAV_ITEMS } from "./navigation";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex items-center justify-center rounded-md p-2 text-[#152c4b] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589]"
      >
        {isOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      {isOpen && (
        <div
          id="mobile-navigation-drawer"
          className="absolute inset-x-0 top-full z-40 border-b border-slate-200 bg-white px-4 pb-5 pt-3 shadow-md sm:px-6"
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-1">
              {HEADER_NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`block rounded-md px-3 py-2.5 text-xs font-medium tracking-[0.12em] transition-colors ${
                        isActive
                          ? "bg-slate-50 text-[#152c4b] border-l-2 border-[#1f5589]"
                          : "text-[#3a4a5e] hover:bg-slate-50 hover:text-[#152c4b]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-3 border-t border-slate-100 pt-3">
            <Link
              href="/account"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium tracking-[0.08em] text-[#3a4a5e] transition-colors hover:bg-slate-50 hover:text-[#152c4b]"
            >
              <UserOutlineIcon className="size-[18px]" />
              <span>GUEST ACCOUNT</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
