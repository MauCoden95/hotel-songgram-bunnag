export type NavItem = {
  label: string;
  href: string;
};

export type LanguageCode = "EN" | "TH" | "ES" | "ZH" | "KO" | "JA";

export type LanguageOption = {
  code: LanguageCode;
  label: string;
};

export const HEADER_NAV_ITEMS: readonly NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "ACCOMMODATION", href: "/accommodation" },
  { label: "DINING", href: "/dining" },
  { label: "EXPERIENCES", href: "/experiences" },
  { label: "OFFERS", href: "/offers" },
  { label: "CONTACT", href: "/contact" },
];

export const HEADER_LANGUAGES: readonly LanguageOption[] = [
  { code: "EN", label: "English" },
  { code: "TH", label: "ไทย" },
  { code: "ES", label: "Español" },
  { code: "ZH", label: "中文" },
  { code: "KO", label: "한국어" },
  { code: "JA", label: "日本語" },
];
