export const IMAGES = {
  heroChildren: "",
  classroom: "",
  girlsUniform: "",
  ruralSchool: "",
  indiaMap: "",
  handsUp: "",
  healthCheck: "",
  doctor: "",
  surgery: "",
  glove: "",
  plantGroup: "",
  plantSapling: "",
  plantCouple: "",
  plantCare: "",
  womenCelebration: "",
  womenTraditional: "",
  womenGame: "",
  farmers: "",
  childrenWalk: "",
  mistyMorning: "",
  handsUnity: "",
  handsStack: "",
  officerHelp: "",
  tailoring: "",
  sewing: "",
  sewingSmile: "",
};

export interface Slide {
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  accent: string;
}

export const INTRO_SLIDES: Slide[] = [
  {
    image:
      "https://images.pexels.com/photos/11907240/pexels-photo-11907240.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    eyebrow: "Seva • Empowerment • Transformation",
    title: "Together for a Better Tomorrow",
    subtitle: "Walking beside every child, every family, and every neighbourhood in New Delhi — building self-reliant futures.",
    accent: "Education First",
  },
  {
    image:
      "https://images.pexels.com/photos/20556421/pexels-photo-20556421.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    eyebrow: "Education & Skill Development",
    title: "Every Child in School, Every Dream in Reach",
    subtitle: "Learning centres, scholarships, digital literacy and skill workshops lighting up young futures.",
    accent: "Learning Support",
  },
  {
    image:
      "https://images.pexels.com/photos/7179255/pexels-photo-7179255.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    eyebrow: "Health & Wellness",
    title: "Care that Reaches Every Neighbourhood",
    subtitle: "First aid training, wellness awareness, eye check-ups and health screening for local families.",
    accent: "Community Care",
  },
  {
    image: "",
    eyebrow: "Environment & Livelihoods",
    title: "Green Hands, Compassionate Communities",
    subtitle: "Urban plantation drives, clean neighbourhoods, skill units and compassionate community care.",
    accent: "Green & Self-Reliant",
  },
];

export interface Program {
  id: string;
  icon: string; // lucide key mapped in component
  title: string;
  short: string;
  tagline: string;
  image: string;
  gallery: string[];
  points: string[];
  colorA: string;
  colorB: string;
}

export const FOUNDATION_PROFILE = {
  legalName: "Veena Paliwal Foundation",
  entityType: "Non-Profit Organisation",
  foundedDate: "May 2023",
  directors: ["Veena Paliwal", "Nikhil Paliwal"],
  address: "C-25, Parwana Apartments, Mayur Vihar Phase 1, East Delhi, Delhi - 110091",
  primarySector: "Education & Educational Support Services",
};

export const EDUCATION_WORK_GALLERY: { src: string; title: string; caption: string }[] = [
  {
    src: "https://images.pexels.com/photos/20556421/pexels-photo-20556421.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    title: "After-School Learning Support",
    caption: "Guided classroom sessions helping first-generation learners build strong reading, maths, and board-exam confidence.",
  },
  {
    src: "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    title: "Books, Stationery & Study Kits",
    caption: "Providing essential textbooks, notebooks, and learning material so no student drops out for lack of supplies.",
  },
  {
    src: "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    title: "Digital Literacy & Stream Awareness",
    caption: "Helping school students explore streams after Class 10 & 12 alongside spoken-English and computer fundamentals.",
  },
];

export const PROGRAMS: Program[] = [
  {
    id: "health",
    icon: "heart-pulse",
    title: "Health & Wellness",
    short: "First aid workshops, wellness camps & screening",
    tagline: "Healthy families build stronger communities.",
    image: "",
    gallery: [],
    points: [
      "First Aid Workshop for Teachers conducted on 24th July 2026",
      "Community health & eye check-up camps across East Delhi",
      "Maternal, newborn and adolescent health counselling",
      "Preventive screening, nutrition and hygiene awareness workshops",
    ],
    colorA: "#041A3B",
    colorB: "#1D4ED8",
  },
  {
    id: "environment",
    icon: "sprout",
    title: "Environmental Sustainability",
    short: "Plantation drives, clean parks & green neighbourhoods",
    tagline: "Plant today, breathe tomorrow.",
    image: "",
    gallery: [],
    points: [
      "Tree plantation drive at Harit Upvan, Noida on 4th May 2026",
      "Community plantation drives with native fruit & shade species",
      "School eco-clubs and kitchen-garden workshops",
      "Clean neighbourhoods, waste segregation and plastic-free awareness",
    ],
    colorA: "#0F3C8C",
    colorB: "#2563EB",
  },
  {
    id: "education",
    icon: "book-open",
    title: "Education & Skill Development",
    short: "Core focus · Learning support, streams & free study resources",
    tagline: "Every learner supported, every pathway illuminated.",
    image: "",
    gallery: [],
    points: [
      "Core focus on Education & Educational Support Services",
      "After-school learning support, books & study kits for students in East Delhi",
      "Digital literacy, spoken-English and foundational skill workshops for youth",
      "Stream information, career pathways & free online study resources across courses",
    ],
    colorA: "#1D4ED8",
    colorB: "#3B82F6",
  },
  {
    id: "legal",
    icon: "scale",
    title: "Legal Aid & Advocacy",
    short: "Rights awareness & free legal guidance",
    tagline: "Justice should never depend on income.",
    image: "",
    gallery: [],
    points: [
      "Free legal aid clinics for women & senior citizens",
      "Awareness on rights, entitlements & government welfare schemes",
      "Support for essential documentation: IDs, pensions & certificates",
      "Community paralegal volunteers across East Delhi neighbourhoods",
    ],
    colorA: "#0B2E6B",
    colorB: "#0284C7",
  },
  {
    id: "livelihood",
    icon: "coins",
    title: "Livelihoods & Microfinance",
    short: "Skills, microfinance & community care",
    tagline: "Small steps, lasting dignity.",
    image: "",
    gallery: [],
    points: [
      "Winter care drive: radium belts & sweaters for street dogs (6th Dec)",
      "Women SHGs, savings discipline & microfinance access",
      "Tailoring, food processing & handicraft skill units",
      "Micro-enterprise guidance & fair-market linkage",
    ],
    colorA: "#1E40AF",
    colorB: "#38BDF8",
  },
];

export const GALLERY: { src: string; tag: string; title: string }[] = [];

export const TESTIMONIALS: { name: string; role: string; quote: string; image: string }[] = [];

export const TIMELINE = [
  { year: "May 2023", title: "Foundation Established", text: "Founded in May 2023 in East Delhi by Veena Paliwal and Nikhil Paliwal, anchored in Education & Educational Support Services." },
  { year: "Education", title: "Learning & Student Resources", text: "Launched community learning support in East Delhi alongside digital stream & career information and free online study resources." },
  { year: "Health", title: "Community health & training", text: "Expanded into wellness screening, awareness drives, and our First Aid Workshop for Teachers (24th July 2026)." },
  { year: "Environment", title: "Greener Delhi NCR", text: "Mobilised volunteers for urban greening, including our plantation drive at Harit Upvan, Noida (4th May 2026)." },
  { year: "Care", title: "Five pillars in New Delhi", text: "Health, Environment, Education, Legal Aid and Livelihoods — including winter care for street dogs on 6th December." },
];
