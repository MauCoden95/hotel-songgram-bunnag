"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon, LanguageFlag } from "./HeaderIcons";
import { HEADER_LANGUAGES, type LanguageCode } from "./navigation";

export function LanguageSelector() {
  const [selectedCode, setSelectedCode] = useState<LanguageCode>("EN");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`Select language (current: ${selectedCode})`}
        className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-[12px] font-medium tracking-[0.06em] text-[#152c4b] transition-colors hover:bg-slate-100/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5589]"
      >
        <LanguageFlag code={selectedCode} />
        <span>{selectedCode}</span>
        <ChevronDownIcon
          className={`size-3.5 text-[#5b6d82] transition-transform duration-150 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label="Language options"
          className="absolute right-0 mt-2 w-36 rounded-lg border border-slate-200 bg-white py-1 shadow-lg ring-1 ring-black/5"
        >
          {HEADER_LANGUAGES.map((lang) => {
            const isSelected = lang.code === selectedCode;

            return (
              <li key={lang.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCode(lang.code);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs transition-colors hover:bg-slate-50 ${
                    isSelected
                      ? "font-semibold text-[#152c4b] bg-slate-50/70"
                      : "font-medium text-[#3a4a5e]"
                  }`}
                >
                  <LanguageFlag code={lang.code} />
                  <span>{lang.code}</span>
                  <span className="ml-auto text-[11px] font-normal text-slate-400">
                    {lang.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
