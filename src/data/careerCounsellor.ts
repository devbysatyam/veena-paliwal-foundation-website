export type CounsellorStreamId =
  | "undecided"
  | "pcm"
  | "pcb"
  | "pcmb"
  | "commerce"
  | "arts"
  | "vocational";

export type SkillId =
  | "maths"
  | "coding"
  | "biology"
  | "finance"
  | "writing"
  | "design"
  | "leadership"
  | "hands-on"
  | "research";

export type InterestId =
  | "software-ai"
  | "medicine-health"
  | "machines-space"
  | "business-finance"
  | "law-govt"
  | "media-arts"
  | "mind-society"
  | "nature-agri"
  | "skilled-trades";

export type GoalId =
  | "all"
  | "tech-corporate"
  | "govt-research"
  | "health-impact"
  | "creative-business"
  | "job-ready";

export const COUNSELLOR_STREAMS: { id: CounsellorStreamId; label: string; hint: string }[] = [
  { id: "undecided", label: "After Class 10 / Undecided", hint: "Suggests both best stream & careers" },
  { id: "pcm", label: "Science (PCM)", hint: "Physics, Chemistry, Maths" },
  { id: "pcb", label: "Science (PCB)", hint: "Physics, Chemistry, Biology" },
  { id: "pcmb", label: "Science (PCMB)", hint: "Maths + Biology" },
  { id: "commerce", label: "Commerce", hint: "Accounts, Business, Economics" },
  { id: "arts", label: "Arts & Humanities", hint: "Social Sciences, Law, Languages" },
  { id: "vocational", label: "Vocational / ITI / Diploma", hint: "Practical & job-ready tracks" },
];

export const COUNSELLOR_SKILLS: { id: SkillId; label: string }[] = [
  { id: "maths", label: "Maths & Problem-Solving" },
  { id: "coding", label: "Coding & Technology" },
  { id: "biology", label: "Biology & Healthcare" },
  { id: "finance", label: "Finance & Numbers" },
  { id: "writing", label: "Writing & Communication" },
  { id: "design", label: "Design & Creativity" },
  { id: "leadership", label: "Leadership & Public Speaking" },
  { id: "hands-on", label: "Hands-On / Technical Craft" },
  { id: "research", label: "Research & Investigation" },
];

export const COUNSELLOR_INTERESTS: { id: InterestId; label: string }[] = [
  { id: "software-ai", label: "Software, AI & Tech" },
  { id: "medicine-health", label: "Medicine & Patient Care" },
  { id: "machines-space", label: "Machines, Space & Building" },
  { id: "business-finance", label: "Business, Finance & Startups" },
  { id: "law-govt", label: "Law, Civil Services & Policy" },
  { id: "media-arts", label: "Media, Design & Storytelling" },
  { id: "mind-society", label: "Psychology, Teaching & Social Impact" },
  { id: "nature-agri", label: "Environment, Agri & Animals" },
  { id: "skilled-trades", label: "Practical Trades & Quick Jobs" },
];

export const COUNSELLOR_GOALS: { id: GoalId; label: string }[] = [
  { id: "all", label: "All Career Types" },
  { id: "tech-corporate", label: "High-Growth Tech & Corporate" },
  { id: "govt-research", label: "Govt, Defence & Research" },
  { id: "health-impact", label: "Healthcare & Social Impact" },
  { id: "creative-business", label: "Creative & Entrepreneurship" },
  { id: "job-ready", label: "Fast Job-Ready / Skill-Based" },
];

interface CareerProfile {
  title: string;
  category: string;
  streamLabel: string;
  recommendedStream: string;
  eligibleStreams: Exclude<CounsellorStreamId, "undecided">[];
  skills: SkillId[];
  interests: InterestId[];
  goals: Exclude<GoalId, "all">[];
  entranceRoute: string;
  pitch: string;
}

const PROFILES: CareerProfile[] = [
  {
    title: "AI engineer",
    category: "Computer & IT",
    streamLabel: "Science (PCM)",
    recommendedStream: "Science (PCM)",
    eligibleStreams: ["pcm", "pcmb"],
    skills: ["maths", "coding", "research"],
    interests: ["software-ai"],
    goals: ["tech-corporate"],
    entranceRoute: "B.Tech CSE / AI / Data Science via JEE / CET (or BCA + MCA)",
    pitch: "Blends strong mathematics and coding to build machine learning and intelligent automation systems.",
  },
  {
    title: "Software developer",
    category: "Computer & IT",
    streamLabel: "Science (PCM)",
    recommendedStream: "Science (PCM) or Commerce/Arts with Maths/CS for BCA",
    eligibleStreams: ["pcm", "pcmb", "commerce", "arts", "vocational"],
    skills: ["coding", "maths"],
    interests: ["software-ai", "skilled-trades"],
    goals: ["tech-corporate", "job-ready"],
    entranceRoute: "B.Tech CS/IT (PCM) or BCA / Skill Portfolio",
    pitch: "Turns logical problem-solving and programming into real-world web, mobile, and enterprise software.",
  },
  {
    title: "Cybersecurity analyst",
    category: "Computer & IT",
    streamLabel: "Science (PCM)",
    recommendedStream: "Science (PCM)",
    eligibleStreams: ["pcm", "pcmb", "vocational"],
    skills: ["coding", "research"],
    interests: ["software-ai", "law-govt"],
    goals: ["tech-corporate", "govt-research"],
    entranceRoute: "B.Tech / BCA / B.Sc Cybersecurity + Security+ / CEH",
    pitch: "Combines investigative curiosity and technical networking skills to protect digital systems from threats.",
  },
  {
    title: "Data scientist",
    category: "Computer & IT",
    streamLabel: "Science (PCM)",
    recommendedStream: "Science (PCM) or Commerce with Maths",
    eligibleStreams: ["pcm", "pcmb", "commerce"],
    skills: ["maths", "coding", "finance", "research"],
    interests: ["software-ai", "business-finance"],
    goals: ["tech-corporate"],
    entranceRoute: "B.Tech / B.Stat / B.Sc Data Science / Economics + Python & SQL",
    pitch: "Ideal if you enjoy numbers, coding, and extracting strategic patterns from complex data.",
  },
  {
    title: "Mechanical Engineering",
    category: "Engineering",
    streamLabel: "Science (PCM)",
    recommendedStream: "Science (PCM)",
    eligibleStreams: ["pcm", "pcmb", "vocational"],
    skills: ["maths", "hands-on", "design"],
    interests: ["machines-space"],
    goals: ["tech-corporate", "govt-research"],
    entranceRoute: "B.Tech Mechanical (JEE / State CET) or 3-year Polytechnic Diploma",
    pitch: "Suited to learners who love physics, machines, automotive/EV systems, and hands-on engineering.",
  },
  {
    title: "Robotics Engineering",
    category: "Engineering",
    streamLabel: "Science (PCM)",
    recommendedStream: "Science (PCM)",
    eligibleStreams: ["pcm", "pcmb"],
    skills: ["maths", "coding", "hands-on"],
    interests: ["machines-space", "software-ai"],
    goals: ["tech-corporate", "govt-research"],
    entranceRoute: "B.Tech Robotics / Mechatronics / ECE / Mechanical",
    pitch: "Merges mechanical design, electronics, and AI programming to build autonomous machines.",
  },
  {
    title: "Aerospace Engineering",
    category: "Engineering",
    streamLabel: "Science (PCM)",
    recommendedStream: "Science (PCM)",
    eligibleStreams: ["pcm", "pcmb"],
    skills: ["maths", "research", "hands-on"],
    interests: ["machines-space"],
    goals: ["govt-research", "tech-corporate"],
    entranceRoute: "B.Tech Aerospace via JEE Advanced / IIST / NITs",
    pitch: "Great match for physics and maths enthusiasts dreaming of aircraft, satellites, and space missions.",
  },
  {
    title: "Civil Engineering",
    category: "Engineering",
    streamLabel: "Science (PCM)",
    recommendedStream: "Science (PCM)",
    eligibleStreams: ["pcm", "pcmb", "vocational"],
    skills: ["maths", "hands-on", "leadership"],
    interests: ["machines-space"],
    goals: ["govt-research", "tech-corporate"],
    entranceRoute: "B.Tech Civil (JEE / State CET) or Polytechnic Diploma",
    pitch: "Fits practical problem-solvers interested in designing bridges, metros, smart cities, and infrastructure.",
  },
  {
    title: "Architect",
    category: "Architecture",
    streamLabel: "Science (PCM)",
    recommendedStream: "Science (PCM)",
    eligibleStreams: ["pcm", "pcmb"],
    skills: ["design", "maths"],
    interests: ["machines-space", "media-arts"],
    goals: ["creative-business", "tech-corporate"],
    entranceRoute: "5-year B.Arch via NATA or JEE Main Paper 2",
    pitch: "Perfect intersection of visual creativity, spatial design, and structural engineering.",
  },
  {
    title: "Commercial pilot",
    category: "Aviation",
    streamLabel: "Science (PCM)",
    recommendedStream: "Science (PCM)",
    eligibleStreams: ["pcm", "pcmb"],
    skills: ["maths", "leadership", "hands-on"],
    interests: ["machines-space"],
    goals: ["tech-corporate"],
    entranceRoute: "Class 12 PCM → DGCA Medical + Flying School (CPL)",
    pitch: "High-discipline aviation career for decisive learners with Physics & Maths.",
  },
  {
    title: "ISRO scientist",
    category: "Pure Science & Research",
    streamLabel: "Science (PCM / Pure Science)",
    recommendedStream: "Science (PCM)",
    eligibleStreams: ["pcm", "pcmb"],
    skills: ["maths", "research", "coding"],
    interests: ["machines-space"],
    goals: ["govt-research"],
    entranceRoute: "B.Tech (IIST/IIT/NIT) or M.Sc Physics → ISRO ICRB Exam",
    pitch: "Direct pathway into India's space missions, satellite engineering, and planetary research.",
  },
  {
    title: "MBBS doctor",
    category: "Medical",
    streamLabel: "Science (PCB)",
    recommendedStream: "Science (PCB or PCMB)",
    eligibleStreams: ["pcb", "pcmb"],
    skills: ["biology", "research", "leadership"],
    interests: ["medicine-health"],
    goals: ["health-impact"],
    entranceRoute: "NEET-UG → 5.5-year MBBS",
    pitch: "Ideal for dedicated biology learners who want to diagnose, treat, and directly care for patients.",
  },
  {
    title: "Physiotherapist",
    category: "Allied Healthcare",
    streamLabel: "Science (PCB)",
    recommendedStream: "Science (PCB)",
    eligibleStreams: ["pcb", "pcmb"],
    skills: ["biology", "hands-on"],
    interests: ["medicine-health", "mind-society"],
    goals: ["health-impact", "creative-business"],
    entranceRoute: "4.5-year BPT degree after Class 12 PCB",
    pitch: "Hands-on healthcare career restoring movement and recovery without long surgical residencies.",
  },
  {
    title: "Registered nurse",
    category: "Nursing",
    streamLabel: "Science (PCB)",
    recommendedStream: "Science (PCB)",
    eligibleStreams: ["pcb", "pcmb"],
    skills: ["biology", "hands-on", "leadership"],
    interests: ["medicine-health"],
    goals: ["health-impact", "job-ready"],
    entranceRoute: "4-year B.Sc Nursing (or GNM Diploma)",
    pitch: "High-demand clinical care profession with strong global and hospital opportunities.",
  },
  {
    title: "Biotechnologist",
    category: "Biotechnology",
    streamLabel: "Science (PCB / PCMB)",
    recommendedStream: "Science (PCB or PCMB)",
    eligibleStreams: ["pcb", "pcmb"],
    skills: ["biology", "research"],
    interests: ["medicine-health", "nature-agri"],
    goals: ["govt-research", "tech-corporate", "health-impact"],
    entranceRoute: "B.Sc / B.Tech Biotechnology → M.Sc / Research",
    pitch: "Connects lab biology with vaccines, genetics, diagnostics, and sustainable bio-products.",
  },
  {
    title: "Bioinformatics scientist",
    category: "Biotechnology",
    streamLabel: "Science (PCMB)",
    recommendedStream: "Science (PCMB)",
    eligibleStreams: ["pcmb", "pcb", "pcm"],
    skills: ["biology", "coding", "maths", "research"],
    interests: ["software-ai", "medicine-health"],
    goals: ["tech-corporate", "govt-research"],
    entranceRoute: "B.Tech / B.Sc Bioinformatics or Biotech + Data Science",
    pitch: "Unites genomics and programming to decode biological data and precision medicine.",
  },
  {
    title: "Biomedical Engineering",
    category: "Engineering / Healthcare",
    streamLabel: "Science (PCMB / PCM)",
    recommendedStream: "Science (PCMB or PCM)",
    eligibleStreams: ["pcm", "pcmb"],
    skills: ["maths", "biology", "hands-on"],
    interests: ["medicine-health", "machines-space"],
    goals: ["tech-corporate", "health-impact"],
    entranceRoute: "B.Tech Biomedical Engineering (JEE / State CET)",
    pitch: "Creates life-saving medical devices, imaging systems, and prosthetics.",
  },
  {
    title: "Veterinary doctor",
    category: "Veterinary",
    streamLabel: "Science (PCB)",
    recommendedStream: "Science (PCB)",
    eligibleStreams: ["pcb", "pcmb"],
    skills: ["biology", "hands-on"],
    interests: ["nature-agri", "medicine-health"],
    goals: ["health-impact"],
    entranceRoute: "NEET-UG / State Vet Entrance → 5.5-year B.V.Sc & A.H.",
    pitch: "Combines medical care with deep compassion for pets, livestock, and wildlife.",
  },
  {
    title: "Forensic scientist",
    category: "Forensic Science",
    streamLabel: "Science (PCB / PCM / PCMB)",
    recommendedStream: "Science (PCB or PCMB)",
    eligibleStreams: ["pcb", "pcm", "pcmb"],
    skills: ["research", "biology", "coding"],
    interests: ["law-govt", "medicine-health"],
    goals: ["govt-research"],
    entranceRoute: "B.Sc Forensic Science / Chemistry / Biotech → M.Sc Forensic Science",
    pitch: "Applies scientific investigation to crime scenes, toxicology, DNA, and digital evidence.",
  },
  {
    title: "Chartered Accountancy (CA, Auditor, Tax Consultant, Financial Controller)",
    category: "Accounting & Professional Finance",
    streamLabel: "Commerce",
    recommendedStream: "Commerce (open to all streams)",
    eligibleStreams: ["commerce", "pcm", "pcb", "pcmb", "arts"],
    skills: ["finance", "maths", "research"],
    interests: ["business-finance"],
    goals: ["tech-corporate", "creative-business"],
    entranceRoute: "ICAI CA Foundation → Intermediate + Articleship → CA Final",
    pitch: "Gold-standard finance, auditing, and taxation qualification with strong independence.",
  },
  {
    title: "Investment banker",
    category: "Banking & Investment",
    streamLabel: "Commerce",
    recommendedStream: "Commerce (with Maths/Economics) or PCM",
    eligibleStreams: ["commerce", "pcm", "pcmb", "arts"],
    skills: ["finance", "maths", "leadership"],
    interests: ["business-finance"],
    goals: ["tech-corporate"],
    entranceRoute: "B.Com / BBA / BA Economics → MBA Finance or CFA",
    pitch: "High-paced financial advisory role focused on company valuation, IPOs, and deal strategy.",
  },
  {
    title: "RBI Grade B officer",
    category: "Government Careers through Commerce",
    streamLabel: "Commerce / Economics",
    recommendedStream: "Commerce or Arts (Economics)",
    eligibleStreams: ["commerce", "arts", "pcm", "pcb", "pcmb"],
    skills: ["finance", "writing", "research"],
    interests: ["business-finance", "law-govt"],
    goals: ["govt-research"],
    entranceRoute: "Graduation (60%+) → RBI Grade B Competitive Exam",
    pitch: "Prestigious central-banking career shaping India's monetary policy and financial stability.",
  },
  {
    title: "Actuary",
    category: "Banking & Investment",
    streamLabel: "Science (PCM) / Commerce (Maths)",
    recommendedStream: "PCM or Commerce with Mathematics",
    eligibleStreams: ["pcm", "pcmb", "commerce"],
    skills: ["maths", "finance"],
    interests: ["business-finance"],
    goals: ["tech-corporate"],
    entranceRoute: "Mathematics/Stats/Commerce degree + Institute of Actuaries of India (IAI) exams",
    pitch: "Applies probability and financial mathematics to model insurance and pension risk.",
  },
  {
    title: "Digital marketing specialist",
    category: "Digital Business & Technology",
    streamLabel: "Commerce / Open to All",
    recommendedStream: "Commerce or Arts (open to all streams)",
    eligibleStreams: ["commerce", "arts", "pcm", "pcb", "pcmb", "vocational"],
    skills: ["writing", "design", "finance"],
    interests: ["business-finance", "media-arts", "software-ai"],
    goals: ["creative-business", "tech-corporate", "job-ready"],
    entranceRoute: "BBA / B.Com / BA + SEO, Ads & Analytics portfolio",
    pitch: "Blends creativity, consumer psychology, and analytics to grow modern digital brands.",
  },
  {
    title: "Business analyst",
    category: "Business & Management",
    streamLabel: "Commerce / Open to All",
    recommendedStream: "Commerce or PCM",
    eligibleStreams: ["commerce", "pcm", "pcmb", "arts"],
    skills: ["finance", "maths", "writing", "leadership"],
    interests: ["business-finance", "software-ai"],
    goals: ["tech-corporate"],
    entranceRoute: "BBA / B.Com / B.Tech / BA Economics + SQL/Excel/BI",
    pitch: "Bridges business strategy and data insights to help companies operate smarter.",
  },
  {
    title: "Startup founder",
    category: "Entrepreneurship",
    streamLabel: "Open to All Streams",
    recommendedStream: "Commerce or any stream aligned to your product domain",
    eligibleStreams: ["commerce", "pcm", "pcb", "pcmb", "arts", "vocational"],
    skills: ["leadership", "finance", "design", "writing"],
    interests: ["business-finance", "software-ai", "media-arts"],
    goals: ["creative-business"],
    entranceRoute: "Any degree or skill path + real customer problem-solving & execution",
    pitch: "For self-starters who want to build products, services, or social enterprises from scratch.",
  },
  {
    title: "Corporate lawyer",
    category: "Law & Legal Professions",
    streamLabel: "Arts & Humanities / Open to All",
    recommendedStream: "Arts & Humanities or Commerce (open to all streams)",
    eligibleStreams: ["arts", "commerce", "pcm", "pcb", "pcmb"],
    skills: ["writing", "leadership", "research"],
    interests: ["law-govt", "business-finance"],
    goals: ["tech-corporate", "govt-research"],
    entranceRoute: "5-year BA/BBA LLB via CLAT / AILET / CUET",
    pitch: "Combines sharp legal reasoning and negotiation in corporate transactions and law firms.",
  },
  {
    title: "Advocate",
    category: "Law & Legal Professions",
    streamLabel: "Arts & Humanities / Open to All",
    recommendedStream: "Arts & Humanities (open to all streams)",
    eligibleStreams: ["arts", "commerce", "pcm", "pcb", "pcmb"],
    skills: ["writing", "leadership", "research"],
    interests: ["law-govt", "mind-society"],
    goals: ["govt-research", "creative-business"],
    entranceRoute: "5-year BA LLB or 3-year LLB + AIBE Bar Exam",
    pitch: "Ideal for persuasive communicators passionate about justice, constitutional rights, and litigation.",
  },
  {
    title: "IAS officer",
    category: "Government, Politics & Public Administration",
    streamLabel: "Arts & Humanities / Open to All",
    recommendedStream: "Arts & Humanities (or any stream for graduation)",
    eligibleStreams: ["arts", "commerce", "pcm", "pcb", "pcmb"],
    skills: ["leadership", "writing", "research"],
    interests: ["law-govt", "mind-society"],
    goals: ["govt-research", "health-impact"],
    entranceRoute: "Any Bachelor's Degree → UPSC Civil Services Examination",
    pitch: "Lead public administration, policy implementation, and community governance across India.",
  },
  {
    title: "Clinical psychologist",
    category: "Psychology & Human Behaviour",
    streamLabel: "Arts & Humanities / Open to All",
    recommendedStream: "Arts & Humanities (or PCB)",
    eligibleStreams: ["arts", "pcb", "pcmb", "commerce", "pcm"],
    skills: ["writing", "research", "biology"],
    interests: ["mind-society", "medicine-health"],
    goals: ["health-impact"],
    entranceRoute: "BA/B.Sc Psychology → MA/M.Sc → RCI-regulated clinical training",
    pitch: "Supports mental health and human well-being through psychological assessment and therapy.",
  },
  {
    title: "Journalist",
    category: "Journalism & Mass Communication",
    streamLabel: "Arts & Humanities / Open to All",
    recommendedStream: "Arts & Humanities (open to all streams)",
    eligibleStreams: ["arts", "commerce", "pcm", "pcb", "pcmb"],
    skills: ["writing", "research", "leadership"],
    interests: ["media-arts", "law-govt"],
    goals: ["creative-business", "health-impact"],
    entranceRoute: "BJMC / BA Journalism & Mass Comm (CUET / institute test)",
    pitch: "Great fit for curious storytellers who love investigating facts and public affairs.",
  },
  {
    title: "UI/UX designer",
    category: "Creative Arts & Culture",
    streamLabel: "Arts & Humanities / Open to All",
    recommendedStream: "Arts & Humanities or any stream with a design portfolio",
    eligibleStreams: ["arts", "commerce", "pcm", "pcb", "pcmb", "vocational"],
    skills: ["design", "coding", "writing"],
    interests: ["media-arts", "software-ai"],
    goals: ["creative-business", "tech-corporate"],
    entranceRoute: "B.Des (UCEED / NID / CUET) or UX portfolio & Figma mastery",
    pitch: "Combines visual creativity, empathy, and digital product thinking to craft intuitive apps.",
  },
  {
    title: "Fashion designer",
    category: "Creative Arts & Culture",
    streamLabel: "Arts & Humanities / Open to All",
    recommendedStream: "Arts & Humanities (open to all streams)",
    eligibleStreams: ["arts", "commerce", "pcm", "pcb", "pcmb", "vocational"],
    skills: ["design", "hands-on"],
    interests: ["media-arts"],
    goals: ["creative-business"],
    entranceRoute: "B.Des Fashion Design (NIFT / NID)",
    pitch: "Turns sketching, textiles, and cultural aesthetics into apparel collections and design labels.",
  },
  {
    title: "School teacher",
    category: "Education",
    streamLabel: "Arts / Science / Commerce",
    recommendedStream: "Stream matching your preferred teaching subject",
    eligibleStreams: ["arts", "commerce", "pcm", "pcb", "pcmb"],
    skills: ["writing", "leadership"],
    interests: ["mind-society"],
    goals: ["health-impact", "govt-research"],
    entranceRoute: "BA/B.Sc/B.Com + B.Ed (or 4-year ITEP) + CTET / State TET",
    pitch: "Shapes young minds every day with stable school and academic career progression.",
  },
  {
    title: "NGO programme manager",
    category: "Development & Social Impact",
    streamLabel: "Arts & Humanities / Open to All",
    recommendedStream: "Arts & Humanities (BSW / Sociology / Economics)",
    eligibleStreams: ["arts", "commerce", "pcm", "pcb", "pcmb"],
    skills: ["leadership", "writing", "research"],
    interests: ["mind-society", "nature-agri"],
    goals: ["health-impact"],
    entranceRoute: "BSW / BA Social Sciences → MSW / Development Studies",
    pitch: "Leads grassroots education, health, and community impact projects with NGOs and CSR teams.",
  },
  {
    title: "Environmental consultant",
    category: "Environment & Sustainability",
    streamLabel: "Science / Interdisciplinary",
    recommendedStream: "Science (PCB or PCM)",
    eligibleStreams: ["pcb", "pcm", "pcmb", "arts"],
    skills: ["research", "biology", "writing"],
    interests: ["nature-agri"],
    goals: ["health-impact", "govt-research"],
    entranceRoute: "B.Sc Environmental Science / B.Tech Environmental → M.Sc",
    pitch: "Helps organisations, cities, and ecosystems transition toward clean air, water, and sustainability.",
  },
  {
    title: "EV technician",
    category: "Automotive",
    streamLabel: "Vocational & Skills",
    recommendedStream: "Vocational / ITI / Polytechnic",
    eligibleStreams: ["vocational", "pcm", "pcmb"],
    skills: ["hands-on"],
    interests: ["skilled-trades", "machines-space"],
    goals: ["job-ready"],
    entranceRoute: "ITI / Polytechnic + EV Maintenance Certification (Skill India)",
    pitch: "Fast-growing practical technical trade servicing electric vehicles, batteries, and chargers.",
  },
  {
    title: "Medical lab technician",
    category: "Healthcare support",
    streamLabel: "Vocational / Science (PCB)",
    recommendedStream: "Vocational Healthcare or Science (PCB)",
    eligibleStreams: ["vocational", "pcb", "pcmb"],
    skills: ["biology", "hands-on"],
    interests: ["medicine-health", "skilled-trades"],
    goals: ["job-ready", "health-impact"],
    entranceRoute: "DMLT Diploma or B.Sc MLT",
    pitch: "Quick, job-ready allied healthcare role running essential diagnostic lab tests.",
  },
  {
    title: "Electrician",
    category: "ITI and technical",
    streamLabel: "Vocational & Skills",
    recommendedStream: "Vocational / ITI",
    eligibleStreams: ["vocational", "pcm"],
    skills: ["hands-on"],
    interests: ["skilled-trades", "machines-space"],
    goals: ["job-ready"],
    entranceRoute: "ITI Electrician Trade + Apprenticeship / Skill India",
    pitch: "Reliable, practical trade for wiring, solar/inverter setups, and facility maintenance.",
  },
  {
    title: "Web developer",
    category: "Digital / IT",
    streamLabel: "Vocational / Open to All",
    recommendedStream: "Vocational Digital Track, PCM, or BCA",
    eligibleStreams: ["vocational", "pcm", "pcmb", "commerce", "arts"],
    skills: ["coding", "design"],
    interests: ["software-ai", "skilled-trades", "media-arts"],
    goals: ["job-ready", "tech-corporate", "creative-business"],
    entranceRoute: "Skill India / Coding Bootcamp / BCA + Live Web Portfolio",
    pitch: "Accessible, portfolio-driven digital skill enabling jobs or freelance web development quickly.",
  },
];

export interface CounsellorRecommendation {
  profile: CareerProfile;
  scorePercent: number;
  matchedSkills: string[];
  matchedInterests: string[];
}

export interface CounsellorResult {
  recommendedStreams: string[];
  topMatches: CounsellorRecommendation[];
}

export function runCareerCounsellor(
  stream: CounsellorStreamId,
  skills: SkillId[],
  interests: InterestId[],
  goal: GoalId,
): CounsellorResult {
  const skillLabels = new Map(COUNSELLOR_SKILLS.map((s) => [s.id, s.label]));
  const interestLabels = new Map(COUNSELLOR_INTERESTS.map((i) => [i.id, i.label]));

  const eligible = PROFILES.filter((p) =>
    stream === "undecided" ? true : p.eligibleStreams.includes(stream),
  );

  const scored = eligible
    .map((profile) => {
      const matchedSkillIds = skills.filter((s) => profile.skills.includes(s));
      const matchedInterestIds = interests.filter((i) => profile.interests.includes(i));
      const goalMatches = goal !== "all" && profile.goals.includes(goal);

      // Weighted score out of 100
      const skillDenominator = Math.max(1, Math.min(skills.length, profile.skills.length));
      const interestDenominator = Math.max(1, Math.min(interests.length, profile.interests.length));

      const skillScore = skills.length > 0 ? (matchedSkillIds.length / skillDenominator) * 44 : 20;
      const interestScore = interests.length > 0 ? (matchedInterestIds.length / interestDenominator) * 44 : 20;
      const goalScore = goal === "all" ? 10 : goalMatches ? 12 : 0;
      const streamBonus = stream !== "undecided" && profile.eligibleStreams[0] === stream ? 4 : 0;

      const raw = Math.round(Math.min(99, Math.max(35, skillScore + interestScore + goalScore + streamBonus)));

      return {
        profile,
        scorePercent: raw,
        matchedSkills: matchedSkillIds.map((id) => skillLabels.get(id) || id),
        matchedInterests: matchedInterestIds.map((id) => interestLabels.get(id) || id),
        relevanceHits: matchedSkillIds.length + matchedInterestIds.length + (goalMatches ? 1 : 0),
      };
    })
    .sort((a, b) => {
      if (b.scorePercent !== a.scorePercent) return b.scorePercent - a.scorePercent;
      return b.relevanceHits - a.relevanceHits;
    });

  const topMatches = scored.slice(0, 6).map(({ relevanceHits: _r, ...rest }) => rest);

  // If undecided after Class 10, derive top recommended streams from the top matches
  const streamCounts = new Map<string, number>();
  if (stream === "undecided") {
    for (const match of topMatches.slice(0, 4)) {
      const rec = match.profile.recommendedStream;
      streamCounts.set(rec, (streamCounts.get(rec) || 0) + 1);
    }
  }
  const recommendedStreams =
    stream === "undecided"
      ? Array.from(streamCounts.entries())
          .sort((a, b) => b[1] - a[1])
          .map(([name]) => name)
          .slice(0, 2)
      : [COUNSELLOR_STREAMS.find((s) => s.id === stream)?.label || stream];

  return {
    recommendedStreams,
    topMatches,
  };
}
