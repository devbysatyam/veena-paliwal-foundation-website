import { useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartPulse,
  Sprout,
  BookOpen,
  Scale,
  Coins,
  Users,
  Stethoscope,
  GraduationCap,
  HandHeart,
  BadgeIndianRupee,
  CheckCircle2,
  Send,
  Loader2,
  AlertCircle,
  ArrowRight,
  MapPin,
  Clock,
  Sparkles,
} from "lucide-react";
import { Reveal, SectionHeading, PageHero } from "../components/ui";
import { THEMES, type Variant } from "../themes";
import { useSiteMedia } from "../context/SiteMediaContext";
import {
  FEE_PREFERENCES,
  VOLUNTEER_AVAILABILITIES,
  VOLUNTEER_ROLES,
  VOLUNTEER_SECTORS,
  isValidEmail,
  isValidPhoneNumber,
  submitVolunteerForm,
  type FeePreference,
  type VolunteerAvailability,
  type VolunteerRole,
  type VolunteerSector,
} from "../services/contactApi";

interface SectorCardItem {
  sector: VolunteerSector;
  defaultRole: VolunteerRole;
  icon: typeof HeartPulse;
  badge: string;
  roles: string[];
  description: string;
}

const SECTOR_CARDS: SectorCardItem[] = [
  {
    sector: "Health & Wellness",
    defaultRole: "Doctor / Medical Specialist",
    icon: HeartPulse,
    badge: "PILLAR 01",
    roles: ["Doctors & Physicians", "Nurses & Paramedics", "First-Aid Trainers", "Nutrition & Eye Specialists"],
    description:
      "Lead health check-up camps, eye screenings, maternal counselling, and first-aid workshops for teachers and families.",
  },
  {
    sector: "Environmental Sustainability",
    defaultRole: "Trainer / Workshop Facilitator",
    icon: Sprout,
    badge: "PILLAR 02",
    roles: ["Eco-Club Trainers", "Plantation Coordinators", "Waste & Compost Guides", "Urban Greening Volunteers"],
    description:
      "Organise native tree plantation drives, school eco-clubs, kitchen gardens, and clean-neighbourhood awareness.",
  },
  {
    sector: "Education & Skill Development",
    defaultRole: "Teacher / Academic Mentor",
    icon: BookOpen,
    badge: "PILLAR 03",
    roles: ["School Teachers & Tutors", "Digital Literacy Trainers", "Spoken-English Coaches", "Career & Stream Mentors"],
    description:
      "Support after-school learning centres, foundational literacy, computer skills, and stream guidance for students.",
  },
  {
    sector: "Legal Aid & Advocacy",
    defaultRole: "Advocate / Paralegal Guide",
    icon: Scale,
    badge: "PILLAR 04",
    roles: ["Advocates & Lawyers", "Paralegal Volunteers", "Rights & Scheme Trainers", "Documentation Helpers"],
    description:
      "Conduct free legal guidance clinics and help women, senior citizens, and families access welfare entitlements.",
  },
  {
    sector: "Livelihoods & Microfinance",
    defaultRole: "Skill / SHG / Livelihood Mentor",
    icon: Coins,
    badge: "PILLAR 05",
    roles: ["Tailoring & Craft Trainers", "SHG & Finance Mentors", "Micro-Enterprise Coaches", "Community & Animal Care"],
    description:
      "Train women's self-help groups in marketable skills, financial discipline, and compassionate community drives.",
  },
  {
    sector: "Local Community & Field Support",
    defaultRole: "Local Community Volunteer / Helper",
    icon: Users,
    badge: "LOCAL PEOPLE",
    roles: ["East Delhi & NCR Residents", "College Students & Youth", "Homemakers & Retired Elders", "Camp & Logistics Helpers"],
    description:
      "Local people from the neighbourhood who help coordinate camps, mobilise families, distribute kits, and support field events.",
  },
];

interface VolunteerFormState {
  full_name: string;
  mobile_number: string;
  email: string;
  locality: string;
  sector: VolunteerSector;
  role: VolunteerRole;
  qualification: string;
  availability: VolunteerAvailability;
  fee_preference: FeePreference;
  expected_fee: string;
  notes: string;
  website: string;
}

const INITIAL_FORM: VolunteerFormState = {
  full_name: "",
  mobile_number: "",
  email: "",
  locality: "",
  sector: VOLUNTEER_SECTORS[0],
  role: VOLUNTEER_ROLES[0],
  qualification: "",
  availability: VOLUNTEER_AVAILABILITIES[0],
  fee_preference: FEE_PREFERENCES[0],
  expected_fee: "",
  notes: "",
  website: "",
};

export default function VolunteerPage({ variant }: { variant: Variant }) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const { slots } = useSiteMedia();
  const formSectionRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState<VolunteerFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const set =
    <K extends keyof VolunteerFormState>(k: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = e.target.value as VolunteerFormState[K];
      setForm((prev) => ({
        ...prev,
        [k]: value,
        ...(k === "fee_preference" && value === "Unpaid / Pure Seva (No fee)" ? { expected_fee: "" } : {}),
      }));
      if (errors[k]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[k];
          return next;
        });
      }
      if (submitError) setSubmitError(null);
    };

  const selectSectorFromCard = (sector: VolunteerSector, defaultRole: VolunteerRole) => {
    setSent(false);
    setSubmitError(null);
    setForm((prev) => ({ ...prev, sector, role: defaultRole }));
    formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const errs: Record<string, string> = {};
    const trimmedName = form.full_name.trim();
    const trimmedLocality = form.locality.trim();
    const trimmedQualification = form.qualification.trim();
    const trimmedExpectedFee = form.expected_fee.trim();
    const needsFeeAmount = form.fee_preference !== "Unpaid / Pure Seva (No fee)";

    if (trimmedName.length < 2) {
      errs.full_name = "Please enter your full name (at least 2 characters).";
    } else if (trimmedName.length > 120) {
      errs.full_name = "Full name must be 120 characters or fewer.";
    }

    if (!isValidPhoneNumber(form.mobile_number)) {
      errs.mobile_number = "Enter a valid 10-digit Indian or international mobile number.";
    }

    if (!isValidEmail(form.email)) {
      errs.email = "Enter a valid email address or leave it blank.";
    }

    if (trimmedLocality.length < 2) {
      errs.locality = "Please enter your neighbourhood, area, or city.";
    }

    if (trimmedQualification.length < 2) {
      errs.qualification = "Please share your profession, skills, or how you can help.";
    }

    if (needsFeeAmount && trimmedExpectedFee.length > 120) {
      errs.expected_fee = "Please keep the expected fee note under 120 characters.";
    }

    if (form.notes.trim().length > 1000) {
      errs.notes = "Additional notes must be 1000 characters or fewer.";
    }

    setErrors(errs);
    setSubmitError(null);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      await submitVolunteerForm({
        website: form.website,
        full_name: trimmedName,
        mobile_number: form.mobile_number,
        email: form.email,
        locality: trimmedLocality,
        sector: form.sector,
        role: form.role,
        qualification: trimmedQualification,
        availability: form.availability,
        fee_preference: form.fee_preference,
        expected_fee: form.expected_fee,
        notes: form.notes,
      });
      setSent(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to submit your volunteer registration right now. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls = (bad?: string) =>
    `w-full border-2 bg-white px-4 py-3 text-sm font-medium text-slate-800 outline-none transition placeholder:text-slate-400 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70 ${
      isA ? "rounded-lg" : "rounded-2xl"
    } ${
      bad
        ? "border-red-400 focus:border-red-500"
        : isA
          ? "border-[#DCE4F0] focus:border-[#041A3B]"
          : "border-[#065F46]/15 focus:border-[#FF7A29]"
    }`;

  const showsExpectedFee = form.fee_preference !== "Unpaid / Pure Seva (No fee)";

  return (
    <div className={`${t.pageBg} transition-colors duration-500`}>
      <PageHero
        variant={variant}
        eyebrow="VOLUNTEER WITH US · FIVE SECTORS & LOCAL COMMUNITY"
        title={
          isA ? (
            <>
              Step forward to <em className="text-[#93C5FD]">serve &amp; uplift</em>
            </>
          ) : (
            <>Step forward to serve &amp; uplift 🤝</>
          )
        }
        subtitle="Doctors, trainers, teachers, legal guides, skill mentors, and local citizens — join any of our five pillars or neighbourhood drives. Small negotiable honorariums can be discussed if requested."
        image={slots.aboutHero || slots.contactHero}
      />

      {/* ================= WHO CAN VOLUNTEER (5 SECTORS + LOCAL PEOPLE) ================= */}
      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8">
        <SectionHeading
          variant={variant}
          eyebrow="ALL FIVE SECTORS + LOCAL CITIZENS"
          title={
            <>
              Specialists, trainers &amp; <span className="text-[#1D4ED8]">local volunteers</span> welcome
            </>
          }
          subtitle="Choose the pillar where your expertise or local presence can make the biggest difference, then register below in under two minutes."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECTOR_CARDS.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = form.sector === item.sector;
            return (
              <Reveal key={item.sector} delay={(idx % 3) * 0.07}>
                <div
                  className={`flex h-full flex-col justify-between border bg-white p-6 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl ${
                    isSelected
                      ? "border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20"
                      : t.cardBorder
                  } ${isA ? "rounded-2xl" : "rounded-[1.75rem]"}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`flex h-12 w-12 items-center justify-center text-white shadow ${
                          isA ? "rounded-xl bg-[#041A3B]" : "rounded-2xl bg-[#065F46]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-[10px] font-black tracking-[0.22em] text-[#1D4ED8]">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className={`mt-4 text-lg font-black ${t.primaryText}`}>{item.sector}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.roles.map((r) => (
                        <span
                          key={r}
                          className="rounded-md border border-[#DCE4F0] bg-[#F8FAFF] px-2.5 py-1 text-[11px] font-bold text-[#041A3B]"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectSectorFromCard(item.sector, item.defaultRole)}
                    className={`mt-5 flex w-full items-center justify-center gap-2 border-2 px-4 py-2.5 text-xs font-black tracking-wide transition ${
                      isA ? "rounded-lg" : "rounded-full"
                    } ${
                      isSelected
                        ? "border-[#041A3B] bg-[#041A3B] text-white"
                        : `${t.btnGhost}`
                    }`}
                  >
                    {isSelected ? "SELECTED — FILL FORM BELOW" : "VOLUNTEER IN THIS SECTOR"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ================= HONORARIUM POLICY + REGISTRATION FORM ================= */}
      <section
        ref={formSectionRef}
        id="volunteer-form"
        className={`scroll-mt-24 py-14 ${isA ? "bg-[#F4F8FF]" : "bg-[#F2FBF5]"}`}
      >
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* left column: policy & highlights */}
          <div className="space-y-5">
            <SectionHeading
              variant={variant}
              align="left"
              eyebrow="JOIN THE TEAM"
              title={
                <>
                  Come forward, <span className="text-[#1D4ED8]">serve with dignity</span>
                </>
              }
              subtitle="Every volunteer submission goes directly into our Foundation records so our East Delhi coordinators can match you with upcoming camps, classrooms, and drives."
            />

            {/* Small Negotiable Fee Policy Card */}
            <Reveal delay={0.08}>
              <div
                className={`border-2 border-[#93C5FD] bg-white p-6 shadow-lg ${
                  isA ? "rounded-2xl" : "rounded-[1.75rem]"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#041A3B] to-[#1D4ED8] text-white shadow">
                    <BadgeIndianRupee className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-black tracking-[0.2em] text-[#1D4ED8]">
                      HONORARIUM &amp; FEE POLICY
                    </p>
                    <h3 className={`mt-1 text-lg font-black ${t.primaryText}`}>
                      Small, negotiable fee available if requested
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Many doctors, trainers, educators, and neighbours volunteer purely as{" "}
                      <strong>Seva (unpaid)</strong>. However, if you are a specialist, trainer, or
                      local helper who asks for a <strong>small fee, honorarium, or travel stipend</strong>{" "}
                      for your time or session, the Foundation is open to providing a modest amount —{" "}
                      <strong>fully negotiable</strong> through a friendly discussion with our coordinators.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Quick highlights */}
            <Reveal delay={0.14}>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  {
                    icon: Stethoscope,
                    title: "Professionals & Trainers",
                    text: "Doctors, first-aid trainers, teachers, advocates, and vocational skill mentors across all 5 sectors.",
                  },
                  {
                    icon: HandHeart,
                    title: "Local Neighbourhood People",
                    text: "East Delhi & NCR residents, students, and community helpers for camp setup, outreach, and drives.",
                  },
                  {
                    icon: GraduationCap,
                    title: "Flexible Commitment",
                    text: "Join for a single weekend camp, monthly awareness session, or ongoing after-school support.",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className={`flex gap-3.5 border bg-white p-4 shadow-sm ${t.cardBorder} ${
                      isA ? "rounded-xl" : "rounded-2xl"
                    }`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#041A3B] text-white">
                      <card.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className={`text-sm font-black ${t.primaryText}`}>{card.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{card.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div
                className={`flex flex-wrap items-center gap-4 bg-gradient-to-r p-5 text-white ${t.gradientCta} ${
                  isA ? "rounded-2xl" : "rounded-[1.75rem]"
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold">
                  <MapPin className="h-4 w-4 text-[#93C5FD]" />
                  <span>East Delhi &amp; Delhi NCR</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Clock className="h-4 w-4 text-[#93C5FD]" />
                  <span>Response within 1–2 working days</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Sparkles className="h-4 w-4 text-[#93C5FD]" />
                  <span>Saved directly to Foundation sheet</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* right column: Volunteer Registration Form */}
          <Reveal delay={0.1}>
            <div
              className={`relative overflow-hidden border bg-white shadow-2xl ${t.cardBorder} ${
                isA ? "rounded-2xl" : "rounded-[2.5rem]"
              }`}
            >
              <div className={`px-6 py-5 text-white sm:px-8 ${isA ? "bg-[#041A3B]" : "bg-[#065F46]"}`}>
                <p className={`text-lg font-bold ${t.displayFont}`}>Volunteer Registration Form</p>
                <p className="text-[13px] text-white/70">
                  Fields marked * are required. Your details are recorded directly in our Foundation volunteer sheet.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="volunteer-ok"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center px-8 py-14 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.12 }}
                      className={`flex h-20 w-20 items-center justify-center rounded-full ${
                        isA ? "bg-[#041A3B]" : "bg-[#065F46]"
                      }`}
                    >
                      <CheckCircle2 className={`h-10 w-10 ${isA ? "text-[#93C5FD]" : "text-[#FFC93C]"}`} />
                    </motion.span>
                    <h3 className={`mt-5 text-2xl font-bold ${t.displayFont} ${t.primaryText}`}>
                      Thank you for stepping forward, {form.full_name.split(" ")[0] || "friend"}!
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                      Your volunteer registration for <strong>{form.sector}</strong> as{" "}
                      <strong>{form.role}</strong> has been saved to our Foundation records. Our team will
                      call you on <strong>{form.mobile_number.trim()}</strong> within 1–2 working days.
                    </p>
                    <div
                      className={`mt-5 w-full max-w-md space-y-1.5 border p-4 text-left text-xs text-slate-600 ${
                        isA ? "rounded-xl border-[#DCE4F0] bg-[#F4F8FF]" : "rounded-2xl border-[#065F46]/15 bg-[#F7FCF9]"
                      }`}
                    >
                      <p>
                        <strong className={t.primaryText}>Area / City:</strong> {form.locality}
                      </p>
                      <p>
                        <strong className={t.primaryText}>Skills / Qualification:</strong> {form.qualification}
                      </p>
                      <p>
                        <strong className={t.primaryText}>Availability:</strong> {form.availability}
                      </p>
                      <p>
                        <strong className={t.primaryText}>Fee / Honorarium:</strong> {form.fee_preference}
                        {showsExpectedFee && form.expected_fee.trim()
                          ? ` (${form.expected_fee.trim()})`
                          : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setErrors({});
                        setSubmitError(null);
                        setForm(INITIAL_FORM);
                      }}
                      className={`mt-6 border-2 px-7 py-3 text-sm font-black ${t.btnGhost} ${
                        isA ? "rounded-md" : "rounded-full"
                      }`}
                    >
                      REGISTER ANOTHER VOLUNTEER
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="volunteer-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4 px-6 py-6 sm:px-8"
                    noValidate
                  >
                    {/* Honeypot field: must remain hidden (display:none) and empty */}
                    <div style={{ display: "none" }} aria-hidden="true">
                      <label htmlFor="volunteer-website">Website</label>
                      <input
                        id="volunteer-website"
                        name="website"
                        type="text"
                        value={form.website}
                        onChange={set("website")}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="vol-name" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">
                          FULL NAME *
                        </label>
                        <input
                          id="vol-name"
                          type="text"
                          autoComplete="name"
                          maxLength={120}
                          disabled={submitting}
                          value={form.full_name}
                          onChange={set("full_name")}
                          placeholder="e.g. Dr. Rajesh Verma"
                          aria-invalid={Boolean(errors.full_name)}
                          className={inputCls(errors.full_name)}
                        />
                        {errors.full_name && <p className="mt-1 text-xs font-semibold text-red-500">{errors.full_name}</p>}
                      </div>

                      <div>
                        <label htmlFor="vol-phone" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">
                          MOBILE NUMBER *
                        </label>
                        <input
                          id="vol-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          disabled={submitting}
                          value={form.mobile_number}
                          onChange={set("mobile_number")}
                          placeholder="10-digit mobile or +country code"
                          aria-invalid={Boolean(errors.mobile_number)}
                          className={inputCls(errors.mobile_number)}
                        />
                        {errors.mobile_number && (
                          <p className="mt-1 text-xs font-semibold text-red-500">{errors.mobile_number}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="vol-email" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">
                          EMAIL (OPTIONAL)
                        </label>
                        <input
                          id="vol-email"
                          type="email"
                          autoComplete="email"
                          disabled={submitting}
                          value={form.email}
                          onChange={set("email")}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          className={inputCls(errors.email)}
                        />
                        {errors.email && <p className="mt-1 text-xs font-semibold text-red-500">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="vol-locality" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">
                          AREA / LOCALITY / CITY *
                        </label>
                        <input
                          id="vol-locality"
                          type="text"
                          maxLength={120}
                          disabled={submitting}
                          value={form.locality}
                          onChange={set("locality")}
                          placeholder="e.g. Mayur Vihar Phase 1, Delhi"
                          aria-invalid={Boolean(errors.locality)}
                          className={inputCls(errors.locality)}
                        />
                        {errors.locality && <p className="mt-1 text-xs font-semibold text-red-500">{errors.locality}</p>}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="vol-sector" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">
                          PREFERRED SECTOR *
                        </label>
                        <select
                          id="vol-sector"
                          disabled={submitting}
                          value={form.sector}
                          onChange={set("sector")}
                          className={inputCls()}
                        >
                          {VOLUNTEER_SECTORS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="vol-role" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">
                          VOLUNTEER ROLE *
                        </label>
                        <select
                          id="vol-role"
                          disabled={submitting}
                          value={form.role}
                          onChange={set("role")}
                          className={inputCls()}
                        >
                          {VOLUNTEER_ROLES.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="vol-qualification"
                          className="mb-1.5 block text-xs font-black tracking-wide text-slate-700"
                        >
                          PROFESSION / SKILLS / QUALIFICATION *
                        </label>
                        <input
                          id="vol-qualification"
                          type="text"
                          maxLength={200}
                          disabled={submitting}
                          value={form.qualification}
                          onChange={set("qualification")}
                          placeholder="e.g. MBBS Doctor, First-Aid Trainer, B.Ed, Local Resident"
                          aria-invalid={Boolean(errors.qualification)}
                          className={inputCls(errors.qualification)}
                        />
                        {errors.qualification && (
                          <p className="mt-1 text-xs font-semibold text-red-500">{errors.qualification}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="vol-availability"
                          className="mb-1.5 block text-xs font-black tracking-wide text-slate-700"
                        >
                          AVAILABILITY *
                        </label>
                        <select
                          id="vol-availability"
                          disabled={submitting}
                          value={form.availability}
                          onChange={set("availability")}
                          className={inputCls()}
                        >
                          {VOLUNTEER_AVAILABILITIES.map((a) => (
                            <option key={a} value={a}>
                              {a}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Fee / Honorarium Preference (Negotiable) */}
                    <div
                      className={`border p-4 ${
                        isA ? "rounded-xl border-[#BFDBFE] bg-[#F4F8FF]" : "rounded-2xl border-[#065F46]/15 bg-[#F7FCF9]"
                      }`}
                    >
                      <label
                        htmlFor="vol-fee-preference"
                        className="mb-1.5 block text-xs font-black tracking-wide text-slate-700"
                      >
                        HONORARIUM / SMALL FEE PREFERENCE *
                      </label>
                      <select
                        id="vol-fee-preference"
                        disabled={submitting}
                        value={form.fee_preference}
                        onChange={set("fee_preference")}
                        className={inputCls()}
                      >
                        {FEE_PREFERENCES.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                      <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500">
                        You may volunteer purely as Seva or request a modest, mutually negotiable fee/stipend for your sessions.
                      </p>

                      {showsExpectedFee && (
                        <div className="mt-3">
                          <label
                            htmlFor="vol-expected-fee"
                            className="mb-1.5 block text-xs font-black tracking-wide text-slate-700"
                          >
                            EXPECTED SMALL FEE / HONORARIUM (NEGOTIABLE, OPTIONAL)
                          </label>
                          <input
                            id="vol-expected-fee"
                            type="text"
                            maxLength={120}
                            disabled={submitting}
                            value={form.expected_fee}
                            onChange={set("expected_fee")}
                            placeholder="e.g. ₹500–₹1,000 per camp/session (negotiable)"
                            aria-invalid={Boolean(errors.expected_fee)}
                            className={inputCls(errors.expected_fee)}
                          />
                          {errors.expected_fee && (
                            <p className="mt-1 text-xs font-semibold text-red-500">{errors.expected_fee}</p>
                          )}
                        </div>
                      )}
                    </div>

                    <div>
                      <label htmlFor="vol-notes" className="mb-1.5 block text-xs font-black tracking-wide text-slate-700">
                        HOW WOULD YOU LIKE TO CONTRIBUTE? (OPTIONAL)
                      </label>
                      <textarea
                        id="vol-notes"
                        rows={3}
                        maxLength={1000}
                        disabled={submitting}
                        value={form.notes}
                        onChange={set("notes")}
                        placeholder="Share preferred camp days, languages spoken, past experience, or anything else we should know…"
                        aria-invalid={Boolean(errors.notes)}
                        className={`${inputCls(errors.notes)} resize-none`}
                      />
                      <div className="mt-1 flex items-center justify-between">
                        {errors.notes ? <p className="text-xs font-semibold text-red-500">{errors.notes}</p> : <span />}
                        <p className="text-[11px] font-bold text-slate-400">{form.notes.length}/1000</p>
                      </div>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className={`flex items-start gap-2.5 border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700 ${
                          isA ? "rounded-lg" : "rounded-2xl"
                        }`}
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className={`group flex w-full items-center justify-center gap-2 px-6 py-4 text-sm font-black tracking-wide shadow-xl transition ${
                        submitting ? "cursor-not-allowed opacity-75" : "hover:-translate-y-0.5"
                      } ${t.btnPrimary} ${isA ? "rounded-lg" : "rounded-2xl"}`}
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> SUBMITTING VOLUNTEER DETAILS…
                        </>
                      ) : (
                        <>
                          REGISTER AS A VOLUNTEER{" "}
                          <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-[11px] leading-relaxed text-slate-400">
                      Your registration is saved securely to the Foundation’s volunteer Excel sheet. No spam, no sharing.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
