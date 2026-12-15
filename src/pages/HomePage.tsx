import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartPulse, Sprout, BookOpen, Scale, Coins, ArrowRight,
  ChevronRight, ChevronDown, Quote, Sparkles, X, Play,
} from "lucide-react";
import Logo from "../components/Logo";
import { Reveal, SectionHeading, Marquee } from "../components/ui";
import { THEMES, type Variant } from "../themes";
import { useSiteMedia } from "../context/SiteMediaContext";
import { FOUNDATION_PROFILE } from "../data/content";
import type { PageKey } from "../components/Navbar";
import type { NavigateOptions } from "../App";

interface Props {
  variant: Variant;
  onNavigate: (p: PageKey, options?: NavigateOptions) => void;
}

const PILLAR_ICONS = [HeartPulse, Sprout, BookOpen, Scale, Coins];

export default function HomePage({ variant, onNavigate }: Props) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const { slots, slides, programs, videos } = useSiteMedia();

  /* ---------- auto-slide hero carousel ---------- */
  const [heroSlide, setHeroSlide] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setHeroSlide((s) => (s + 1) % slides.length), 5000);
    return () => window.clearInterval(id);
  }, [slides.length]);

  /* ---------- auto-scroll Home -> About teaser ---------- */
  const [autoCount, setAutoCount] = useState(7);
  const [autoCancelled, setAutoCancelled] = useState(false);
  const scrolledRef = useRef(false);
  useEffect(() => {
    const onUserScroll = () => {
      if (window.scrollY > 120) {
        setAutoCancelled(true);
        scrolledRef.current = true;
      }
    };
    window.addEventListener("scroll", onUserScroll, { passive: true });
    return () => window.removeEventListener("scroll", onUserScroll);
  }, []);
  useEffect(() => {
    if (autoCancelled) return;
    if (autoCount <= 0) {
      document.getElementById("home-about")?.scrollIntoView({ behavior: "smooth" });
      setAutoCancelled(true);
      return;
    }
    const id = window.setTimeout(() => setAutoCount((c) => c - 1), 1000);
    return () => window.clearTimeout(id);
  }, [autoCount, autoCancelled]);

  return (
    <div className={`${t.pageBg} transition-colors duration-500`}>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#DCEBFF] to-[#BFDBFE]/80">
          {/* vibrant blue-white decorative aura & curves */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-[#2563EB]/25 blur-[110px]" />
          <div className="pointer-events-none absolute -left-24 top-36 h-80 w-80 rounded-full bg-[#0284C7]/20 blur-3xl" />
          <div className="pointer-events-none absolute left-1/3 top-1/2 h-72 w-72 rounded-full bg-white/80 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 dot-grid opacity-55" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-6 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-14">
            {/* left: emblem + name like banner */}
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center gap-6 sm:flex-row"
              >
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 80, damping: 14 }}
                  className="animate-float-slow shrink-0 rounded-3xl border border-[#BFDBFE] bg-white p-4 shadow-2xl shadow-[#1D4ED8]/15"
                >
                  <Logo size={112} variant="mark" />
                </motion.div>
                <div className="text-center">
                  <p className="text-[11px] font-black tracking-[0.4em] text-[#1D4ED8]">WELCOME TO</p>
                  <h1 className="font-display-sans mt-1 text-4xl font-black leading-[1.05] tracking-[0.04em] text-[#041A3B] sm:text-5xl">
                    VEENA PALIWAL
                  </h1>
                  <div className="mt-2 flex items-center justify-center gap-3">
                    <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#041A3B] to-[#2563EB]" />
                    <p className="text-xl font-bold tracking-[0.5em] text-[#124094] sm:text-2xl">FOUNDATION</p>
                    <span className="h-[3px] w-10 rounded-full bg-gradient-to-l from-[#041A3B] to-[#2563EB]" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mx-auto mt-6 flex w-fit flex-col items-center rounded-2xl border border-[#93C5FD] border-t-4 border-t-[#1D4ED8] bg-white px-6 py-4 text-center shadow-xl shadow-[#1D4ED8]/10"
              >
                <p className="text-lg font-black tracking-[0.14em] text-[#041A3B] sm:text-2xl">
                  “TOGETHER FOR A <span className="text-[#1D4ED8]">BETTER TOMORROW</span>”
                </p>
                <p className="mt-1.5 text-[11px] font-bold tracking-[0.32em] text-[#041A3B]/75">
                  SEVA <span className="text-[#E8A108]">●</span> EMPOWERMENT <span className="text-[#E8A108]">●</span> TRANSFORMATION
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-6 flex flex-wrap items-center justify-center gap-3"
              >
                <button
                  onClick={() => onNavigate("about")}
                  className="group flex items-center gap-2 rounded-md bg-gradient-to-r from-[#041A3B] via-[#124094] to-[#1D4ED8] px-7 py-3.5 text-sm font-black tracking-wide text-white shadow-xl shadow-[#1D4ED8]/25 transition hover:brightness-110"
                >
                  DISCOVER OUR STORY <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => onNavigate("volunteer")}
                  className="rounded-md border-2 border-[#1D4ED8]/30 bg-white px-7 py-3 text-sm font-black tracking-wide text-[#041A3B] shadow-sm transition hover:border-[#041A3B] hover:bg-[#041A3B] hover:text-white"
                >
                  VOLUNTEER WITH US
                </button>
                <button
                  onClick={() => onNavigate("contact")}
                  className="rounded-md border-2 border-[#1D4ED8]/30 bg-white px-7 py-3 text-sm font-black tracking-wide text-[#041A3B] shadow-sm transition hover:border-[#041A3B] hover:bg-[#041A3B] hover:text-white"
                >
                  CONTACT US
                </button>
              </motion.div>
            </div>

            {/* right: layered slideshow card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="relative mx-auto w-full max-w-lg lg:max-w-none"
            >
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#2563EB]/30 via-[#38BDF8]/20 to-[#041A3B]/20 blur-xl" />
              <div className="relative flex flex-col overflow-hidden rounded-[1.75rem] border-4 border-white bg-white shadow-2xl shadow-[#1D4ED8]/20">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <AnimatePresence mode="sync">
                    {slides[heroSlide].image ? (
                      slides[heroSlide].mediaType === "video" ? (
                        <motion.video
                          key={heroSlide}
                          src={slides[heroSlide].image}
                          autoPlay
                          muted
                          loop
                          playsInline
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.9 }}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ) : (
                        <motion.img
                          key={heroSlide}
                          src={slides[heroSlide].image}
                          alt={slides[heroSlide].title}
                          initial={{ opacity: 0, scale: 1.08 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.9 }}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      )
                    ) : (
                      <motion.div
                        key={`bg-a-${heroSlide}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#041A3B] via-[#124094] to-[#2563EB]"
                      >
                        <div className="rounded-3xl bg-white p-5 shadow-2xl">
                          <Logo size={110} variant="mark" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="bg-gradient-to-r from-[#041A3B] via-[#082452] to-[#0F3C8C] px-5 py-4 text-white">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`h-${heroSlide}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      <span className="inline-block rounded-full bg-white px-3 py-1 text-[10px] font-black tracking-[0.2em] text-[#041A3B] shadow">
                        {slides[heroSlide].accent.toUpperCase()}
                      </span>
                      <p className="font-display-sans mt-2 text-lg font-bold leading-snug sm:text-xl">{slides[heroSlide].title}</p>
                    </motion.div>
                  </AnimatePresence>
                  <div className="mt-3 flex items-center gap-1.5">
                    {slides.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setHeroSlide(i)}
                        className={`h-1.5 rounded-full transition-all ${
                          i === heroSlide ? "w-8 bg-white" : "w-3 bg-white/40 hover:bg-white/70"
                        }`}
                        aria-label={`Slide ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* inline auto-scroll notice (in-flow so it never blocks any card or image) */}
          <AnimatePresence>
            {!autoCancelled && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.25 }}
                className="relative z-10 mx-auto mt-6 flex max-w-7xl justify-center px-5 sm:px-8"
              >
                <div
                  className={`flex items-center gap-3 rounded-full py-2 pl-4 pr-2 text-xs font-bold shadow-lg ${
                    isA ? "bg-[#041A3B] text-white" : "bg-[#06382A] text-white"
                  }`}
                >
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-black ${isA ? "bg-[#E8A108] text-[#041A3B]" : "bg-[#FF7A29] text-white"}`}>
                    {autoCount}
                  </span>
                  <span className="whitespace-nowrap">Auto-moving to About Us…</span>
                  <button
                    onClick={() => setAutoCancelled(true)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 hover:bg-white/30"
                    aria-label="Stay here"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* pillars wave strip */}
          <div className="relative mt-6">
            <svg viewBox="0 0 1440 70" className="block w-full text-[#041A3B]" preserveAspectRatio="none" style={{ height: 44 }}>
              <path d="M0,70 L0,34 C240,64 480,66 720,40 C960,14 1200,12 1440,38 L1440,70 Z" fill="currentColor" />
              <path d="M0,34 C240,64 480,66 720,40 C960,14 1200,12 1440,38" stroke="#38BDF8" strokeWidth="4" fill="none" />
            </svg>
            <div className="bg-gradient-to-r from-[#041A3B] via-[#0F3C8C] to-[#1D4ED8] pb-8 pt-2 text-white">
              <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-6 sm:grid-cols-3 lg:grid-cols-5">
                {programs.map((p, i) => {
                  const Icon = PILLAR_ICONS[i];
                  return (
                    <button
                      key={p.id}
                      onClick={() => onNavigate("programs", { programId: p.id })}
                      className={`group flex flex-col items-center gap-2 px-3 text-center ${i !== 0 ? "lg:border-l lg:border-white/15" : ""}`}
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 transition group-hover:border-white group-hover:bg-white/20">
                        <Icon className="h-5 w-5 text-white" />
                      </span>
                      <span className="text-[12.5px] font-bold leading-tight text-white/90 group-hover:text-white">{p.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

      <Marquee
        variant={variant}
        items={["SEVA", "EMPOWERMENT", "TRANSFORMATION", "HEALTH", "EDUCATION", "ENVIRONMENT", "JUSTICE", "LIVELIHOODS"]}
      />

      {/* ================= ABOUT TEASER ================= */}
      <section id="home-about" className={`scroll-mt-28 ${isA ? "bg-white" : "bg-[#FFFDF6]"} py-16 sm:py-20`}>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          {/* images */}
          <Reveal className="relative">
            {isA ? (
              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-[#DCE4F0] shadow-2xl">
                  {slots.homeAboutMain ? (
                    <img src={slots.homeAboutMain} alt="Children walking to school" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" />
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#041A3B] via-[#124094] to-[#2563EB] p-8 text-center">
                      <div className="rounded-3xl bg-white p-5 shadow-2xl">
                        <Logo size={110} variant="mark" />
                      </div>
                      <p className="mt-4 text-xs font-black tracking-[0.28em] text-[#BAE6FD]">VEENA PALIWAL FOUNDATION</p>
                    </div>
                  )}
                </div>
                {slots.homeAboutSecondary && (
                  <div className="absolute -bottom-8 -right-3 w-52 overflow-hidden rounded-2xl border-4 border-white shadow-2xl sm:-right-6 sm:w-64">
                    <img src={slots.homeAboutSecondary} alt="Community" className="aspect-square w-full object-cover" />
                  </div>
                )}
                <div className="absolute -left-3 -top-6 rounded-2xl bg-[#041A3B] px-5 py-3.5 text-white shadow-xl sm:-left-6">
                  <p className="font-display-sans text-sm font-black tracking-[0.18em] text-white">EAST DELHI · EST. 2023</p>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#93C5FD]">SERVING WITH SEVA</p>
                </div>
              </div>
            ) : (
              <div className="relative grid grid-cols-2 gap-4">
                {slots.homeAboutMain ? (
                  <img src={slots.homeAboutMain} alt="" className="mt-8 aspect-[3/4] w-full rounded-[2rem] object-cover shadow-xl" />
                ) : (
                  <div className="mt-8 flex aspect-[3/4] w-full items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#E4F5EA] to-[#FFF8E8] p-6 shadow-xl">
                    <Logo size={90} variant="mark" />
                  </div>
                )}
                {slots.homeAboutSecondary ? (
                  <img src={slots.homeAboutSecondary} alt="" className="aspect-[3/4] w-full rounded-[2rem] object-cover shadow-xl" />
                ) : (
                  <div className="flex aspect-[3/4] w-full items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#FFF8E8] to-[#FFF0E3] p-6 shadow-xl">
                    <Sparkles className="h-10 w-10 text-[#FF7A29]/60" />
                  </div>
                )}
                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-[1.75rem] bg-white px-7 py-5 text-center shadow-2xl">
                  <Sparkles className="h-5 w-5 text-[#FF7A29]" />
                  <p className="mt-1 text-2xl font-black text-[#06382A]">Est. 2023</p>
                  <p className="text-[10px] font-black tracking-[0.25em] text-[#4D6B5E]">EAST DELHI NGO</p>
                </div>
              </div>
            )}
          </Reveal>

          {/* copy */}
          <div>
            <SectionHeading
              variant={variant}
              align="center"
              eyebrow="ABOUT US · OUR PROMISE"
              title={<>Rooted in <span className="text-[#1D4ED8]">Seva,</span> growing with love</>}
            />
            <div className="mt-6 space-y-3.5">
              {[
                ["Our Mission", "Dignified health, joyful learning and educational support services across East Delhi and NCR."],
                ["Our Vision", "Compassionate neighbourhoods where children study, youth find clear career paths, and every life is valued."],
                ["Our Way", `Founded in ${FOUNDATION_PROFILE.foundedDate} in East Delhi — consistent grassroots action, dedicated volunteers, and complete transparency.`],
              ].map(([h, p], i) => (
                <Reveal key={h} delay={i * 0.08}>
                  <div className="flex gap-4 rounded-xl border border-[#BFDBFE] bg-gradient-to-r from-[#EFF6FF] to-white p-4 shadow-sm">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#041A3B] to-[#1D4ED8] font-black text-white shadow">
                      {i + 1}
                    </span>
                    <div>
                      <p className={`text-sm font-black ${t.primaryText}`}>{h}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{p}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button onClick={() => onNavigate("about")} className={`group flex items-center gap-2 px-7 py-3.5 text-sm font-black shadow-xl transition hover:-translate-y-0.5 ${t.btnPrimary} ${isA ? "rounded-md" : "rounded-full"}`}>
                  READ FULL STORY <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button onClick={() => document.getElementById("home-work")?.scrollIntoView({ behavior: "smooth" })} className={`flex items-center gap-2 px-6 py-3 text-sm font-black ${isA ? "rounded-md" : "rounded-full"} border-2 ${t.btnGhost}`}>
                  SEE OUR WORK <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= PROGRAMS PREVIEW ================= */}
      <section id="home-work" className="scroll-mt-28 bg-gradient-to-b from-[#EFF6FF] via-[#E6F0FF]/80 to-[#EFF6FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            variant={variant}
            eyebrow="OUR WORK · FIVE PILLARS"
            title={<>Five promises we keep, <span className="text-[#1D4ED8]">every single day</span></>}
            subtitle="Each pillar is a separate, focused mission. Open Our Work to explore every program in detail."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((p, i) => {
              const Icon = PILLAR_ICONS[i];
              return (
                <Reveal key={p.id} delay={(i % 3) * 0.08}>
                  <div
                    className={`group h-full overflow-hidden border bg-white shadow-md transition-all hover:-translate-y-2 hover:shadow-2xl ${t.cardBorder} rounded-xl`}
                  >
                    <div className="relative h-48 overflow-hidden">
                      {p.image ? (
                        <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      ) : (
                        <div className="h-full w-full" style={{ background: `linear-gradient(135deg, ${p.colorA}, ${p.colorB})` }} />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#041A3B]/65 to-transparent" />
                      <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#041A3B] text-white shadow-lg">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="absolute bottom-3 left-4 rounded bg-white/95 px-3 py-1 text-[10px] font-black tracking-[0.2em] text-[#041A3B] shadow">
                        PILLAR 0{i + 1}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className={`text-lg font-black ${t.primaryText}`}>{p.title}</h3>
                      <p className="mt-1 text-[13px] font-semibold text-slate-500">{p.short}</p>
                      <p className="mt-2 text-sm italic text-slate-600">“{p.tagline}”</p>
                      {p.id === "health" ? (
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            onClick={() => onNavigate("programs", { programId: "health", healthTab: "work" })}
                            className="flex items-center gap-1 rounded-md bg-[#041A3B] px-3 py-1.5 text-[11px] font-black tracking-wide text-white transition hover:bg-[#1D4ED8]"
                          >
                            OUR WORK <ArrowRight className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => onNavigate("programs", { programId: "health", healthTab: "directory" })}
                            className="flex items-center gap-1 rounded-md border border-[#1D4ED8]/30 bg-[#EFF6FF] px-3 py-1.5 text-[11px] font-black tracking-wide text-[#041A3B] transition hover:border-[#1D4ED8] hover:bg-[#DBEAFE]"
                          >
                            CLINICS &amp; JAN AUSHADHI <ArrowRight className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => onNavigate("programs", { programId: "health", healthTab: "schemes" })}
                            className="flex items-center gap-1 rounded-md bg-[#1D4ED8] px-3 py-1.5 text-[11px] font-black tracking-wide text-white transition hover:brightness-110"
                          >
                            FREE GOVT SCHEMES
                          </button>
                        </div>
                      ) : p.id === "education" ? (
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            onClick={() => onNavigate("programs", { programId: "education", educationTab: "work" })}
                            className="flex items-center gap-1 rounded-md bg-[#041A3B] px-3 py-1.5 text-[11px] font-black tracking-wide text-white transition hover:bg-[#1D4ED8]"
                          >
                            OUR WORK <ArrowRight className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => onNavigate("programs", { programId: "education", educationTab: "streams", streamCategory: "science" })}
                            className="flex items-center gap-1 rounded-md border border-[#1D4ED8]/30 bg-[#EFF6FF] px-3 py-1.5 text-[11px] font-black tracking-wide text-[#041A3B] transition hover:border-[#1D4ED8] hover:bg-[#DBEAFE]"
                          >
                            STREAMS <ArrowRight className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => onNavigate("programs", { programId: "education", educationTab: "streams", streamCategory: "counsellor" })}
                            className="flex items-center gap-1 rounded-md bg-[#1D4ED8] px-3 py-1.5 text-[11px] font-black tracking-wide text-white transition hover:brightness-110"
                          >
                            COUNSELLOR ✨
                          </button>
                        </div>
                      ) : (
                        <button onClick={() => onNavigate("programs", { programId: p.id })} className="mt-4 flex items-center gap-1.5 text-[13px] font-black tracking-wide text-[#1D4ED8]">
                          EXPLORE PROGRAM <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
            {/* CTA card */}
            <Reveal delay={0.16}>
              <div className={`flex h-full flex-col items-start justify-center bg-gradient-to-br p-7 text-white ${t.gradientCta} ${isA ? "rounded-xl" : "rounded-[1.75rem]"}`}>
                <Quote className="h-8 w-8 opacity-60" />
                <p className={`mt-3 text-2xl font-bold leading-snug ${t.displayFont}`}>
                  “Small hands, when joined, can lift an entire community.”
                </p>
                <p className="mt-2 text-sm text-white/70">— Veena Paliwal, Co-Founder &amp; Director</p>
                <button onClick={() => onNavigate("contact")} className={`mt-6 px-6 py-3 text-sm font-black ${t.btnAccent} ${isA ? "rounded-md" : "rounded-full"}`}>
                  CONTACT US
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= UPLOADED VIDEOS ================= */}
      {videos.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              variant={variant}
              eyebrow="STORIES IN MOTION · VIDEOS"
              title={<>Watch our work <span className="text-[#1D4ED8]">in action</span></>}
              subtitle="Real field moments, camps, classrooms and community voices straight from the ground."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videos.slice(0, 6).map((v) => (
                <Reveal key={v.src}>
                  <div className={`overflow-hidden border bg-white shadow-md ${t.cardBorder} rounded-xl`}>
                    <div className="relative bg-[#041A3B]">
                      <video
                        src={v.src}
                        controls
                        playsInline
                        preload="metadata"
                        className="aspect-video w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 p-4">
                      <div>
                        <span className="inline-block rounded bg-[#041A3B] px-2.5 py-0.5 text-[10px] font-black tracking-[0.2em] text-white">
                          {v.tag.toUpperCase()}
                        </span>
                        <p className={`mt-1.5 text-sm font-black ${t.primaryText}`}>{v.title}</p>
                      </div>
                      <Play className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-8 text-center">
              <button
                onClick={() => onNavigate("gallery")}
                className={`inline-flex items-center gap-2 px-7 py-3 text-sm font-black shadow-lg ${t.btnPrimary} ${isA ? "rounded-md" : "rounded-full"}`}
              >
                OPEN FULL GALLERY <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ================= BOTTOM CTA ================= */}
      <section className={`py-14 ${isA ? "bg-white" : "bg-[#FFFDF6]"}`}>
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal delay={0.1}>
            <div className={`flex flex-col items-center justify-between gap-5 bg-gradient-to-r p-7 sm:flex-row sm:p-8 ${t.gradientCta} ${isA ? "rounded-2xl" : "rounded-[2rem]"} text-white`}>
              <div>
                <p className={`text-xl font-bold sm:text-2xl ${t.displayFont}`}>Have an idea, a need, or want to support our work in New Delhi?</p>
                <p className="mt-1 text-sm text-white/80">We welcome CSR partnerships, grants, and community collaborations — reach out to us anytime.</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <button onClick={() => document.getElementById("footer-donate")?.scrollIntoView({ behavior: "smooth" })} className={`group flex items-center gap-2 border-2 border-white/40 px-5 py-4 text-sm font-black text-white transition hover:bg-white hover:text-[#041A3B] ${isA ? "rounded-md" : "rounded-full"}`}>
                  DONATE / QR <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button onClick={() => onNavigate("volunteer")} className={`group flex items-center gap-2 border-2 border-white/40 px-6 py-4 text-sm font-black text-white transition hover:bg-white hover:text-[#041A3B] ${isA ? "rounded-md" : "rounded-full"}`}>
                  VOLUNTEER <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button onClick={() => onNavigate("contact")} className={`group flex items-center gap-2 px-8 py-4 text-sm font-black shadow-xl ${t.btnAccent} ${isA ? "rounded-md" : "rounded-full"}`}>
                  CONTACT US <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
