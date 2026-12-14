import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartPulse, Sprout, BookOpen, Scale, Coins, CheckCircle2,
  ChevronRight, ChevronDown, ArrowRight, Camera, Compass,
  Building2, ShieldCheck,
} from "lucide-react";
import { Reveal, SectionHeading, PageHero } from "../components/ui";
import EducationSection, { type EducationTab, type StreamCategoryId } from "../components/EducationSection";
import HealthSection, { type HealthTab } from "../components/HealthSection";
import { THEMES, type Variant } from "../themes";
import { useSiteMedia } from "../context/SiteMediaContext";
import type { PageKey } from "../components/Navbar";
import type { NavigateOptions } from "../App";

const ICONS = [HeartPulse, Sprout, BookOpen, Scale, Coins];

interface ProgramsPageProps {
  variant: Variant;
  onNavigate: (p: PageKey, options?: NavigateOptions) => void;
  targetProgramId?: string;
  targetEducationTab?: EducationTab;
  targetStreamCategory?: StreamCategoryId;
  targetHealthTab?: HealthTab;
  targetNonce?: number;
  onActiveProgramChange?: (id: string) => void;
}

export default function ProgramsPage({
  variant,
  onNavigate,
  targetProgramId,
  targetEducationTab,
  targetStreamCategory,
  targetHealthTab,
  targetNonce,
  onActiveProgramChange,
}: ProgramsPageProps) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const { slots, programs, gallery } = useSiteMedia();
  const [active, setActive] = useState(() => {
    if (targetProgramId) {
      const idx = programs.findIndex((p) => p.id === targetProgramId);
      if (idx >= 0) return idx;
    }
    return 0;
  });
  const [eduTab, setEduTab] = useState<EducationTab>(targetEducationTab || "work");
  const [healthTab, setHealthTab] = useState<HealthTab>(targetHealthTab || "work");
  const [expanded, setExpanded] = useState<string | null>(programs[0].id);

  useEffect(() => {
    if (targetProgramId) {
      const idx = programs.findIndex((p) => p.id === targetProgramId);
      if (idx >= 0) {
        setActive(idx);
        setExpanded(programs[idx].id);
      }
    }
    if (targetEducationTab) {
      setEduTab(targetEducationTab);
    }
    if (targetHealthTab) {
      setHealthTab(targetHealthTab);
    }
  }, [targetProgramId, targetEducationTab, targetStreamCategory, targetHealthTab, targetNonce, programs]);

  const current = programs[active] || programs[0];

  const selectProgramIndex = (idx: number) => {
    setActive(idx);
    const id = programs[idx]?.id;
    if (id) onActiveProgramChange?.(id);
  };

  return (
    <div className={`${t.pageBg} transition-colors duration-500`}>
      <PageHero
        variant={variant}
        eyebrow="OUR WORK · FIVE PILLARS"
        title={isA ? <>Five missions, <em className="text-[#93C5FD]">one family</em></> : <>Five missions, one big family 🏠</>}
        subtitle="Health, Environment, Education, Legal Aid and Livelihoods — each pillar runs as its own dedicated program with teams, camps and measurable outcomes."
        image={slots.programsHero}
      />

      {/* tab selector */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="-mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {programs.map((p, i) => {
              const Icon = ICONS[i];
              const isActive = i === active;
              return (
                <button
                  key={p.id}
                  onClick={() => selectProgramIndex(i)}
                  className={`flex items-center gap-2.5 border-2 px-3.5 py-3 text-left transition-all ${
                    isA ? "rounded-xl" : "rounded-full"
                  } ${
                    isActive
                      ? isA
                        ? "border-[#041A3B] bg-[#041A3B] text-white shadow-xl"
                        : "border-[#065F46] bg-[#065F46] text-white shadow-xl"
                      : `border-transparent bg-white text-slate-700 shadow-md hover:-translate-y-0.5 ${t.cardBorder}`
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center text-white ${isA ? "rounded-lg" : "rounded-full"}`}
                    style={{ background: isActive ? (isA ? "#1D4ED8" : "#FF7A29") : p.colorA }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-black leading-snug">{p.title}</span>
                    <span className={`mt-0.5 block text-[10.5px] ${isActive ? "text-white/70" : "text-slate-400"}`}>Pillar 0{i + 1}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* active program showcase */}
        <div className="py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
            >
              {current.id === "health" ? (
                <HealthSection
                  variant={variant}
                  program={current}
                  galleryItems={gallery}
                  onNavigate={onNavigate}
                  activeTab={healthTab}
                  onTabChange={setHealthTab}
                />
              ) : current.id === "education" ? (
                <EducationSection
                  variant={variant}
                  program={current}
                  galleryItems={gallery}
                  onNavigate={onNavigate}
                  activeTab={eduTab}
                  onTabChange={setEduTab}
                  initialCategory={targetStreamCategory}
                  categoryNonce={targetNonce}
                />
              ) : (
                <div className={`overflow-hidden border bg-white shadow-2xl ${t.cardBorder} ${isA ? "rounded-2xl" : "rounded-[2.5rem]"}`}>
                  <div className="grid lg:grid-cols-2">
                    {/* image / video side */}
                    <div
                      className="relative min-h-[300px] lg:min-h-[460px]"
                      style={
                        current.image || current.videos.length > 0
                          ? undefined
                          : { background: `linear-gradient(135deg, ${current.colorA}, ${current.colorB})` }
                      }
                    >
                      {current.image ? (
                        <img src={current.image} alt={current.title} className="absolute inset-0 h-full w-full object-cover" />
                      ) : current.videos.length > 0 ? (
                        <video
                          src={current.videos[0]}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                        <span className={`inline-block px-3 py-1 text-[10px] font-black tracking-[0.25em] ${isA ? "rounded bg-white text-[#041A3B] shadow" : "rounded-full bg-[#FF7A29]"}`}>
                          PILLAR 0{active + 1}
                        </span>
                        <h3 className={`mt-2 text-2xl font-bold sm:text-3xl ${t.displayFont}`}>{current.title}</h3>
                        <p className="mt-1 text-sm italic text-white/80">“{current.tagline}”</p>
                        {/* thumbnails */}
                        {current.gallery.filter(Boolean).length > 0 && (
                          <div className="mt-3 flex gap-2">
                            {current.gallery.filter(Boolean).map((g, gi) => (
                              <img key={gi} src={g} alt="" className={`h-12 w-20 object-cover ${isA ? "rounded-md" : "rounded-xl"} ring-2 ${gi === 0 ? (isA ? "ring-[#1D4ED8]" : "ring-[#FF7A29]") : "ring-white/40"}`} />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    {/* content side */}
                    <div className="p-6 sm:p-9">
                      <p className={`text-[11px] font-black tracking-[0.3em] ${isA ? "text-[#1D4ED8]" : "text-[#FF7A29]"}`}>{current.short.toUpperCase()}</p>
                      <div className="mt-4 space-y-3">
                        {current.points.map((pt, i) => (
                          <motion.div
                            key={pt}
                            initial={{ opacity: 0, x: 18 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.07 }}
                            className={`flex items-start gap-3 border p-3.5 ${isA ? "rounded-lg border-[#DCE4F0] bg-[#F4F8FF]" : "rounded-2xl border-[#065F46]/10 bg-[#F7FCF9]"}`}
                          >
                            <CheckCircle2 className={`h-5 w-5 shrink-0 ${isA ? "text-[#041A3B]" : "text-[#065F46]"}`} />
                            <p className="text-sm leading-relaxed text-slate-700">{pt}</p>
                          </motion.div>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <button onClick={() => onNavigate("contact")} className={`group flex items-center gap-2 px-6 py-3 text-sm font-black shadow-lg ${t.btnPrimary} ${isA ? "rounded-md" : "rounded-full"}`}>
                          ASK ABOUT THIS PROGRAM <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                        <button onClick={() => onNavigate("gallery")} className={`flex items-center gap-2 border-2 px-6 py-2.5 text-sm font-black ${isA ? "rounded-md" : "rounded-full"} ${t.btnGhost}`}>
                          <Camera className="h-4 w-4" /> VIEW PHOTOS
                        </button>
                      </div>
                      {current.videos.length > 0 && (
                        <div className="mt-6 space-y-3">
                          <p className={`text-[11px] font-black tracking-[0.25em] ${isA ? "text-[#1D4ED8]" : "text-[#FF7A29]"}`}>
                            PROGRAM VIDEOS
                          </p>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {current.videos.map((vid) => (
                              <video
                                key={vid}
                                src={vid}
                                controls
                                playsInline
                                preload="metadata"
                                className={`aspect-video w-full bg-black object-cover shadow-md ${isA ? "rounded-lg" : "rounded-2xl"}`}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* all programs accordion */}
      <section className={`py-14 ${isA ? "bg-white border-t border-[#DCE4F0]" : "bg-[#F2FBF5]"}`}>
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionHeading
            variant={variant}
            eyebrow="QUICK OVERVIEW"
            title={isA ? <>All programs <em className="text-[#1D4ED8]">at a glance</em></> : <>All programs at a glance 📋</>}
          />
          <div className="mt-8 space-y-3.5">
            {programs.map((p, i) => {
              const Icon = ICONS[i];
              const open = expanded === p.id;
              return (
                <Reveal key={p.id}>
                  <div className={`overflow-hidden border bg-white shadow-md transition-all ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-3xl"} ${open ? "shadow-xl" : ""}`}>
                    <button
                      onClick={() => setExpanded(open ? null : p.id)}
                      className="flex w-full items-center gap-4 p-4 text-left sm:p-5"
                    >
                      <span className={`flex h-12 w-12 shrink-0 items-center justify-center text-white ${isA ? "rounded-lg" : "rounded-2xl"}`} style={{ background: p.colorA }}>
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="flex-1">
                        <span className={`block text-[15px] font-black sm:text-base ${t.primaryText}`}>{p.title}</span>
                        <span className="block text-xs text-slate-500 sm:text-[13px]">{p.short}</span>
                      </span>
                      <span className={`flex h-9 w-9 items-center justify-center transition-transform ${isA ? "rounded-full bg-[#041A3B]/5" : "rounded-full bg-[#065F46]/10"} ${open ? "rotate-180" : ""}`}>
                        <ChevronDown className="h-5 w-5" />
                      </span>
                    </button>
                    <AnimatePresence>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35 }}
                        >
                          <div className={`grid gap-5 border-t p-5 sm:p-6 ${p.image ? "md:grid-cols-[1fr_220px]" : ""} ${t.cardBorder}`}>
                            <div>
                              <p className="text-sm italic text-slate-600">“{p.tagline}”</p>
                              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                                {p.points.map((pt) => (
                                  <li key={pt} className="flex items-start gap-2 text-[13px] leading-relaxed text-slate-600">
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" /> {pt}
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-4 flex flex-wrap items-center gap-4">
                                <button onClick={() => { selectProgramIndex(i); if (p.id === "education") setEduTab("work"); if (p.id === "health") setHealthTab("work"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`flex items-center gap-1.5 text-[13px] font-black ${isA ? "text-[#1D4ED8]" : "text-[#FF7A29]"}`}>
                                  OPEN FULL SHOWCASE <ChevronRight className="h-4 w-4" />
                                </button>
                                {p.id === "health" && (
                                  <>
                                    <button onClick={() => { selectProgramIndex(i); setHealthTab("directory"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`flex items-center gap-1.5 text-[13px] font-black ${t.primaryText}`}>
                                      <Building2 className="h-4 w-4 text-[#1D4ED8]" /> CLINICS &amp; JAN AUSHADHI <ChevronRight className="h-4 w-4" />
                                    </button>
                                    <button onClick={() => { selectProgramIndex(i); setHealthTab("schemes"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`flex items-center gap-1.5 text-[13px] font-black ${t.primaryText}`}>
                                      <ShieldCheck className="h-4 w-4 text-[#1D4ED8]" /> FREE GOVT SCHEMES <ChevronRight className="h-4 w-4" />
                                    </button>
                                  </>
                                )}
                                {p.id === "education" && (
                                  <button onClick={() => { selectProgramIndex(i); setEduTab("streams"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`flex items-center gap-1.5 text-[13px] font-black ${t.primaryText}`}>
                                    <Compass className="h-4 w-4 text-[#1D4ED8]" /> STREAMS, CAREERS &amp; COUNSELLOR <ChevronRight className="h-4 w-4" />
                                  </button>
                                )}
                              </div>
                            </div>
                            {p.image && (
                              <img src={p.image} alt={p.title} className={`h-40 w-full object-cover md:h-full ${isA ? "rounded-lg" : "rounded-2xl"}`} />
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <div className={`mt-10 bg-gradient-to-r p-7 text-center text-white sm:p-9 ${t.gradientCta} ${isA ? "rounded-2xl" : "rounded-[2rem]"}`}>
              <p className={`text-xl font-bold sm:text-2xl ${t.displayFont}`}>Want to collaborate or support a program in New Delhi?</p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-white/80">Tell us your idea — workshop, plantation drive, learning support, or funding &amp; CSR partnership. One message is enough.</p>
              <button onClick={() => onNavigate("contact")} className={`mt-5 px-8 py-3.5 text-sm font-black ${t.btnAccent} ${isA ? "rounded-md" : "rounded-full"}`}>
                CONTACT US TODAY
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
