import type { LanguageCode } from "./navigation";

export function UserOutlineIcon({ className = "size-[19px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

export function MenuIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 6l12 12" />
      <path d="M18 6l-12 12" />
    </svg>
  );
}

export function LanguageFlag({
  code,
  className = "h-[14px] w-[21px]",
}: {
  code: LanguageCode;
  className?: string;
}) {
  if (code === "TH") {
    return (
      <svg
        viewBox="0 0 24 16"
        className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`}
        aria-hidden="true"
      >
        <rect width="24" height="16" fill="#A51931" />
        <rect y="2.67" width="24" height="10.67" fill="#F4F5F8" />
        <rect y="5.33" width="24" height="5.33" fill="#2D2A4A" />
      </svg>
    );
  }

  if (code === "ES") {
    return (
      <svg
        viewBox="0 0 24 16"
        className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`}
        aria-hidden="true"
      >
        <rect width="24" height="16" fill="#AA151B" />
        <rect y="4" width="24" height="8" fill="#F1BF00" />
      </svg>
    );
  }

  if (code === "ZH") {
    return (
      <svg
        viewBox="0 0 24 16"
        className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`}
        aria-hidden="true"
      >
        <rect width="24" height="16" fill="#DE2910" />
        <polygon
          points="4.2,2.1 4.75,3.8 6.5,3.8 5.1,4.85 5.65,6.55 4.2,5.5 2.75,6.55 3.3,4.85 1.9,3.8 3.65,3.8"
          fill="#FFDE00"
        />
        <circle cx="8" cy="2.2" r="0.6" fill="#FFDE00" />
        <circle cx="9.2" cy="3.6" r="0.6" fill="#FFDE00" />
        <circle cx="9.2" cy="5.4" r="0.6" fill="#FFDE00" />
        <circle cx="8" cy="6.8" r="0.6" fill="#FFDE00" />
      </svg>
    );
  }

  if (code === "KO") {
    return (
      <svg
        viewBox="0 0 24 16"
        className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`}
        aria-hidden="true"
      >
        <rect width="24" height="16" fill="#FFFFFF" />
        <g stroke="#111827" strokeWidth="0.9" strokeLinecap="butt">
          <path d="M4.2 4.3 6.2 2.3M4.9 5 6.9 3M5.6 5.7 7.6 3.7" />
          <path d="M16.4 3.7 18.4 5.7M17.1 3 19.1 5M17.8 2.3 19.8 4.3" />
          <path d="M4.2 11.7 6.2 13.7M4.9 11 6.9 13M5.6 10.3 7.6 12.3" />
          <path d="M16.4 12.3 18.4 10.3M17.1 13 19.1 11M17.8 13.7 19.8 11.7" />
        </g>
        <circle cx="12" cy="8" r="3.6" fill="#CD2E3A" />
        <path d="M8.4 8a3.6 3.6 0 0 0 7.2 0 1.8 1.8 0 0 1-3.6 0 1.8 1.8 0 0 0-3.6 0Z" fill="#0047A0" />
      </svg>
    );
  }

  if (code === "JA") {
    return (
      <svg
        viewBox="0 0 24 16"
        className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`}
        aria-hidden="true"
      >
        <rect width="24" height="16" fill="#FFFFFF" />
        <circle cx="12" cy="8" r="4.2" fill="#BC002D" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 60 40"
      className={`${className} shrink-0 rounded-[2px] ring-1 ring-black/10`}
      aria-hidden="true"
    >
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#FFFFFF" strokeWidth="8" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="4.4" />
      <path d="M30 0V40M0 20H60" stroke="#FFFFFF" strokeWidth="12" />
      <path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="7.2" />
    </svg>
  );
}
