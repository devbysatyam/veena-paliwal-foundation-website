import { useEffect, useMemo, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  FileText,
  FlaskConical,
  HeartPulse,
  Hospital,
  MapPin,
  Phone,
  Pill,
  Plus,
  Search,
  ShieldCheck,
  Stethoscope,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";
import { THEMES, type Variant } from "../themes";
import {
  DELHI_DISTRICTS,
  FACILITY_CATEGORIES,
  HEALTH_DIRECTORY,
  HEALTH_SCHEMES,
  JAN_AUSHADHI_ESSENTIALS,
  OFFICIAL_HEALTH_PORTALS,
  SCHEME_AUDIENCE_FILTERS,
  type DelhiDistrict,
  type FacilityCategory,
  type HealthFacility,
  type SchemeAudience,
} from "../data/communityHealth";
import type { GalleryItem, ProgramWithMedia } from "../services/githubImages";
import type { PageKey } from "./Navbar";

export type HealthTab = "work" | "directory" | "schemes";

interface Props {
  variant: Variant;
  program: ProgramWithMedia;
  galleryItems: GalleryItem[];
  onNavigate: (p: PageKey) => void;
  activeTab: HealthTab;
  onTabChange: (tab: HealthTab) => void;
  initialDirectoryCategory?: FacilityCategory | "all";
}

const STORAGE_FACILITIES_KEY = "vpf_custom_health_facilities_v2";

const CATEGORY_META: Record<
  FacilityCategory,
  {
    label: string;
    topBar: string;
    badgeClass: string;
    icon: typeof Stethoscope;
  }
> = {
  "mohalla-clinic": {
    label: "MOHALLA CLINIC / DISPENSARY",
    topBar: "bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6]",
    badgeClass: "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]",
    icon: Stethoscope,
  },
  "govt-hospital": {
    label: "GOVT HOSPITAL / POLYCLINIC",
    topBar: "bg-gradient-to-r from-[#041A3B] to-[#1E3A8A]",
    badgeClass: "bg-[#041A3B] text-white border-[#041A3B]",
    icon: Hospital,
  },
  "jan-aushadhi": {
    label: "JAN AUSHADHI KENDRA",
    topBar: "bg-gradient-to-r from-[#059669] to-[#10B981]",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    icon: Pill,
  },
};

export default function HealthSection({
  variant,
  program,
  galleryItems,
  onNavigate,
  activeTab,
  onTabChange,
  initialDirectoryCategory = "all",
}: Props) {
  const t = THEMES[variant];
  const isA = variant === "A";

  // ---------------- Directory State ----------------
  const [dirSearch, setDirSearch] = useState("");
  const [dirCategory, setDirCategory] = useState<FacilityCategory | "all">(initialDirectoryCategory);
  const [dirDistrict, setDirDistrict] = useState<DelhiDistrict | "all">("all");
  const [only24x7, setOnly24x7] = useState(false);
  const [onlyFreeLabs, setOnlyFreeLabs] = useState(false);
  const [onlySundays, setOnlySundays] = useState(false);
  const [showAddFacility, setShowAddFacility] = useState(false);

  // ---------------- Schemes State ----------------
  const [schemeAudience, setSchemeAudience] = useState<SchemeAudience | "all">("all");
  const [schemeSearch, setSchemeSearch] = useState("");

  const [customFacilities, setCustomFacilities] = useState<HealthFacility[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_FACILITIES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_FACILITIES_KEY, JSON.stringify(customFacilities));
    } catch {
      // Ignore storage quota errors
    }
  }, [customFacilities]);

  const [newFacName, setNewFacName] = useState("");
  const [newFacCategory, setNewFacCategory] = useState<FacilityCategory>("mohalla-clinic");
  const [newFacDistrict, setNewFacDistrict] = useState<DelhiDistrict>("East Delhi");
  const [newFacLocality, setNewFacLocality] = useState("");
  const [newFacPincode, setNewFacPincode] = useState("");
  const [newFacAddress, setNewFacAddress] = useState("");
  const [newFacTimings, setNewFacTimings] = useState("8:00 AM – 2:00 PM");
  const [newFacPhone, setNewFacPhone] = useState("104");
  const [newFacServices, setNewFacServices] = useState("");

  const allFacilities = useMemo(
    () => [...customFacilities, ...HEALTH_DIRECTORY],
    [customFacilities],
  );

  const districtCounts = useMemo(() => {
    const map: Record<string, number> = { all: allFacilities.length };
    for (const d of DELHI_DISTRICTS) map[d.id] = 0;
    for (const f of allFacilities) {
      map[f.district] = (map[f.district] || 0) + 1;
    }
    return map;
  }, [allFacilities]);

  const categoryCounts = useMemo(() => {
    const counts: Record<FacilityCategory | "all", number> = {
      all: 0,
      "mohalla-clinic": 0,
      "govt-hospital": 0,
      "jan-aushadhi": 0,
    };
    for (const f of allFacilities) {
      if (dirDistrict !== "all" && f.district !== dirDistrict) continue;
      counts.all += 1;
      counts[f.category] += 1;
    }
    return counts;
  }, [allFacilities, dirDistrict]);

  const filteredFacilities = useMemo(() => {
    const q = dirSearch.trim().toLowerCase();
    return allFacilities.filter((f) => {
      if (dirCategory !== "all" && f.category !== dirCategory) return false;
      if (dirDistrict !== "all" && f.district !== dirDistrict) return false;
      if (only24x7 && !f.is24x7) return false;
      if (onlyFreeLabs && !f.freeLabs) return false;
      if (onlySundays && !f.openSundays) return false;
      if (!q) return true;
      const haystack = [
        f.name,
        f.district,
        f.locality,
        f.pincode,
        f.address,
        f.landmark,
        f.costNote,
        ...f.services,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allFacilities, dirCategory, dirDistrict, only24x7, onlyFreeLabs, onlySundays, dirSearch]);

  const handleAddFacility = (e: FormEvent) => {
    e.preventDefault();
    if (!newFacName.trim() || !newFacAddress.trim()) return;
    const servicesList = newFacServices
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const created: HealthFacility = {
      id: `custom-${Date.now()}`,
      name: newFacName.trim(),
      category: newFacCategory,
      district: newFacDistrict,
      locality: newFacLocality.trim() || newFacDistrict,
      pincode: newFacPincode.trim() || "1100XX",
      address: newFacAddress.trim(),
      landmark: newFacLocality.trim() || newFacDistrict,
      timings: newFacTimings.trim() || "8:00 AM – 2:00 PM",
      daysOpen: newFacCategory === "jan-aushadhi" ? "All 7 Days" : "Mon – Sat",
      openSundays: newFacCategory === "jan-aushadhi",
      freeLabs: newFacCategory !== "jan-aushadhi",
      phone: newFacPhone.trim() || "104",
      services:
        servicesList.length > 0
          ? servicesList
          : newFacCategory === "jan-aushadhi"
            ? ["Generic Medicines", "IFA Supplements", "Suvidha Pads"]
            : ["Free Primary OPD", "Essential Medicines", "Basic Diagnostics"],
      costNote:
        newFacCategory === "jan-aushadhi"
          ? "Govt-Certified Generic Store"
          : "Free Govt Health Facility",
      mapQuery: `${newFacName.trim()} ${newFacAddress.trim()} Delhi`,
      isUserAdded: true,
    };
    setCustomFacilities((prev) => [created, ...prev]);
    setNewFacName("");
    setNewFacLocality("");
    setNewFacPincode("");
    setNewFacAddress("");
    setNewFacServices("");
    setShowAddFacility(false);
  };

  const removeCustomFacility = (id: string) => {
    setCustomFacilities((prev) => prev.filter((f) => f.id !== id));
  };

  const filteredSchemes = useMemo(() => {
    const q = schemeSearch.trim().toLowerCase();
    return HEALTH_SCHEMES.filter((s) => {
      if (schemeAudience !== "all" && s.audience !== schemeAudience) return false;
      if (!q) return true;
      const haystack = [
        s.name,
        s.authority,
        s.benefitHighlight,
        s.coverageSummary,
        s.eligibilityPill,
        ...s.eligibilityCriteria,
        ...s.documentsNeeded,
        s.howToAvail,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [schemeAudience, schemeSearch]);

  const healthPhotos = useMemo(() => {
    const seen = new Set<string>();
    const items: { src: string; title: string }[] = [];
    const add = (src: string, title: string) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      items.push({ src, title });
    };
    if (program.image) add(program.image, program.title);
    program.gallery.forEach((src, i) => add(src, `Health Camp Moment ${i + 1}`));
    galleryItems
      .filter((g) => g.tag === "Health" && g.mediaType !== "video")
      .forEach((g) => add(g.src, g.title));
    return items;
  }, [program.image, program.gallery, galleryItems]);

  return (
    <div
      className={`overflow-hidden border bg-white shadow-2xl ${t.cardBorder} ${
        isA ? "rounded-2xl" : "rounded-[2.5rem]"
      }`}
    >
      {/* Top Editorial Banner */}
      <div
        className="relative overflow-hidden px-6 py-8 text-white sm:px-9 sm:py-9"
        style={{
          background: "linear-gradient(135deg, #021028 0%, #041A3B 42%, #0F3C8C 78%, #1D4ED8 100%)",
        }}
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#38BDF8]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#60A5FA]/10 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-block px-3 py-1 text-[10px] font-black tracking-[0.24em] ${
                  isA ? "rounded bg-white text-[#041A3B] shadow" : "rounded-full bg-[#FF7A29] text-white"
                }`}
              >
                PILLAR 01 · DELHI COMMUNITY HEALTH HUB
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-wider text-[#BAE6FD]">
                ALL 11 DELHI DISTRICTS · {allFacilities.length} CENTRES
              </span>
            </div>
            <h3 className={`mt-3 text-2xl font-bold tracking-tight sm:text-3xl ${t.displayFont}`}>
              {program.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Explore our grassroots health camps and workshops, or browse free Delhi Government Mohalla Clinics, Hospitals &amp; affordable Jan Aushadhi Kendras across all 11 districts of Delhi.
            </p>
          </div>

          {/* 3-Tab Switcher */}
          <div
            role="tablist"
            aria-label="Community Health sections"
            className={`grid shrink-0 grid-cols-1 gap-1.5 border border-white/20 bg-[#021028]/55 p-1.5 backdrop-blur-xl sm:grid-cols-3 ${
              isA ? "rounded-xl" : "rounded-3xl"
            }`}
          >
            {(
              [
                { id: "work", label: "Our Work & Camps", icon: HeartPulse },
                { id: "directory", label: "All-Delhi Directory", icon: Building2 },
                { id: "schemes", label: "Free Govt Schemes", icon: ShieldCheck },
              ] as { id: HealthTab; label: string; icon: typeof HeartPulse }[]
            ).map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center justify-center gap-2 px-4 py-3 text-xs font-black tracking-wide transition-all sm:text-[12.5px] ${
                    isA ? "rounded-lg" : "rounded-full"
                  } ${
                    selected
                      ? "bg-white text-[#041A3B] shadow-lg"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${selected ? "text-[#1D4ED8]" : ""}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-gradient-to-b from-[#F8FBFF]/60 to-white p-5 sm:p-8 lg:p-10">
        <AnimatePresence mode="wait">
          {/* ============================================================== */}
          {/* TAB 1: OUR WORK & CAMPS                                        */}
          {/* ============================================================== */}
          {activeTab === "work" && (
            <motion.div
              key="health-work"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="space-y-4">
                  <div
                    className={`relative min-h-[290px] overflow-hidden border shadow-lg sm:min-h-[360px] ${t.cardBorder} ${
                      isA ? "rounded-2xl" : "rounded-3xl"
                    }`}
                    style={
                      healthPhotos[0] || program.videos.length > 0
                        ? undefined
                        : { background: `linear-gradient(135deg, ${program.colorA}, ${program.colorB})` }
                    }
                  >
                    {healthPhotos[0] ? (
                      <img
                        src={healthPhotos[0].src}
                        alt={healthPhotos[0].title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : program.videos.length > 0 ? (
                      <video
                        src={program.videos[0]}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full min-h-[320px] flex-col items-center justify-center p-8 text-center text-white">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                          <HeartPulse className="h-8 w-8" />
                        </div>
                        <p className="mt-4 text-xs font-black tracking-[0.28em] text-[#93C5FD]">
                          PREVENTIVE &amp; COMMUNITY HEALTH
                        </p>
                        <p className="mt-2 max-w-sm text-lg font-bold text-white/95">
                          First aid workshops, screening drives, and Delhi public clinic navigation
                        </p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041A3B]/90 via-[#041A3B]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <span className="inline-block rounded bg-white/95 px-2.5 py-1 text-[10px] font-black tracking-[0.2em] text-[#041A3B]">
                        DELHI NCR · COMMUNITY CARE
                      </span>
                      <p className="mt-2 text-xl font-bold italic">“{program.tagline}”</p>
                    </div>
                  </div>

                  {healthPhotos.length > 1 && (
                    <div className="grid grid-cols-3 gap-3">
                      {healthPhotos.slice(0, 3).map((item) => (
                        <div
                          key={item.src}
                          className={`overflow-hidden border shadow-sm ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}
                        >
                          <img src={item.src} alt={item.title} className="h-24 w-full object-cover" />
                        </div>
                      ))}
                    </div>
                  )}

                  {program.videos.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[11px] font-black tracking-[0.25em] text-[#1D4ED8]">
                        HEALTH WORKSHOP VIDEOS
                      </p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {program.videos.map((vid) => (
                          <video
                            key={vid}
                            src={vid}
                            controls
                            playsInline
                            preload="metadata"
                            className={`aspect-video w-full bg-black object-cover shadow-md ${isA ? "rounded-xl" : "rounded-2xl"}`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-between gap-6">
                  <div>
                    <p className={`text-[11px] font-black tracking-[0.28em] ${isA ? "text-[#1D4ED8]" : "text-[#FF7A29]"}`}>
                      {program.short.toUpperCase()}
                    </p>
                    <div className="mt-4 space-y-3">
                      {program.points.map((pt) => (
                        <div
                          key={pt}
                          className={`flex items-start gap-3 border p-4 shadow-sm ${
                            isA ? "rounded-xl border-[#DCE4F0] bg-white" : "rounded-2xl border-[#065F46]/10 bg-[#F7FCF9]"
                          }`}
                        >
                          <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${isA ? "text-[#1D4ED8]" : "text-[#065F46]"}`} />
                          <p className="text-sm leading-relaxed text-slate-700">{pt}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Directory & Schemes Launch Cards */}
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => onTabChange("directory")}
                      className="group relative overflow-hidden rounded-2xl border border-[#BFDBFE] bg-gradient-to-br from-[#EFF6FF] to-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:shadow-lg"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#041A3B] text-white shadow">
                          <Building2 className="h-5 w-5" />
                        </span>
                        <ArrowRight className="h-4 w-4 text-[#1D4ED8] transition-transform group-hover:translate-x-1" />
                      </div>
                      <p className="mt-3.5 text-sm font-black text-[#041A3B]">
                        All-Delhi Health Directory
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {allFacilities.length} Govt Clinics, Hospitals &amp; Jan Aushadhi Kendras across all 11 Delhi districts.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => onTabChange("schemes")}
                      className="group relative overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 to-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-lg"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white shadow">
                          <ShieldCheck className="h-5 w-5" />
                        </span>
                        <ArrowRight className="h-4 w-4 text-emerald-700 transition-transform group-hover:translate-x-1" />
                      </div>
                      <p className="mt-3.5 text-sm font-black text-[#041A3B]">
                        Free Govt Schemes &amp; Eligibility
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        PM-JAY ₹10L, Vay Vandana 70+, EWS Private Quota, DAK &amp; Farishtey eligibility guide.
                      </p>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate("contact")}
                      className={`group flex items-center gap-2 px-6 py-3 text-xs font-black shadow-md ${t.btnPrimary} ${
                        isA ? "rounded-lg" : "rounded-full"
                      }`}
                    >
                      ORGANISE A HEALTH CAMP <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate("gallery")}
                      className={`flex items-center gap-2 border-2 px-5 py-2.5 text-xs font-black ${
                        isA ? "rounded-lg" : "rounded-full"
                      } ${t.btnGhost}`}
                    >
                      <Camera className="h-4 w-4" /> VIEW PHOTOS
                    </button>
                  </div>
                </div>
              </div>

              {/* Helplines Strip */}
              <div className="rounded-2xl border border-[#DCE4F0] bg-white p-5 shadow-sm">
                <p className="text-[11px] font-black tracking-[0.22em] text-[#1D4ED8]">
                  DELHI &amp; NATIONAL PUBLIC HEALTH HELPLINES
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { code: "102 / 108", title: "Free Ambulance", note: "CATS / Maternal & Trauma Emergency" },
                    { code: "104", title: "Delhi Health Helpline", note: "Mohalla Clinic & medical guidance" },
                    { code: "1800-180-8080", title: "Jan Aushadhi Helpline", note: "Store locator & generic medicine info" },
                    { code: "112", title: "Unified Emergency", note: "24×7 Ambulance, Police & Fire" },
                  ].map((h) => (
                    <div
                      key={h.code}
                      className="rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] px-4 py-3"
                    >
                      <p className="text-base font-black text-[#041A3B]">{h.code}</p>
                      <p className="text-xs font-bold text-[#1D4ED8]">{h.title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-500">{h.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ============================================================== */}
          {/* TAB 2: ALL-DELHI HEALTH DIRECTORY                              */}
          {/* ============================================================== */}
          {activeTab === "directory" && (
            <motion.div
              key="health-directory"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-7"
            >
              {/* Header Bar */}
              <div className="flex flex-col gap-4 border-b border-[#DCE4F0] pb-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DBEAFE] px-3 py-1 text-[10px] font-black tracking-[0.2em] text-[#041A3B]">
                    <Compass className="h-3.5 w-3.5 text-[#1D4ED8]" /> COMPLETE NCT OF DELHI COVERAGE · 11 DISTRICTS
                  </span>
                  <h4 className={`mt-2.5 text-xl font-black sm:text-2xl ${t.primaryText}`}>
                    Delhi Government Clinics, Hospitals &amp; Jan Aushadhi Kendras
                  </h4>
                  <p className="mt-1 max-w-3xl text-sm text-slate-600">
                    Pick any of Delhi&apos;s 11 districts or search by neighbourhood, pin code (110001–110096), or generic medicine (IFA, Suvidha, Metformin, Hb test).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddFacility((v) => !v)}
                  className={`inline-flex shrink-0 items-center gap-2 self-start px-4 py-2.5 text-xs font-black shadow-sm transition ${
                    showAddFacility
                      ? "border border-[#DCE4F0] bg-white text-[#041A3B]"
                      : "bg-[#041A3B] text-white hover:bg-[#1D4ED8]"
                  } ${isA ? "rounded-xl" : "rounded-full"}`}
                >
                  {showAddFacility ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {showAddFacility ? "CLOSE FORM" : "ADD LOCAL CENTRE"}
                </button>
              </div>

              {/* Collapsible Add Local Centre Form */}
              <AnimatePresence>
                {showAddFacility && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleAddFacility}
                    className="overflow-hidden rounded-2xl border-2 border-[#93C5FD] bg-white p-5 shadow-md"
                  >
                    <p className="text-xs font-black tracking-[0.18em] text-[#1D4ED8]">
                      ADD A DELHI CLINIC OR JAN AUSHADHI KENDRA (SAVED LOCALLY)
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-[#041A3B]">Centre Name *</label>
                        <input
                          required
                          value={newFacName}
                          onChange={(e) => setNewFacName(e.target.value)}
                          placeholder="e.g., Jan Aushadhi Kendra — Saket"
                          className="mt-1 w-full rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#1D4ED8] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#041A3B]">Category</label>
                        <select
                          value={newFacCategory}
                          onChange={(e) => setNewFacCategory(e.target.value as FacilityCategory)}
                          className="mt-1 w-full rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#1D4ED8]"
                        >
                          <option value="mohalla-clinic">Mohalla Clinic / Govt Dispensary</option>
                          <option value="govt-hospital">Govt Hospital / Polyclinic</option>
                          <option value="jan-aushadhi">Jan Aushadhi Kendra (PMBJK)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#041A3B]">Delhi District</label>
                        <select
                          value={newFacDistrict}
                          onChange={(e) => setNewFacDistrict(e.target.value as DelhiDistrict)}
                          className="mt-1 w-full rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#1D4ED8]"
                        >
                          {DELHI_DISTRICTS.map((d) => (
                            <option key={d.id} value={d.id}>
                              {d.id}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#041A3B]">Locality</label>
                        <input
                          value={newFacLocality}
                          onChange={(e) => setNewFacLocality(e.target.value)}
                          placeholder="e.g., Saket / Hauz Khas"
                          className="mt-1 w-full rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#041A3B]">Pin Code</label>
                        <input
                          value={newFacPincode}
                          onChange={(e) => setNewFacPincode(e.target.value)}
                          placeholder="110017"
                          className="mt-1 w-full rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-[#041A3B]">Full Address *</label>
                        <input
                          required
                          value={newFacAddress}
                          onChange={(e) => setNewFacAddress(e.target.value)}
                          placeholder="Street, block/sector, Delhi"
                          className="mt-1 w-full rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#041A3B]">Timings</label>
                        <input
                          value={newFacTimings}
                          onChange={(e) => setNewFacTimings(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#041A3B]">Phone / Helpline</label>
                        <input
                          value={newFacPhone}
                          onChange={(e) => setNewFacPhone(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-[#041A3B]">
                          Services / Medicines (comma-separated)
                        </label>
                        <input
                          value={newFacServices}
                          onChange={(e) => setNewFacServices(e.target.value)}
                          placeholder="Free OPD, Hb blood test, IFA tablets, Suvidha pads"
                          className="mt-1 w-full rounded-xl border border-[#DCE4F0] bg-[#F8FBFF] px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#1D4ED8]"
                        />
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <button
                        type="submit"
                        className="rounded-xl bg-[#041A3B] px-5 py-2.5 text-xs font-black text-white shadow hover:bg-[#1D4ED8]"
                      >
                        SAVE TO DELHI DIRECTORY
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* 11-District Interactive Delhi Selector */}
              <div className="rounded-2xl border border-[#DCE4F0] bg-white p-4 shadow-sm sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] font-black tracking-[0.2em] text-[#1D4ED8]">
                    SELECT DELHI REVENUE DISTRICT
                  </p>
                  {dirDistrict !== "all" && (
                    <button
                      type="button"
                      onClick={() => setDirDistrict("all")}
                      className="text-xs font-bold text-[#1D4ED8] hover:underline"
                    >
                      Show all 11 districts
                    </button>
                  )}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                  <button
                    type="button"
                    onClick={() => setDirDistrict("all")}
                    className={`flex flex-col justify-between rounded-xl border-2 p-2.5 text-left transition ${
                      dirDistrict === "all"
                        ? "border-[#041A3B] bg-[#041A3B] text-white shadow-md"
                        : "border-[#DCE4F0] bg-[#F8FBFF] text-[#041A3B] hover:border-[#93C5FD] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-black">All Delhi</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                          dirDistrict === "all" ? "bg-white/20 text-white" : "bg-[#DBEAFE] text-[#1D4ED8]"
                        }`}
                      >
                        {districtCounts.all}
                      </span>
                    </div>
                    <span className={`mt-1 text-[10px] ${dirDistrict === "all" ? "text-white/75" : "text-slate-500"}`}>
                      11 Districts Covered
                    </span>
                  </button>

                  {DELHI_DISTRICTS.map((d) => {
                    const active = dirDistrict === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDirDistrict(d.id)}
                        className={`flex flex-col justify-between rounded-xl border-2 p-2.5 text-left transition ${
                          active
                            ? "border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-md"
                            : "border-[#DCE4F0] bg-white text-[#041A3B] hover:border-[#93C5FD] hover:bg-[#F8FBFF]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="truncate text-xs font-black">{d.short}</span>
                          <span
                            className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                              active ? "bg-white/20 text-white" : "bg-[#EFF6FF] text-[#1D4ED8]"
                            }`}
                          >
                            {districtCounts[d.id] || 0}
                          </span>
                        </div>
                        <span
                          className={`mt-1 truncate text-[10px] ${
                            active ? "text-white/80" : "text-slate-400"
                          }`}
                          title={d.areas}
                        >
                          {d.areas}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Search + Category Cards + Quick Attribute Chips */}
              <div className="space-y-3">
                <div className="flex flex-col gap-3 lg:flex-row">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="search"
                      value={dirSearch}
                      onChange={(e) => setDirSearch(e.target.value)}
                      placeholder="Search hospital, Mohalla Clinic, Jan Aushadhi, area (Dwarka, Rohini, AIIMS, Saket, Mayur Vihar), pin code or medicine..."
                      className="w-full rounded-xl border border-[#DCE4F0] bg-white py-3 pl-11 pr-4 text-sm text-[#041A3B] shadow-sm outline-none transition focus:border-[#1D4ED8]"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setOnly24x7((v) => !v)}
                      className={`rounded-xl border px-3.5 py-2.5 text-xs font-black transition ${
                        only24x7
                          ? "border-[#041A3B] bg-[#041A3B] text-white"
                          : "border-[#DCE4F0] bg-white text-slate-700 hover:border-[#93C5FD]"
                      }`}
                    >
                      24×7 Emergency
                    </button>
                    <button
                      type="button"
                      onClick={() => setOnlyFreeLabs((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-black transition ${
                        onlyFreeLabs
                          ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                          : "border-[#DCE4F0] bg-white text-slate-700 hover:border-[#93C5FD]"
                      }`}
                    >
                      <FlaskConical className="h-3.5 w-3.5" /> Free Lab Tests
                    </button>
                    <button
                      type="button"
                      onClick={() => setOnlySundays((v) => !v)}
                      className={`rounded-xl border px-3.5 py-2.5 text-xs font-black transition ${
                        onlySundays
                          ? "border-emerald-700 bg-emerald-700 text-white"
                          : "border-[#DCE4F0] bg-white text-slate-700 hover:border-emerald-300"
                      }`}
                    >
                      Open Sundays
                    </button>
                  </div>
                </div>

                {/* Category Filter Tabs */}
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {FACILITY_CATEGORIES.map((cat) => {
                    const active = dirCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setDirCategory(cat.id)}
                        className={`flex items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-left transition ${
                          active
                            ? "border-[#041A3B] bg-[#041A3B] text-white shadow-md"
                            : "border-[#DCE4F0] bg-white text-[#041A3B] hover:border-[#93C5FD] hover:bg-[#F8FBFF]"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-black">{cat.label}</p>
                          <p className={`truncate text-[11px] ${active ? "text-white/75" : "text-slate-500"}`}>
                            {cat.description}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-black ${
                            active ? "bg-white/20 text-white" : "bg-[#EFF6FF] text-[#1D4ED8]"
                          }`}
                        >
                          {categoryCounts[cat.id]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Results Count Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <p>
                  Showing <strong className="text-[#041A3B]">{filteredFacilities.length}</strong> verified health centres
                  {dirDistrict !== "all" ? (
                    <>
                      {" "}in <strong className="text-[#1D4ED8]">{dirDistrict}</strong>
                    </>
                  ) : (
                    " across all 11 Delhi districts"
                  )}
                </p>
                {(dirSearch || dirDistrict !== "all" || dirCategory !== "all" || only24x7 || onlyFreeLabs || onlySundays) && (
                  <button
                    type="button"
                    onClick={() => {
                      setDirSearch("");
                      setDirCategory("all");
                      setDirDistrict("all");
                      setOnly24x7(false);
                      setOnlyFreeLabs(false);
                      setOnlySundays(false);
                    }}
                    className="font-black text-[#1D4ED8] hover:underline"
                  >
                    Clear all filters
                  </button>
                )}
              </div>

              {/* Facility Cards Grid */}
              {filteredFacilities.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#BFDBFE] bg-white p-10 text-center">
                  <Building2 className="mx-auto h-9 w-9 text-[#1D4ED8]/50" />
                  <p className="mt-3 text-base font-black text-[#041A3B]">No facilities match those filters</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try switching to &ldquo;All Delhi&rdquo; or turning off one of the quick filters (24×7 / Open Sundays).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDirSearch("");
                      setDirCategory("all");
                      setDirDistrict("all");
                      setOnly24x7(false);
                      setOnlyFreeLabs(false);
                      setOnlySundays(false);
                    }}
                    className="mt-4 rounded-xl bg-[#041A3B] px-5 py-2 text-xs font-black text-white"
                  >
                    RESET FILTERS
                  </button>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredFacilities.map((f) => {
                    const meta = CATEGORY_META[f.category];
                    const CatIcon = meta.icon;
                    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.mapQuery)}`;
                    const firstPhone = f.phone.split("/")[0].replace(/[^+\d]/g, "");
                    return (
                      <div
                        key={f.id}
                        className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE4F0] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#93C5FD] hover:shadow-lg"
                      >
                        <div className={`h-1.5 w-full ${meta.topBar}`} />

                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-black tracking-wider ${meta.badgeClass}`}
                              >
                                <CatIcon className="h-3 w-3" />
                                {meta.label}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[10.5px] font-bold text-slate-700">
                                  {f.district} · {f.pincode}
                                </span>
                                {f.isUserAdded && (
                                  <button
                                    type="button"
                                    onClick={() => removeCustomFacility(f.id)}
                                    title="Remove custom centre"
                                    className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>

                            <h5 className={`mt-3 text-[15px] font-black leading-snug sm:text-base ${t.primaryText}`}>
                              {f.name}
                            </h5>

                            <div className="mt-2 flex flex-wrap gap-1.5">
                              <span className="rounded-md bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                                {f.costNote}
                              </span>
                              {f.is24x7 && (
                                <span className="rounded-md bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-700">
                                  24×7 Emergency
                                </span>
                              )}
                              {f.freeLabs && (
                                <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-700">
                                  Free Lab Tests
                                </span>
                              )}
                              {f.openSundays && !f.is24x7 && (
                                <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                                  Open Sundays
                                </span>
                              )}
                            </div>

                            <div className="mt-3.5 space-y-2 text-xs text-slate-600">
                              <p className="flex items-start gap-2">
                                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                                <span>
                                  {f.address}{" "}
                                  <span className="font-semibold text-slate-400">({f.landmark})</span>
                                </span>
                              </p>
                              <p className="flex items-start gap-2">
                                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                                <span>
                                  <strong className="text-[#041A3B]">{f.timings}</strong> · {f.daysOpen}
                                </span>
                              </p>
                              <p className="flex items-center gap-2">
                                <Phone className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                                {firstPhone ? (
                                  <a
                                    href={`tel:${firstPhone}`}
                                    className="font-semibold text-[#041A3B] hover:text-[#1D4ED8] hover:underline"
                                  >
                                    {f.phone}
                                  </a>
                                ) : (
                                  <span>{f.phone}</span>
                                )}
                              </p>
                            </div>

                            <div className="mt-3.5 flex flex-wrap gap-1.5">
                              {f.services.map((srv) => (
                                <span
                                  key={srv}
                                  className="rounded-lg border border-[#DCE4F0] bg-[#F8FBFF] px-2.5 py-1 text-[11px] font-medium text-slate-700"
                                >
                                  {srv}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                            <a
                              href={mapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#041A3B] px-4 py-2 text-[11px] font-black text-white shadow-sm transition hover:bg-[#1D4ED8]"
                            >
                              <MapPin className="h-3.5 w-3.5" /> DIRECTIONS IN MAPS
                              <ExternalLink className="h-3 w-3" />
                            </a>
                            <span className="text-[11px] font-semibold text-slate-400">
                              {f.locality}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Jan Aushadhi Generic Essentials Spotlight */}
              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-[#F8FBFF] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-black tracking-[0.2em] text-emerald-800">
                      <Pill className="h-4 w-4" /> JAN AUSHADHI COMMUNITY ESSENTIALS
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#041A3B]">
                      Key affordable generics available at PMBJK stores across Delhi
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDirCategory("jan-aushadhi")}
                    className="rounded-xl bg-emerald-700 px-3.5 py-2 text-[11px] font-black text-white hover:bg-emerald-800"
                  >
                    FILTER JAN AUSHADHI STORES
                  </button>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {JAN_AUSHADHI_ESSENTIALS.map((item) => (
                    <div key={item.name} className="rounded-xl border border-emerald-200/80 bg-white p-3.5 shadow-sm">
                      <p className="text-xs font-black text-[#041A3B]">{item.name}</p>
                      <p className="mt-0.5 text-[11px] font-medium text-slate-500">{item.composition}</p>
                      <p className="mt-2 text-[11px] text-slate-600">{item.useCase}</p>
                      <p className="mt-2 inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-[10.5px] font-black text-emerald-800">
                        {item.typicalBenefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Government Portals */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[#1D4ED8]">
                    <ShieldCheck className="h-4 w-4" /> OFFICIAL DELHI &amp; INDIA PORTALS (PIN-CODE LOOKUP)
                  </p>
                  <span className="rounded-full bg-[#DBEAFE] px-3 py-0.5 text-[10px] font-black tracking-wider text-[#041A3B]">
                    LIVE VERIFICATION
                  </span>
                </div>
                <div className="mt-3 grid gap-3.5 sm:grid-cols-2">
                  {OFFICIAL_HEALTH_PORTALS.map((portal) => (
                    <a
                      key={portal.title}
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-2xl border border-[#DCE4F0] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-block rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-black tracking-wider text-[#1D4ED8]">
                            {portal.provider.toUpperCase()} · {portal.tag.toUpperCase()}
                          </span>
                          <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-[#1D4ED8]" />
                        </div>
                        <p className={`mt-2 text-sm font-black group-hover:text-[#1D4ED8] ${t.primaryText}`}>
                          {portal.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">{portal.description}</p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-black tracking-wide text-[#1D4ED8]">
                        OPEN OFFICIAL PORTAL <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ============================================================== */}
          {/* TAB 3: FREE GOVT TREATMENT SCHEMES & ELIGIBILITY               */}
          {/* ============================================================== */}
          {activeTab === "schemes" && (
            <motion.div
              key="health-schemes"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-7"
            >
              {/* Header */}
              <div className="flex flex-col gap-3 border-b border-[#DCE4F0] pb-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-black tracking-[0.2em] text-emerald-800 border border-emerald-200">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" /> PUBLIC HEALTH AWARENESS · DELHI &amp; CENTRAL GOVT
                  </span>
                  <h4 className={`mt-2.5 text-xl font-black sm:text-2xl ${t.primaryText}`}>
                    Free Government Treatment Schemes &amp; Eligibility Guide
                  </h4>
                  <p className="mt-1 max-w-3xl text-sm text-slate-600">
                    Know your rights to free or cashless medical care across Delhi — compare coverage, exact eligibility criteria, and documents required in one uncluttered view.
                  </p>
                </div>
                <div className="rounded-xl border border-[#DCE4F0] bg-white px-4 py-2.5 text-xs text-slate-600 shadow-sm">
                  PM-JAY Helpline: <strong className="text-[#041A3B]">14555</strong> · Delhi Health: <strong className="text-[#041A3B]">104</strong>
                </div>
              </div>

              {/* Filter Toolbar */}
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap gap-2">
                  {SCHEME_AUDIENCE_FILTERS.map((f) => {
                    const active = schemeAudience === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setSchemeAudience(f.id)}
                        className={`rounded-full px-3.5 py-2 text-xs font-black transition ${
                          active
                            ? "bg-[#041A3B] text-white shadow-sm"
                            : "border border-[#DCE4F0] bg-white text-slate-700 hover:border-[#93C5FD] hover:bg-[#F8FBFF]"
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={schemeSearch}
                    onChange={(e) => setSchemeSearch(e.target.value)}
                    placeholder="Search scheme, age 70+, EWS, MRI..."
                    className="w-full rounded-xl border border-[#DCE4F0] bg-white py-2.5 pl-10 pr-4 text-xs text-[#041A3B] shadow-sm outline-none focus:border-[#1D4ED8]"
                  />
                </div>
              </div>

              {/* Desktop Column Header Strip */}
              <div className="hidden rounded-xl border border-[#DCE4F0] bg-[#EFF6FF]/80 px-6 py-3 text-[11px] font-black tracking-[0.18em] text-[#041A3B] lg:grid lg:grid-cols-[1fr_1.15fr_0.95fr] lg:gap-8">
                <span>SCHEME &amp; FREE TREATMENT</span>
                <span className="flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5 text-[#1D4ED8]" /> WHO IS ELIGIBLE
                </span>
                <span className="flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-[#1D4ED8]" /> DOCUMENTS &amp; HOW TO AVAIL
                </span>
              </div>

              {/* Spacious 3-Column Scheme Rows */}
              {filteredSchemes.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#BFDBFE] bg-white p-10 text-center">
                  <ShieldCheck className="mx-auto h-9 w-9 text-[#1D4ED8]/50" />
                  <p className="mt-3 text-base font-black text-[#041A3B]">No matching schemes found</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSchemeAudience("all");
                      setSchemeSearch("");
                    }}
                    className="mt-3 rounded-xl bg-[#041A3B] px-5 py-2 text-xs font-black text-white"
                  >
                    SHOW ALL SCHEMES
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredSchemes.map((scheme) => (
                    <div
                      key={scheme.id}
                      className="rounded-2xl border border-[#DCE4F0] bg-white p-5 shadow-sm transition hover:border-[#93C5FD] hover:shadow-md sm:p-6"
                    >
                      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr_0.95fr] lg:gap-8 lg:divide-x lg:divide-slate-100">
                        {/* Column 1: Scheme & Coverage */}
                        <div className="space-y-2.5">
                          <span className="inline-block rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-black tracking-wider text-[#1D4ED8]">
                            {scheme.authority.toUpperCase()}
                          </span>
                          <h5 className={`text-base font-black leading-snug sm:text-[17px] ${t.primaryText}`}>
                            {scheme.name}
                          </h5>
                          <p className="inline-block rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-800">
                            {scheme.benefitHighlight}
                          </p>
                          <p className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                            {scheme.coverageSummary}
                          </p>
                        </div>

                        {/* Column 2: Eligibility Criteria */}
                        <div className="space-y-3 border-t border-slate-100 pt-4 lg:border-t-0 lg:pl-8 lg:pt-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[10.5px] font-black tracking-[0.16em] text-slate-400 lg:hidden">
                              ELIGIBILITY CRITERIA
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#F4F8FF] px-3 py-1 text-[11px] font-black text-[#041A3B]">
                              <UserCheck className="h-3.5 w-3.5 text-[#1D4ED8]" />
                              {scheme.eligibilityPill}
                            </span>
                          </div>
                          <ul className="space-y-2">
                            {scheme.eligibilityCriteria.map((criterion) => (
                              <li
                                key={criterion}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                <span>{criterion}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Column 3: Documents & How to Avail */}
                        <div className="flex flex-col justify-between gap-4 border-t border-slate-100 pt-4 lg:border-t-0 lg:pl-8 lg:pt-0">
                          <div className="space-y-3">
                            <span className="block text-[10.5px] font-black tracking-[0.16em] text-slate-400 lg:hidden">
                              DOCUMENTS &amp; HOW TO AVAIL
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {scheme.documentsNeeded.map((doc) => (
                                <span
                                  key={doc}
                                  className="rounded-lg border border-[#DCE4F0] bg-[#F8FBFF] px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                                >
                                  {doc}
                                </span>
                              ))}
                            </div>
                            <p className="text-xs leading-relaxed text-slate-600">{scheme.howToAvail}</p>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <a
                              href={scheme.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#041A3B] px-3.5 py-2 text-[11px] font-black text-white shadow-sm transition hover:bg-[#1D4ED8]"
                            >
                              {scheme.portalLabel}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                            <button
                              type="button"
                              onClick={() => {
                                setDirCategory(scheme.suggestedCategory);
                                onTabChange("directory");
                              }}
                              className="inline-flex items-center gap-1 text-[11px] font-black text-[#1D4ED8] hover:underline"
                            >
                              Find Delhi centres <ArrowRight className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Advisory Note */}
              <p className="rounded-xl border border-[#DCE4F0] bg-white px-4 py-3 text-[11px] leading-relaxed text-slate-500">
                <strong className="text-[#041A3B]">Awareness &amp; Verification Note:</strong>{" "}
                Scheme income ceilings, empanelled hospital lists, and card procedures are governed by the Delhi Directorate General of Health Services (DGHS) and the National Health Authority (NHA). Confirm live hospital empanelment on{" "}
                <a
                  href="https://beneficiary.nha.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#1D4ED8] underline"
                >
                  beneficiary.nha.gov.in
                </a>{" "}
                or{" "}
                <a
                  href="https://health.delhi.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#1D4ED8] underline"
                >
                  health.delhi.gov.in
                </a>{" "}
                before admission, or call <strong>14555</strong> / <strong>104</strong>.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
