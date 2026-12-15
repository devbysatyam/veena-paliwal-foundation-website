import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Compass,
  CheckCircle2,
  ArrowRight,
  Camera,
  Atom,
  TrendingUp,
  Landmark,
  Wrench,
  Layers,
  BookMarked,
  X,
  ZoomIn,
  ExternalLink,
  Library,
  Sparkles,
  Award,
  Building2,
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  Route,
  Briefcase,
  Info,
  Search,
  GraduationCap,
} from "lucide-react";
import { THEMES, type Variant } from "../themes";
import { EDUCATION_WORK_GALLERY, FOUNDATION_PROFILE } from "../data/content";
import { getCareerOverview } from "../data/careerOverviews";
import CareerCounsellorWidget from "./CareerCounsellorWidget";
import {
  AFTER_12_COURSES,
  ALL_STREAMS_CAREERS,
  ARTS_CATEGORIES,
  ARTS_STUDY_MATERIALS,
  COMMERCE_CATEGORIES,
  COMMERCE_STUDY_MATERIALS,
  GOVT_RESEARCH_PATHWAYS,
  OFFICIAL_HANDBOOK_LINKS,
  SCHOLARSHIP_PORTALS,
  SCIENCE_TRACKS,
  SPECIALISED_FIELDS,
  STREAM_ELIGIBILITY_ROWS,
  VOCATIONAL_FIELDS,
  VOCATIONAL_STUDY_MATERIALS,
  type CareerCategoryGroup,
  type StudyMaterialLink,
} from "../data/educationStreams";
import type { GalleryItem, ProgramWithMedia } from "../services/githubImages";
import type { PageKey } from "./Navbar";

export type EducationTab = "work" | "streams";

export type StreamCategoryId =
  | "counsellor"
  | "science"
  | "commerce"
  | "arts"
  | "vocational"
  | "all-streams"
  | "courses-eligibility";

interface Props {
  variant: Variant;
  program: ProgramWithMedia;
  galleryItems: GalleryItem[];
  onNavigate: (p: PageKey) => void;
  activeTab: EducationTab;
  onTabChange: (tab: EducationTab) => void;
  initialCategory?: StreamCategoryId;
  categoryNonce?: number;
}

const STREAM_TABS: {
  id: StreamCategoryId;
  label: string;
  sub: string;
  icon: typeof Atom;
  color: string;
}[] = [
  { id: "counsellor", label: "Career Counsellor ✨", sub: "Stream + Skills + Interests Finder", icon: Sparkles, color: "#1D4ED8" },
  { id: "science", label: "1. Science Stream", sub: "PCM · PCB · PCMB · Research", icon: Atom, color: "#1D4ED8" },
  { id: "commerce", label: "2. Commerce Stream", sub: "Finance · Banking · Mgmt · Govt", icon: TrendingUp, color: "#0F3C8C" },
  { id: "arts", label: "3. Arts & Humanities", sub: "Law · Psych · UPSC · Media · Design", icon: Landmark, color: "#2563EB" },
  { id: "vocational", label: "4. Vocational & Skills", sub: "ITI · Diplomas · Trades · Tech", icon: Wrench, color: "#041A3B" },
  { id: "all-streams", label: "5. Open to All & Specialised", sub: "All-Stream + Emerging + Govt/R&D", icon: Layers, color: "#0284C7" },
  { id: "courses-eligibility", label: "6. Courses & Eligibility", sub: "After 12th Degrees + Stream Rules", icon: BookMarked, color: "#1E40AF" },
];

function StudyMaterialGrid({
  title,
  materials,
  isA,
  primaryText,
  cardBorder,
}: {
  title: string;
  materials: StudyMaterialLink[];
  isA: boolean;
  primaryText: string;
  cardBorder: string;
}) {
  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[#1D4ED8]">
          <Library className="h-4 w-4" /> {title}
        </p>
        <span className="rounded-full bg-[#DBEAFE] px-3 py-0.5 text-[10px] font-black tracking-wider text-[#041A3B]">
          100% FREE OFFICIAL PORTALS
        </span>
      </div>
      <div className="mt-3 grid gap-3.5 sm:grid-cols-2">
        {materials.map((res) => (
          <a
            key={res.title}
            href={res.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex flex-col justify-between border bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:shadow-md ${cardBorder} ${
              isA ? "rounded-xl" : "rounded-2xl"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="inline-block rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-black tracking-wider text-[#1D4ED8]">
                  {res.provider.toUpperCase()} · {res.tag.toUpperCase()}
                </span>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-[#1D4ED8]" />
              </div>
              <p className={`mt-2 text-sm font-black group-hover:text-[#1D4ED8] ${primaryText}`}>
                {res.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{res.description}</p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-black tracking-wide text-[#1D4ED8]">
              OPEN FREE RESOURCE <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

interface SelectedCareerState {
  items: string[];
  index: number;
  category: string;
  streamLabel?: string;
}

function CareerOptionButton({
  label,
  isSelected,
  onClick,
}: {
  label: string;
  isSelected?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-left text-xs font-semibold transition-all ${
        isSelected
          ? "border-[#1D4ED8] bg-[#041A3B] text-white shadow-sm"
          : "border-[#DCE4F0] bg-[#F8FBFF] text-slate-700 hover:border-[#1D4ED8] hover:bg-[#EFF6FF] hover:text-[#041A3B] hover:shadow-sm"
      }`}
    >
      <span>{label}</span>
      <Info
        className={`h-3 w-3 shrink-0 transition-opacity ${
          isSelected ? "text-[#93C5FD] opacity-100" : "text-[#1D4ED8] opacity-40 group-hover:opacity-100"
        }`}
      />
    </button>
  );
}

function CareerGroupCards({
  groups,
  streamLabel,
  selectedItem,
  onSelectItem,
  isA,
  primaryText,
  cardBorder,
}: {
  groups: CareerCategoryGroup[];
  streamLabel: string;
  selectedItem?: string | null;
  onSelectItem: (items: string[], index: number, category: string, streamLabel?: string) => void;
  isA: boolean;
  primaryText: string;
  cardBorder: string;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {groups.map((grp) => (
        <div
          key={grp.code + grp.title}
          className={`border bg-white p-4 shadow-sm ${cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#041A3B] text-[11px] font-black text-white">
              {grp.code}
            </span>
            <h6 className={`text-sm font-black sm:text-[15px] ${primaryText}`}>{grp.title}</h6>
          </div>
          {grp.note && (
            <p className="mt-2 rounded-lg bg-[#EFF6FF] px-3 py-1.5 text-[11px] font-semibold text-[#1D4ED8]">
              Note: {grp.note}
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {grp.items.map((item, idx) => (
              <CareerOptionButton
                key={item}
                label={item}
                isSelected={selectedItem === item}
                onClick={() => onSelectItem(grp.items, idx, grp.title, streamLabel)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function EducationSection({
  variant,
  program,
  galleryItems,
  onNavigate,
  activeTab,
  onTabChange,
  initialCategory,
  categoryNonce,
}: Props) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const [selectedCategory, setSelectedCategory] = useState<StreamCategoryId>(
    initialCategory || "counsellor",
  );
  const [scienceTrackId, setScienceTrackId] = useState<"pcm" | "pcb" | "pcmb" | "pure-science">("pcm");
  const [eligibilityFilter, setEligibilityFilter] = useState<
    "all" | "pcm" | "pcb" | "pcmb" | "commerce" | "arts"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [zoomedPhoto, setZoomedPhoto] = useState<{ src: string; title: string; caption: string } | null>(null);
  const [selectedCareer, setSelectedCareer] = useState<SelectedCareerState | null>(null);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory, categoryNonce]);

  const searchableItems = useMemo(() => {
    const entries: {
      item: string;
      category: string;
      streamLabel: string;
      tabId: StreamCategoryId;
      siblings: string[];
      index: number;
    }[] = [];

    for (const track of SCIENCE_TRACKS) {
      for (const grp of track.groups) {
        grp.items.forEach((item, idx) => {
          entries.push({
            item,
            category: grp.title,
            streamLabel: track.label,
            tabId: "science",
            siblings: grp.items,
            index: idx,
          });
        });
      }
    }
    for (const grp of COMMERCE_CATEGORIES) {
      grp.items.forEach((item, idx) => {
        entries.push({
          item,
          category: grp.title,
          streamLabel: "Commerce Stream",
          tabId: "commerce",
          siblings: grp.items,
          index: idx,
        });
      });
    }
    for (const grp of ARTS_CATEGORIES) {
      grp.items.forEach((item, idx) => {
        entries.push({
          item,
          category: grp.title,
          streamLabel: "Arts & Humanities",
          tabId: "arts",
          siblings: grp.items,
          index: idx,
        });
      });
    }
    for (const v of VOCATIONAL_FIELDS) {
      v.items.forEach((item, idx) => {
        entries.push({
          item,
          category: v.field,
          streamLabel: "Vocational & Skills",
          tabId: "vocational",
          siblings: v.items,
          index: idx,
        });
      });
    }
    for (const c of ALL_STREAMS_CAREERS) {
      c.items.forEach((item, idx) => {
        entries.push({
          item,
          category: c.category,
          streamLabel: "Open to All Streams",
          tabId: "all-streams",
          siblings: c.items,
          index: idx,
        });
      });
    }
    for (const sf of SPECIALISED_FIELDS) {
      sf.items.forEach((item, idx) => {
        entries.push({
          item,
          category: sf.title,
          streamLabel: "Specialised Field",
          tabId: "all-streams",
          siblings: sf.items,
          index: idx,
        });
      });
    }
    for (const g of GOVT_RESEARCH_PATHWAYS) {
      g.items.forEach((item, idx) => {
        entries.push({
          item,
          category: g.org,
          streamLabel: "Govt & Research Pathway",
          tabId: "all-streams",
          siblings: g.items,
          index: idx,
        });
      });
    }
    const courseNames = AFTER_12_COURSES.map((c) => c.course);
    AFTER_12_COURSES.forEach((c, idx) => {
      entries.push({
        item: c.course,
        category: `${c.area} · After Class 12`,
        streamLabel: "Course Directory",
        tabId: "courses-eligibility",
        siblings: courseNames,
        index: idx,
      });
    });

    return entries;
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return searchableItems
      .filter(
        (e) =>
          e.item.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.streamLabel.toLowerCase().includes(q),
      )
      .slice(0, 12);
  }, [searchQuery, searchableItems]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomedPhoto(null);
        setSelectedCareer(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openCareerOverview = (
    items: string[],
    index: number,
    category: string,
    streamLabel?: string,
  ) => {
    setSelectedCareer({ items, index, category, streamLabel });
  };

  const activeOverview = selectedCareer
    ? getCareerOverview(
        selectedCareer.items[selectedCareer.index],
        selectedCareer.category,
        selectedCareer.streamLabel,
      )
    : null;

  const workPhotos = useMemo(() => {
    const seen = new Set<string>();
    const uploaded: { src: string; title: string; caption: string }[] = [];

    const addUnique = (src: string, title: string, caption: string) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      uploaded.push({ src, title, caption });
    };

    if (program.image) {
      addUnique(program.image, "Education & Learning Support", program.tagline);
    }
    program.gallery.forEach((src, idx) => {
      addUnique(
        src,
        `Education Initiative ${idx + 1}`,
        "Veena Paliwal Foundation classroom & community learning drive.",
      );
    });
    galleryItems
      .filter((g) => g.tag === "Education" && g.mediaType !== "video")
      .forEach((g) => {
        addUnique(g.src, g.title, "Field moment from our Education & Skill Development initiatives.");
      });

    if (uploaded.length >= 3) return uploaded;

    for (const fallback of EDUCATION_WORK_GALLERY) {
      if (uploaded.length >= 3) break;
      addUnique(fallback.src, fallback.title, fallback.caption);
    }
    return uploaded;
  }, [program.image, program.gallery, galleryItems]);

  const activeScienceTrack =
    SCIENCE_TRACKS.find((s) => s.id === scienceTrackId) || SCIENCE_TRACKS[0];

  return (
    <div
      className={`overflow-hidden border bg-white shadow-2xl ${t.cardBorder} ${
        isA ? "rounded-2xl" : "rounded-[2.5rem]"
      }`}
    >
      {/* Top Banner + One-Click Two-Part Switcher */}
      <div
        className="relative px-6 py-7 text-white sm:px-9 sm:py-8"
        style={{ background: `linear-gradient(135deg, #041A3B 0%, ${program.colorA} 55%, ${program.colorB} 100%)` }}
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-block px-3 py-1 text-[10px] font-black tracking-[0.25em] ${
                  isA ? "rounded bg-white text-[#041A3B] shadow" : "rounded-full bg-[#FF7A29] text-white"
                }`}
              >
                PILLAR 03 · CORE FOCUS AREA
              </span>
            </div>
            <h3 className={`mt-3 text-2xl font-bold sm:text-3xl ${t.displayFont}`}>
              {program.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/85">
              Divided into two interactive parts — explore our grassroots work &amp; photos, or switch with one click to browse academic streams, career options, and free online study material.
            </p>
          </div>

          {/* 1-Click Part Switcher */}
          <div
            role="tablist"
            aria-label="Education section parts"
            className={`grid shrink-0 grid-cols-2 gap-2 border border-white/20 bg-white/10 p-1.5 backdrop-blur-md ${
              isA ? "rounded-xl" : "rounded-full"
            }`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "work"}
              onClick={() => onTabChange("work")}
              className={`flex items-center justify-center gap-2 px-4 py-3 text-xs font-black tracking-wide transition-all sm:px-5 sm:text-[13px] ${
                isA ? "rounded-lg" : "rounded-full"
              } ${
                activeTab === "work"
                  ? "bg-white text-[#041A3B] shadow-lg"
                  : "text-white/85 hover:bg-white/15 hover:text-white"
              }`}
            >
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>Our Work &amp; Pictures</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "streams"}
              onClick={() => onTabChange("streams")}
              className={`flex items-center justify-center gap-2 px-4 py-3 text-xs font-black tracking-wide transition-all sm:px-5 sm:text-[13px] ${
                isA ? "rounded-lg" : "rounded-full"
              } ${
                activeTab === "streams"
                  ? "bg-white text-[#041A3B] shadow-lg"
                  : "text-white/85 hover:bg-white/15 hover:text-white"
              }`}
            >
              <Compass className="h-4 w-4 shrink-0" />
              <span>Streams &amp; Careers</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6 sm:p-9">
        <AnimatePresence mode="wait">
          {activeTab === "work" ? (
            <motion.div
              key="edu-work"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                {/* Left: Pictures & Field Moments */}
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className={`text-[11px] font-black tracking-[0.25em] ${isA ? "text-[#1D4ED8]" : "text-[#FF7A29]"}`}>
                      FIELD WORK &amp; CLASSROOM MOMENTS
                    </p>
                    <span className="text-xs font-semibold text-slate-400">
                      Click any picture to enlarge
                    </span>
                  </div>

                  {/* Primary featured photo */}
                  <button
                    type="button"
                    onClick={() => setZoomedPhoto(workPhotos[0])}
                    className={`group relative block w-full overflow-hidden border text-left shadow-md ${t.cardBorder} ${
                      isA ? "rounded-xl" : "rounded-3xl"
                    }`}
                  >
                    <img
                      src={workPhotos[0].src}
                      alt={workPhotos[0].title}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur transition group-hover:bg-white group-hover:text-[#041A3B]">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="text-base font-black sm:text-lg">{workPhotos[0].title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-white/85">
                        {workPhotos[0].caption}
                      </p>
                    </div>
                  </button>

                  {/* Secondary picture grid */}
                  {workPhotos.length > 1 && (
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {workPhotos.slice(1, 5).map((photo) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setZoomedPhoto(photo)}
                          className={`group relative overflow-hidden border bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${t.cardBorder} ${
                            isA ? "rounded-xl" : "rounded-2xl"
                          }`}
                        >
                          <div className="relative aspect-[16/10] overflow-hidden">
                            <img
                              src={photo.src}
                              alt={photo.title}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition group-hover:opacity-100">
                              <ZoomIn className="h-3.5 w-3.5" />
                            </span>
                          </div>
                          <div className="p-3.5">
                            <p className={`text-[13.5px] font-black ${t.primaryText}`}>{photo.title}</p>
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                              {photo.caption}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Program videos if uploaded */}
                  {program.videos.length > 0 && (
                    <div className="mt-5 space-y-2.5">
                      <p className={`text-[11px] font-black tracking-[0.25em] ${isA ? "text-[#1D4ED8]" : "text-[#FF7A29]"}`}>
                        EDUCATION VIDEOS
                      </p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {program.videos.map((vid) => (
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

                {/* Right: Foundation Education Initiatives */}
                <div className="flex flex-col justify-between">
                  <div>
                    <p className={`text-[11px] font-black tracking-[0.25em] ${isA ? "text-[#1D4ED8]" : "text-[#FF7A29]"}`}>
                      OUR EDUCATION INITIATIVES
                    </p>
                    <h4 className={`mt-1.5 text-xl font-black sm:text-2xl ${t.primaryText} ${t.displayFont}`}>
                      Building confident learners from school to career
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Focused primarily on <strong>{FOUNDATION_PROFILE.primarySector}</strong>, Veena Paliwal Foundation supports first-generation learners and youth across East Delhi &amp; NCR with learning centres, study kits, digital literacy, and open educational information.
                    </p>

                    <div className="mt-5 space-y-3">
                      {program.points.map((pt, i) => (
                        <motion.div
                          key={pt}
                          initial={{ opacity: 0, x: 14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.06 + i * 0.05 }}
                          className={`flex items-start gap-3 border p-3.5 ${
                            isA
                              ? "rounded-lg border-[#DCE4F0] bg-[#F4F8FF]"
                              : "rounded-2xl border-[#065F46]/10 bg-[#F7FCF9]"
                          }`}
                        >
                          <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${isA ? "text-[#041A3B]" : "text-[#065F46]"}`} />
                          <p className="text-sm leading-relaxed text-slate-700">{pt}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Switch + Actions */}
                  <div className="mt-6 space-y-3">
                    <div
                      className={`flex flex-col items-start justify-between gap-3 border p-4 sm:flex-row sm:items-center ${
                        isA
                          ? "rounded-xl border-[#BFDBFE] bg-[#EFF6FF]"
                          : "rounded-2xl border-[#065F46]/15 bg-[#F2FBF5]"
                      }`}
                    >
                      <div>
                        <p className={`text-sm font-black ${t.primaryText}`}>
                          Choosing a stream or career after Class 10 / 12?
                        </p>
                        <p className="text-xs text-slate-600">
                          Try the interactive Career Counsellor or browse PCM, PCB, PCMB, Commerce, Arts &amp; free study material.
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCategory("counsellor");
                            onTabChange("streams");
                          }}
                          className={`flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-black shadow-md transition ${t.btnPrimary} ${
                            isA ? "rounded-md" : "rounded-full"
                          }`}
                        >
                          <Sparkles className="h-3.5 w-3.5" /> CAREER COUNSELLOR
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCategory("science");
                            onTabChange("streams");
                          }}
                          className={`flex items-center gap-1.5 border border-[#1D4ED8]/30 bg-white px-3.5 py-2.5 text-xs font-black text-[#041A3B] transition hover:bg-[#DBEAFE] ${
                            isA ? "rounded-md" : "rounded-full"
                          }`}
                        >
                          <Compass className="h-3.5 w-3.5 text-[#1D4ED8]" /> BROWSE STREAMS
                        </button>
                      </div>
                    </div>

                    {/* Government Scholarship Portals */}
                    <div className={`border bg-white p-4 ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}>
                      <p className="flex items-center gap-2 text-xs font-black tracking-[0.18em] text-[#1D4ED8]">
                        <GraduationCap className="h-4 w-4" /> FREE GOVERNMENT SCHOLARSHIP PORTALS
                      </p>
                      <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                        {SCHOLARSHIP_PORTALS.map((sp) => (
                          <a
                            key={sp.title}
                            href={sp.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-start justify-between gap-2 rounded-lg border border-[#DCE4F0] bg-[#F8FBFF] p-3 transition hover:border-[#1D4ED8] hover:bg-[#EFF6FF]"
                          >
                            <div>
                              <p className={`text-xs font-black group-hover:text-[#1D4ED8] ${t.primaryText}`}>{sp.title}</p>
                              <p className="mt-0.5 text-[11px] leading-snug text-slate-600">{sp.provider} · {sp.tag}</p>
                            </div>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-[#1D4ED8]" />
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate("contact")}
                        className={`group flex items-center gap-2 px-6 py-3 text-sm font-black shadow-lg ${t.btnPrimary} ${
                          isA ? "rounded-md" : "rounded-full"
                        }`}
                      >
                        ASK ABOUT LEARNING SUPPORT <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate("gallery")}
                        className={`flex items-center gap-2 border-2 px-5 py-2.5 text-sm font-black ${
                          isA ? "rounded-md" : "rounded-full"
                        } ${t.btnGhost}`}
                      >
                        <Camera className="h-4 w-4" /> VIEW FULL GALLERY
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="edu-streams"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              {/* Header inside Streams tab */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className={`text-[11px] font-black tracking-[0.25em] ${isA ? "text-[#1D4ED8]" : "text-[#FF7A29]"}`}>
                    STUDENT &amp; PARENT INFORMATION DIRECTORY · ONE-CLICK STREAM EXPLORER
                  </p>
                  <h4 className={`mt-1 text-xl font-black sm:text-2xl ${t.primaryText} ${t.displayFont}`}>
                    Streams, Career Options, Courses &amp; Free Study Material
                  </h4>
                  <p className="mt-1 max-w-3xl text-sm text-slate-600">
                    Click any category below to explore stream combinations, career pathways, post-Class 12 courses, eligibility rules, and free official online study portals. <span className="font-bold text-[#1D4ED8]">Click any individual career option to read its overview.</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onTabChange("work")}
                  className={`inline-flex shrink-0 items-center gap-1.5 border-2 px-4 py-2 text-xs font-black ${
                    isA ? "rounded-md" : "rounded-full"
                  } ${t.btnGhost}`}
                >
                  <BookOpen className="h-3.5 w-3.5" /> BACK TO OUR WORK &amp; PHOTOS
                </button>
              </div>

              {/* Live Career & Course Search */}
              <div className="mt-5">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1D4ED8]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search any career, degree, or field (e.g. Mechanical, AI, MBBS, Law, CA, B.Des)..."
                    aria-label="Search careers and courses"
                    className={`w-full border-2 border-[#DCE4F0] bg-[#F8FBFF] py-3 pl-11 pr-10 text-sm font-medium text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white ${
                      isA ? "rounded-xl" : "rounded-2xl"
                    }`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {searchQuery.trim().length >= 2 && (
                  <div className="mt-2.5 rounded-xl border border-[#BFDBFE] bg-white p-4 shadow-md">
                    <p className="text-[11px] font-black tracking-[0.2em] text-[#1D4ED8]">
                      SEARCH RESULTS ({searchResults.length}{searchResults.length === 12 ? "+" : ""}) · CLICK TO VIEW OVERVIEW
                    </p>
                    {searchResults.length > 0 ? (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {searchResults.map((res) => (
                          <button
                            key={`${res.streamLabel}-${res.category}-${res.item}`}
                            type="button"
                            onClick={() => {
                              setSelectedCategory(res.tabId);
                              openCareerOverview(res.siblings, res.index, res.category, res.streamLabel);
                            }}
                            className="inline-flex items-center gap-2 rounded-lg border border-[#DCE4F0] bg-[#F8FBFF] px-3 py-1.5 text-left text-xs transition hover:border-[#1D4ED8] hover:bg-[#EFF6FF]"
                          >
                            <span className="font-black text-[#041A3B]">{res.item}</span>
                            <span className="text-[10px] font-semibold text-slate-500">
                              {res.streamLabel} · {res.category}
                            </span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-2 text-xs text-slate-500">
                        No exact match for “{searchQuery.trim()}”. Try another keyword or use the Career Counsellor tab below.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* 1-Click Stream / Directory Selector */}
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {STREAM_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const selected = selectedCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSelectedCategory(tab.id)}
                      className={`flex items-center gap-3 border-2 p-3.5 text-left transition-all ${
                        isA ? "rounded-xl" : "rounded-2xl"
                      } ${
                        selected
                          ? isA
                            ? "border-[#041A3B] bg-[#041A3B] text-white shadow-lg"
                            : "border-[#065F46] bg-[#065F46] text-white shadow-lg"
                          : "border-transparent bg-[#F4F8FF] text-slate-700 hover:-translate-y-0.5 hover:border-[#93C5FD] hover:bg-white"
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center text-white ${
                          isA ? "rounded-lg" : "rounded-xl"
                        }`}
                        style={{ background: selected ? "#1D4ED8" : tab.color }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[13.5px] font-black">{tab.label}</span>
                        <span className={`block truncate text-[11px] ${selected ? "text-white/75" : "text-slate-500"}`}>
                          {tab.sub}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Category Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCategory}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className={`mt-6 border bg-[#F8FBFF] p-5 sm:p-7 ${t.cardBorder} ${
                    isA ? "rounded-2xl" : "rounded-3xl"
                  }`}
                >
                  {/* 0. INTERACTIVE CAREER COUNSELLOR */}
                  {selectedCategory === "counsellor" && (
                    <CareerCounsellorWidget
                      variant={variant}
                      onInspectCareer={openCareerOverview}
                    />
                  )}

                  {/* 1. SCIENCE STREAM (PCM / PCB / PCMB / Pure Science & Research) */}
                  {selectedCategory === "science" && (
                    <div>
                      <div className="border-b border-[#DCE4F0] pb-4">
                        <h5 className={`text-xl font-black ${t.primaryText}`}>1. Science Stream</h5>
                        <p className="mt-1 text-sm text-slate-600">
                          Science is divided into three major combinations — <strong>PCM</strong> (Physics, Chemistry, Mathematics), <strong>PCB</strong> (Physics, Chemistry, Biology), and <strong>PCMB</strong> (Physics, Chemistry, Mathematics &amp; Biology) — plus <strong>Pure Science &amp; Research</strong>. Choose a track with one click:
                        </p>

                        {/* 1-Click Science Track Sub-Tabs */}
                        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                          {SCIENCE_TRACKS.map((track) => {
                            const active = track.id === activeScienceTrack.id;
                            return (
                              <button
                                key={track.id}
                                type="button"
                                onClick={() => setScienceTrackId(track.id)}
                                className={`border-2 px-3.5 py-2.5 text-left transition ${
                                  isA ? "rounded-xl" : "rounded-2xl"
                                } ${
                                  active
                                    ? "border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-md"
                                    : "border-[#DCE4F0] bg-white text-[#041A3B] hover:border-[#93C5FD]"
                                }`}
                              >
                                <span className="block text-xs font-black">{track.label}</span>
                                <span className={`block text-[11px] ${active ? "text-white/80" : "text-slate-500"}`}>
                                  {track.subtitle}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeScienceTrack.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="mt-5"
                        >
                          <p className="text-sm font-medium text-slate-700">{activeScienceTrack.summary}</p>

                          {(activeScienceTrack.subjects || activeScienceTrack.entranceExams) && (
                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                              {activeScienceTrack.subjects && (
                                <div className={`border bg-white p-4 ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}>
                                  <p className="flex items-center gap-2 text-xs font-black tracking-wide text-[#041A3B]">
                                    <Sparkles className="h-4 w-4 text-[#1D4ED8]" /> SUBJECT COMBINATION
                                  </p>
                                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                                    {activeScienceTrack.subjects.map((sub) => (
                                      <span key={sub} className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#041A3B]">
                                        {sub}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                              {activeScienceTrack.entranceExams && (
                                <div className={`border bg-white p-4 ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}>
                                  <p className="flex items-center gap-2 text-xs font-black tracking-wide text-[#041A3B]">
                                    <Award className="h-4 w-4 text-[#1D4ED8]" /> KEY EXAMS &amp; ADMISSION ROUTES
                                  </p>
                                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                                    {activeScienceTrack.entranceExams.map((exam) => (
                                      <span key={exam} className="rounded-full border border-[#DCE4F0] bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700">
                                        {exam}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                          <div className="mt-5">
                            <CareerGroupCards
                              groups={activeScienceTrack.groups}
                              streamLabel={activeScienceTrack.label}
                              selectedItem={activeOverview?.title}
                              onSelectItem={openCareerOverview}
                              isA={isA}
                              primaryText={t.primaryText}
                              cardBorder={t.cardBorder}
                            />
                          </div>

                          {activeScienceTrack.organisations && (
                            <div className={`mt-4 border bg-white p-4 ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}>
                              <p className="flex items-center gap-2 text-xs font-black tracking-wide text-[#041A3B]">
                                <Building2 className="h-4 w-4 text-[#1D4ED8]" /> POSSIBLE RESEARCH ORGANISATIONS
                              </p>
                              <div className="mt-2.5 flex flex-wrap gap-2">
                                {activeScienceTrack.organisations.map((org) => (
                                  <span key={org} className="rounded-full bg-[#041A3B] px-3 py-1 text-xs font-bold text-white">
                                    {org}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <StudyMaterialGrid
                            title={`FREE ONLINE STUDY MATERIAL · ${activeScienceTrack.label.toUpperCase()}`}
                            materials={activeScienceTrack.studyMaterials}
                            isA={isA}
                            primaryText={t.primaryText}
                            cardBorder={t.cardBorder}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  )}

                  {/* 2. COMMERCE STREAM */}
                  {selectedCategory === "commerce" && (
                    <div>
                      <div className="border-b border-[#DCE4F0] pb-4">
                        <h5 className={`text-xl font-black ${t.primaryText}`}>2. Commerce Stream</h5>
                        <p className="mt-1 text-sm text-slate-600">
                          Commerce is not limited to CA, accounting, and banking — it opens careers in finance, investment, business management, economics, public policy, digital business, entrepreneurship, and government services.
                        </p>
                      </div>
                      <div className="mt-5">
                        <CareerGroupCards
                          groups={COMMERCE_CATEGORIES}
                          streamLabel="Commerce Stream"
                          selectedItem={activeOverview?.title}
                          onSelectItem={openCareerOverview}
                          isA={isA}
                          primaryText={t.primaryText}
                          cardBorder={t.cardBorder}
                        />
                      </div>
                      <StudyMaterialGrid
                        title="FREE ONLINE STUDY MATERIAL FOR COMMERCE COURSES"
                        materials={COMMERCE_STUDY_MATERIALS}
                        isA={isA}
                        primaryText={t.primaryText}
                        cardBorder={t.cardBorder}
                      />
                    </div>
                  )}

                  {/* 3. ARTS & HUMANITIES STREAM */}
                  {selectedCategory === "arts" && (
                    <div>
                      <div className="border-b border-[#DCE4F0] pb-4">
                        <h5 className={`text-xl font-black ${t.primaryText}`}>3. Arts &amp; Humanities Stream</h5>
                        <p className="mt-1 text-sm text-slate-600">
                          Humanities offers an extremely broad spectrum of careers across law, psychology, civil services, journalism, social sciences, languages, education, creative arts, and tourism/hospitality.
                        </p>
                      </div>
                      <div className="mt-5">
                        <CareerGroupCards
                          groups={ARTS_CATEGORIES}
                          streamLabel="Arts & Humanities"
                          selectedItem={activeOverview?.title}
                          onSelectItem={openCareerOverview}
                          isA={isA}
                          primaryText={t.primaryText}
                          cardBorder={t.cardBorder}
                        />
                      </div>
                      <StudyMaterialGrid
                        title="FREE ONLINE STUDY MATERIAL FOR ARTS & HUMANITIES COURSES"
                        materials={ARTS_STUDY_MATERIALS}
                        isA={isA}
                        primaryText={t.primaryText}
                        cardBorder={t.cardBorder}
                      />
                    </div>
                  )}

                  {/* 4. VOCATIONAL, DIPLOMA & SKILL-BASED */}
                  {selectedCategory === "vocational" && (
                    <div>
                      <div className="border-b border-[#DCE4F0] pb-4">
                        <h5 className={`text-xl font-black ${t.primaryText}`}>
                          Vocational, Diploma &amp; Skill-Based Careers
                        </h5>
                        <p className="mt-1 text-sm text-slate-600">
                          You do not necessarily need a traditional graduation degree to enter every profession — these can be pursued through ITIs, polytechnics, diplomas, recognised vocational institutions, and professional certifications.
                        </p>
                      </div>
                      <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                        {VOCATIONAL_FIELDS.map((v) => (
                          <div
                            key={v.field}
                            className={`border bg-white p-4 shadow-sm ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}
                          >
                            <p className={`text-sm font-black ${t.primaryText}`}>{v.field}</p>
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {v.items.map((item, idx) => (
                                <CareerOptionButton
                                  key={item}
                                  label={item}
                                  isSelected={activeOverview?.title === item}
                                  onClick={() => openCareerOverview(v.items, idx, v.field, "Vocational & Skills")}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      <StudyMaterialGrid
                        title="FREE ONLINE STUDY MATERIAL FOR VOCATIONAL & SKILL COURSES"
                        materials={VOCATIONAL_STUDY_MATERIALS}
                        isA={isA}
                        primaryText={t.primaryText}
                        cardBorder={t.cardBorder}
                      />
                    </div>
                  )}

                  {/* 5. OPEN TO ALL STREAMS + SPECIALISED + GOVT & RESEARCH */}
                  {selectedCategory === "all-streams" && (
                    <div className="space-y-7">
                      <div>
                        <div className="border-b border-[#DCE4F0] pb-3">
                          <h5 className={`text-xl font-black ${t.primaryText}`}>
                            Careers Open to Students from ALL Three Streams
                          </h5>
                          <p className="mt-1 text-sm text-slate-600">
                            Many students assume choosing one stream closes access to other professions — these 15 areas remain open across Science, Commerce, and Humanities (subject to exam/university eligibility).
                          </p>
                        </div>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {ALL_STREAMS_CAREERS.map((c) => (
                            <div
                              key={c.category}
                              className={`border bg-white p-3.5 shadow-sm ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}
                            >
                              <p className={`text-sm font-black ${t.primaryText}`}>{c.category}</p>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {c.items.map((item, idx) => (
                                  <CareerOptionButton
                                    key={item}
                                    label={item}
                                    isSelected={activeOverview?.title === item}
                                    onClick={() => openCareerOverview(c.items, idx, c.category, "Open to All Streams")}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-black tracking-[0.2em] text-[#1D4ED8]">
                          SPECIALISED &amp; LESS-EXPLORED CAREER FIELDS
                        </p>
                        <div className="mt-3 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                          {SPECIALISED_FIELDS.map((sf) => (
                            <div
                              key={sf.title}
                              className={`border bg-white p-4 shadow-sm ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}
                            >
                              <p className={`text-sm font-black ${t.primaryText}`}>{sf.title}</p>
                              <div className="mt-2.5 flex flex-wrap gap-1.5">
                                {sf.items.map((item, idx) => (
                                  <CareerOptionButton
                                    key={item}
                                    label={item}
                                    isSelected={activeOverview?.title === item}
                                    onClick={() => openCareerOverview(sf.items, idx, sf.title, "Specialised Field")}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-black tracking-[0.2em] text-[#1D4ED8]">
                          IMPORTANT GOVERNMENT &amp; RESEARCH CAREER PATHWAYS
                        </p>
                        <p className="mt-1 text-xs text-slate-600">
                          Recruitment routes vary by organisation — some require engineering degrees, specific postgraduate qualifications, or dedicated competitive examinations.
                        </p>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          {GOVT_RESEARCH_PATHWAYS.map((g) => (
                            <div
                              key={g.org}
                              className={`border bg-white p-3.5 ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="shrink-0 rounded-lg bg-[#041A3B] px-2.5 py-1 text-[11px] font-black text-white">
                                  {g.org}
                                </span>
                                <span className="text-xs text-slate-500">{g.careers}</span>
                              </div>
                              <div className="mt-2.5 flex flex-wrap gap-1.5">
                                {g.items.map((item, idx) => (
                                  <CareerOptionButton
                                    key={item}
                                    label={item}
                                    isSelected={activeOverview?.title === item}
                                    onClick={() => openCareerOverview(g.items, idx, g.org, "Govt & Research Pathway")}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <StudyMaterialGrid
                        title="FREE ONLINE PORTALS & CAREER HANDBOOKS"
                        materials={OFFICIAL_HANDBOOK_LINKS}
                        isA={isA}
                        primaryText={t.primaryText}
                        cardBorder={t.cardBorder}
                      />
                    </div>
                  )}

                  {/* 6. POST-CLASS 12 COURSE DIRECTORY + STREAM ELIGIBILITY */}
                  {selectedCategory === "courses-eligibility" && (
                    <div className="space-y-7">
                      <div>
                        <div className="border-b border-[#DCE4F0] pb-3">
                          <h5 className={`text-xl font-black ${t.primaryText}`}>
                            Courses You Can Pursue After Class 12
                          </h5>
                          <p className="mt-1 text-sm text-slate-600">
                            Click any degree below to read an overview of what you study, eligibility, and career scope.
                          </p>
                        </div>
                        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                          {AFTER_12_COURSES.map((item, idx) => {
                            const allCourseNames = AFTER_12_COURSES.map((c) => c.course);
                            const isSelected = activeOverview?.title === item.course;
                            return (
                              <button
                                key={item.course}
                                type="button"
                                onClick={() =>
                                  openCareerOverview(allCourseNames, idx, `${item.area} · After Class 12`, "Course Directory")
                                }
                                className={`group border px-3.5 py-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:shadow-md ${
                                  isSelected
                                    ? "border-[#1D4ED8] bg-[#041A3B] text-white"
                                    : `${t.cardBorder} bg-white`
                                } ${isA ? "rounded-xl" : "rounded-2xl"}`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <p className={`text-sm font-black ${isSelected ? "text-white" : t.primaryText}`}>
                                    {item.course}
                                  </p>
                                  <Info className={`h-3.5 w-3.5 shrink-0 ${isSelected ? "text-[#93C5FD]" : "text-[#1D4ED8] opacity-50 group-hover:opacity-100"}`} />
                                </div>
                                <p className={`mt-0.5 text-xs ${isSelected ? "text-white/80" : "text-slate-600"}`}>
                                  {item.area}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                          <div className="flex items-start gap-2.5">
                            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                            <div>
                              <p className="text-xs font-black tracking-[0.2em] text-[#1D4ED8]">
                                IMPORTANT DISTINCTION · STREAM ELIGIBILITY CHECKER
                              </p>
                              <p className="mt-0.5 text-xs text-slate-600">
                                Filter by your stream below to see which careers and degrees accept your subject combination. Always verify the official admission brochure for the specific year and institution.
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {(
                            [
                              ["all", "All Streams"],
                              ["pcm", "Science (PCM)"],
                              ["pcb", "Science (PCB)"],
                              ["pcmb", "Science (PCMB)"],
                              ["commerce", "Commerce"],
                              ["arts", "Arts & Humanities"],
                            ] as const
                          ).map(([id, label]) => (
                            <button
                              key={id}
                              type="button"
                              onClick={() => setEligibilityFilter(id)}
                              className={`rounded-full px-3 py-1 text-xs font-black transition ${
                                eligibilityFilter === id
                                  ? "bg-[#041A3B] text-white shadow-sm"
                                  : "border border-[#DCE4F0] bg-white text-slate-600 hover:border-[#93C5FD]"
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>

                        <div className={`mt-3 overflow-hidden border bg-white ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}>
                          <div className="divide-y divide-[#E2E8F0]">
                            {STREAM_ELIGIBILITY_ROWS.filter(
                              (row) => eligibilityFilter === "all" || row.streams.includes(eligibilityFilter),
                            ).map((row) => (
                              <div
                                key={row.career}
                                className="grid gap-1 px-4 py-3 text-xs sm:grid-cols-[220px_1fr] sm:items-center sm:gap-4"
                              >
                                <span className={`font-black ${t.primaryText}`}>{row.career}</span>
                                <span className="text-slate-700">{row.eligibility}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <StudyMaterialGrid
                        title="OFFICIAL CBSE HANDBOOKS, SCHOLARSHIPS & FREE STUDY PORTALS"
                        materials={[...OFFICIAL_HANDBOOK_LINKS, ...SCHOLARSHIP_PORTALS]}
                        isA={isA}
                        primaryText={t.primaryText}
                        cardBorder={t.cardBorder}
                      />
                    </div>
                  )}

                  {/* Informational Note */}
                  <div className="mt-6 rounded-xl border border-[#DCE4F0] bg-white px-4 py-3 text-xs text-slate-600">
                    <strong className={t.primaryText}>Information Resource:</strong> These stream combinations, career fields, degree pathways, eligibility highlights, and free online study portals are provided purely for student &amp; parent awareness. Always check official admission brochures for exact course eligibility.
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Career Option Overview Modal */}
      <AnimatePresence>
        {selectedCareer && activeOverview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCareer(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              key={activeOverview.title}
              role="dialog"
              aria-modal="true"
              aria-label={`Career overview for ${activeOverview.title}`}
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 bg-gradient-to-r from-[#041A3B] via-[#0F3C8C] to-[#1D4ED8] px-6 py-5 text-white">
                <div>
                  <span className="inline-block rounded-full bg-white/15 px-3 py-0.5 text-[10px] font-black tracking-[0.2em] text-[#BAE6FD]">
                    {activeOverview.category.toUpperCase()}
                  </span>
                  <h5 className={`mt-2 text-xl font-black sm:text-2xl ${t.displayFont}`}>
                    {activeOverview.title}
                  </h5>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCareer(null)}
                  aria-label="Close career overview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4 p-6">
                <div className="rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] p-4">
                  <p className="text-[11px] font-black tracking-[0.2em] text-[#1D4ED8]">OVERVIEW</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{activeOverview.overview}</p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#DCE4F0] bg-white p-3.5">
                    <p className="flex items-center gap-1.5 text-[11px] font-black tracking-wide text-[#041A3B]">
                      <Route className="h-3.5 w-3.5 text-[#1D4ED8]" /> TYPICAL PATHWAY
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{activeOverview.pathway}</p>
                  </div>
                  <div className="rounded-xl border border-[#DCE4F0] bg-white p-3.5">
                    <p className="flex items-center gap-1.5 text-[11px] font-black tracking-wide text-[#041A3B]">
                      <Sparkles className="h-3.5 w-3.5 text-[#1D4ED8]" /> KEY SKILLS
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{activeOverview.skills}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#DCE4F0] bg-white p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-black tracking-wide text-[#041A3B]">
                    <Briefcase className="h-3.5 w-3.5 text-[#1D4ED8]" /> WHERE YOU CAN WORK
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{activeOverview.workplaces}</p>
                </div>

                <a
                  href={activeOverview.studyLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5 transition hover:border-[#1D4ED8] hover:bg-[#DBEAFE]/70"
                >
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] font-black tracking-[0.18em] text-[#1D4ED8]">
                      <Library className="h-3.5 w-3.5" /> FREE ONLINE STUDY RESOURCE · {activeOverview.studyLink.provider.toUpperCase()}
                    </p>
                    <p className="mt-0.5 text-xs font-black text-[#041A3B]">{activeOverview.studyLink.title}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#1D4ED8] transition-transform group-hover:translate-x-0.5" />
                </a>

                <div className="flex items-center justify-between border-t border-[#DCE4F0] pt-4">
                  <button
                    type="button"
                    disabled={selectedCareer.items.length <= 1}
                    onClick={() =>
                      setSelectedCareer((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.items.length) % prev.items.length,
                            }
                          : null,
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DCE4F0] px-3 py-2 text-xs font-black text-[#041A3B] transition hover:bg-[#EFF6FF] disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" /> PREV OPTION
                  </button>
                  <span className="text-[11px] font-bold text-slate-400">
                    {selectedCareer.index + 1} / {selectedCareer.items.length}
                  </span>
                  <button
                    type="button"
                    disabled={selectedCareer.items.length <= 1}
                    onClick={() =>
                      setSelectedCareer((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.items.length,
                            }
                          : null,
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DCE4F0] px-3 py-2 text-xs font-black text-[#041A3B] transition hover:bg-[#EFF6FF] disabled:opacity-40"
                  >
                    NEXT OPTION <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox for Education Work Pictures */}
      <AnimatePresence>
        {zoomedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedPhoto(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setZoomedPhoto(null)}
              aria-label="Close picture"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <img
                src={zoomedPhoto.src}
                alt={zoomedPhoto.title}
                className="max-h-[65vh] w-full object-cover"
              />
              <div className="p-5">
                <span className="inline-block rounded bg-[#041A3B] px-2.5 py-0.5 text-[10px] font-black tracking-[0.2em] text-[#93C5FD]">
                  EDUCATION &amp; SKILL DEVELOPMENT
                </span>
                <p className="mt-2 text-lg font-black text-[#041A3B]">{zoomedPhoto.title}</p>
                <p className="mt-1 text-sm text-slate-600">{zoomedPhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
