import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { THEMES, type Variant } from "../themes";

/* ---------- Reveal on scroll ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Section heading that adapts to variant ---------- */
export function SectionHeading({
  variant,
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  variant: Variant;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignCls}`}>
      <Reveal>
        <span
          className={`inline-flex items-center gap-2 border px-4 py-1.5 text-[11px] font-black tracking-[0.28em] ${
            isA ? "rounded-full" : "rounded-full"
          } ${
            light
              ? "border-white/25 bg-white/10 text-white"
              : `${t.chipBg} ${t.primaryText}`
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${isA ? "bg-[#1D4ED8]" : "bg-[#FF7A29]"}`} />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`${t.displayFont} mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl md:text-[2.75rem] ${
            light ? "text-white" : t.primaryText
          } ${isA ? "" : "font-extrabold tracking-tight"}`}
        >
          {title}
        </h2>
      </Reveal>
      {isA ? (
        <Reveal delay={0.14}>
          <div className="mt-4 flex items-center gap-2">
            <span className="h-[2px] w-12 rounded-full bg-gradient-to-r from-transparent to-[#1D4ED8]" />
            <span className="h-2 w-2 rotate-45 bg-[#1D4ED8]" />
            <span className="h-[2px] w-12 rounded-full bg-gradient-to-l from-transparent to-[#1D4ED8]" />
          </div>
        </Reveal>
      ) : (
        <Reveal delay={0.14}>
          <div className="mt-4 flex items-center gap-1.5">
            <span className="h-2 w-10 rounded-full bg-[#FF7A29]" />
            <span className="h-2 w-2 rounded-full bg-[#FFC93C]" />
            <span className="h-2 w-6 rounded-full bg-[#065F46]" />
          </div>
        </Reveal>
      )}
      {subtitle && (
        <Reveal delay={0.18}>
          <p className={`mt-4 max-w-2xl text-[15px] leading-relaxed ${light ? "text-white/70" : "text-slate-600"}`}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Animated counter ---------- */
export function CountUp({
  value,
  suffix = "",
  duration = 1600,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* ---------- Page hero banner (separate for each inner page) ---------- */
export function PageHero({
  variant,
  eyebrow,
  title,
  subtitle,
  image,
}: {
  variant: Variant;
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  image: string;
}) {
  const isA = variant === "A";

  if (isA) {
    return (
      <div className="relative overflow-hidden bg-gradient-to-br from-[#041A3B] via-[#124094] to-[#1D4ED8] text-white">
        {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />}
        <div className="absolute inset-0 bg-gradient-to-r from-[#041A3B]/90 via-[#0F3C8C]/75 to-[#1D4ED8]/65" />
        <div className="absolute inset-0 dot-grid-light opacity-35" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-5 py-16 text-center sm:px-8 sm:py-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] font-black tracking-[0.35em] text-[#BAE6FD]"
          >
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display-sans mt-3 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl"
          >
            {title}
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mx-auto mt-5 h-[3px] w-28 rounded-full bg-[#38BDF8]"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/80"
          >
            {subtitle}
          </motion.p>
        </div>
        <svg viewBox="0 0 1440 46" className="relative block w-full text-white" preserveAspectRatio="none" style={{ height: 34 }}>
          <path d="M0,46 L0,22 C240,46 480,46 720,24 C960,2 1200,6 1440,26 L1440,46 Z" fill="currentColor" />
        </svg>
      </div>
    );
  }

  // Variant B — playful rounded hero
  return (
    <div className="bg-[#FFFDF6] px-3 pt-5 sm:px-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#06382A] text-white shadow-xl">
        {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06382A] via-[#06382A]/70 to-transparent" />
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#FF7A29]/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-[#FFC93C]/20 blur-3xl" />
        <div className="relative px-6 py-14 sm:px-12 sm:py-16">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF7A29] px-4 py-1.5 text-[11px] font-black tracking-[0.25em]"
          >
            {eyebrow}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display-sans mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75"
          >
            {subtitle}
          </motion.p>
          <div className="mt-5 flex gap-1.5">
            <span className="h-2 w-12 rounded-full bg-[#FF7A29]" />
            <span className="h-2 w-2 rounded-full bg-[#FFC93C]" />
            <span className="h-2 w-7 rounded-full bg-white/40" />
          </div>
        </div>
      </div>
      <div className="h-8" />
    </div>
  );
}

/* ---------- Marquee strip ---------- */
export function Marquee({ variant, items }: { variant: Variant; items: string[] }) {
  const isA = variant === "A";
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden py-3.5 ${isA ? "bg-gradient-to-r from-[#041A3B] via-[#124094] to-[#041A3B]" : "bg-[#06382A]"}`}>
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap pr-8">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 text-[13px] font-black tracking-[0.25em] text-white">
            {item}
            <span className={`h-2 w-2 rotate-45 ${isA ? "bg-[#38BDF8]" : "bg-[#FF7A29]"}`} />
          </span>
        ))}
      </div>
    </div>
  );
}
