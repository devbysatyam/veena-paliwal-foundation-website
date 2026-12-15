import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Check,
  RotateCcw,
  ArrowRight,
  Compass,
  Award,
  GraduationCap,
} from "lucide-react";
import {
  COUNSELLOR_GOALS,
  COUNSELLOR_INTERESTS,
  COUNSELLOR_SKILLS,
  COUNSELLOR_STREAMS,
  runCareerCounsellor,
  type CounsellorStreamId,
  type GoalId,
  type InterestId,
  type SkillId,
} from "../data/careerCounsellor";
import { THEMES, type Variant } from "../themes";

interface Props {
  variant: Variant;
  onInspectCareer: (items: string[], index: number, category: string, streamLabel?: string) => void;
}

export default function CareerCounsellorWidget({ variant, onInspectCareer }: Props) {
  const t = THEMES[variant];
  const isA = variant === "A";

  const [stream, setStream] = useState<CounsellorStreamId>("undecided");
  const [skills, setSkills] = useState<SkillId[]>(["maths", "coding"]);
  const [interests, setInterests] = useState<InterestId[]>(["software-ai"]);
  const [goal, setGoal] = useState<GoalId>("all");

  const toggleSkill = (id: SkillId) => {
    setSkills((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id],
    );
  };

  const toggleInterest = (id: InterestId) => {
    setInterests((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id],
    );
  };

  const resetAll = () => {
    setStream("undecided");
    setSkills(["maths"]);
    setInterests(["software-ai"]);
    setGoal("all");
  };

  const result = useMemo(
    () => runCareerCounsellor(stream, skills, interests, goal),
    [stream, skills, interests, goal],
  );

  const recommendedTitles = result.topMatches.map((m) => m.profile.title);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[#DCE4F0] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DBEAFE] px-3 py-0.5 text-[10px] font-black tracking-[0.2em] text-[#041A3B]">
            <Sparkles className="h-3 w-3 text-[#1D4ED8]" /> INTERACTIVE CAREER COUNSELLOR
          </span>
          <h5 className={`mt-2 text-xl font-black ${t.primaryText}`}>
            Find Best-Fit Careers from Your Stream, Skills &amp; Interests
          </h5>
          <p className="mt-1 text-sm text-slate-600">
            Select your current stream, strengths, and interests below — recommendations update instantly with eligibility and entry routes.
          </p>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#DCE4F0] bg-white px-3.5 py-2 text-xs font-black text-[#041A3B] transition hover:bg-[#EFF6FF]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> RESET CHOICES
        </button>
      </div>

      {/* Step 1: Stream */}
      <div className={`border bg-white p-4 sm:p-5 ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}>
        <p className="text-xs font-black tracking-[0.18em] text-[#1D4ED8]">
          STEP 1 · YOUR STREAM OR STAGE
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {COUNSELLOR_STREAMS.map((s) => {
            const active = stream === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStream(s.id)}
                className={`border-2 px-3.5 py-2.5 text-left transition ${
                  isA ? "rounded-xl" : "rounded-2xl"
                } ${
                  active
                    ? "border-[#041A3B] bg-[#041A3B] text-white shadow-md"
                    : "border-[#DCE4F0] bg-[#F8FBFF] text-[#041A3B] hover:border-[#93C5FD] hover:bg-white"
                }`}
              >
                <span className="block text-xs font-black">{s.label}</span>
                <span className={`block text-[11px] ${active ? "text-white/75" : "text-slate-500"}`}>
                  {s.hint}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2 & Step 3: Skills + Interests */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className={`border bg-white p-4 sm:p-5 ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-black tracking-[0.18em] text-[#1D4ED8]">
              STEP 2 · YOUR SKILLS &amp; STRENGTHS
            </p>
            <span className="text-[11px] font-bold text-slate-400">Pick 1 or more</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {COUNSELLOR_SKILLS.map((sk) => {
              const active = skills.includes(sk.id);
              return (
                <button
                  key={sk.id}
                  type="button"
                  onClick={() => toggleSkill(sk.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-sm"
                      : "border-[#DCE4F0] bg-[#F8FBFF] text-slate-700 hover:border-[#93C5FD] hover:bg-white"
                  }`}
                >
                  {active && <Check className="h-3.5 w-3.5" />}
                  {sk.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={`border bg-white p-4 sm:p-5 ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-black tracking-[0.18em] text-[#1D4ED8]">
              STEP 3 · YOUR INTERESTS
            </p>
            <span className="text-[11px] font-bold text-slate-400">Pick 1 or more</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {COUNSELLOR_INTERESTS.map((intr) => {
              const active = interests.includes(intr.id);
              return (
                <button
                  key={intr.id}
                  type="button"
                  onClick={() => toggleInterest(intr.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-[#041A3B] bg-[#041A3B] text-white shadow-sm"
                      : "border-[#DCE4F0] bg-[#F8FBFF] text-slate-700 hover:border-[#93C5FD] hover:bg-white"
                  }`}
                >
                  {active && <Check className="h-3.5 w-3.5" />}
                  {intr.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step 4: Optional Goal Filter */}
      <div className={`border bg-white p-4 ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-2xl"}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs font-black tracking-[0.16em] text-[#041A3B]">
            PRIORITY (OPTIONAL):
          </span>
          {COUNSELLOR_GOALS.map((g) => {
            const active = goal === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setGoal(g.id)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                  active
                    ? "bg-[#041A3B] text-white shadow-sm"
                    : "border border-[#DCE4F0] bg-[#F8FBFF] text-slate-600 hover:border-[#93C5FD]"
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      <div className="rounded-2xl border border-[#93C5FD] bg-gradient-to-br from-[#EFF6FF] via-white to-[#F8FBFF] p-5 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-[#BFDBFE] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[#1D4ED8]">
              <Compass className="h-4 w-4" /> TOP RECOMMENDED CAREER OPTIONS FOR YOU
            </p>
            {stream === "undecided" ? (
              <p className="mt-1 text-sm text-slate-700">
                Suggested Class 11–12 stream(s) based on your profile:{" "}
                <strong className={t.primaryText}>{result.recommendedStreams.join(" / ")}</strong>
              </p>
            ) : (
              <p className="mt-1 text-sm text-slate-700">
                Filtered strictly for <strong className={t.primaryText}>{result.recommendedStreams[0]}</strong> eligibility.
              </p>
            )}
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#041A3B] px-3.5 py-1 text-[11px] font-black text-white">
            <Award className="h-3.5 w-3.5 text-[#93C5FD]" /> TOP {result.topMatches.length} MATCHES
          </span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {result.topMatches.map((match, idx) => (
            <motion.div
              key={match.profile.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className={`flex flex-col justify-between border bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                idx === 0 ? "border-[#1D4ED8] ring-1 ring-[#1D4ED8]/20" : t.cardBorder
              } ${isA ? "rounded-xl" : "rounded-2xl"}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-black tracking-wider text-[#1D4ED8]">
                    {idx === 0 ? "BEST MATCH" : `RANK #${idx + 1}`} · {match.profile.category.toUpperCase()}
                  </span>
                  <span className="rounded-full bg-[#041A3B] px-2.5 py-0.5 text-[11px] font-black text-white">
                    {match.scorePercent}% Match
                  </span>
                </div>

                <h6 className={`mt-2.5 text-base font-black ${t.primaryText}`}>
                  {match.profile.title}
                </h6>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {match.profile.pitch}
                </p>

                <div className="mt-3 rounded-lg bg-[#F8FBFF] p-2.5 text-[11px] text-slate-700">
                  <p className="flex items-center gap-1 font-black text-[#041A3B]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#1D4ED8]" /> Pathway
                  </p>
                  <p className="mt-0.5 leading-relaxed">{match.profile.entranceRoute}</p>
                  {stream === "undecided" && (
                    <p className="mt-1 font-semibold text-[#1D4ED8]">
                      Recommended stream: {match.profile.recommendedStream}
                    </p>
                  )}
                </div>

                {(match.matchedSkills.length > 0 || match.matchedInterests.length > 0) && (
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {match.matchedSkills.map((s) => (
                      <span key={s} className="rounded bg-[#DBEAFE]/70 px-2 py-0.5 text-[10px] font-bold text-[#041A3B]">
                        ✓ {s}
                      </span>
                    ))}
                    {match.matchedInterests.map((i) => (
                      <span key={i} className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                        ★ {i}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  onInspectCareer(
                    recommendedTitles,
                    idx,
                    match.profile.category,
                    match.profile.streamLabel,
                  )
                }
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#041A3B] px-3.5 py-2 text-xs font-black text-white transition hover:bg-[#1D4ED8]"
              >
                READ FULL OVERVIEW <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
