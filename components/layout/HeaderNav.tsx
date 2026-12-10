"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HEADER_NAV_ITEMS } from "./navigation";

export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="hidden lg:flex items-center">
      <ul className="flex items-center gap-7 xl:gap-8">
        {HEADER_NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative inline-flex items-center py-2 text-[12px] font-medium tracking-[0.11em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f5589] ${
                  isActive
                    ? "text-[#152c4b]"
                    : "text-[#3a4a5e] hover:text-[#152c4b]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0.5 h-[1.5px] bg-[#1f5589]"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
