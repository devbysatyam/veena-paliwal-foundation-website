export type Variant = "A" | "B";

export interface Theme {
  id: Variant;
  label: string;
  sublabel: string;
  description: string;
  // core surfaces
  pageBg: string;
  sectionAlt: string;
  navBg: string;
  navText: string;
  footerBg: string;
  // brand
  primary: string; // hex for inline styles
  primaryDeep: string;
  accent: string;
  accentSoft: string;
  ink: string;
  muted: string;
  // tailwind helpers
  primaryBg: string;
  primaryText: string;
  accentBg: string;
  accentText: string;
  gradientHero: string;
  gradientCta: string;
  cardBg: string;
  cardBorder: string;
  chipBg: string;
  btnPrimary: string;
  btnAccent: string;
  btnGhost: string;
  divider: string;
  displayFont: string;
  radius: string;
}

export const THEMES: Record<Variant, Theme> = {
  A: {
    id: "A",
    label: "Logo Theme",
    sublabel: "Pure White & Vibrant Blue",
    description: "Crisp white surfaces & vibrant midnight-to-royal blue",
    pageBg: "bg-white",
    sectionAlt: "bg-[#EFF6FF]",
    navBg: "bg-white/95",
    navText: "text-[#041A3B]",
    footerBg: "bg-[#041A3B]",
    primary: "#041A3B",
    primaryDeep: "#021028",
    accent: "#1D4ED8",
    accentSoft: "#DBEAFE",
    ink: "#041A3B",
    muted: "#475569",
    primaryBg: "bg-[#041A3B]",
    primaryText: "text-[#041A3B]",
    accentBg: "bg-[#1D4ED8]",
    accentText: "text-[#1D4ED8]",
    gradientHero: "from-white via-[#EFF6FF] to-[#DBEAFE]/50",
    gradientCta: "from-[#041A3B] via-[#124094] to-[#1D4ED8]",
    cardBg: "bg-white",
    cardBorder: "border-[#BFDBFE]",
    chipBg: "bg-[#DBEAFE]/70 border-[#93C5FD]",
    btnPrimary: "bg-gradient-to-r from-[#041A3B] via-[#124094] to-[#1D4ED8] text-white hover:brightness-110",
    btnAccent: "bg-white text-[#041A3B] hover:bg-[#EFF6FF]",
    btnGhost: "border-[#1D4ED8]/30 text-[#041A3B] hover:bg-[#041A3B] hover:text-white",
    divider: "from-transparent via-[#2563EB] to-transparent",
    displayFont: "font-display-sans",
    radius: "rounded-xl",
  },
  B: {
    id: "B",
    label: "Variant B",
    sublabel: "Sunrise Hope",
    description: "Modern emerald & sunrise orange · playful · rounded",
    pageBg: "bg-[#FFFDF6]",
    sectionAlt: "bg-[#F2FBF5]",
    navBg: "bg-white/80 backdrop-blur-xl",
    navText: "text-[#06382A]",
    footerBg: "bg-[#06382A]",
    primary: "#065F46",
    primaryDeep: "#06382A",
    accent: "#FF7A29",
    accentSoft: "#FFF0E3",
    ink: "#06382A",
    muted: "#4D6B5E",
    primaryBg: "bg-[#065F46]",
    primaryText: "text-[#065F46]",
    accentBg: "bg-[#FF7A29]",
    accentText: "text-[#FF7A29]",
    gradientHero: "from-[#FFF8E8] via-[#FFFDF6] to-[#E8F7EE]",
    gradientCta: "from-[#065F46] via-[#0A7A5B] to-[#06382A]",
    cardBg: "bg-white",
    cardBorder: "border-[#065F46]/10",
    chipBg: "bg-[#065F46]/5 border-[#065F46]/15",
    btnPrimary: "bg-[#065F46] text-white hover:bg-[#0A7A5B]",
    btnAccent: "bg-[#FF7A29] text-white hover:bg-[#ff8f47]",
    btnGhost: "border-[#065F46]/25 text-[#06382A] hover:bg-[#065F46] hover:text-white",
    divider: "from-transparent via-[#FF7A29] to-transparent",
    displayFont: "font-display-sans",
    radius: "rounded-[1.75rem]",
  },
};
