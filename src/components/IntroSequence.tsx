import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Play, Pause, SkipForward, VolumeX } from "lucide-react";
import Logo from "./Logo";
import { useSiteMedia } from "../context/SiteMediaContext";
import type { Variant } from "../themes";

interface Props {
  onEnter: () => void;
  variant: Variant;
}

const BRAND_STAGES = ["logo", "name", "tagline"] as const;
type BrandStage = (typeof BRAND_STAGES)[number];

export default function IntroSequence({ onEnter }: Props) {
  const { slides } = useSiteMedia();
  const [phase, setPhase] = useState<"brand" | "slideshow">("brand");
  const [brandStage, setBrandStage] = useState<BrandStage>("logo");
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  // ---- brand reveal auto-advance ----
  useEffect(() => {
    if (phase !== "brand") return;
    const order: BrandStage[] = ["logo", "name", "tagline"];
    const idx = order.indexOf(brandStage);
    const durations = [2000, 2100, 2600];
    const t = window.setTimeout(() => {
      if (idx < order.length - 1) setBrandStage(order[idx + 1]);
      else setPhase("slideshow");
    }, durations[idx]);
    return () => window.clearTimeout(t);
  }, [phase, brandStage]);

  // ---- slideshow auto-advance + progress ----
  useEffect(() => {
    if (phase !== "slideshow" || paused) return;
    setProgress(0);
    const start = Date.now();
    const DURATION = 3400;
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - start;
      setProgress(Math.min(100, (elapsed / DURATION) * 100));
      if (elapsed >= DURATION) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        if (slide < slides.length - 1) {
          setSlide((s) => s + 1);
        } else {
          onEnter();
        }
      }
    }, 50);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [phase, slide, paused, onEnter, slides.length]);

  const goSlide = useCallback((i: number) => {
    setSlide(i);
    setProgress(0);
  }, []);

  const current = slides[slide] || slides[0];

  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden bg-gradient-to-br from-white via-[#E0EDFF] to-[#BFDBFE]/80 text-[#041A3B]"
      exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-36 -left-36 h-[520px] w-[520px] rounded-full bg-[#2563EB]/25 blur-[110px]" />
        <div className="absolute -bottom-36 -right-36 h-[560px] w-[560px] rounded-full bg-[#0284C7]/20 blur-[110px]" />
        <div className="absolute left-1/2 top-1/3 h-[340px] w-[340px] -translate-x-1/2 rounded-full bg-[#60A5FA]/20 blur-[90px]" />
        <div className="absolute inset-0 dot-grid opacity-60" />
        {/* rotating ring */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30">
          <div className="animate-spin-slower h-[720px] w-[720px] rounded-full border-2 border-dashed border-[#1D4ED8]/35" />
        </div>
      </div>

      {/* top bar */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.3em] text-[#1D4ED8]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#1D4ED8]" />
          WELCOME
        </div>
        <button
          onClick={onEnter}
          className="group flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white/90 px-4 py-2 text-xs font-bold tracking-widest text-[#041A3B] shadow-sm backdrop-blur-md transition hover:border-[#041A3B] hover:bg-[#041A3B] hover:text-white"
        >
          SKIP INTRO <SkipForward className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* ============ PHASE: BRAND REVEAL ============ */}
      <AnimatePresence mode="wait">
        {phase === "brand" && (
          <motion.div
            key={brandStage}
            className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
          >
            {/* STAGE: LOGO */}
            {brandStage === "logo" && (
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.4, opacity: 0, rotate: -8 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 90, damping: 14 }}
                  className="relative"
                >
                  <div className="animate-glow-pulse absolute inset-0 -z-10 scale-125 rounded-full bg-[#1D4ED8]/15 blur-3xl" />
                  <div className="rounded-[2rem] border border-[#DCE6F5] bg-white p-6 shadow-2xl shadow-[#041A3B]/10 sm:p-8">
                    <Logo size={150} variant="mark" />
                  </div>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 text-xs font-bold tracking-[0.45em] text-[#1D4ED8]"
                >
                  SEVA · ENVIRONMENT · TRANSFORMATION
                </motion.p>
              </div>
            )}

            {/* STAGE: NAME */}
            {brandStage === "name" && (
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="mb-5 rounded-2xl border border-[#DCE6F5] bg-white p-3 shadow-xl"
                >
                  <Logo size={72} variant="mark" />
                </motion.div>
                <div className="overflow-hidden">
                  <motion.h1
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display-sans text-4xl font-black tracking-[0.06em] text-[#041A3B] sm:text-6xl md:text-7xl"
                  >
                    VEENA <span className="text-[#1D4ED8]">PALIWAL</span>
                  </motion.h1>
                </div>
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="mt-4 flex items-center gap-3"
                >
                  <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#1D4ED8] sm:w-24" />
                  <p className="text-lg font-bold tracking-[0.55em] text-[#0B2E6B] sm:text-2xl">
                    FOUNDATION
                  </p>
                  <span className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#1D4ED8] sm:w-24" />
                </motion.div>
              </div>
            )}

            {/* STAGE: TAGLINE */}
            {brandStage === "tagline" && (
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mb-4 rounded-2xl border border-[#DCE6F5] bg-white p-3 shadow-lg"
                >
                  <Logo size={60} variant="mark" />
                </motion.div>
                <p className="text-sm font-extrabold tracking-[0.3em] text-[#041A3B] sm:text-base">
                  VEENA PALIWAL FOUNDATION
                </p>
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.25, duration: 0.7 }}
                  className="mt-6 rounded-2xl border border-[#DCE6F5] bg-white px-6 py-5 shadow-xl shadow-[#041A3B]/10 sm:px-12"
                >
                  <p className="text-xl font-black tracking-[0.12em] text-[#041A3B] sm:text-3xl md:text-4xl">
                    “TOGETHER FOR A{" "}
                    <span className="text-[#1D4ED8]">BETTER TOMORROW</span>”
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.35em] text-[#041A3B]/80 sm:text-xs">
                    <span>SEVA</span>
                    <span className="text-[#E8A108]">●</span>
                    <span>EMPOWERMENT</span>
                    <span className="text-[#E8A108]">●</span>
                    <span>TRANSFORMATION</span>
                  </div>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="mt-6 flex items-center gap-2 text-xs tracking-[0.25em] text-slate-400"
                >
                  <VolumeX className="h-3.5 w-3.5" /> ENTERING SHOWCASE…
                </motion.p>
              </div>
            )}

            {/* brand progress dots */}
            <div className="absolute bottom-10 flex items-center gap-2.5">
              {BRAND_STAGES.map((s) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    s === brandStage ? "w-10 bg-[#1D4ED8]" : "w-1.5 bg-[#041A3B]/15"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ PHASE: SLIDESHOW (VIBRANT BLUE-WHITE BACKDROP + NAVY CAPTION BOX) ============ */}
      <AnimatePresence>
        {phase === "slideshow" && (
          <motion.div
            key="slideshow"
            className="absolute inset-0 z-10 flex flex-col justify-between bg-transparent px-4 pb-6 pt-16 sm:px-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            {/* side-by-side white slideshow stage: pure image left, navy text box aside */}
            <div className="mx-auto grid w-full max-w-6xl flex-1 gap-4 overflow-hidden rounded-3xl border-4 border-white bg-white p-3 shadow-2xl shadow-[#1D4ED8]/25 ring-1 ring-[#93C5FD] sm:p-4 lg:grid-cols-[1.2fr_0.8fr]">
              {/* unobstructed image/video */}
              <div className="relative min-h-[240px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] lg:min-h-0">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={slide}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    {current.image ? (
                      current.mediaType === "video" ? (
                        <video
                          src={current.image}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <img
                          src={current.image}
                          alt={current.title}
                          className="animate-kenburns h-full w-full object-cover"
                        />
                      )
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#041A3B] via-[#124094] to-[#2563EB]">
                        <div className="rounded-3xl bg-white p-6 shadow-2xl">
                          <Logo size={140} variant="mark" />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* navy text box kept aside */}
              <div className="flex flex-col justify-center rounded-2xl bg-gradient-to-br from-[#041A3B] via-[#082452] to-[#0F3C8C] p-6 text-center text-white shadow-xl sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`cap-${slide}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.45 }}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-center gap-2.5">
                      <span className="rounded-full bg-white px-4 py-1 text-[11px] font-black tracking-[0.2em] text-[#041A3B]">
                        {current.accent.toUpperCase()}
                      </span>
                      <span className="text-[11px] font-bold tracking-[0.24em] text-[#7DD3FC]">
                        {current.eyebrow.toUpperCase()}
                      </span>
                    </div>
                    <h2 className="font-display-sans text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
                      {current.title}
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                      {current.subtitle}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button
                        onClick={onEnter}
                        className="group flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black tracking-wide text-[#041A3B] shadow-lg transition hover:bg-[#EFF6FF]"
                      >
                        ENTER HOME PAGE
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                      <button
                        onClick={() => setPaused((p) => !p)}
                        className="flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-xs font-bold tracking-widest text-white transition hover:bg-white/20"
                      >
                        {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                        {paused ? "RESUME" : "PAUSE"}
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* bottom controls on white */}
            <div className="mx-auto mt-4 w-full max-w-6xl">
              <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-[#DBEAFE]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#041A3B] via-[#1D4ED8] to-[#38BDF8] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {slides.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => goSlide(i)}
                      className={`group relative h-12 w-16 overflow-hidden rounded-lg border-2 transition-all sm:h-14 sm:w-24 ${
                        i === slide ? "border-[#1D4ED8] shadow-md" : "border-[#DCE6F5] opacity-70 hover:opacity-100"
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    >
                      {s.image ? (
                        s.mediaType === "video" ? (
                          <video src={s.image} muted playsInline preload="metadata" className="h-full w-full object-cover" />
                        ) : (
                          <img src={s.image} alt="" className="h-full w-full object-cover" />
                        )
                      ) : (
                        <span className="flex h-full w-full items-center justify-center bg-[#F4F8FF] text-xs font-black text-[#041A3B]">
                          0{i + 1}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
                <p className="hidden text-xs font-bold tracking-[0.3em] text-slate-500 sm:block">
                  {String(slide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")} · AUTO-ENTERING HOME
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
