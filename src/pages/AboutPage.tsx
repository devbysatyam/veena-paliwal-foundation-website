import { motion } from "framer-motion";
import {
  HeartHandshake, Eye, Target, HandHeart, Leaf, GraduationCap,
  Scale, Banknote, Stethoscope, ChevronRight, BadgeCheck, Calendar, MapPin, Users,
} from "lucide-react";
import Logo from "../components/Logo";
import { Reveal, SectionHeading, PageHero } from "../components/ui";
import { THEMES, type Variant } from "../themes";
import { FOUNDATION_PROFILE, TIMELINE } from "../data/content";
import { useSiteMedia } from "../context/SiteMediaContext";
import type { PageKey } from "../components/Navbar";
import type { NavigateOptions } from "../App";

const VALUES = [
  { icon: HandHeart, title: "Seva First", text: "Service before self — every program begins by listening to the community." },
  { icon: BadgeCheck, title: "Trust & Transparency", text: "Every initiative documented and shared openly with our community and supporters." },
  { icon: HeartHandshake, title: "Dignity for All", text: "We walk beside people with respect — communities lead and grow together." },
  { icon: Leaf, title: "Sustainability", text: "Plant trees, nurture skills and foster care that creates lasting impact." },
];

const PILLARS = [
  { id: "health", icon: Stethoscope, title: "Health & Wellness", text: "First aid & wellness camps" },
  { id: "environment", icon: Leaf, title: "Environment", text: "Plantation & clean Delhi NCR" },
  { id: "education", icon: GraduationCap, title: "Education & Skills", text: "Centres, streams & careers" },
  { id: "legal", icon: Scale, title: "Legal Aid", text: "Rights & entitlements" },
  { id: "livelihood", icon: Banknote, title: "Livelihoods", text: "Skills & community care" },
];

export default function AboutPage({ variant, onNavigate }: { variant: Variant; onNavigate: (p: PageKey, options?: NavigateOptions) => void }) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const { slots } = useSiteMedia();

  return (
    <div className={`${t.pageBg} transition-colors duration-500`}>
      <PageHero
        variant={variant}
        eyebrow="ABOUT US · OUR STORY"
        title={<>The story behind <span className="text-[#93C5FD]">the smile</span></>}
        subtitle="Veena Paliwal Foundation is a community of volunteers, teachers, doctors and citizens serving neighbourhoods across New Delhi."
        image={slots.aboutHero}
      />

      {/* founder / origin */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className={`relative bg-white p-5 shadow-2xl shadow-[#1D4ED8]/15 ${isA ? "rounded-2xl border border-[#BFDBFE]" : "rounded-[2.5rem]"}`}>
              <div className={`flex justify-center border border-[#BFDBFE]/60 py-5 ${isA ? "bg-gradient-to-br from-[#EFF6FF] via-[#DBEAFE]/70 to-white rounded-xl" : "bg-[#F2FBF5] rounded-[2rem]"}`}>
                <Logo size={150} />
              </div>
              {(slots.aboutLeft || slots.aboutRight) && (
                <div className={`mt-4 grid gap-3 ${slots.aboutLeft && slots.aboutRight ? "grid-cols-2" : "grid-cols-1"}`}>
                  {slots.aboutLeft && (
                    <img src={slots.aboutLeft} alt="Community learning" className={`h-36 w-full object-cover ${isA ? "rounded-xl" : "rounded-3xl"}`} />
                  )}
                  {slots.aboutRight && (
                    <img src={slots.aboutRight} alt="Unity" className={`h-36 w-full object-cover ${isA ? "rounded-xl" : "rounded-3xl"}`} />
                  )}
                </div>
              )}
              <div className={`absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-5 py-2 text-[11px] font-black tracking-[0.25em] text-white shadow-lg ${isA ? "rounded-full bg-gradient-to-r from-[#041A3B] to-[#1D4ED8]" : "rounded-full bg-[#FF7A29]"}`}>
                {isA ? "✦ OUR EMBLEM ✦" : "💛 OUR EMBLEM 💛"}
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              variant={variant}
              align="center"
              eyebrow="WHY WE EXIST"
              title={<>Named with love, <span className="text-[#1D4ED8]">built with seva</span></>}
            />
            <Reveal delay={0.1}>
              <div className="mt-5 space-y-4 text-center text-[15px] leading-relaxed text-slate-600 lg:text-left">
                <p>
                  <strong className={t.primaryText}>{FOUNDATION_PROFILE.legalName}</strong> is a non-profit organisation
                  founded in <strong>{FOUNDATION_PROFILE.foundedDate}</strong> in{" "}
                  <strong>Mayur Vihar Phase 1, East Delhi</strong>. Led by{" "}
                  <strong>{FOUNDATION_PROFILE.directors.join(" & ")}</strong>, the foundation carries a mother’s belief
                  that no child should lack education and no neighbour should stand alone.
                </p>
                <p>
                  Anchored primarily in <strong>{FOUNDATION_PROFILE.primarySector}</strong>, our work brings together
                  teachers, doctors, legal guides, and active volunteers across Delhi NCR — from student learning support
                  and open stream &amp; study resources to first aid workshops for teachers, urban plantation drives, and
                  winter care for street dogs. We welcome CSR partnerships, grants, and community support.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Calendar, label: "ESTABLISHED", value: FOUNDATION_PROFILE.foundedDate },
                  { icon: MapPin, label: "BASED IN", value: "Mayur Vihar Phase 1, East Delhi" },
                  { icon: BadgeCheck, label: "PRIMARY FOCUS", value: FOUNDATION_PROFILE.primarySector },
                  { icon: Users, label: "LEADERSHIP", value: FOUNDATION_PROFILE.directors.join(" & ") },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 rounded-xl border border-[#DCE4F0] bg-[#F4F8FF] px-4 py-3 text-left">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#041A3B] text-white">
                      <item.icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-black tracking-[0.2em] text-[#1D4ED8]">{item.label}</p>
                      <p className={`truncate text-xs font-bold sm:text-[13px] ${t.primaryText}`}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#DCE4F0] bg-white p-5 text-center sm:text-left">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-[#041A3B] text-white sm:mx-0">
                    <Target className="h-5 w-5" />
                  </span>
                  <p className={`mt-3 text-sm font-black ${t.primaryText}`}>OUR MISSION</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">Dignified health, joyful learning and compassionate care across New Delhi communities.</p>
                </div>
                <div className="rounded-xl border border-[#DCE4F0] bg-white p-5 text-center sm:text-left">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-[#1D4ED8] text-white sm:mx-0">
                    <Eye className="h-5 w-5" />
                  </span>
                  <p className={`mt-3 text-sm font-black ${t.primaryText}`}>OUR VISION</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">Empowered neighbourhoods where children study, families thrive and every life is valued.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* values */}
      <section className={`py-14 ${isA ? "bg-[#EFF6FF] border-y border-[#BFDBFE]" : "bg-[#F2FBF5]"}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            variant={variant}
            eyebrow="WHAT WE STAND FOR"
            title={isA ? <>Four values, <span className="text-[#1D4ED8]">zero compromise</span></> : <>Four values, zero compromise 🤝</>}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <div className={`group h-full border bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-[1.75rem]"}`}>
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-md transition-transform group-hover:scale-110" style={{ background: ["#041A3B", "#0F3C8C", "#1D4ED8", "#0284C7"][i] }}>
                    <v.icon className="h-6 w-6" />
                  </span>
                  <p className={`mt-4 text-base font-black ${t.primaryText}`}>{v.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <SectionHeading
          variant={variant}
          eyebrow="OUR JOURNEY"
          title={<>Milestones of <span className="text-[#1D4ED8]">a movement</span></>}
          subtitle="Every step added a new promise to the communities we serve in New Delhi."
        />
        <div className="relative mt-12">
          <div className="absolute left-5 top-0 h-full w-1 rounded-full bg-[#DCE4F0] sm:left-1/2 sm:-translate-x-1/2" />
          <div className="space-y-8">
            {TIMELINE.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal key={item.year} delay={0.05}>
                  <div className={`relative flex gap-6 sm:items-center ${left ? "sm:flex-row" : "sm:flex-row-reverse"}`}>
                    <span className="absolute left-5 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-[#041A3B] shadow-lg ring-4 ring-white sm:left-1/2">
                      <span className="h-2.5 w-2.5 rounded-full bg-white" />
                    </span>
                    <div className={`ml-14 flex-1 sm:ml-0 ${left ? "sm:pr-12 sm:text-right" : "sm:pl-12"}`}>
                      <div className={`inline-block border bg-white p-5 text-left shadow-md ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-3xl"}`}>
                        <p className={`text-xs font-black tracking-[0.3em] ${isA ? "text-[#1D4ED8]" : "text-[#FF7A29]"}`}>{item.year}</p>
                        <p className={`mt-1 text-base font-black ${t.primaryText}`}>{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                      </div>
                    </div>
                    <div className="hidden flex-1 sm:block" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* pillars strip */}
      <section className={`bg-gradient-to-r py-14 text-white ${t.gradientCta}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading variant={variant} eyebrow="ONE FAMILY · FIVE ARMS" title="How the five pillars hold each other" light />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {PILLARS.map((p, i) => (
              <motion.button
                key={p.title}
                whileHover={{ y: -6 }}
                onClick={() => onNavigate("programs", { programId: p.id })}
                className={`border border-white/15 bg-white/10 p-5 text-center backdrop-blur transition hover:bg-white/20 ${isA ? "rounded-xl" : "rounded-3xl"}`}
              >
                <p.icon className={`mx-auto h-7 w-7 ${isA ? "text-[#93C5FD]" : "text-[#FFC93C]"}`} />
                <p className="mt-2 text-sm font-black">{p.title}</p>
                <p className="mt-0.5 text-xs text-white/60">{p.text}</p>
                <p className={`mt-2 text-[10px] font-black tracking-[0.2em] ${isA ? "text-[#93C5FD]" : "text-[#FFC93C]"}`}>0{i + 1}</p>
              </motion.button>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button onClick={() => onNavigate("programs")} className={`group inline-flex items-center gap-2 px-8 py-4 text-sm font-black shadow-xl ${t.btnAccent} rounded-md`}>
              EXPLORE OUR WORK <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
