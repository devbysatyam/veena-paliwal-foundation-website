export type FacilityCategory = "mohalla-clinic" | "govt-hospital" | "jan-aushadhi";

export type DelhiDistrict =
  | "East Delhi"
  | "Shahdara"
  | "North East Delhi"
  | "Central Delhi"
  | "New Delhi"
  | "North Delhi"
  | "North West Delhi"
  | "West Delhi"
  | "South West Delhi"
  | "South Delhi"
  | "South East Delhi";

export interface HealthFacility {
  id: string;
  name: string;
  category: FacilityCategory;
  district: DelhiDistrict;
  locality: string;
  pincode: string;
  address: string;
  landmark: string;
  timings: string;
  daysOpen: string;
  openSundays?: boolean;
  is24x7?: boolean;
  freeLabs?: boolean;
  phone: string;
  services: string[];
  costNote: string;
  mapQuery: string;
  isUserAdded?: boolean;
}

export interface OfficialHealthPortal {
  title: string;
  provider: string;
  tag: string;
  description: string;
  url: string;
}

export interface JanAushadhiEssential {
  name: string;
  composition: string;
  useCase: string;
  typicalBenefit: string;
}

export const FACILITY_CATEGORIES: {
  id: FacilityCategory | "all";
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: "all",
    label: "All Facilities",
    shortLabel: "All",
    description: "Every clinic, hospital, dispensary & Jan Aushadhi store across Delhi",
  },
  {
    id: "mohalla-clinic",
    label: "Mohalla Clinics & Dispensaries",
    shortLabel: "Govt Clinics",
    description: "Free OPD consultation, 200+ essential medicines & free lab diagnostics",
  },
  {
    id: "govt-hospital",
    label: "Govt Hospitals & Polyclinics",
    shortLabel: "Govt Hospitals",
    description: "24×7 emergency, maternal care, paediatrics & specialist referrals",
  },
  {
    id: "jan-aushadhi",
    label: "Jan Aushadhi Kendras (PMBJK)",
    shortLabel: "Jan Aushadhi",
    description: "Quality generic medicines & Suvidha ₹1 pads at 50%–90% savings",
  },
];

export const DELHI_DISTRICTS: {
  id: DelhiDistrict;
  short: string;
  areas: string;
}[] = [
  { id: "East Delhi", short: "East Delhi", areas: "Mayur Vihar, Trilokpuri, Patparganj, Laxmi Nagar" },
  { id: "Shahdara", short: "Shahdara", areas: "Dilshad Garden, Geeta Colony, Vivek Vihar" },
  { id: "North East Delhi", short: "North East", areas: "Shastri Park, Seelampur, Yamuna Vihar" },
  { id: "Central Delhi", short: "Central", areas: "Delhi Gate, Civil Lines, Karol Bagh" },
  { id: "New Delhi", short: "New Delhi", areas: "Connaught Place, AIIMS / Safdarjung, Mandir Marg" },
  { id: "North Delhi", short: "North Delhi", areas: "Malka Ganj, Model Town, Burari, Alipur" },
  { id: "North West Delhi", short: "North West", areas: "Rohini, Pitampura, Ashok Vihar, Shalimar Bagh" },
  { id: "West Delhi", short: "West Delhi", areas: "Hari Nagar, Janakpuri, Moti Nagar, Rajouri Garden" },
  { id: "South West Delhi", short: "South West", areas: "Dwarka, Najafgarh, Jaffarpur, Vasant Vihar" },
  { id: "South Delhi", short: "South Delhi", areas: "Malviya Nagar, Hauz Khas, Saket, Mehrauli" },
  { id: "South East Delhi", short: "South East", areas: "Kalkaji, Lajpat Nagar, Govindpuri, Sarita Vihar" },
];

export const JAN_AUSHADHI_ESSENTIALS: JanAushadhiEssential[] = [
  {
    name: "Iron + Folic Acid (IFA)",
    composition: "Ferrous Ascorbate / Sulphate + Folic Acid",
    useCase: "Anaemia correction & maternal/adolescent care",
    typicalBenefit: "50%–80% lower MRP vs branded haematinics",
  },
  {
    name: "Suvidha Oxo-Biodegradable Pads",
    composition: "Jan Aushadhi Suvidha Sanitary Napkins",
    useCase: "Menstrual hygiene for women & school girls",
    typicalBenefit: "₹1 per pad (subsidised Govt price)",
  },
  {
    name: "Albendazole + ORS + Zinc",
    composition: "Albendazole 400 mg · WHO ORS · Zinc",
    useCase: "Deworming (anaemia prevention) & hydration",
    typicalBenefit: "Pocket-friendly family essentials",
  },
  {
    name: "Metformin, Amlodipine & Calcium-D3",
    composition: "Chronic Diabetes, BP & Bone Health Generics",
    useCase: "Monthly maintenance for elders & adults",
    typicalBenefit: "Up to 70%–90% monthly savings",
  },
];

export const HEALTH_DIRECTORY: HealthFacility[] = [
  // ==================== EAST DELHI ====================
  {
    id: "aamc-mv1-chilla",
    name: "Aam Aadmi Mohalla Clinic — Chilla / Mayur Vihar Ph-1",
    category: "mohalla-clinic",
    district: "East Delhi",
    locality: "Mayur Vihar Phase 1",
    pincode: "110091",
    address: "Chilla Saroda Bangar, Near Pocket-4 & Star City Mall Road, Mayur Vihar Phase 1, Delhi - 110091",
    landmark: "Near Mayur Vihar Ph-1 Metro / Chilla Sports Complex",
    timings: "8:00 AM – 2:00 PM",
    daysOpen: "Mon – Sat",
    freeLabs: true,
    phone: "104 (Delhi Health Helpline)",
    services: ["Free Doctor OPD", "200+ Free Medicines (IFA, ORS)", "Free Hb, CBC & Sugar Tests", "Antenatal Counselling"],
    costNote: "100% Free Govt Clinic",
    mapQuery: "Aam Aadmi Mohalla Clinic Chilla Mayur Vihar Phase 1 Delhi 110091",
  },
  {
    id: "lbs-hospital",
    name: "Lal Bahadur Shastri (LBS) Hospital — Multi-Specialty",
    category: "govt-hospital",
    district: "East Delhi",
    locality: "Khichripur / Kalyanpuri",
    pincode: "110091",
    address: "Khichripur Road, Block-2, Near Kalyanvas, East Delhi - 110091",
    landmark: "Opposite Kalyanpuri Bus Terminal",
    timings: "OPD 8:30 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-22774145 / 102",
    services: ["24×7 Emergency & Casualty", "Obs & Gynae / Severe Anaemia", "Paediatrics & Eye OPD", "Blood Bank & Pathology"],
    costNote: "Free Govt Hospital",
    mapQuery: "Lal Bahadur Shastri Hospital Khichripur Delhi 110091",
  },
  {
    id: "jak-mv1-acharya",
    name: "PMBJK Jan Aushadhi Kendra — Mayur Vihar Phase 1",
    category: "jan-aushadhi",
    district: "East Delhi",
    locality: "Mayur Vihar Ph-1 / Acharya Niketan",
    pincode: "110091",
    address: "Acharya Niketan / Samachar Apartments Market, Mayur Vihar Phase 1, Delhi - 110091",
    landmark: "Near Mayur Vihar Ph-1 Metro Gate",
    timings: "9:00 AM – 9:30 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["Iron + Folic Acid Generics", "Suvidha Sanitary Pads (₹1/pad)", "Diabetes & BP Medicines", "Calcium, Vit D3 & ORS"],
    costNote: "50%–90% Cheaper Generics",
    mapQuery: "Jan Aushadhi Kendra Mayur Vihar Phase 1 Delhi 110091",
  },
  {
    id: "aamc-trilokpuri",
    name: "Aam Aadmi Mohalla Clinic — Trilokpuri",
    category: "mohalla-clinic",
    district: "East Delhi",
    locality: "Trilokpuri",
    pincode: "110091",
    address: "Block 20 / Main Market Road, Trilokpuri, East Delhi - 110091",
    landmark: "Near Trilokpuri Sanjay Lake Metro",
    timings: "8:00 AM – 2:00 PM",
    daysOpen: "Mon – Sat",
    freeLabs: true,
    phone: "104",
    services: ["Free OPD Consultation", "Free Hb & Thyroid Screening", "Dengue / Malaria Rapid Tests", "Free Govt Pharmacy"],
    costNote: "100% Free Govt Clinic",
    mapQuery: "Mohalla Clinic Trilokpuri East Delhi 110091",
  },
  {
    id: "jak-laxmi-nagar",
    name: "PMBJK Jan Aushadhi Kendra — Laxmi Nagar / Preet Vihar",
    category: "jan-aushadhi",
    district: "East Delhi",
    locality: "Laxmi Nagar",
    pincode: "110092",
    address: "Vikas Marg, Near Metro Pillar 34–38, Laxmi Nagar, East Delhi - 110092",
    landmark: "Near Laxmi Nagar / Preet Vihar Metro",
    timings: "9:00 AM – 10:00 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["2,000+ Generic Medicines", "Haematinics (Iron, B12, Folate)", "Respiratory Inhalers", "Suvidha Pads & Surgical Items"],
    costNote: "Govt-Certified Generic MRP",
    mapQuery: "Jan Aushadhi Kendra Laxmi Nagar Vikas Marg Delhi",
  },

  // ==================== SHAHDARA ====================
  {
    id: "gtb-hospital",
    name: "Guru Teg Bahadur (GTB) Hospital — Tertiary Govt Referral",
    category: "govt-hospital",
    district: "Shahdara",
    locality: "Dilshad Garden",
    pincode: "110095",
    address: "Tahirpur Road, Dilshad Garden, Shahdara, Delhi - 110095",
    landmark: "Near Dilshad Garden Metro Station",
    timings: "OPD 8:00 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-22586262 / 102",
    services: ["24×7 Tertiary Trauma & Blood Bank", "Haematology & Severe Anaemia Unit", "Super-Specialty OPDs", "Campus Jan Aushadhi Store"],
    costNote: "Free Tertiary Care + Campus JAK",
    mapQuery: "Guru Teg Bahadur Hospital Dilshad Garden Delhi 110095",
  },
  {
    id: "cnbc-geeta-colony",
    name: "Chacha Nehru Bal Chikitsalaya (CNBC) — Paediatric Hospital",
    category: "govt-hospital",
    district: "Shahdara",
    locality: "Geeta Colony",
    pincode: "110031",
    address: "Raja Ram Kohli Marg, Geeta Colony, Delhi - 110031",
    landmark: "Near Geeta Colony / Shastri Nagar",
    timings: "OPD 8:30 AM – 1:00 PM · Paediatric Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-22042750 / 102",
    services: ["Child & Adolescent Care (0–18 yrs)", "Paediatric Nutrition & Anaemia Rehab", "NICU & Paediatric Emergency", "Free Growth & Immunisation"],
    costNote: "100% Free Paediatric Hospital",
    mapQuery: "Chacha Nehru Bal Chikitsalaya Geeta Colony Delhi 110031",
  },
  {
    id: "jak-gtb-dilshad",
    name: "PMBJK Jan Aushadhi Kendra — Dilshad Garden / Vivek Vihar",
    category: "jan-aushadhi",
    district: "Shahdara",
    locality: "Dilshad Garden / Jhilmil",
    pincode: "110095",
    address: "GTB Hospital Campus & Dilshad Garden Pocket-B Market, Delhi - 110095",
    landmark: "GTB Hospital Gate / Dilshad Garden",
    timings: "8:00 AM – 10:00 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["Hospital Discharge Generic Meds", "IV/Oral Iron & Paediatric Syrups", "Glucometer Strips & BP Monitors", "Suvidha Sanitary Napkins"],
    costNote: "50%–90% Savings vs Branded",
    mapQuery: "Jan Aushadhi Kendra GTB Hospital Dilshad Garden Delhi",
  },

  // ==================== NORTH EAST DELHI ====================
  {
    id: "jpc-hospital",
    name: "Jag Pravesh Chandra (JPC) Hospital — Delhi Govt",
    category: "govt-hospital",
    district: "North East Delhi",
    locality: "Shastri Park",
    pincode: "110053",
    address: "Shastri Park, Near Metro Station, North East Delhi - 110053",
    landmark: "Adjacent to Shastri Park Metro",
    timings: "OPD 8:30 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-22184453 / 102",
    services: ["24×7 Emergency & Maternity", "Medicine, Paediatrics & Gynae OPD", "Free Lab & Radiology", "Blood Storage Unit"],
    costNote: "Free Delhi Govt Hospital",
    mapQuery: "Jag Pravesh Chandra Hospital Shastri Park Delhi 110053",
  },
  {
    id: "aamc-yamuna-vihar",
    name: "Aam Aadmi Mohalla Clinic & Polyclinic — Yamuna Vihar",
    category: "mohalla-clinic",
    district: "North East Delhi",
    locality: "Yamuna Vihar / Bhajanpura",
    pincode: "110053",
    address: "C-Block / Main Wazirabad Road Belt, Yamuna Vihar, Delhi - 110053",
    landmark: "Near Yamuna Vihar C-Block Market",
    timings: "8:00 AM – 2:00 PM",
    daysOpen: "Mon – Sat",
    freeLabs: true,
    phone: "104",
    services: ["Free Primary OPD", "Free Blood & Urine Panels", "Maternal & Adolescent IFA", "Immunisation & Fever Care"],
    costNote: "100% Free Govt Clinic",
    mapQuery: "Mohalla Clinic Yamuna Vihar North East Delhi 110053",
  },
  {
    id: "jak-yamuna-vihar",
    name: "PMBJK Jan Aushadhi Kendra — Yamuna Vihar / Gokulpuri",
    category: "jan-aushadhi",
    district: "North East Delhi",
    locality: "Yamuna Vihar",
    pincode: "110053",
    address: "B-Block Market / Near Bhajanpura Crossing, Yamuna Vihar, Delhi - 110053",
    landmark: "Near Bhajanpura / Yamuna Vihar",
    timings: "9:00 AM – 9:30 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["Generic Antibiotics & Pain Relief", "Iron, Folic Acid & B-Complex", "Suvidha Pads (₹1/pad)", "Cardiac & Diabetic Generics"],
    costNote: "Standardised Govt Generic MRP",
    mapQuery: "Jan Aushadhi Kendra Yamuna Vihar Delhi 110053",
  },

  // ==================== CENTRAL DELHI ====================
  {
    id: "lnjp-hospital",
    name: "Lok Nayak (LNJP) Hospital — Delhi Govt Apex Hospital",
    category: "govt-hospital",
    district: "Central Delhi",
    locality: "Delhi Gate / ITO",
    pincode: "110002",
    address: "Jawaharlal Nehru Marg, Near Delhi Gate, Central Delhi - 110002",
    landmark: "Near Delhi Gate Metro Station",
    timings: "OPD 8:00 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-23236000 / 102",
    services: ["24×7 Major Trauma & Emergency", "Medicine, Gynae & Paediatrics", "Haematology & Blood Bank", "Campus Jan Aushadhi Kendra"],
    costNote: "Free Govt Tertiary Care",
    mapQuery: "Lok Nayak Hospital Delhi Gate New Delhi 110002",
  },
  {
    id: "aaa-hospital-civil-lines",
    name: "Aruna Asaf Ali Govt Hospital — Civil Lines",
    category: "govt-hospital",
    district: "Central Delhi",
    locality: "Civil Lines",
    pincode: "110054",
    address: "5, Rajpur Road, Civil Lines, Central Delhi - 110054",
    landmark: "Near Civil Lines Metro Station",
    timings: "OPD 8:30 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-23965532",
    services: ["24×7 Emergency", "General Medicine & Maternal Care", "Free Diagnostics & Lab", "Immunisation Clinic"],
    costNote: "Free Delhi Govt Hospital",
    mapQuery: "Aruna Asaf Ali Government Hospital Rajpur Road Civil Lines Delhi",
  },
  {
    id: "aamc-karol-bagh",
    name: "Delhi Govt Dispensary & Mohalla Clinic — Karol Bagh / Paharganj",
    category: "mohalla-clinic",
    district: "Central Delhi",
    locality: "Karol Bagh",
    pincode: "110005",
    address: "Dev Nagar / Beadonpura Belt, Karol Bagh, Central Delhi - 110005",
    landmark: "Near Karol Bagh Metro Station",
    timings: "8:00 AM – 2:00 PM",
    daysOpen: "Mon – Sat",
    freeLabs: true,
    phone: "104",
    services: ["Free Primary OPD", "Free Hb, Blood Sugar & Urine Tests", "Essential Medicines", "NCD Screening"],
    costNote: "100% Free Govt Clinic",
    mapQuery: "Delhi Government Dispensary Mohalla Clinic Karol Bagh Delhi 110005",
  },
  {
    id: "jak-karol-bagh",
    name: "PMBJK Jan Aushadhi Kendra — Karol Bagh / Rajendra Place",
    category: "jan-aushadhi",
    district: "Central Delhi",
    locality: "Karol Bagh / Pusa Road",
    pincode: "110005",
    address: "Pusa Road / Near Guru Nanak Market, Karol Bagh, Delhi - 110005",
    landmark: "Near Karol Bagh / Rajendra Place Metro",
    timings: "9:00 AM – 9:30 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["Complete Generic Range", "Iron + Folic Acid & B12", "Suvidha Sanitary Napkins", "Chronic Care Medicines"],
    costNote: "50%–90% Cheaper Generics",
    mapQuery: "Jan Aushadhi Kendra Karol Bagh Pusa Road Delhi",
  },

  // ==================== NEW DELHI ====================
  {
    id: "rml-hospital",
    name: "Dr. Ram Manohar Lohia (RML) Hospital — Central Govt",
    category: "govt-hospital",
    district: "New Delhi",
    locality: "Connaught Place / Baba Kharak Singh Marg",
    pincode: "110001",
    address: "Baba Kharak Singh Marg, Near Connaught Place, New Delhi - 110001",
    landmark: "Near Patel Chowk / Shivaji Stadium Metro",
    timings: "OPD 8:00 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-23404286 / 102",
    services: ["24×7 Emergency & Trauma", "All Medical & Surgical Specialties", "Anaemia & Maternal Referral", "In-Campus Jan Aushadhi Store"],
    costNote: "Free Central Govt Hospital",
    mapQuery: "Dr Ram Manohar Lohia Hospital New Delhi 110001",
  },
  {
    id: "aiims-safdarjung-hub",
    name: "AIIMS & Safdarjung Hospital Hub — Tertiary Referral",
    category: "govt-hospital",
    district: "New Delhi",
    locality: "Ansari Nagar",
    pincode: "110029",
    address: "Sri Aurobindo Marg, Ansari Nagar East/West, New Delhi - 110029",
    landmark: "AIIMS Metro Station",
    timings: "OPD Registration Morning · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-26588500 (AIIMS) / 011-26707444 (SJH)",
    services: ["Apex Tertiary Care & Haematology", "24×7 Emergency & Blood Bank", "Amrit Pharmacy & Jan Aushadhi", "High-Risk Maternal & Paediatric Care"],
    costNote: "Subsidised / Free Apex Govt Care",
    mapQuery: "AIIMS Safdarjung Hospital Ansari Nagar New Delhi 110029",
  },
  {
    id: "jak-aiims-safdarjung",
    name: "PMBJK Jan Aushadhi Kendra — Safdarjung / AIIMS Gate",
    category: "jan-aushadhi",
    district: "New Delhi",
    locality: "Ansari Nagar / Green Park",
    pincode: "110029",
    address: "Safdarjung Hospital Campus / Gautam Nagar Gate Road, New Delhi - 110029",
    landmark: "Opposite AIIMS / Safdarjung Metro",
    timings: "8:00 AM – 10:30 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["Specialty & Critical Generic Meds", "Iron, Folate & Protein Supplements", "Surgical Consumables", "Suvidha Pads (₹1/pad)"],
    costNote: "Govt-Regulated Generic Prices",
    mapQuery: "Jan Aushadhi Kendra Safdarjung Hospital New Delhi 110029",
  },

  // ==================== NORTH DELHI ====================
  {
    id: "hindu-rao-hospital",
    name: "Hindu Rao Hospital — Multi-Specialty Govt Hospital",
    category: "govt-hospital",
    district: "North Delhi",
    locality: "Malka Ganj / Sabzi Mandi",
    pincode: "110007",
    address: "Gandhi Square, Malka Ganj, North Delhi - 110007",
    landmark: "Near Kamla Nagar / Vishwavidyalaya Metro",
    timings: "OPD 8:30 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-23919476",
    services: ["24×7 Emergency & Blood Bank", "Medicine, Paediatrics & Gynaecology", "Free Pathology & X-Ray", "Free Essential Pharmacy"],
    costNote: "Free Govt Hospital",
    mapQuery: "Hindu Rao Hospital Malka Ganj Delhi 110007",
  },
  {
    id: "burari-hospital",
    name: "Burari Hospital — Delhi Govt Multi-Specialty",
    category: "govt-hospital",
    district: "North Delhi",
    locality: "Burari / Kaushik Enclave",
    pincode: "110084",
    address: "Kaushik Enclave, Burari Main Road, North Delhi - 110084",
    landmark: "Near Burari Chowk",
    timings: "OPD 8:30 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "102 / 104",
    services: ["General OPD & Maternity", "24×7 Emergency", "Free Lab Diagnostics", "Anaemia & Nutrition Clinic"],
    costNote: "100% Free Delhi Govt Hospital",
    mapQuery: "Burari Government Hospital Kaushik Enclave Delhi 110084",
  },
  {
    id: "aamc-model-town",
    name: "Aam Aadmi Mohalla Clinic — Model Town / Mukherjee Nagar",
    category: "mohalla-clinic",
    district: "North Delhi",
    locality: "Model Town / GTB Nagar",
    pincode: "110009",
    address: "Model Town Phase II / Near Kingsway Camp, North Delhi - 110009",
    landmark: "Near Model Town / GTB Nagar Metro",
    timings: "8:00 AM – 2:00 PM",
    daysOpen: "Mon – Sat",
    freeLabs: true,
    phone: "104",
    services: ["Free Doctor OPD", "200+ Free Blood & Urine Tests", "Free Essential Medicines", "Student & Family Primary Care"],
    costNote: "100% Free Govt Clinic",
    mapQuery: "Mohalla Clinic Model Town GTB Nagar North Delhi 110009",
  },
  {
    id: "jak-mukherjee-nagar",
    name: "PMBJK Jan Aushadhi Kendra — GTB Nagar / Kamla Nagar",
    category: "jan-aushadhi",
    district: "North Delhi",
    locality: "Kingsway Camp / Model Town",
    pincode: "110009",
    address: "Kingsway Camp / Outram Lane Market, Near GTB Nagar Metro, Delhi - 110009",
    landmark: "Near GTB Nagar Metro Gate",
    timings: "9:00 AM – 9:30 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["Generic Iron & Multivitamins", "Suvidha Pads (₹1/pad)", "BP & Diabetes Generics", "First Aid & ORS"],
    costNote: "50%–90% Lower Prices",
    mapQuery: "Jan Aushadhi Kendra GTB Nagar Kingsway Camp Delhi",
  },

  // ==================== NORTH WEST DELHI ====================
  {
    id: "bsa-hospital-rohini",
    name: "Dr. Baba Saheb Ambedkar (BSA) Hospital — Rohini",
    category: "govt-hospital",
    district: "North West Delhi",
    locality: "Rohini Sector 6",
    pincode: "110085",
    address: "Sector 6, Rohini, North West Delhi - 110085",
    landmark: "Near Rohini West Metro Station",
    timings: "OPD 8:30 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-27055585 / 102",
    services: ["24×7 Emergency & Blood Bank", "Maternal, Gynae & Paediatrics", "General Medicine & Surgery", "Campus Jan Aushadhi Store"],
    costNote: "Free Delhi Govt Hospital",
    mapQuery: "Baba Saheb Ambedkar Hospital Sector 6 Rohini Delhi 110085",
  },
  {
    id: "dcb-hospital-ashok-vihar",
    name: "Deep Chand Bandhu Hospital — Ashok Vihar",
    category: "govt-hospital",
    district: "North West Delhi",
    locality: "Ashok Vihar Phase 4",
    pincode: "110052",
    address: "Kokiwala Bagh, Ashok Vihar Phase IV, North West Delhi - 110052",
    landmark: "Near Bharat Nagar / Ashok Vihar",
    timings: "OPD 8:30 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-27305953",
    services: ["24×7 Casualty", "Maternal & Child Anaemia Care", "Free Diagnostics & ECG", "Free Medicine Counter"],
    costNote: "Free Delhi Govt Hospital",
    mapQuery: "Deep Chand Bandhu Hospital Ashok Vihar Phase 4 Delhi 110052",
  },
  {
    id: "aamc-pitampura",
    name: "Aam Aadmi Mohalla Clinic — Pitampura / Shalimar Bagh",
    category: "mohalla-clinic",
    district: "North West Delhi",
    locality: "Pitampura",
    pincode: "110034",
    address: "SU/RU Block Belt, Pitampura, North West Delhi - 110034",
    landmark: "Near Pitampura Metro Station",
    timings: "8:00 AM – 2:00 PM",
    daysOpen: "Mon – Sat",
    freeLabs: true,
    phone: "104",
    services: ["Free OPD & Fever Clinic", "Free Hb, Sugar & Lipid Panels", "Free IFA & Chronic Medicines", "Women's Wellness Checks"],
    costNote: "100% Free Govt Clinic",
    mapQuery: "Mohalla Clinic Pitampura North West Delhi 110034",
  },
  {
    id: "jak-rohini",
    name: "PMBJK Jan Aushadhi Kendra — Rohini Sector 7 / Sector 8",
    category: "jan-aushadhi",
    district: "North West Delhi",
    locality: "Rohini",
    pincode: "110085",
    address: "Main Market, Sector 7 / Sector 8 Dividing Road, Rohini, Delhi - 110085",
    landmark: "Near Rohini East Metro / BSA Hospital",
    timings: "9:00 AM – 9:30 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["Generic Iron & Calcium Tabs", "Suvidha Pads (₹1/pad)", "Chronic Cardiac & Thyroid Meds", "Glucometer Strips"],
    costNote: "50%–90% Cheaper Generics",
    mapQuery: "Jan Aushadhi Kendra Rohini Sector 7 Delhi 110085",
  },

  // ==================== WEST DELHI ====================
  {
    id: "ddu-hospital",
    name: "Deen Dayal Upadhyay (DDU) Hospital — West Delhi Apex",
    category: "govt-hospital",
    district: "West Delhi",
    locality: "Hari Nagar",
    pincode: "110064",
    address: "Clock Tower Road, Hari Nagar, West Delhi - 110064",
    landmark: "Near Subhash Nagar / Tilak Nagar Metro",
    timings: "OPD 8:30 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-25494402 / 102",
    services: ["24×7 Major Emergency & Blood Bank", "Obs & Gynae, Paediatrics, Eye", "Free Diagnostics & CT/X-Ray", "Campus Jan Aushadhi Kendra"],
    costNote: "Free Delhi Govt Hospital",
    mapQuery: "Deen Dayal Upadhyay Hospital Hari Nagar New Delhi 110064",
  },
  {
    id: "aamc-janakpuri",
    name: "Aam Aadmi Mohalla Clinic & Polyclinic — Janakpuri / Vikaspuri",
    category: "mohalla-clinic",
    district: "West Delhi",
    locality: "Janakpuri",
    pincode: "110058",
    address: "C-Block / D-Block Belt, Janakpuri, West Delhi - 110058",
    landmark: "Near Janakpuri East / Dabri Mor Metro",
    timings: "8:00 AM – 2:00 PM",
    daysOpen: "Mon – Sat",
    freeLabs: true,
    phone: "104",
    services: ["Free Doctor OPD", "200+ Free Lab Investigations", "Free Essential Medicines", "Senior Citizen Follow-up"],
    costNote: "100% Free Govt Clinic",
    mapQuery: "Mohalla Clinic Janakpuri West Delhi 110058",
  },
  {
    id: "jak-janakpuri-tilak",
    name: "PMBJK Jan Aushadhi Kendra — Janakpuri / Hari Nagar",
    category: "jan-aushadhi",
    district: "West Delhi",
    locality: "Hari Nagar / Tilak Nagar",
    pincode: "110064",
    address: "Jail Road / Opposite DDU Hospital Gate, Hari Nagar, Delhi - 110064",
    landmark: "Near DDU Hospital Main Gate",
    timings: "8:30 AM – 10:00 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["Hospital & Chronic Generic Meds", "Iron + Folic Acid + Vit C", "Suvidha Sanitary Napkins", "Nebulisers & Inhalers"],
    costNote: "Govt-Certified Generic MRP",
    mapQuery: "Jan Aushadhi Kendra DDU Hospital Hari Nagar Delhi",
  },

  // ==================== SOUTH WEST DELHI ====================
  {
    id: "indira-gandhi-dwarka",
    name: "Indira Gandhi Hospital — Dwarka Sector 9 (Delhi Govt)",
    category: "govt-hospital",
    district: "South West Delhi",
    locality: "Dwarka Sector 9",
    pincode: "110077",
    address: "Sector 9, Dwarka, South West Delhi - 110077",
    landmark: "Near Dwarka Sector 9 Metro Station",
    timings: "OPD 8:30 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-20892263 / 102",
    services: ["24×7 Emergency & Maternity", "Medicine, Paediatrics & Ortho OPD", "Free Pathology & Imaging", "Free Govt Pharmacy"],
    costNote: "Free Delhi Govt Hospital",
    mapQuery: "Indira Gandhi Hospital Sector 9 Dwarka New Delhi 110077",
  },
  {
    id: "aamc-dwarka-najafgarh",
    name: "Aam Aadmi Mohalla Clinic — Dwarka / Palam / Najafgarh",
    category: "mohalla-clinic",
    district: "South West Delhi",
    locality: "Dwarka / Palam",
    pincode: "110075",
    address: "Sector 6 / Palam-Dwarka Link Road, South West Delhi - 110075",
    landmark: "Near Dwarka Sector 10 / Palam Metro",
    timings: "8:00 AM – 2:00 PM",
    daysOpen: "Mon – Sat",
    freeLabs: true,
    phone: "104",
    services: ["Free Primary OPD", "Free Hb, Sugar & Urine Diagnostics", "Free IFA & Paediatric Syrups", "Dengue / Fever Screening"],
    costNote: "100% Free Govt Clinic",
    mapQuery: "Mohalla Clinic Dwarka Palam South West Delhi",
  },
  {
    id: "jak-dwarka-sec6",
    name: "PMBJK Jan Aushadhi Kendra — Dwarka Sector 6 / Sector 7",
    category: "jan-aushadhi",
    district: "South West Delhi",
    locality: "Dwarka Sector 6 & 7",
    pincode: "110075",
    address: "Sector 6 Market / Ramphal Chowk Road, Sector 7, Dwarka, New Delhi - 110075",
    landmark: "Near Ramphal Chowk, Dwarka",
    timings: "9:00 AM – 9:30 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["2,000+ Generic Medicines", "Iron, Folic Acid & B12", "Suvidha Pads (₹1/pad)", "BP & Diabetes Generics"],
    costNote: "50%–90% Cheaper Generics",
    mapQuery: "Jan Aushadhi Kendra Ramphal Chowk Dwarka Sector 7 Delhi",
  },

  // ==================== SOUTH DELHI ====================
  {
    id: "pt-mmm-malviya-nagar",
    name: "Pt. Madan Mohan Malaviya Hospital — Malviya Nagar",
    category: "govt-hospital",
    district: "South Delhi",
    locality: "Malviya Nagar",
    pincode: "110017",
    address: "Malviya Nagar, Near Khirki Extension, South Delhi - 110017",
    landmark: "Near Malviya Nagar Metro Station",
    timings: "OPD 8:30 AM – 1:00 PM · Emergency 24×7",
    daysOpen: "OPD Mon – Sat · Emergency 24×7",
    openSundays: true,
    is24x7: true,
    freeLabs: true,
    phone: "011-26689999 / 102",
    services: ["24×7 Emergency", "General Medicine, Gynae & Paediatrics", "Free Blood Tests & X-Ray", "Maternal Anaemia Follow-up"],
    costNote: "Free Delhi Govt Hospital",
    mapQuery: "Pt Madan Mohan Malaviya Hospital Malviya Nagar New Delhi 110017",
  },
  {
    id: "aamc-sangam-vihar",
    name: "Aam Aadmi Mohalla Clinic — Sangam Vihar / Mehrauli",
    category: "mohalla-clinic",
    district: "South Delhi",
    locality: "Sangam Vihar / Saket",
    pincode: "110080",
    address: "Main Bandh Road / Ratia Marg Belt, Sangam Vihar, South Delhi - 110080",
    landmark: "Near Saket / Batra Hospital Road",
    timings: "8:00 AM – 2:00 PM",
    daysOpen: "Mon – Sat",
    freeLabs: true,
    phone: "104",
    services: ["Free Doctor Consultation", "Free Haemoglobin & CBC Tests", "Free Iron & Deworming Tablets", "Community Health Screening"],
    costNote: "100% Free Govt Clinic",
    mapQuery: "Mohalla Clinic Sangam Vihar South Delhi 110080",
  },
  {
    id: "jak-malviya-nagar",
    name: "PMBJK Jan Aushadhi Kendra — Malviya Nagar / Saket",
    category: "jan-aushadhi",
    district: "South Delhi",
    locality: "Malviya Nagar",
    pincode: "110017",
    address: "Main Market / Near Pt. MMM Hospital Road, Malviya Nagar, New Delhi - 110017",
    landmark: "Near Malviya Nagar Main Market",
    timings: "9:00 AM – 9:30 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["Iron + Folic Acid Generics", "Suvidha Sanitary Napkins", "Calcium, Vit D3 & ORS", "Chronic Care Medicines"],
    costNote: "Govt-Certified Generic MRP",
    mapQuery: "Jan Aushadhi Kendra Malviya Nagar New Delhi 110017",
  },

  // ==================== SOUTH EAST DELHI ====================
  {
    id: "dgd-kalkaji-govindpuri",
    name: "Delhi Govt Dispensary & Polyclinic — Kalkaji / Govindpuri",
    category: "mohalla-clinic",
    district: "South East Delhi",
    locality: "Kalkaji / Govindpuri",
    pincode: "110019",
    address: "DD Block / Main Kalkaji Road, Near Deshbandhu College, South East Delhi - 110019",
    landmark: "Near Govindpuri / Kalkaji Mandir Metro",
    timings: "8:00 AM – 2:00 PM",
    daysOpen: "Mon – Sat",
    freeLabs: true,
    phone: "104 / 1800-11-4477",
    services: ["General & Specialist Polyclinic OPD", "Free Blood & Urine Diagnostics", "Immunisation & Antenatal Clinic", "Free Essential Medicines"],
    costNote: "100% Free Govt Polyclinic",
    mapQuery: "Delhi Government Dispensary Polyclinic Kalkaji New Delhi 110019",
  },
  {
    id: "dgd-lajpat-nagar",
    name: "Aam Aadmi Mohalla Clinic & CGHS / Govt Dispensary — Lajpat Nagar",
    category: "mohalla-clinic",
    district: "South East Delhi",
    locality: "Lajpat Nagar / Srinivaspuri",
    pincode: "110024",
    address: "Srinivaspuri / Lajpat Nagar IV Belt, South East Delhi - 110024",
    landmark: "Near Lajpat Nagar / Vinobapuri Metro",
    timings: "8:00 AM – 2:00 PM",
    daysOpen: "Mon – Sat",
    freeLabs: true,
    phone: "104",
    services: ["Free Primary OPD", "Free Hb, Thyroid & Sugar Panels", "Maternal & Child Counselling", "Free Govt Medicines"],
    costNote: "100% Free Govt Clinic",
    mapQuery: "Mohalla Clinic Srinivaspuri Lajpat Nagar New Delhi 110024",
  },
  {
    id: "jak-badarpur-sarita",
    name: "PMBJK Jan Aushadhi Kendra — Govindpuri / Badarpur / Okhla",
    category: "jan-aushadhi",
    district: "South East Delhi",
    locality: "Govindpuri / Kalkaji",
    pincode: "110019",
    address: "Main Ravidas Marg, Govindpuri – Kalkaji Extension, South East Delhi - 110019",
    landmark: "Near Govindpuri Metro Station",
    timings: "9:00 AM – 9:30 PM",
    daysOpen: "All 7 Days",
    openSundays: true,
    phone: "1800-180-8080",
    services: ["Low-Cost IFA & Haematinics", "Suvidha Pads (₹1/pad)", "Diabetes, BP & Asthma Generics", "Albendazole & Paediatric Drops"],
    costNote: "50%–90% Savings vs Branded",
    mapQuery: "Jan Aushadhi Kendra Govindpuri Kalkaji New Delhi 110019",
  },
];

export const OFFICIAL_HEALTH_PORTALS: OfficialHealthPortal[] = [
  {
    title: "Jan Aushadhi Kendra Locator & Medicine Price Search",
    provider: "PMBI · Govt of India",
    tag: "All-India Store Finder",
    description: "Find exact pin-code-wise Jan Aushadhi Kendras across all 11 Delhi districts and verify generic medicine MRPs.",
    url: "https://janaushadhi.gov.in/",
  },
  {
    title: "Delhi Health & Family Welfare — Mohalla Clinics & Hospitals",
    provider: "Govt of NCT of Delhi",
    tag: "Official Clinic List",
    description: "Official directory of all Delhi Government hospitals, polyclinics, dispensaries, and Aam Aadmi Mohalla Clinics.",
    url: "https://health.delhi.gov.in/",
  },
  {
    title: "Anaemia Mukt Bharat (AMB) — T3 Guidelines & Dashboard",
    provider: "MoHFW · Govt of India",
    tag: "Screening Protocol",
    description: "National Test–Treat–Talk (T3) anaemia screening protocols, IFA dosage charts, and haemoglobin cutoffs.",
    url: "https://anemiamuktbharat.info/",
  },
  {
    title: "ABDM National Health Facility Registry (HFR)",
    provider: "National Health Authority",
    tag: "Verified Facilities",
    description: "Search ABDM-verified clinics, government hospitals, and diagnostic centres anywhere in Delhi by pin code.",
    url: "https://facility.abdm.gov.in/",
  },
];

// ============================================================================
// FREE GOVERNMENT TREATMENT SCHEMES & ELIGIBILITY (DELHI & CENTRAL GOVT)
// ============================================================================

export type SchemeAudience =
  | "everyone"
  | "low-income"
  | "seniors"
  | "women-children"
  | "emergency";

export interface GovtHealthScheme {
  id: string;
  name: string;
  authority: string;
  audience: SchemeAudience;
  benefitHighlight: string;
  coverageSummary: string;
  eligibilityPill: string;
  eligibilityCriteria: string[];
  documentsNeeded: string[];
  howToAvail: string;
  officialUrl: string;
  portalLabel: string;
  suggestedCategory: FacilityCategory | "all";
}

export const SCHEME_AUDIENCE_FILTERS: {
  id: SchemeAudience | "all";
  label: string;
}[] = [
  { id: "all", label: "All Schemes" },
  { id: "everyone", label: "Everyone / Walk-in" },
  { id: "low-income", label: "Low-Income & EWS" },
  { id: "seniors", label: "Senior Citizens (70+)" },
  { id: "women-children", label: "Mothers & Children" },
  { id: "emergency", label: "Emergency & Accidents" },
];

export const HEALTH_SCHEMES: GovtHealthScheme[] = [
  {
    id: "pmjay-delhi",
    name: "Ayushman Bharat PM-JAY (Delhi)",
    authority: "National Health Authority & Delhi Govt",
    audience: "low-income",
    benefitHighlight: "Up to ₹10 Lakh / family / year cashless",
    coverageSummary:
      "₹5 Lakh Central cover + ₹5 Lakh Delhi Govt top-up for secondary & tertiary hospitalisation, surgeries, ICU & diagnostics at empanelled govt and private hospitals.",
    eligibilityPill: "AAY / BPL & SECC Listed",
    eligibilityCriteria: [
      "AAY (Antyodaya Anna Yojana) & recognized BPL ration-card households in Delhi.",
      "Eligible urban occupational & SECC-listed vulnerable families (workers, vendors, domestic help, etc.).",
      "No cap on family size or age within eligible household.",
    ],
    documentsNeeded: ["Aadhaar Card (for e-KYC)", "Valid Ration Card (AAY/BPL) or PM-JAY Family ID"],
    howToAvail:
      "Verify eligibility on beneficiary.nha.gov.in or the Ayushman App, or visit a Common Service Centre (CSC) / Ayushman Mitra desk at any empanelled hospital.",
    officialUrl: "https://beneficiary.nha.gov.in/",
    portalLabel: "Check PM-JAY Eligibility",
    suggestedCategory: "govt-hospital",
  },
  {
    id: "vay-vandana",
    name: "Ayushman Vay Vandana Yojana",
    authority: "Ministry of Health & Family Welfare (PM-JAY)",
    audience: "seniors",
    benefitHighlight: "₹5 Lakh / year cashless (Day-1 cover)",
    coverageSummary:
      "Dedicated ₹5 Lakh/year cashless hospitalisation cover for senior citizens with Day-1 coverage for chronic and pre-existing conditions like diabetes, BP & cardiac care.",
    eligibilityPill: "All Citizens Aged 70+ (No Income Limit)",
    eligibilityCriteria: [
      "Indian citizens aged 70 years or older (verified strictly via Aadhaar date of birth).",
      "Zero income limit — open to BPL, middle-class & APL seniors across Delhi.",
      "Note: Seniors under CGHS/ECHS/CAPF must choose one scheme; private insurance/ESIC holders can still enrol.",
    ],
    documentsNeeded: ["Aadhaar Card (showing age 70+)", "Mobile number linked for e-KYC OTP"],
    howToAvail:
      "Self-register in minutes on beneficiary.nha.gov.in or Ayushman App, or get your Vay Vandana Card printed at a CSC or hospital Ayushman Mitra desk.",
    officialUrl: "https://beneficiary.nha.gov.in/",
    portalLabel: "Enrol Senior 70+ Card",
    suggestedCategory: "govt-hospital",
  },
  {
    id: "delhi-ews-private",
    name: "EWS Free Treatment in Identified Private Hospitals",
    authority: "Directorate General of Health Services (DGHS), Delhi",
    audience: "low-income",
    benefitHighlight: "100% Free OPD, Beds, Tests & Surgeries",
    coverageSummary:
      "Identified private hospitals in Delhi (allotted concessional land) must reserve 25% OPD & 10% IPD beds completely free — including medicines, pathology, scans & surgeries.",
    eligibilityPill: "Annual Family Income ≤ ₹5,00,000",
    eligibilityCriteria: [
      "Total annual family income from all sources up to ₹5,00,000 (revised upward by Delhi DGHS from ₹2.2 Lakh).",
      "Not restricted only to Delhi domicile — eligible patients treated in identified Delhi private hospitals can avail it.",
      "Applies to both walk-in OPD consultations and inpatient bed admissions.",
    ],
    documentsNeeded: [
      "Valid Income Certificate (up to ₹5 Lakh/yr) or BPL/AAY/NFS card",
      "Photo Identity Proof (Aadhaar / Voter ID)",
    ],
    howToAvail:
      "Check real-time vacant EWS beds on health.delhi.gov.in and approach the dedicated EWS Help Desk / Nodal Officer inside any identified private hospital.",
    officialUrl: "https://health.delhi.gov.in/",
    portalLabel: "View Delhi DGHS Portal",
    suggestedCategory: "govt-hospital",
  },
  {
    id: "delhi-arogya-kosh",
    name: "Delhi Arogya Kosh (DAK) — Surgeries & Diagnostics",
    authority: "Govt of NCT of Delhi (DGHS)",
    audience: "low-income",
    benefitHighlight: "Up to ₹5 Lakh aid + Free Private MRI/Surgeries",
    coverageSummary:
      "Covers up to ₹5 Lakh for major illnesses at Delhi Govt hospitals, plus free referrals to empanelled private centres for high-end scans (MRI, CT, PET) or surgeries when govt waitlists are long.",
    eligibilityPill: "Income ≤ ₹3 Lakh · 3+ Yrs Delhi Resident",
    eligibilityCriteria: [
      "Annual family income up to ₹3,00,000.",
      "Bonafide resident of NCT of Delhi for at least the last 3 years prior to application.",
      "Patient must be under treatment at a recognized Govt hospital in Delhi (Delhi Govt, Central Govt, AIIMS, or MCD).",
    ],
    documentsNeeded: [
      "SDM Income Certificate (≤ ₹3 Lakh) or NFS Card (< ₹1 Lakh)",
      "3-Year Delhi Residence Proof (Aadhaar, Voter ID, Ration Card, or Domicile)",
      "Treating Govt Hospital Doctor's Recommendation & Cost Estimate",
    ],
    howToAvail:
      "Get the doctor's referral/estimate from your Govt Hospital and submit the DAK form at the hospital's Patient Welfare Cell / Medical Superintendent office.",
    officialUrl: "https://health.delhi.gov.in/",
    portalLabel: "DAK Guidelines & Forms",
    suggestedCategory: "govt-hospital",
  },
  {
    id: "farishtey-dilli-ke",
    name: "Farishtey Dilli Ke (Golden-Hour Trauma Care)",
    authority: "Govt of NCT of Delhi",
    audience: "emergency",
    benefitHighlight: "100% Cashless Accident, Burn & Acid Attack Care",
    coverageSummary:
      "Immediate, cashless emergency stabilisation & hospital treatment in empanelled public or private hospitals across Delhi during the critical golden hour, plus legal protection for helpers.",
    eligibilityPill: "Everyone · No Income or Residency Limit",
    eligibilityCriteria: [
      "Any victim of a road traffic accident, acid attack, or thermal burn occurring within NCT of Delhi.",
      "Zero income limit and zero Delhi residency requirement (open to visitors & non-residents too).",
      "No verification documents or advance deposit required at the time of emergency admission.",
    ],
    documentsNeeded: ["No documents required for emergency admission (Delhi Police jurisdiction accident)"],
    howToAvail:
      "Rush the injured person to the nearest public or private hospital in Delhi or call 102 / 108 / 112 immediately; helpers are legally protected from police harassment.",
    officialUrl: "https://health.delhi.gov.in/",
    portalLabel: "Delhi Emergency Health Info",
    suggestedCategory: "govt-hospital",
  },
  {
    id: "mohalla-clinics-govt-opd",
    name: "Mohalla Clinics, Dispensaries & Govt Hospital OPD",
    authority: "Govt of NCT of Delhi",
    audience: "everyone",
    benefitHighlight: "100% Free OPD, 200+ Medicines & Lab Tests",
    coverageSummary:
      "Free primary doctor consultations, 200+ essential generic medicines (including IFA, diabetes & BP meds), 200+ diagnostic blood/urine tests, and specialist referrals across Delhi.",
    eligibilityPill: "Open to All Walk-in Patients",
    eligibilityCriteria: [
      "Every resident and walk-in patient — no income certificate, ration card, or insurance card needed.",
      "Available across Aam Aadmi Mohalla Clinics, Delhi Govt Dispensaries, Polyclinics & Govt Hospitals.",
    ],
    documentsNeeded: ["Basic ID or mobile number for OPD slip registration"],
    howToAvail:
      "Walk into any nearby Mohalla Clinic or Govt Dispensary (typically 8:00 AM – 2:00 PM Mon–Sat) or visit a Govt Hospital OPD/24×7 casualty.",
    officialUrl: "https://health.delhi.gov.in/",
    portalLabel: "Delhi Clinic Directory",
    suggestedCategory: "mohalla-clinic",
  },
  {
    id: "jssk-jsy",
    name: "Janani Shishu Suraksha Karyakram (JSSK) & JSY",
    authority: "National Health Mission · MoHFW",
    audience: "women-children",
    benefitHighlight: "Free Delivery, C-Section, Diet & Infant Care",
    coverageSummary:
      "Zero-expense normal & C-section deliveries, antenatal check-ups, IFA/calcium supplements, diagnostics, blood, inpatient meals, free home-to-hospital transport, and free sick infant care up to 1 year.",
    eligibilityPill: "All Pregnant Women & Infants (≤ 1 Yr)",
    eligibilityCriteria: [
      "All pregnant women delivering at Government health institutions qualify for universal free care under JSSK.",
      "All sick newborns and infants up to 1 year of age receive free treatment & diagnostics at public facilities.",
      "JSY cash assistance applies additionally to eligible BPL / SC / ST mothers delivering at govt or accredited centres.",
    ],
    documentsNeeded: ["MCP (Mother & Child Protection) Card", "Aadhaar & Bank Details (only if claiming JSY cash benefit)"],
    howToAvail:
      "Register early at your nearest Mohalla Clinic, Anganwadi, Govt Dispensary, or Maternity Wing of LBS / GTB / LNJP / DDU / Safdarjung Hospital.",
    officialUrl: "https://nhm.gov.in/",
    portalLabel: "NHM Maternal Schemes",
    suggestedCategory: "mohalla-clinic",
  },
  {
    id: "rbsk-child-health",
    name: "Rashtriya Bal Swasthya Karyakram (RBSK)",
    authority: "National Health Mission · MoHFW",
    audience: "women-children",
    benefitHighlight: "Free Screening, Medicines & Surgeries (0–18 Yrs)",
    coverageSummary:
      "Free early detection & tertiary treatment/surgery for children covering the 4Ds: Birth Defects, Nutritional Deficiencies (like anaemia), Childhood Diseases, and Developmental Delays.",
    eligibilityPill: "All Children & Teens (0 – 18 Years)",
    eligibilityCriteria: [
      "Children 0–6 years enrolled at Anganwadi centres across Delhi.",
      "Students aged 6–18 years in Government & Government-aided schools.",
      "All newborns delivered at public health institutions.",
    ],
    documentsNeeded: ["School / Anganwadi Referral Card or Child Birth / Aadhaar Record"],
    howToAvail:
      "Through RBSK mobile school/Anganwadi health teams or District Early Intervention Centres (DEIC) at hospitals like CNBC Geeta Colony & Kalawati Saran.",
    officialUrl: "https://rbsk.mohfw.gov.in/",
    portalLabel: "RBSK Child Health Portal",
    suggestedCategory: "govt-hospital",
  },
];
