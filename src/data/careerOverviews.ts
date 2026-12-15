export interface CareerOverview {
  title: string;
  category: string;
  overview: string;
  pathway: string;
  skills: string;
  workplaces: string;
  studyLink: { title: string; provider: string; url: string };
}

type CompactOverview = [overview: string, pathway: string, skills: string, workplaces: string];

const EXACT_OVERVIEWS: Record<string, CompactOverview> = {
  // === ENGINEERING (PCM) ===
  "mechanical engineering": [
    "Designs, analyses, and manufactures machines, engines, thermal systems, robotics hardware, and industrial equipment.",
    "Class 12 PCM → B.Tech / B.E. in Mechanical Engineering (JEE Main / State CET) or 3-year Polytechnic Diploma.",
    "CAD/SolidWorks, thermodynamics, mechanics, materials science, manufacturing processes.",
    "Automotive & EV companies, aerospace, power plants, robotics, heavy manufacturing, and PSUs.",
  ],
  "civil engineering": [
    "Plans, designs, and supervises the construction of buildings, bridges, roads, metro rail, dams, and water systems.",
    "Class 12 PCM → B.Tech / B.E. in Civil Engineering (JEE Main / State CET) or Polytechnic Diploma.",
    "Structural analysis, AutoCAD/STAAD, surveying, project estimation, geotechnical fundamentals.",
    "Infrastructure firms, smart-city projects, metro rail, PWD/CPWD, and real-estate consultancies.",
  ],
  "electrical engineering": [
    "Focuses on power generation, transmission grids, electric motors, control systems, and renewable energy integration.",
    "Class 12 PCM → B.Tech / B.E. in Electrical Engineering (JEE / State CET) or Polytechnic Diploma.",
    "Circuit theory, power systems, MATLAB, PLCs, high-voltage safety, transformer & grid design.",
    "Power utilities (NTPC, PGCIL), EV charging companies, solar/wind energy firms, and automation plants.",
  ],
  "electronics engineering": [
    "Works on semiconductor chips, embedded systems, microcontrollers, communication hardware, and IoT devices.",
    "Class 12 PCM → B.Tech / B.E. in ECE / Electronics Engineering (JEE / State CET).",
    "Digital/analog circuits, VLSI, PCB design, C/embedded programming, signal processing.",
    "Semiconductor companies, telecom firms, consumer electronics, defence R&D, and hardware startups.",
  ],
  "computer science engineering": [
    "Builds software systems, algorithms, operating systems, databases, cloud infrastructure, and intelligent applications.",
    "Class 12 PCM → B.Tech / B.E. in CSE (JEE Main & Advanced / BITSAT / State CET).",
    "Data structures, algorithms, Python/Java/C++, system design, databases, cloud platforms.",
    "Tech product companies, IT services, fintech, startups, research labs, and global engineering centres.",
  ],
  "it engineering": [
    "Focuses on enterprise software, networking, cloud administration, cybersecurity, and applied information systems.",
    "Class 12 PCM → B.Tech / B.E. in Information Technology.",
    "Programming, computer networks, cloud & DevOps, database management, web technologies.",
    "IT enterprises, banking tech teams, SaaS firms, e-commerce platforms, and government IT agencies.",
  ],
  "chemical engineering": [
    "Turns raw materials into fuels, medicines, plastics, fertilisers, and clean-energy materials safely at industrial scale.",
    "Class 12 PCM → B.Tech / B.E. in Chemical Engineering.",
    "Process thermodynamics, reaction engineering, fluid mechanics, process simulation (Aspen), plant safety.",
    "Pharmaceuticals, petrochemicals, specialty chemicals, battery materials, food processing, and R&D.",
  ],
  "aerospace engineering": [
    "Designs and tests aircraft, satellites, launch vehicles, propulsion systems, and space exploration hardware.",
    "Class 12 PCM → B.Tech in Aerospace Engineering (JEE Advanced / IIST / NITs / private universities).",
    "Aerodynamics, propulsion, flight mechanics, structural simulation, composite materials.",
    "ISRO, DRDO, HAL, private space-tech startups, aviation manufacturers, and defence labs.",
  ],
  "aeronautical engineering": [
    "Specialises in the design, aerodynamics, avionics, and performance of atmospheric aircraft and drones.",
    "Class 12 PCM → B.Tech / B.E. in Aeronautical Engineering.",
    "Fluid dynamics, aircraft structures, avionics, CAD modelling, flight safety testing.",
    "Aviation OEMs, drone/UAV startups, airlines, defence aviation, and aerospace testing centres.",
  ],
  "automobile engineering": [
    "Develops passenger vehicles, electric powertrains, battery packs, vehicle safety systems, and chassis dynamics.",
    "Class 12 PCM → B.Tech in Automobile or Mechanical Engineering.",
    "EV powertrain design, vehicle dynamics, CAD/CAE, battery thermal management, testing.",
    "EV startups, traditional automakers, tier-1 component suppliers, and testing agencies (ARAI).",
  ],
  "robotics engineering": [
    "Integrates mechanical arms, sensors, embedded electronics, and AI software to build autonomous machines.",
    "Class 12 PCM → B.Tech in Robotics & Automation, Mechatronics, or Mechanical/ECE + AI.",
    "ROS (Robot Operating System), control theory, computer vision, C++/Python, kinematics.",
    "Industrial automation, surgical robotics, warehouse logistics, drones, and defence R&D.",
  ],
  "mechatronics engineering": [
    "Blends mechanical engineering, electronics, and computer control for smart factories and automated products.",
    "Class 12 PCM → B.Tech in Mechatronics or Mechanical + Automation.",
    "PLC programming, sensors & actuators, CAD, microcontrollers, industrial IoT.",
    "Smart manufacturing, automotive assembly, consumer hardware, and robotics firms.",
  ],
  "biomedical engineering": [
    "Applies engineering principles to create medical imaging machines, prosthetics, pacemakers, and diagnostic devices.",
    "Class 12 PCM or PCMB → B.Tech in Biomedical Engineering.",
    "Bio-instrumentation, medical signal/image processing, biomechanics, electronics, regulatory standards.",
    "Med-tech companies, hospital equipment R&D, prosthetics labs, and healthcare startups.",
  ],
  "nuclear engineering": [
    "Works on nuclear reactors, radiation safety, medical isotopes, and clean nuclear energy technologies.",
    "Class 12 PCM → B.Tech in Nuclear / Mechanical / Physics → BARC OCES or M.Tech Nuclear Engineering.",
    "Reactor physics, radiation shielding, thermal-hydraulics, nuclear safety protocols.",
    "BARC, NPCIL, atomic research centres, and medical radiation technology.",
  ],
  "marine engineering": [
    "Maintains and operates ship engines, propulsion machinery, power generators, and onboard mechanical systems.",
    "Class 12 PCM → B.E./B.Tech in Marine Engineering (IMU CET) or GME after Mechanical Engineering.",
    "Marine diesel engines, refrigeration, maritime safety, electrical & hydraulic troubleshooting.",
    "Commercial shipping lines, offshore energy vessels, shipyards, and port authorities.",
  ],
  "petroleum engineering": [
    "Handles exploration, drilling, and safe extraction of crude oil, natural gas, and subsurface energy reservoirs.",
    "Class 12 PCM → B.Tech in Petroleum Engineering (JEE / university entrance).",
    "Reservoir simulation, drilling engineering, geology basics, fluid flow in porous media.",
    "ONGC, Oil India, energy multinationals, refineries, and subsurface engineering consultancies.",
  ],
  "mining engineering": [
    "Plans safe, sustainable extraction of minerals and metals, mine ventilation, and land reclamation.",
    "Class 12 PCM → B.Tech in Mining Engineering (JEE Main / Advanced).",
    "Mine planning, rock mechanics, blasting safety, environmental compliance, surveying.",
    "Coal India, NMDC, Hindustan Zinc, metal mining firms, and safety directorates.",
  ],
  "metallurgical engineering": [
    "Studies metals, alloys, steelmaking, battery materials, and high-strength materials for industry and aerospace.",
    "Class 12 PCM → B.Tech in Metallurgical & Materials Engineering.",
    "Physical metallurgy, heat treatment, failure analysis, materials characterisation.",
    "Steel plants, EV battery & alloy makers, aerospace suppliers, and CSIR materials labs.",
  ],
  "agricultural engineering": [
    "Designs farm machinery, drip irrigation, soil conservation systems, and post-harvest food storage tech.",
    "Class 12 PCM (or PCB in select institutes) → B.Tech in Agricultural Engineering (ICAR / State CET).",
    "Irrigation hydraulics, farm mechanisation, food processing, GIS & precision farming.",
    "Agri-tech startups, tractor/machinery OEMs, ICAR institutes, and food supply chains.",
  ],
  "environmental engineering": [
    "Builds clean-water treatment, air-pollution control, waste-to-energy, and climate-resilient infrastructure.",
    "Class 12 PCM → B.Tech in Environmental or Civil Engineering.",
    "Water/wastewater treatment, EIA, GIS mapping, pollution monitoring, sustainability.",
    "Pollution control boards, environmental consultancies, urban water utilities, and ESG teams.",
  ],
  "renewable energy engineering": [
    "Designs solar farms, wind turbines, green hydrogen plants, and battery energy storage systems.",
    "Class 12 PCM → B.Tech in Energy / Electrical / Mechanical Engineering.",
    "Solar PV sizing, grid integration, power electronics, energy auditing, battery storage.",
    "Solar/wind developers, clean-tech startups, power utilities, and sustainability consultancies.",
  ],

  // === COMPUTER & IT ===
  "software developer": [
    "Writes, tests, and maintains applications and backend services that power websites, businesses, and digital tools.",
    "Class 12 (PCM preferred for B.Tech; all streams accepted in many BCA programs) → B.Tech / BCA / B.Sc CS.",
    "Programming (Python, Java, JS/TS), Git, databases, problem-solving, testing.",
    "Software companies, startups, banks, e-commerce, and government digital initiatives.",
  ],
  "web developer": [
    "Creates responsive websites and web applications — from user interfaces to server APIs and databases.",
    "B.Tech / BCA / B.Sc IT or structured portfolio-based coding certifications.",
    "HTML, CSS, JavaScript, React/Next.js, Node.js, REST APIs, accessibility.",
    "Tech agencies, startups, media companies, product teams, and freelance consulting.",
  ],
  "app developer": [
    "Builds mobile applications for Android and iOS devices focusing on performance, offline reliability, and usability.",
    "B.Tech / BCA / B.Sc CS or mobile development specialisation.",
    "Kotlin/Swift/Flutter/React Native, mobile UI patterns, API integration, app store deployment.",
    "Consumer app companies, fintechs, ed-tech, e-commerce, and product studios.",
  ],
  "ai engineer": [
    "Designs and deploys AI systems such as chatbots, vision models, recommendation engines, and intelligent automation.",
    "B.Tech / B.Sc in CS, AI, Data Science, or Mathematics + applied ML projects.",
    "Python, PyTorch/TensorFlow, linear algebra, prompt/LLM engineering, cloud deployment.",
    "AI startups, global tech R&D centres, healthcare tech, and enterprise SaaS.",
  ],
  "ml engineer": [
    "Trains, evaluates, and scales machine learning models into reliable production software pipelines.",
    "B.Tech / M.Tech / B.Sc in CS, Data Science, or Statistics.",
    "Scikit-learn, PyTorch, MLOps, feature engineering, statistics, Python.",
    "Tech companies, fintech risk teams, autonomous systems, and e-commerce platforms.",
  ],
  "data scientist": [
    "Extracts actionable insights and predictive forecasts from large datasets using statistics and machine learning.",
    "B.Tech / B.Sc Statistics / Mathematics / Economics + data science training.",
    "Python/R, SQL, probability & statistics, data storytelling, predictive modelling.",
    "Consulting firms, banks, healthcare analytics, retail, and tech companies.",
  ],
  "data analyst": [
    "Cleans, visualises, and interprets business or operational data to guide everyday decisions.",
    "Any quantitative graduation (B.Tech, B.Sc, B.Com, BA Economics, BCA) + SQL/BI skills.",
    "SQL, Excel, Power BI/Tableau, Python basics, business KPI analysis.",
    "Almost every industry: finance, e-commerce, healthcare, NGOs, and logistics.",
  ],
  "cloud architect": [
    "Designs secure, scalable cloud server infrastructure, storage, and networking on AWS, Azure, or Google Cloud.",
    "B.Tech / BCA / B.Sc IT + cloud architecture certifications and DevOps experience.",
    "AWS/Azure/GCP, Linux, Kubernetes, Docker, networking, cloud security.",
    "Cloud providers, enterprise IT departments, fintechs, and SaaS platforms.",
  ],
  "cybersecurity analyst": [
    "Monitors networks and applications to detect threats, investigate incidents, and protect organisational data.",
    "B.Tech / BCA / B.Sc Cybersecurity + security certifications (Security+, CEH).",
    "Network security, SIEM tools, vulnerability assessment, incident response, Linux.",
    "Banks, government CERT teams, IT security firms, and large enterprises.",
  ],
  "ethical hacker": [
    "Legally tests websites, apps, and networks for security weaknesses before malicious attackers can exploit them.",
    "CS/IT degree or strong networking fundamentals + penetration testing certifications (CEH, OSCP).",
    "Penetration testing, web security (OWASP), scripting, networking protocols.",
    "Cybersecurity consultancies, bug-bounty platforms, fintechs, and defence tech.",
  ],
  "blockchain developer": [
    "Builds decentralised applications, smart contracts, and tamper-evident digital ledger systems.",
    "B.Tech / BCA in CS/IT + cryptography and distributed systems knowledge.",
    "Solidity/Rust, cryptography basics, distributed systems, web3 APIs, security auditing.",
    "Fintech, supply-chain traceability, digital identity projects, and web3 startups.",
  ],

  // === ARCHITECTURE, AVIATION, DEFENCE, MERCHANT NAVY ===
  "architect": [
    "Designs functional, safe, and aesthetic buildings and spaces while balancing climate, materials, and building codes.",
    "Class 12 PCM (or prescribed Maths combination) → 5-year B.Arch via NATA or JEE Main Paper 2 + COA registration.",
    "Architectural sketching, AutoCAD/Revit/BIM, structural intuition, sustainable design.",
    "Architecture studios, real estate firms, urban development authorities, and independent practice.",
  ],
  "urban planner": [
    "Plans city zones, public transport corridors, parks, housing, and water/sanitation networks for growing towns.",
    "B.Plan (PCM) or B.Arch / Civil / Geography → Master of Planning (M.Plan).",
    "GIS mapping, transport & land-use planning, environmental policy, data analysis.",
    "Smart City missions, municipal bodies, infrastructure consultancies, and policy think tanks.",
  ],
  "commercial pilot": [
    "Operates passenger or cargo aircraft safely while managing flight navigation, weather checks, and crew coordination.",
    "Class 12 PCM (Physics & Maths mandatory) → DGCA Class 1 Medical → Flying School (CPL).",
    "Air navigation, meteorology, radio telephony, quick decision-making, strict discipline.",
    "Commercial airlines, cargo carriers, charter aviation, and flight training academies.",
  ],
  "aircraft maintenance engineer": [
    "Inspects, repairs, and certifies aircraft engines, airframes, and avionics before every flight.",
    "Class 12 PCM → DGCA-approved AME training institute + licensing modules.",
    "Aircraft systems, precision troubleshooting, safety compliance, avionics diagnostics.",
    "Airlines, MRO (Maintenance, Repair & Overhaul) hangars, and aviation regulators.",
  ],
  "air traffic controller": [
    "Guides aircraft safely during takeoff, cruise, and landing using radar and real-time radio communication.",
    "B.Tech / B.Sc (Physics & Maths) → AAI Junior Executive (ATC) recruitment exam.",
    "Spatial awareness, calm multitasking under pressure, aviation rules, communication.",
    "Airports Authority of India (AAI) and civil/military air traffic control towers.",
  ],
  "marine engineer": [
    "Operates and maintains ship propulsion, boilers, power generation, and onboard safety machinery at sea.",
    "Class 12 PCM → B.Tech Marine Engineering (IMU CET) + STCW sea-time certifications.",
    "Marine engines, electrical/hydraulic diagnostics, safety drills, teamwork.",
    "Global merchant fleets, offshore support vessels, and maritime engineering firms.",
  ],
  "actuary": [
    "Uses advanced mathematics, statistics, and financial theory to model insurance, pension, and investment risk.",
    "Class 12 (Maths) + Graduation → Actuarial exams via Institute of Actuaries of India (IAI).",
    "Probability, financial mathematics, statistical modelling, R/Python/Excel.",
    "Life/health/general insurance firms, reinsurance companies, consulting, and pension funds.",
  ],

  // === MEDICAL & HEALTH (PCB) ===
  "mbbs doctor": [
    "Diagnoses illnesses, prescribes treatments, and provides primary or hospital medical care to patients.",
    "Class 12 PCB → NEET-UG → 5.5-year MBBS (including 1-year internship) → NMC registration.",
    "Clinical diagnosis, human anatomy & physiology, patient empathy, emergency care.",
    "Government & private hospitals, primary health centres, clinics, and medical research.",
  ],
  "dentist": [
    "Prevents, diagnoses, and treats teeth, gum, and oral health conditions.",
    "Class 12 PCB → NEET-UG → 5-year BDS (including internship).",
    "Fine manual precision, oral radiology, patient communication, clinical hygiene.",
    "Dental clinics, multi-specialty hospitals, community dental programs, and academia.",
  ],
  "ayurvedic doctor": [
    "Practises traditional Indian medicine (Ayurveda) combining herbal formulations, diet, and holistic lifestyle therapy.",
    "Class 12 PCB → NEET-UG → 5.5-year BAMS degree.",
    "Ayurvedic pharmacology, clinical diagnosis, preventive wellness, patient counselling.",
    "AYUSH hospitals, wellness centres, clinics, and Ayurvedic research institutes.",
  ],
  "homeopathic doctor": [
    "Treats acute and chronic conditions using homeopathic principles and individualised case-taking.",
    "Class 12 PCB → NEET-UG → 5.5-year BHMS degree.",
    "Detailed patient case-taking, materia medica, holistic health assessment.",
    "Homeopathic clinics, AYUSH dispensaries, hospitals, and teaching institutes.",
  ],
  "physiotherapist": [
    "Helps patients recover mobility, strength, and pain-free movement after injuries, surgery, or neurological conditions.",
    "Class 12 PCB → 4.5-year BPT (Bachelor of Physiotherapy) + MPT specialisation.",
    "Kinesiology, manual therapy, exercise rehabilitation, electrotherapy, empathy.",
    "Hospitals, sports clinics, rehabilitation centres, and independent clinics.",
  ],
  "optometrist": [
    "Conducts eye exams, prescribes corrective lenses, and detects early vision or ocular health issues.",
    "Class 12 PCB/PCM → 4-year B.Optom (Bachelor of Optometry).",
    "Refraction testing, retinal screening tools, contact lens fitting, patient care.",
    "Eye hospitals, optical chains, community vision camps, and ophthalmology clinics.",
  ],
  "registered nurse": [
    "Delivers hands-on patient care, administers medication, monitors vitals, and supports doctors in recovery.",
    "Class 12 PCB → 4-year B.Sc Nursing (or GNM Diploma) + State Nursing Council registration.",
    "Clinical procedures, patient monitoring, triage, hygiene protocols, compassion.",
    "Hospitals, ICUs, community health centres, schools, and international healthcare.",
  ],
  "pharmacist": [
    "Dispenses medicines safely, counsels patients on dosages, and ensures pharmaceutical quality control.",
    "Class 12 PCB/PCM → 4-year B.Pharm or 2-year D.Pharm (or 6-year Pharm.D).",
    "Pharmacology, drug interactions, formulation science, regulatory compliance.",
    "Hospitals, community pharmacies, pharma manufacturing, and drug regulatory bodies.",
  ],
  "biotechnologist": [
    "Uses living cells and molecular biology to develop vaccines, diagnostics, bio-fuels, and improved crops.",
    "Class 12 PCB/PCMB → B.Sc / B.Tech in Biotechnology → M.Sc / PhD for R&D.",
    "PCR, cell culture, molecular cloning, bioinformatics, lab quality systems.",
    "Biotech firms, vaccine manufacturers, diagnostic labs, and research institutes (ICMR/CSIR).",
  ],
  "genetic engineer": [
    "Modifies and studies DNA/genes to create targeted therapies, disease-resistant crops, and precision diagnostics.",
    "Class 12 PCB/PCMB → B.Tech/B.Sc Biotechnology or Genetics → M.Sc/PhD.",
    "CRISPR/gene editing concepts, genomics, molecular biology, bioinformatics.",
    "Biopharma R&D, agricultural biotech, genomics labs, and universities.",
  ],
  "bioinformatics scientist": [
    "Uses coding and statistics to analyse DNA sequences, protein structures, and biological big data.",
    "Class 12 PCB/PCMB → B.Tech/B.Sc Bioinformatics or Biotechnology + Python/R.",
    "Python/R, sequence alignment, genomics databases, statistical analysis.",
    "Genomics startups, pharma R&D, research centres, and precision medicine labs.",
  ],
  "veterinary doctor": [
    "Diagnoses, treats, and prevents diseases in pets, livestock, poultry, and wildlife.",
    "Class 12 PCB → NEET-UG / State Vet entrance → 5.5-year B.V.Sc & A.H.",
    "Animal anatomy, surgery, vaccination & herd health, animal handling.",
    "Veterinary hospitals, animal welfare NGOs, dairy boards, and wildlife sanctuaries.",
  ],
  "nutritionist": [
    "Designs evidence-based diet plans for disease management, fitness, child growth, and public health.",
    "Class 12 PCB (or Home Science) → B.Sc Nutrition & Dietetics → M.Sc / RD credential.",
    "Clinical nutrition, meal planning, biochemical assessment, client counselling.",
    "Hospitals, wellness clinics, sports teams, schools, and public nutrition programs.",
  ],

  // === PURE SCIENCE & RESEARCH ===
  "research scientist": [
    "Designs experiments, analyses evidence, and discovers new scientific principles or technologies.",
    "Class 12 Science → BS-MS (IISER/NISER) or B.Sc/B.Tech → M.Sc & PhD.",
    "Experimental design, data analysis, scientific writing, critical inquiry.",
    "CSIR labs, IITs/IISc, private R&D centres, and international universities.",
  ],
  "isro scientist": [
    "Develops satellites, launch vehicles, space navigation, and Earth-observation missions for India's space programme.",
    "Class 12 PCM → B.Tech at IIST / IIT / NIT (or M.Sc Physics/Maths) → ISRO ICRB exam.",
    "Orbital mechanics, propulsion, RF/embedded electronics, thermal/structural analysis.",
    "ISRO centres across Bengaluru, Thiruvananthapuram, Ahmedabad, Sriharikota, and Hyderabad.",
  ],
  "drdo scientist": [
    "Researches defence systems including radar, materials, missiles, robotics, cyber defence, and life sciences.",
    "Class 12 Science → B.Tech / M.Sc → GATE + DRDO RAC Scientist 'B' selection.",
    "Applied physics/engineering, R&D prototyping, testing, systems engineering.",
    "DRDO laboratories across India.",
  ],
  "forensic scientist": [
    "Analyses physical, chemical, biological, or digital evidence from crime scenes for courts and investigations.",
    "Class 12 Science (PCB/PCM) → B.Sc Forensic Science / Chemistry / Biotech → M.Sc Forensic Science.",
    "DNA profiling, toxicology, fingerprint/ballistics analysis, chain-of-custody rigour.",
    "Central & State Forensic Science Laboratories (CFSL/FSL), police agencies, and cyber cells.",
  ],

  // === COMMERCE ===
  "chartered accountancy (ca, auditor, tax consultant, financial controller)": [
    "Certifies financial statements, advises on taxation and corporate compliance, and leads organisational finance.",
    "Class 12 (any stream) → ICAI CA Foundation → CA Intermediate + 2-year Articleship → CA Final.",
    "Accounting standards, auditing, GST & income tax, financial reporting, ethics.",
    "CA firms, corporate finance departments, banks, consulting firms, or independent practice.",
  ],
  "company secretary (cs, corporate governance professional, compliance officer)": [
    "Ensures companies follow corporate laws, board governance rules, SEBI regulations, and statutory filings.",
    "Class 12 (any stream) → ICSI CSEET → CS Executive → CS Professional + training.",
    "Company law, SEBI compliance, corporate secretarial practice, legal drafting.",
    "Listed corporations, law & compliance firms, banks, and independent practice.",
  ],
  "cost and management accountancy (cma, cost accountant, management accountant)": [
    "Measures production costs, pricing efficiency, budgeting, and operational profitability for businesses.",
    "Class 12 (any stream) → ICMAI CMA Foundation → Intermediate → Final.",
    "Cost accounting, financial control, management reporting, ERP/SAP.",
    "Manufacturing companies, PSUs, consulting firms, and cost audit practices.",
  ],
  "investment banker": [
    "Helps companies raise capital through IPOs, mergers, acquisitions, and strategic financial structuring.",
    "B.Com / BBA / BA Economics / B.Tech → MBA Finance or CFA.",
    "Financial modelling, company valuation (DCF), Excel, deal negotiation.",
    "Investment banks, corporate advisory boutiques, and global financial hubs.",
  ],
  "rbi grade b officer": [
    "Manages monetary policy, banking supervision, currency regulation, and financial stability at India's central bank.",
    "Any recognised Bachelor's degree (60%+) → RBI Grade B competitive examination.",
    "Macroeconomics, Indian banking & finance, analytical writing, data interpretation.",
    "Reserve Bank of India (RBI) headquarters and regional offices across India.",
  ],
  "digital marketing specialist": [
    "Grows brands online using search engines, social media, paid ads, content campaigns, and analytics.",
    "Any graduation (B.Com/BBA/BA/B.Sc) + hands-on digital campaign & analytics skills.",
    "SEO/SEM, Meta & Google Ads, Google Analytics, copywriting, conversion tracking.",
    "E-commerce brands, digital agencies, startups, media houses, and freelancing.",
  ],

  // === ARTS & HUMANITIES ===
  "advocate": [
    "Represents clients in courts, drafts legal petitions, and argues civil, criminal, or constitutional cases.",
    "Class 12 (any stream) → 5-year BA/BBA LLB (CLAT/AILET) or 3-year LLB after graduation → AIBE exam.",
    "Legal research, persuasive advocacy, statute interpretation, drafting.",
    "District courts, High Courts, Supreme Court, tribunals, and law chambers.",
  ],
  "corporate lawyer": [
    "Advises companies on contracts, mergers, fundraising, intellectual property, and regulatory compliance.",
    "5-year integrated Law degree (CLAT/AILET/CUET) or 3-year LLB.",
    "Contract drafting, corporate law, due diligence, negotiation.",
    "Corporate law firms, startups, MNC in-house legal teams, and banks.",
  ],
  "clinical psychologist": [
    "Assesses and treats mental health conditions through psychological testing and evidence-based therapy.",
    "BA/B.Sc Psychology → MA/M.Sc Clinical Psychology → RCI-recognised M.Phil / regulated clinical pathway.",
    "Psychodiagnostics, CBT/therapy techniques, active listening, ethical clinical care.",
    "Hospitals, mental health clinics, rehabilitation centres, and private practice.",
  ],
  "ias officer": [
    "Leads district administration, implements public welfare schemes, and shapes government policy at state and national levels.",
    "Any recognised Bachelor's degree → UPSC Civil Services Examination (Prelims, Mains, Interview).",
    "Public policy, governance, administrative leadership, ethics, analytical writing.",
    "District Collectorates, State Secretariats, and Union Government Ministries.",
  ],
  "ips officer": [
    "Leads police administration, maintains law and order, investigates major crimes, and oversees public safety.",
    "Any recognised Bachelor's degree → UPSC Civil Services Examination + physical standards.",
    "Crisis leadership, criminal law, investigation, team command, integrity.",
    "State Police forces, CBI, IB, NIA, and central armed police leadership.",
  ],
  "ifs officer": [
    "Represents India diplomatically abroad, manages bilateral relations, trade diplomacy, and citizen services.",
    "Any recognised Bachelor's degree → UPSC Civil Services Examination.",
    "International relations, diplomacy, negotiation, foreign languages, cultural fluency.",
    "Ministry of External Affairs (New Delhi) and Indian Embassies/Consulates worldwide.",
  ],
  "journalist": [
    "Investigates and reports accurate news stories across print, television, and digital platforms.",
    "Class 12 (any stream) → BJMC / BA Journalism & Mass Comm (or PG Diploma after any degree).",
    "Reporting, fact-checking, interviewing, crisp writing, multimedia storytelling.",
    "Newspapers, news channels, digital publications, news agencies, and independent media.",
  ],
  "ui/ux designer": [
    "Designs intuitive, accessible digital apps and websites by studying user behaviour and prototyping screens.",
    "Any stream → B.Des / Design certification + strong UX portfolio.",
    "Figma, user research, wireframing, interaction design, usability testing.",
    "Tech companies, product startups, design studios, and consulting firms.",
  ],
  "fashion designer": [
    "Creates original clothing, textiles, and collections from concept sketching to fabric selection and production.",
    "Class 12 (any stream) → B.Des Fashion Design (NIFT / NID / private design institutes).",
    "Fashion illustration, pattern making, textile knowledge, draping, trend research.",
    "Apparel brands, export houses, couture studios, and independent fashion labels.",
  ],

  // === VOCATIONAL ===
  "electrician": [
    "Installs, tests, and repairs residential, commercial, and industrial electrical wiring and panels safely.",
    "Class 10/12 → ITI Electrician trade certificate / Skill India certification + apprenticeship.",
    "Circuit wiring, fault diagnosis, earthing, safety standards, solar/inverter setup.",
    "Construction projects, factories, facility maintenance, power utilities, and self-employment.",
  ],
  "ev technician": [
    "Diagnoses and services electric vehicle battery packs, motors, chargers, and high-voltage electronics.",
    "Class 10/12 → ITI / Polytechnic + EV maintenance certification.",
    "Battery management systems (BMS), high-voltage safety, motor diagnostics.",
    "EV dealerships, charging networks, fleet maintenance hubs, and EV OEMs.",
  ],
  "medical lab technician": [
    "Performs blood, urine, tissue, and microbiology lab tests that doctors rely on for accurate diagnosis.",
    "Class 12 Science (or Vocational Healthcare) → DMLT Diploma or B.Sc MLT.",
    "Sample handling, lab instruments, haematology, microbiology, quality accuracy.",
    "Diagnostic pathology labs, hospitals, blood banks, and health clinics.",
  ],

  // === AFTER-12 COURSES ===
  "b.tech / b.e.": [
    "4-year undergraduate engineering degree focused on technical problem-solving, design, and applied science.",
    "Class 12 PCM (45–75% depending on institute) + JEE Main / JEE Advanced / State CET.",
    "Engineering maths, coding or core labs, prototyping, teamwork.",
    "Engineering, software, R&D, manufacturing, consulting, and PSUs.",
  ],
  "mbbs / bds": [
    "MBBS (5.5 yrs) trains medical doctors; BDS (5 yrs) trains dental surgeons — both include a 1-year clinical internship.",
    "Class 12 PCB + NEET-UG qualification.",
    "Clinical science, patient care, anatomy, surgical & diagnostic skills.",
    "Hospitals, clinics, public health services, and postgraduate medical/dental specialisations.",
  ],
  "bams / bhms": [
    "5.5-year undergraduate degrees in Ayurveda (BAMS) and Homeopathy (BHMS) under the AYUSH framework.",
    "Class 12 PCB + NEET-UG qualification.",
    "Traditional pharmacology, holistic patient evaluation, clinical practice.",
    "AYUSH hospitals, wellness centres, clinics, and research councils.",
  ],
  "b.sc.": [
    "3-year (or 4-year NEP honours) undergraduate degree in Physics, Chemistry, Maths, Biology, CS, or interdisciplinary sciences.",
    "Class 12 Science → CUET (UG) / university merit or entrance.",
    "Scientific reasoning, lab experimentation, quantitative analysis.",
    "Research institutes, labs, IT/data roles (for CS/Stats/Maths), and higher studies (M.Sc/PhD).",
  ],
  "bca": [
    "3-year degree in Computer Applications covering programming, databases, web development, and software engineering.",
    "Class 12 (some universities require Maths/CS; many accept any stream) → CUET / entrance.",
    "Java/Python/C++, SQL, web apps, operating systems.",
    "IT services, software development, startups, or MCA/MBA progression.",
  ],
  "b.com": [
    "3-year degree in Commerce covering accounting, corporate law, taxation, banking, and business economics.",
    "Class 12 (Commerce or Maths/Economics depending on university) → CUET (UG) / merit.",
    "Financial accounting, GST/taxation, Excel, business analysis.",
    "Accounting firms, banks, corporate finance, CA/CS/CMA, and MBA pathways.",
  ],
  "bba": [
    "3-year management degree teaching marketing, finance, HR, operations, and entrepreneurship.",
    "Class 12 (any stream) → CUET / IPMAT / SET / university entrance.",
    "Business communication, case analysis, leadership, spreadsheets.",
    "Corporate management traineeships, startups, consulting, and MBA programs.",
  ],
  "ba": [
    "3-year (or 4-year NEP) humanities & social sciences degree in History, Pol. Science, Economics, Psychology, or Languages.",
    "Class 12 (any stream) → CUET (UG) / university admissions.",
    "Critical reading, research writing, policy analysis, communication.",
    "Civil services (UPSC), law (3-year LLB), media, teaching, NGOs, and corporate roles.",
  ],
  "ba llb / bba llb": [
    "5-year integrated law degree combining arts or business subjects with full legal education.",
    "Class 12 (any stream) → CLAT / AILET / CUET / state law entrances.",
    "Legal reasoning, case reading, drafting, mooting, advocacy.",
    "Litigation, corporate law firms, judiciary preparation, and policy.",
  ],
  "b.des": [
    "4-year professional design degree specialising in Fashion, UI/UX, Product, Communication, or Interior Design.",
    "Class 12 (any stream) → NID DAT / UCEED / NIFT / institute design tests.",
    "Visual thinking, sketching, prototyping, Figma/CAD, user empathy.",
    "Design studios, product tech firms, apparel brands, and media.",
  ],
  "b.arch": [
    "5-year professional architecture degree combining building science, design studios, and urban planning.",
    "Class 12 PCM (or prescribed Maths) + NATA / JEE Main Paper 2.",
    "Architectural design, CAD/BIM, structures, environmental design.",
    "Architecture practices, urban development, and real estate.",
  ],
  "bfa": [
    "3-to-4 year Bachelor of Fine Arts covering painting, sculpture, applied arts, illustration, and visual storytelling.",
    "Class 12 (any stream) → University Fine Arts entrance & portfolio/practical drawing test.",
    "Drawing, colour theory, digital illustration, sculpture, visual aesthetics.",
    "Design studios, publishing, advertising, art galleries, animation, and teaching.",
  ],
  "bjmc / ba journalism": [
    "3-year degree in Journalism & Mass Communication covering news reporting, digital media, PR, advertising, and video production.",
    "Class 12 (any stream) → CUET (UG) / university mass comm entrance.",
    "News writing, interviewing, video/audio editing, fact-checking, media law.",
    "News channels, digital publications, PR agencies, podcasting, and corporate communications.",
  ],
  "bhm": [
    "3-to-4 year Bachelor of Hotel Management covering culinary arts, food & beverage service, front office, and hospitality operations.",
    "Class 12 (any stream) → NCHMCT JEE / CUET / university hospitality test.",
    "Guest relations, culinary operations, event management, hospitality leadership.",
    "Luxury hotels, resorts, airlines, cruise lines, event companies, and food ventures.",
  ],
  "bpt": [
    "4.5-year Bachelor of Physiotherapy (including 6-month clinical internship) focused on physical rehabilitation and movement science.",
    "Class 12 PCB → NEET / state paramedical / university entrance.",
    "Anatomy, kinesiology, electrotherapy, exercise therapy, patient rehab.",
    "Hospitals, orthopaedic & sports clinics, neuro-rehab centres, and private clinics.",
  ],
  "b.pharm": [
    "4-year Bachelor of Pharmacy covering drug formulation, pharmacology, pharmaceutical chemistry, and regulatory standards.",
    "Class 12 PCB/PCM → State CET / CUET / pharmacy entrance.",
    "Pharmaceutical chemistry, formulation lab work, quality control, drug safety.",
    "Pharma companies, clinical research, hospital pharmacies, and drug regulatory agencies.",
  ],
  "b.sc. nursing": [
    "4-year professional nursing degree training clinical bedside care, community health, maternal care, and critical care.",
    "Class 12 PCB → NEET-UG / AIIMS / State Nursing entrance.",
    "Clinical nursing procedures, patient monitoring, pharmacology, compassion.",
    "Government & private hospitals, ICUs, community clinics, and global healthcare.",
  ],
  "b.v.sc.": [
    "5.5-year Bachelor of Veterinary Science & Animal Husbandry training medical and surgical care for animals.",
    "Class 12 PCB → NEET-UG / VCI counselling / state vet entrance.",
    "Veterinary anatomy, surgery, animal nutrition, livestock disease control.",
    "Veterinary hospitals, animal welfare organisations, dairy cooperatives, and wildlife care.",
  ],
  "bsw": [
    "3-year Bachelor of Social Work focused on community development, social justice, welfare policy, and field intervention.",
    "Class 12 (any stream) → CUET (UG) / university entrance.",
    "Community mobilisation, casework, programme management, field research.",
    "NGOs, CSR foundations, healthcare/child welfare agencies, and government social missions.",
  ],
  "b.stat / b.math": [
    "3-year specialised undergraduate degrees in Statistics and Pure/Applied Mathematics (e.g., at ISI Kolkata/Bengaluru).",
    "Class 12 with Mathematics → ISI Admission Test / CUET / university honours test.",
    "Probability, mathematical proof, statistical modelling, Python/R.",
    "Data science, actuarial firms, quantitative finance, research, and academia.",
  ],
  "b.sc. agriculture": [
    "4-year professional science degree covering crop science, soil health, plant breeding, agri-economics, and modern farming.",
    "Class 12 PCB/PCM/Agri → ICAR AIEEA (CUET) / state agri entrance.",
    "Agronomy, soil testing, pest management, sustainable farming tech.",
    "Agri-tech companies, ICAR institutes, banks (NABARD/agri officer), and seed/food firms.",
  ],
  "b.lib": [
    "1-year (post-graduation) Bachelor of Library & Information Science focused on cataloguing, digital archives, and knowledge systems.",
    "Graduation in any stream → B.Lib.I.Sc admission.",
    "Information organisation, digital repositories, metadata, archival research.",
    "Schools, universities, public libraries, research centres, and digital archives.",
  ],
  "bped": [
    "Bachelor of Physical Education training sports science, coaching methodology, fitness assessment, and school physical education.",
    "Class 12 (4-year integrated BPEd) or Graduation (2-year BPEd) + physical fitness test.",
    "Sports coaching, kinesiology, nutrition basics, team leadership.",
    "Schools, colleges, sports academies, fitness centres, and state sports authorities.",
  ],
  "patent professional": [
    "Evaluates new inventions for novelty and drafts/prosecutes patent applications protecting scientific & engineering IP.",
    "B.Tech / M.Sc in Science/Engineering → Indian Patent Agent Exam (or LLB for IP litigation).",
    "Technical comprehension, patent claim drafting, IP law, prior-art search.",
    "IP law firms, corporate R&D legal teams, startups, and patent offices.",
  ],
  "esg analyst": [
    "Evaluates companies on Environmental, Social, and Governance (ESG) metrics, carbon footprint, and sustainable business practices.",
    "Graduation in Finance, Economics, Environmental Science, or Engineering + ESG/sustainability certifications.",
    "Sustainability reporting (BRSR/GRI), data analysis, climate risk, corporate governance.",
    "Investment funds, consulting firms, corporate sustainability teams, and rating agencies.",
  ],
  "audiologist": [
    "Assesses hearing and balance disorders, fits hearing aids, and supports speech/auditory rehabilitation.",
    "Class 12 PCB/PCM → 4-year BASLP (Bachelor in Audiology & Speech-Language Pathology) + RCI registration.",
    "Audiometry, hearing aid fitting, patient empathy, clinical diagnostics.",
    "ENT hospitals, hearing clinics, rehabilitation centres, and special schools.",
  ],
  "speech therapist": [
    "Helps children and adults overcome speech, language, stuttering, voice, and swallowing difficulties.",
    "Class 12 PCB/PCM → BASLP degree + RCI registration.",
    "Speech-language assessment, therapy planning, patience, communication.",
    "Hospitals, child development clinics, schools, and independent practice.",
  ],
  "quantitative analyst": [
    "Builds mathematical and statistical models to price financial instruments, manage risk, and design trading strategies.",
    "B.Tech / B.Stat / B.Math / Economics → M.Sc Financial Engineering / Quant Finance.",
    "Stochastic calculus, Python/C++, probability, time-series modelling.",
    "Investment banks, hedge funds, fintechs, and treasury risk desks.",
  ],
  "indian forest service (ifos) officer": [
    "Manages forest conservation, wildlife protection, biodiversity, and sustainable forestry administration across India.",
    "Bachelor's degree in Science/Engineering/Forestry/Agriculture → UPSC Indian Forest Service Examination.",
    "Ecology, forestry policy, leadership, GIS & conservation planning.",
    "State Forest Departments, Ministry of Environment, National Parks, and wildlife institutes.",
  ],
};

function inferStudyLink(
  item: string,
  category: string,
  streamLabel?: string,
): { title: string; provider: string; url: string } {
  const text = `${item} ${category} ${streamLabel || ""}`.toLowerCase();
  if (text.includes("ca ") || text.includes("chartered accountancy") || text.includes("cost") || text.includes("company secretary")) {
    return { title: "ICAI BoS Free Study Portal", provider: "ICAI", url: "https://boslive.icai.org/" };
  }
  if (text.includes("commerce") || text.includes("bank") || text.includes("finance") || text.includes("b.com") || text.includes("bba") || text.includes("management") || text.includes("tax")) {
    return { title: "SWAYAM Finance & Management Courses", provider: "SWAYAM", url: "https://swayam.gov.in" };
  }
  if (text.includes("pcb") || text.includes("medical") || text.includes("mbbs") || text.includes("bds") || text.includes("ayush") || text.includes("nursing") || text.includes("pharm") || text.includes("bpt") || text.includes("b.v.sc") || text.includes("bio") || text.includes("nutrition")) {
    return { title: "NCERT Biology & Science Textbooks + NEET Prep", provider: "NCERT", url: "https://ncert.nic.in/textbook.php" };
  }
  if (text.includes("engineering") || text.includes("b.tech") || text.includes("b.arch") || text.includes("pcm") || text.includes("software") || text.includes("ai ") || text.includes("data") || text.includes("b.stat") || text.includes("research") || text.includes("isro") || text.includes("drdo")) {
    return { title: "NPTEL IIT/IISc Free Technical Courses", provider: "NPTEL", url: "https://nptel.ac.in" };
  }
  if (text.includes("vocational") || text.includes("iti") || text.includes("technician") || text.includes("electrician") || text.includes("mechanic") || text.includes("fitter")) {
    return { title: "Skill India Digital Free Courses", provider: "NSDC / Govt. of India", url: "https://www.skillindiadigital.gov.in/" };
  }
  if (text.includes("law") || text.includes("upsc") || text.includes("ias") || text.includes("ips") || text.includes("ifs") || text.includes("arts") || text.includes("humanities") || text.includes("journalism") || text.includes("psych")) {
    return { title: "National Digital Library of India (NDLI)", provider: "Ministry of Education", url: "https://www.ndl.gov.in/" };
  }
  return { title: "NTA Exam Prep Karo & SWAYAM Portals", provider: "Govt. of India", url: "https://examprepkaro.nta.gov.in" };
}

export function getCareerOverview(
  item: string,
  category: string,
  streamLabel?: string,
): CareerOverview {
  const key = item.trim().toLowerCase();
  const studyLink = inferStudyLink(item, category, streamLabel);
  const exact = EXACT_OVERVIEWS[key];
  if (exact) {
    return {
      title: item,
      category: streamLabel ? `${streamLabel} · ${category}` : category,
      overview: exact[0],
      pathway: exact[1],
      skills: exact[2],
      workplaces: exact[3],
      studyLink,
    };
  }

  const lowerCat = category.toLowerCase();

  if (lowerCat.includes("engineering")) {
    return {
      title: item,
      category: streamLabel ? `${streamLabel} · ${category}` : category,
      overview: `${item} applies mathematics, physics, and design principles to build, optimise, and maintain specialised industrial systems and infrastructure.`,
      pathway: "Class 12 PCM → 4-year B.Tech / B.E. via JEE Main, State CET, or university entrance (or 3-year Polytechnic Diploma).",
      skills: "Applied mathematics, technical CAD/simulation tools, systems problem-solving, safety & quality standards.",
      workplaces: "Core engineering firms, manufacturing plants, R&D centres, PSUs, and technical consultancies.",
      studyLink,
    };
  }

  if (lowerCat.includes("computer") || lowerCat.includes("digital") || key.includes("developer") || key.includes("analyst")) {
    return {
      title: item,
      category: streamLabel ? `${streamLabel} · ${category}` : category,
      overview: `${item} focuses on designing, building, securing, or analysing software, data, or digital platforms for modern organisations.`,
      pathway: "B.Tech (CS/IT), BCA, or B.Sc CS/Data Science (plus practical projects and domain certifications).",
      skills: "Programming or analytics tools, structured problem-solving, version control, continuous learning.",
      workplaces: "Software product companies, startups, IT services, fintech, e-commerce, and enterprise tech teams.",
      studyLink,
    };
  }

  if (
    lowerCat.includes("medical") ||
    lowerCat.includes("dental") ||
    lowerCat.includes("ayush") ||
    lowerCat.includes("nursing") ||
    lowerCat.includes("allied") ||
    lowerCat.includes("pharmacy")
  ) {
    return {
      title: item,
      category: streamLabel ? `${streamLabel} · ${category}` : category,
      overview: `${item} is a patient-centred healthcare profession focused on diagnosis, treatment, rehabilitation, or safe medicine management.`,
      pathway: "Class 12 PCB → NEET-UG or relevant medical/paramedical entrance → accredited degree/diploma + clinical training.",
      skills: "Clinical observation, anatomical & medical knowledge, patient empathy, hygiene & safety discipline.",
      workplaces: "Hospitals, specialty clinics, diagnostic centres, community health programs, and research institutes.",
      studyLink,
    };
  }

  if (
    lowerCat.includes("biotech") ||
    lowerCat.includes("life sciences") ||
    lowerCat.includes("environment") ||
    lowerCat.includes("agriculture") ||
    lowerCat.includes("veterinary") ||
    lowerCat.includes("nutrition") ||
    lowerCat.includes("research") ||
    lowerCat.includes("space")
  ) {
    return {
      title: item,
      category: streamLabel ? `${streamLabel} · ${category}` : category,
      overview: `${item} investigates living systems, natural environments, agriculture, or fundamental science to solve real-world challenges.`,
      pathway: "Class 12 Science (PCB/PCM/PCMB) → B.Sc / B.Tech / BS-MS (CUET, IAT, ICAR) → M.Sc / PhD for advanced research.",
      skills: "Scientific inquiry, laboratory/field techniques, data analysis, research documentation.",
      workplaces: "Research institutes (CSIR, ICMR, ICAR, ISRO, DRDO), universities, biotech/agri companies, and conservation agencies.",
      studyLink,
    };
  }

  if (
    lowerCat.includes("banking") ||
    lowerCat.includes("accounting") ||
    lowerCat.includes("finance") ||
    lowerCat.includes("economics") ||
    lowerCat.includes("business") ||
    lowerCat.includes("entrepreneurship")
  ) {
    return {
      title: item,
      category: streamLabel ? `${streamLabel} · ${category}` : category,
      overview: `${item} drives financial planning, business strategy, risk assessment, market analysis, or enterprise growth across the economy.`,
      pathway: "B.Com / BBA / BA Economics (or any degree + MBA / CFA / CA / CS / CMA depending on role).",
      skills: "Financial literacy, quantitative analysis, Excel/BI tools, strategic communication, regulatory awareness.",
      workplaces: "Banks, financial institutions, consulting firms, corporations, startups, and independent advisory.",
      studyLink,
    };
  }

  if (lowerCat.includes("law")) {
    return {
      title: item,
      category: streamLabel ? `${streamLabel} · ${category}` : category,
      overview: `${item} interprets laws, protects rights, drafts legal agreements, or resolves disputes within judicial and regulatory frameworks.`,
      pathway: "5-year integrated BA/BBA LLB after Class 12 (CLAT/AILET/CUET) or 3-year LLB after graduation + Bar Council registration.",
      skills: "Legal research, statute analysis, clear writing, persuasive argument, ethical judgement.",
      workplaces: "Courts, corporate law firms, company legal departments, regulatory bodies, and legal policy organisations.",
      studyLink,
    };
  }

  if (lowerCat.includes("psychology")) {
    return {
      title: item,
      category: streamLabel ? `${streamLabel} · ${category}` : category,
      overview: `${item} studies human thought, emotion, and behaviour to support mental well-being, learning, workplaces, or behavioural research.`,
      pathway: "BA/B.Sc Psychology → MA/M.Sc Psychology → specialised/regulated clinical or counselling credentials where required.",
      skills: "Empathy, active listening, psychological assessment, research methods, ethical confidentiality.",
      workplaces: "Hospitals, schools, universities, corporate HR teams, clinics, and community wellness centres.",
      studyLink,
    };
  }

  if (
    lowerCat.includes("government") ||
    lowerCat.includes("civil") ||
    lowerCat.includes("defence") ||
    lowerCat.includes("armed") ||
    lowerCat.includes("forest") ||
    lowerCat.includes("upsc") ||
    lowerCat.includes("rbi") ||
    lowerCat.includes("sebi")
  ) {
    return {
      title: item,
      category: streamLabel ? `${streamLabel} · ${category}` : category,
      overview: `${item} serves public administration, national security, economic regulation, or public-sector institutions through competitive merit selection.`,
      pathway: "Recognised Bachelor's degree (or Class 12 for NDA) → UPSC / SSC / RBI / SEBI / State PSC / Defence selection exams.",
      skills: "Current affairs & policy awareness, analytical writing, integrity, decision-making, leadership.",
      workplaces: "Union & State Government ministries, district administrations, public banks, regulators, and defence forces.",
      studyLink,
    };
  }

  if (
    lowerCat.includes("journalism") ||
    lowerCat.includes("media") ||
    lowerCat.includes("languages") ||
    lowerCat.includes("creative") ||
    lowerCat.includes("design") ||
    lowerCat.includes("performing")
  ) {
    return {
      title: item,
      category: streamLabel ? `${streamLabel} · ${category}` : category,
      overview: `${item} communicates ideas, stories, visual experiences, or cultural works across print, digital media, design, and stage/screen.`,
      pathway: "BA / BJMC / B.Des / BFA / Mass Comm or portfolio-driven creative & language training.",
      skills: "Storytelling, visual or verbal craft, audience understanding, creative software/production tools.",
      workplaces: "Media houses, publishing, design studios, film/OTT production, advertising agencies, and freelance practice.",
      studyLink,
    };
  }

  if (
    lowerCat.includes("iti") ||
    lowerCat.includes("beauty") ||
    lowerCat.includes("hospitality") ||
    lowerCat.includes("automotive") ||
    lowerCat.includes("aviation") ||
    lowerCat.includes("construction") ||
    lowerCat.includes("healthcare support") ||
    lowerCat.includes("agriculture") ||
    lowerCat.includes("sports") ||
    lowerCat.includes("tourism")
  ) {
    return {
      title: item,
      category: streamLabel ? `${streamLabel} · ${category}` : category,
      overview: `${item} is a hands-on, skill-focused career delivering practical technical, service, or operational expertise.`,
      pathway: "ITI certificate, Polytechnic diploma, BHM/BPEd, or NSDC / Skill India certified vocational training.",
      skills: "Practical trade execution, safety & quality discipline, customer/team coordination.",
      workplaces: "Workshops, hospitals, hotels, airlines, construction sites, sports academies, and self-owned enterprises.",
      studyLink,
    };
  }

  if (lowerCat.includes("after class 12") || lowerCat.includes("course")) {
    return {
      title: item,
      category: "After Class 12 Degree Pathway",
      overview: `${item} is an undergraduate academic programme preparing students for specialised careers and postgraduate study in its domain.`,
      pathway: "Class 12 (check stream eligibility) → CUET (UG), national/state entrance exams, or university merit admissions.",
      skills: "Core subject mastery, academic projects, internships, and career readiness.",
      workplaces: "Opens entry-level roles in the respective industry as well as postgraduate, research, or competitive exam routes.",
      studyLink,
    };
  }

  return {
    title: item,
    category: streamLabel ? `${streamLabel} · ${category}` : category,
    overview: `${item} is a specialised career pathway within ${category}, combining domain knowledge with practical problem-solving and impact.`,
    pathway: "Relevant undergraduate degree or recognised diploma/certification (verify exact stream eligibility in official admission brochures).",
    skills: "Domain fundamentals, analytical thinking, communication, and hands-on project experience.",
    workplaces: "Private enterprises, public institutions, research organisations, NGOs, or independent consulting.",
    studyLink,
  };
}
