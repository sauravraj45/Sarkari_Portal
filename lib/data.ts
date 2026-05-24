// ─── Types ────────────────────────────────────────────────────────────────────

export type LinkType = "apply" | "notification" | "website" | "admit" | "result" | "syllabus" | "answerKey";
export type JobStatus = "active" | "closed" | "upcoming" | "result";
export type Category = "all" | "engineering" | "banking" | "railway" | "defence" | "teaching" | "medical" | "upsc" | "ssc" | "state";

export interface ImportantLink { label: string; url: string; type: LinkType; }
export interface VacancyRow { post: string; total: number; gen: number; obc: number; sc: number; st: number; ewsOrOther?: number; }
export interface FeeRow { category: string; fee: string; }
export interface DateRow { event: string; date: string; }
export interface AgeRow { category: string; age: string; }

export interface Job {
  slug: string;
  title: string;
  shortTitle: string;
  org: string;
  category: Category;
  postDate: string;
  lastDate: string;
  examDate?: string;
  totalPosts: number;
  isNew: boolean;
  isHot: boolean;
  status: JobStatus;
  state?: string;
  shortInfo: string;
  importantDates: DateRow[];
  applicationFee: FeeRow[];
  ageLimit: AgeRow[];
  vacancyDetails: VacancyRow[];
  eligibility: string[];
  howToApply: string[];
  importantLinks: ImportantLink[];
  officialWebsite: string;
  metaTitle: string;
  metaDescription: string;
}

export interface Result {
  slug: string;
  title: string;
  shortTitle: string;
  org: string;
  postDate: string;
  resultDate: string;
  isNew: boolean;
  category: string;
  description: string;
  howToCheck: string[];
  importantLinks: ImportantLink[];
  officialWebsite: string;
  metaTitle: string;
  metaDescription: string;
}

export interface AdmitCard {
  slug: string;
  title: string;
  shortTitle: string;
  org: string;
  postDate: string;
  examDate: string;
  isNew: boolean;
  category: string;
  description: string;
  howToDownload: string[];
  importantLinks: ImportantLink[];
  officialWebsite: string;
  metaTitle: string;
  metaDescription: string;
}

export interface AnswerKey {
  slug: string;
  title: string;
  shortTitle: string;
  org: string;
  postDate: string;
  isNew: boolean;
  category: string;
  description: string;
  importantLinks: ImportantLink[];
  officialWebsite: string;
  metaTitle: string;
  metaDescription: string;
}

export interface SectionLink {
  slug: string;
  title: string;
  date: string;
  isNew: boolean;
  isHot: boolean;
  type: "job" | "result" | "admitCard" | "answerKey" | "syllabus" | "admission";
}

// ─── Jobs Data ────────────────────────────────────────────────────────────────

export const JOBS: Job[] = [
  {
    slug: "ssc-cgl-2026",
    title: "SSC CGL (Combined Graduate Level) Recruitment 2026",
    shortTitle: "SSC CGL Online Form 2026",
    org: "Staff Selection Commission (SSC)",
    category: "ssc",
    postDate: "2026-05-15",
    lastDate: "2026-06-15",
    examDate: "2026-08-10",
    totalPosts: 17727,
    isNew: true,
    isHot: true,
    status: "active",
    shortInfo: "Staff Selection Commission has released the notification for CGL 2026. Eligible candidates having graduation degree can apply online through the official website. Last date to apply is 15 June 2026.",
    importantDates: [
      { event: "Notification Release", date: "15 May 2026" },
      { event: "Start Date of Application", date: "20 May 2026" },
      { event: "Last Date of Application", date: "15 June 2026" },
      { event: "Fee Payment Last Date", date: "16 June 2026" },
      { event: "Correction Window", date: "17–18 June 2026" },
      { event: "Tier-I Exam Date", date: "10–20 August 2026" },
      { event: "Tier-II Exam Date", date: "November 2026 (Tentative)" },
    ],
    applicationFee: [
      { category: "General / OBC / EWS", fee: "₹100/-" },
      { category: "SC / ST / PH / Female (All Category)", fee: "No Fee (Exempted)" },
    ],
    ageLimit: [
      { category: "General", age: "18 – 32 Years" },
      { category: "OBC (Non-Creamy Layer)", age: "18 – 35 Years (3 Yrs Relaxation)" },
      { category: "SC / ST", age: "18 – 37 Years (5 Yrs Relaxation)" },
      { category: "PH (General)", age: "18 – 42 Years (10 Yrs Relaxation)" },
      { category: "Ex-Servicemen", age: "As Per Rules" },
    ],
    vacancyDetails: [
      { post: "Assistant Audit Officer", total: 400, gen: 163, obc: 107, sc: 59, st: 32, ewsOrOther: 39 },
      { post: "Assistant Accounts Officer", total: 300, gen: 122, obc: 81, sc: 44, st: 24, ewsOrOther: 29 },
      { post: "Assistant Section Officer", total: 2150, gen: 876, obc: 580, sc: 313, st: 170, ewsOrOther: 211 },
      { post: "Inspector (Central Excise)", total: 1350, gen: 549, obc: 365, sc: 196, st: 107, ewsOrOther: 133 },
      { post: "Sub Inspector (CBI)", total: 500, gen: 203, obc: 135, sc: 73, st: 40, ewsOrOther: 49 },
      { post: "Junior Statistical Officer", total: 500, gen: 203, obc: 135, sc: 73, st: 40, ewsOrOther: 49 },
      { post: "Statistical Investigator Gr-II", total: 300, gen: 122, obc: 81, sc: 44, st: 24, ewsOrOther: 29 },
      { post: "Other Posts", total: 12227, gen: 4975, obc: 3300, sc: 1780, st: 970, ewsOrOther: 1202 },
    ],
    eligibility: [
      "Candidate must be a Citizen of India.",
      "Educational Qualification: Bachelor's Degree from a recognized University / Institution.",
      "For JSO Post: Bachelor's Degree in Statistics / Mathematics (with Statistics as a subject) / Economics (with Statistics as a subject).",
      "For AAO Post: Must have passed CA / CS / MBA (Finance) / Master's in Commerce.",
      "Age limit as on 01 January 2026.",
    ],
    howToApply: [
      "Visit the official SSC website: ssc.gov.in",
      "Click on 'Apply' and then select 'SSC CGL 2026'.",
      "Register with your basic details and get Registration Number and Password.",
      "Fill in the application form with personal, educational, and other details.",
      "Upload scanned photograph (20–50 KB) and signature (10–20 KB) in JPG format.",
      "Pay the application fee via SBI Net Banking / Credit Card / Debit Card / UPI / SBI Challan.",
      "Submit the form and download the confirmation page for future reference.",
    ],
    importantLinks: [
      { label: "Apply Online", url: "https://ssc.gov.in", type: "apply" },
      { label: "Download Official Notification", url: "https://ssc.gov.in", type: "notification" },
      { label: "Official Website", url: "https://ssc.gov.in", type: "website" },
    ],
    officialWebsite: "https://ssc.gov.in",
    metaTitle: "SSC CGL Online Form 2026 – Apply for 17727 Posts | Sarkari Portal",
    metaDescription: "SSC CGL Recruitment 2026: Apply online for 17727 Combined Graduate Level posts. Last date 15 June 2026. Check eligibility, vacancy, fee & important dates.",
  },
  {
    slug: "bihar-police-constable-2026",
    title: "Bihar Police Constable (Civil Police) Online Form 2026",
    shortTitle: "Bihar Police Online Form 2026",
    org: "Bihar Police Subordinate Services Commission (BPSSC)",
    category: "state",
    postDate: "2026-05-10",
    lastDate: "2026-06-30",
    totalPosts: 21391,
    isNew: true,
    isHot: true,
    status: "active",
    state: "bihar",
    shortInfo: "Bihar Police Subordinate Services Commission has released notification for Constable (Civil Police) 2026. Candidates who have passed 10+2 (Intermediate) can apply for these 21391 posts.",
    importantDates: [
      { event: "Notification Released", date: "10 May 2026" },
      { event: "Application Start Date", date: "15 May 2026" },
      { event: "Last Date to Apply", date: "30 June 2026" },
      { event: "Fee Payment Last Date", date: "01 July 2026" },
      { event: "Physical Efficiency Test", date: "October 2026 (Tentative)" },
    ],
    applicationFee: [
      { category: "General / BC-II / EWS (Male)", fee: "₹675/-" },
      { category: "SC / ST / BC-I (Male)", fee: "₹180/-" },
      { category: "All Female Candidates", fee: "₹180/-" },
    ],
    ageLimit: [
      { category: "Male (General)", age: "18 – 25 Years" },
      { category: "Female (General)", age: "18 – 28 Years" },
      { category: "Male (SC/ST/BC)", age: "18 – 30 Years" },
    ],
    vacancyDetails: [
      { post: "Constable (Civil Police) – Male", total: 18422, gen: 7500, obc: 4964, sc: 3318, st: 1842, ewsOrOther: 798 },
      { post: "Constable (Civil Police) – Female", total: 2969, gen: 1208, obc: 800, sc: 536, st: 297, ewsOrOther: 128 },
    ],
    eligibility: [
      "Candidate must be an Indian Citizen domicile of Bihar.",
      "Must have passed 10+2 (Intermediate) or equivalent from a recognized Board.",
      "Physical Standard: Male – Height 165 cm (SC/ST 160 cm), Female – 155 cm (SC/ST 152 cm).",
    ],
    howToApply: [
      "Visit the official BPSSC website: bpssc.bih.nic.in",
      "Click on 'Apply Online' link for Constable 2026.",
      "Register with Name, DOB, Mobile No., and Email ID.",
      "Login and fill the application form completely.",
      "Upload Photo and Signature as per specifications.",
      "Pay application fee through Net Banking / Debit Card / Credit Card / UPI.",
      "Submit and take a printout of the confirmation page.",
    ],
    importantLinks: [
      { label: "Apply Online", url: "https://bpssc.bih.nic.in", type: "apply" },
      { label: "Download Notification", url: "https://bpssc.bih.nic.in", type: "notification" },
      { label: "Official Website", url: "https://bpssc.bih.nic.in", type: "website" },
    ],
    officialWebsite: "https://bpssc.bih.nic.in",
    metaTitle: "Bihar Police Constable Online Form 2026 – 21391 Posts | Sarkari Portal",
    metaDescription: "Bihar Police Constable 2026: Apply online for 21391 Civil Police posts. Last date 30 June 2026. Check eligibility, vacancy details & important dates.",
  },
  {
    slug: "railway-alp-2026",
    title: "Railway Recruitment Board ALP & Technician Recruitment 2026",
    shortTitle: "Railway ALP / Technician Online Form 2026",
    org: "Railway Recruitment Board (RRB)",
    category: "railway",
    postDate: "2026-04-28",
    lastDate: "2026-05-28",
    totalPosts: 18799,
    isNew: false,
    isHot: true,
    status: "active",
    shortInfo: "Railway Recruitment Board has released the notification for Assistant Loco Pilot (ALP) and Technician posts 2026. Candidates with ITI / Diploma / 10th pass can apply as per post-wise eligibility.",
    importantDates: [
      { event: "Notification Release", date: "28 April 2026" },
      { event: "Online Application Starts", date: "03 May 2026" },
      { event: "Last Date to Apply", date: "28 May 2026" },
      { event: "CBT Stage-1 Exam", date: "August – September 2026 (Tentative)" },
    ],
    applicationFee: [
      { category: "General / OBC / EWS", fee: "₹500/- (Refundable after CBT Stage-1)" },
      { category: "SC / ST / Ex-Servicemen / Female / PH / Minority / EBC", fee: "₹250/- (Refundable after Stage-1)" },
    ],
    ageLimit: [
      { category: "General", age: "18 – 36 Years (as on 01.07.2026)" },
      { category: "OBC (NCL)", age: "18 – 39 Years" },
      { category: "SC / ST", age: "18 – 41 Years" },
    ],
    vacancyDetails: [
      { post: "Assistant Loco Pilot (ALP)", total: 9970, gen: 4059, obc: 2691, sc: 1452, st: 792, ewsOrOther: 976 },
      { post: "Technician (Various Trades)", total: 8829, gen: 3595, obc: 2382, sc: 1284, st: 701, ewsOrOther: 867 },
    ],
    eligibility: [
      "For ALP: 10th Standard Pass + ITI from recognized institution in relevant trade.",
      "For Technician: 10th Standard Pass + ITI / National Apprenticeship Certificate in relevant trade.",
      "Age limit: 18 to 36 years for General category as on 01 July 2026.",
    ],
    howToApply: [
      "Go to the official RRB website for your zone (e.g., rrbahmedabad.gov.in).",
      "Click on the ALP / Technician 2026 notification link.",
      "Register with your valid Email ID and Mobile Number.",
      "Fill the online application form carefully.",
      "Upload scanned photo and signature in required format.",
      "Pay fee through Debit Card / Credit Card / Net Banking / UPI / Challan.",
      "Submit and save the application number for future reference.",
    ],
    importantLinks: [
      { label: "Apply Online (RRB Official Link)", url: "https://indianrailways.gov.in", type: "apply" },
      { label: "Download Notification PDF", url: "https://indianrailways.gov.in", type: "notification" },
      { label: "Official Website", url: "https://indianrailways.gov.in", type: "website" },
    ],
    officialWebsite: "https://indianrailways.gov.in",
    metaTitle: "Railway ALP Technician Online Form 2026 – 18799 Posts | Sarkari Portal",
    metaDescription: "RRB ALP Technician 2026: Apply online for 18799 Railway posts. Last date 28 May 2026. Check eligibility, ITI qualification, fee & vacancy details.",
  },
  {
    slug: "upsc-civil-services-2026",
    title: "UPSC Civil Services (IAS/IPS/IFS) Preliminary Examination 2026",
    shortTitle: "UPSC Civil Services / IAS Online Form 2026",
    org: "Union Public Service Commission (UPSC)",
    category: "upsc",
    postDate: "2026-02-10",
    lastDate: "2026-03-10",
    examDate: "2026-05-25",
    totalPosts: 1056,
    isNew: false,
    isHot: false,
    status: "active",
    shortInfo: "UPSC has released the notification for Civil Services Examination 2026. Graduates from any discipline are eligible to apply. The exam consists of Prelims, Mains, and Personality Test (Interview).",
    importantDates: [
      { event: "Notification Released", date: "10 February 2026" },
      { event: "Online Form Start Date", date: "15 February 2026" },
      { event: "Last Date to Apply", date: "10 March 2026" },
      { event: "Prelims Exam Date", date: "25 May 2026" },
      { event: "Mains Exam Date", date: "19 September 2026" },
    ],
    applicationFee: [
      { category: "General / OBC / EWS Male", fee: "₹100/-" },
      { category: "Female / SC / ST / PH / Ex-Servicemen", fee: "Exempted (No Fee)" },
    ],
    ageLimit: [
      { category: "General", age: "21 – 32 Years (Max 6 Attempts)" },
      { category: "OBC (NCL)", age: "21 – 35 Years (Max 9 Attempts)" },
      { category: "SC / ST", age: "21 – 37 Years (Unlimited Attempts)" },
      { category: "PH (General)", age: "21 – 42 Years" },
    ],
    vacancyDetails: [
      { post: "IAS (Indian Administrative Service)", total: 180, gen: 73, obc: 49, sc: 26, st: 14, ewsOrOther: 18 },
      { post: "IPS (Indian Police Service)", total: 200, gen: 81, obc: 54, sc: 29, st: 16, ewsOrOther: 20 },
      { post: "IFS (Indian Foreign Service)", total: 30, gen: 12, obc: 8, sc: 5, st: 2, ewsOrOther: 3 },
      { post: "Other Group A/B Services", total: 646, gen: 263, obc: 174, sc: 94, st: 51, ewsOrOther: 64 },
    ],
    eligibility: [
      "Must be an Indian Citizen (for IAS/IPS). Citizenship of Nepal/Bhutan also applicable for some services.",
      "Educational Qualification: Degree from a recognized University (in any discipline).",
      "Final year degree students can also apply (subject to producing proof at Mains stage).",
      "Age: 21 to 32 years for General category as on 01 August 2026.",
    ],
    howToApply: [
      "Visit the official UPSC OTR (One Time Registration) portal at upsc.gov.in.",
      "Complete One Time Registration if not already done.",
      "Login and click on 'Civil Services Examination 2026 – Notification'.",
      "Fill Personal, Educational, and Other Required Details.",
      "Upload Photo, Signature, and other supporting documents.",
      "Pay application fee via SBI Bank Challan or Online Payment.",
      "Submit and note down your Roll Number for future reference.",
    ],
    importantLinks: [
      { label: "Apply Online (UPSC OTR Portal)", url: "https://upsc.gov.in", type: "apply" },
      { label: "Download Notification PDF", url: "https://upsc.gov.in", type: "notification" },
      { label: "Official UPSC Website", url: "https://upsc.gov.in", type: "website" },
    ],
    officialWebsite: "https://upsc.gov.in",
    metaTitle: "UPSC Civil Services IAS Online Form 2026 – 1056 Posts | Sarkari Portal",
    metaDescription: "UPSC CSE 2026: Apply online for IAS/IPS/IFS and other Civil Services. Last date 10 March 2026. Check eligibility, vacancy, age limit & important dates.",
  },
  {
    slug: "navy-ssc-it-2026",
    title: "Indian Navy SSC (Short Service Commission) IT Officer Online Form 2026",
    shortTitle: "Navy SSC IT Online Form 2026",
    org: "Indian Navy",
    category: "defence",
    postDate: "2026-05-18",
    lastDate: "2026-06-10",
    totalPosts: 50,
    isNew: true,
    isHot: false,
    status: "active",
    shortInfo: "Indian Navy invites online applications from unmarried Male / Female candidates for Short Service Commission in the IT Branch. B.Tech / BE in Computer Science / IT / Electronics eligible.",
    importantDates: [
      { event: "Application Start", date: "18 May 2026" },
      { event: "Application End", date: "10 June 2026" },
      { event: "SSB Interview", date: "August – September 2026" },
    ],
    applicationFee: [
      { category: "All Candidates", fee: "No Fee" },
    ],
    ageLimit: [
      { category: "General (Male & Female)", age: "19.5 – 25 Years (Born between 02 Jan 2001 – 01 Jul 2007)" },
    ],
    vacancyDetails: [
      { post: "SSC Officer (IT Branch) – Male", total: 40, gen: 20, obc: 11, sc: 6, st: 3, ewsOrOther: 0 },
      { post: "SSC Officer (IT Branch) – Female", total: 10, gen: 5, obc: 3, sc: 1, st: 1, ewsOrOther: 0 },
    ],
    eligibility: [
      "B.Tech / BE in Computer Science / IT / Electronics from a recognized institution.",
      "Minimum 60% marks in aggregate.",
      "Unmarried Indian Nationals only.",
    ],
    howToApply: [
      "Visit joinindiannavy.gov.in",
      "Click on 'Officers Entry' → 'SSC IT 2026'",
      "Register and fill the online application form.",
      "Upload required documents and submit.",
    ],
    importantLinks: [
      { label: "Apply Online", url: "https://joinindiannavy.gov.in", type: "apply" },
      { label: "Download Notification", url: "https://joinindiannavy.gov.in", type: "notification" },
      { label: "Official Website", url: "https://joinindiannavy.gov.in", type: "website" },
    ],
    officialWebsite: "https://joinindiannavy.gov.in",
    metaTitle: "Indian Navy SSC IT Officer Online Form 2026 | Sarkari Portal",
    metaDescription: "Indian Navy SSC IT Branch 2026: Apply online for 50 posts. Last date 10 June 2026. B.Tech CS/IT/Electronics required. Check eligibility & important dates.",
  },
];

// ─── Results Data ──────────────────────────────────────────────────────────────

export const RESULTS: Result[] = [
  {
    slug: "navy-incet-2024-result",
    title: "Indian Navy INCET 01/2024 Reserve List / Final Result",
    shortTitle: "Indian Navy INCET 01/2024 Reserve List / Result",
    org: "Indian Navy",
    postDate: "2026-05-16",
    resultDate: "2026-05-16",
    isNew: true,
    category: "Defence",
    description: "Indian Navy has released the INCET 01/2024 Reserve List / Final Result. Candidates who appeared in the exam can check their result on the official website.",
    howToCheck: [
      "Visit the official Indian Navy website: joinindiannavy.gov.in",
      "Click on the 'INCET Result 2024' link on the homepage.",
      "Enter your Roll Number and Date of Birth.",
      "Click Submit and view your result.",
      "Download / Print the result for future reference.",
    ],
    importantLinks: [
      { label: "View Result Online", url: "https://joinindiannavy.gov.in", type: "result" },
      { label: "Official Website", url: "https://joinindiannavy.gov.in", type: "website" },
    ],
    officialWebsite: "https://joinindiannavy.gov.in",
    metaTitle: "Indian Navy INCET 01/2024 Reserve List Result 2026 | Check Now",
    metaDescription: "Indian Navy INCET 01/2024 Final Result / Reserve List released. Check your result online at joinindiannavy.gov.in. Step-by-step guide included.",
  },
  {
    slug: "bihar-board-10th-result-2026",
    title: "Bihar Board Matric (Class 10th) Result 2026",
    shortTitle: "Bihar Board 10th Result 2026",
    org: "Bihar School Examination Board (BSEB)",
    postDate: "2026-04-30",
    resultDate: "2026-04-30",
    isNew: false,
    category: "Board Exam",
    description: "BSEB has released the Bihar Board Class 10th (Matric) Result 2026. Over 16 lakh students appeared for the exam. Students can check their results online.",
    howToCheck: [
      "Visit biharboardonline.bihar.gov.in or results.biharboardonline.bihar.gov.in",
      "Click on 'Bihar Board 10th Result 2026'.",
      "Enter Roll Number and Roll Code.",
      "Click 'Submit' to view your result.",
      "Download and print the marksheet for reference.",
    ],
    importantLinks: [
      { label: "Check Result Online", url: "https://biharboardonline.bihar.gov.in", type: "result" },
      { label: "Official Website (BSEB)", url: "https://biharboardonline.bihar.gov.in", type: "website" },
    ],
    officialWebsite: "https://biharboardonline.bihar.gov.in",
    metaTitle: "Bihar Board 10th Result 2026 – Matric Marksheet Download | Sarkari Portal",
    metaDescription: "Bihar Board Class 10 Matric Result 2026 released by BSEB. Check roll number wise result, marks, and download marksheet from biharboardonline.bihar.gov.in.",
  },
  {
    slug: "ssc-cgl-final-result-2025",
    title: "SSC CGL (Combined Graduate Level) Final Result 2025",
    shortTitle: "SSC CGL Final Result 2025",
    org: "Staff Selection Commission",
    postDate: "2026-05-01",
    resultDate: "2026-05-01",
    isNew: true,
    category: "SSC",
    description: "SSC has released the CGL Tier-II Final Result 2025. Candidates who appeared in Tier-I and Tier-II examinations can now check their final selection status.",
    howToCheck: [
      "Visit ssc.gov.in and navigate to 'Results' section.",
      "Click on 'CGL Tier-II Final Result 2025'.",
      "Download the PDF and search your Roll Number.",
      "Shortlisted candidates will receive further instructions via email.",
    ],
    importantLinks: [
      { label: "View Final Result PDF", url: "https://ssc.gov.in", type: "result" },
      { label: "Official Website", url: "https://ssc.gov.in", type: "website" },
    ],
    officialWebsite: "https://ssc.gov.in",
    metaTitle: "SSC CGL Final Result 2025 – Tier-II Selection List | Sarkari Portal",
    metaDescription: "SSC CGL 2025 Final Result released. Download selection list PDF. Check roll number wise result for CGL Tier-II 2025 at ssc.gov.in.",
  },
];

// ─── Admit Cards Data ──────────────────────────────────────────────────────────

export const ADMIT_CARDS: AdmitCard[] = [
  {
    slug: "bihar-dcece-admit-card-2026",
    title: "Bihar DCECE (Polytechnic / PE / PPE) Admit Card 2026",
    shortTitle: "Bihar DCECE Admit Card 2026",
    org: "Bihar Combined Entrance Competitive Examination Board (BCECEB)",
    postDate: "2026-05-14",
    examDate: "2026-06-08",
    isNew: true,
    category: "Admission",
    description: "BCECEB has released the Bihar DCECE Admit Card 2026 for Polytechnic, PE, and PPE courses. Exam scheduled for 08 June 2026. Download your hall ticket before exam.",
    howToDownload: [
      "Visit the official BCECEB website: bceceboard.bihar.gov.in",
      "Click on 'DCECE Admit Card 2026' link on the home page.",
      "Enter your Application Number and Password / Date of Birth.",
      "Click 'Login' and your admit card will appear.",
      "Download and Print the admit card on A4 size paper.",
      "Carry the admit card along with a valid photo ID proof on exam day.",
    ],
    importantLinks: [
      { label: "Download Admit Card", url: "https://bceceboard.bihar.gov.in", type: "admit" },
      { label: "Official Website", url: "https://bceceboard.bihar.gov.in", type: "website" },
    ],
    officialWebsite: "https://bceceboard.bihar.gov.in",
    metaTitle: "Bihar DCECE Admit Card 2026 – Download Hall Ticket | Sarkari Portal",
    metaDescription: "Bihar DCECE 2026 Admit Card released. Exam on 08 June 2026. Download your Polytechnic / PE / PPE hall ticket from bceceboard.bihar.gov.in.",
  },
  {
    slug: "ssc-gd-admit-card-2025",
    title: "SSC GD Constable PET/PST / Medical Admit Card 2025",
    shortTitle: "SSC GD Admit Card 2025",
    org: "Staff Selection Commission",
    postDate: "2026-05-12",
    examDate: "2026-05-25",
    isNew: true,
    category: "SSC",
    description: "SSC has released the GD Constable 2025 PET/PST & Medical Examination Admit Card. Candidates who cleared the CBT can download their hall ticket.",
    howToDownload: [
      "Visit ssc.gov.in and go to 'Admit Card' section.",
      "Select 'SSC GD Constable PET/PST 2025'.",
      "Enter Registration ID and Password.",
      "Click submit to view and download the admit card.",
      "Take a color printout and carry a valid photo ID on exam day.",
    ],
    importantLinks: [
      { label: "Download Admit Card", url: "https://ssc.gov.in", type: "admit" },
      { label: "Official Website", url: "https://ssc.gov.in", type: "website" },
    ],
    officialWebsite: "https://ssc.gov.in",
    metaTitle: "SSC GD Constable Admit Card 2025 – PET/PST Hall Ticket Download",
    metaDescription: "SSC GD Constable PET/PST Admit Card 2025 released. Exam on 25 May 2026. Download hall ticket from ssc.gov.in. Follow steps to get your admit card.",
  },
  {
    slug: "upsc-ias-admit-card-2026",
    title: "UPSC Civil Services (IAS) Preliminary Examination Admit Card 2026",
    shortTitle: "UPSC IAS Admit Card 2026",
    org: "Union Public Service Commission",
    postDate: "2026-05-10",
    examDate: "2026-05-25",
    isNew: false,
    category: "UPSC",
    description: "UPSC has released the Civil Services Preliminary Examination 2026 Admit Card. The exam is scheduled for 25 May 2026 at various exam centers across India.",
    howToDownload: [
      "Visit upsconline.nic.in or upsc.gov.in",
      "Click on 'e-Admit Card' for Civil Services Prelim 2026.",
      "Enter your Roll Number and Date of Birth.",
      "View and download your admit card.",
      "Take a clear printout and bring it along with a government-issued photo ID.",
    ],
    importantLinks: [
      { label: "Download e-Admit Card", url: "https://upsconline.nic.in", type: "admit" },
      { label: "Official UPSC Website", url: "https://upsc.gov.in", type: "website" },
    ],
    officialWebsite: "https://upsc.gov.in",
    metaTitle: "UPSC IAS Prelims Admit Card 2026 – Download Hall Ticket | Sarkari Portal",
    metaDescription: "UPSC Civil Services Prelims 2026 Admit Card released. Exam on 25 May 2026. Download e-admit card from upsconline.nic.in with roll number and DOB.",
  },
];

// ─── Answer Keys ──────────────────────────────────────────────────────────────

export const ANSWER_KEYS: AnswerKey[] = [
  {
    slug: "ssc-chsl-answer-key-2026",
    title: "SSC CHSL Tier-I Answer Key 2026",
    shortTitle: "SSC CHSL Tier-I Answer Key 2026",
    org: "Staff Selection Commission",
    postDate: "2026-05-13",
    isNew: true,
    category: "SSC",
    description: "SSC has released the official Answer Key for CHSL Tier-I CBE 2026. Candidates can challenge the answer key within the given window by paying a fee per question.",
    importantLinks: [
      { label: "View / Challenge Answer Key", url: "https://ssc.gov.in", type: "answerKey" },
      { label: "Official Website", url: "https://ssc.gov.in", type: "website" },
    ],
    officialWebsite: "https://ssc.gov.in",
    metaTitle: "SSC CHSL Tier-I Answer Key 2026 – Download & Challenge | Sarkari Portal",
    metaDescription: "SSC CHSL 2026 Tier-I official answer key released. Challenge wrong answers before the deadline. Download from ssc.gov.in. All sets included.",
  },
];

// ─── Section Links (for homepage sections) ────────────────────────────────────

export const HOME_LATEST_JOBS: SectionLink[] = [
  { slug: "ssc-cgl-2026", title: "SSC CGL Online Form 2026", date: "15 May 2026", isNew: true, isHot: true, type: "job" },
  { slug: "bihar-police-constable-2026", title: "Bihar Police Constable Online Form 2026", date: "10 May 2026", isNew: true, isHot: true, type: "job" },
  { slug: "navy-ssc-it-2026", title: "Navy SSC IT Online Form 2026", date: "18 May 2026", isNew: true, isHot: false, type: "job" },
  { slug: "railway-alp-2026", title: "Railway ALP / Technician Online Form 2026", date: "28 Apr 2026", isNew: false, isHot: true, type: "job" },
  { slug: "upsc-civil-services-2026", title: "UPSC Civil Services / IAS Online Form 2026", date: "10 Feb 2026", isNew: false, isHot: false, type: "job" },
  { slug: "ssc-cgl-2026", title: "SSC GD Constable Online Form 2026", date: "05 May 2026", isNew: false, isHot: false, type: "job" },
  { slug: "ssc-cgl-2026", title: "IBPS PO Recruitment 2026", date: "01 May 2026", isNew: false, isHot: false, type: "job" },
  { slug: "ssc-cgl-2026", title: "UP Police SI Online Form 2026", date: "28 Apr 2026", isNew: false, isHot: false, type: "job" },
  { slug: "ssc-cgl-2026", title: "Rajasthan Police Constable Online Form 2026", date: "20 Apr 2026", isNew: false, isHot: false, type: "job" },
  { slug: "ssc-cgl-2026", title: "RPSC RAS / RTS Combined Form 2026", date: "15 Apr 2026", isNew: false, isHot: false, type: "job" },
  { slug: "ssc-cgl-2026", title: "MP Vyapam Group 4 Online Form 2026", date: "10 Apr 2026", isNew: false, isHot: false, type: "job" },
  { slug: "ssc-cgl-2026", title: "HPSC HCS (Executive) Combined Form 2026", date: "08 Apr 2026", isNew: false, isHot: false, type: "job" },
];

export const HOME_RESULTS: SectionLink[] = [
  { slug: "navy-incet-2024-result", title: "Indian Navy INCET 01/2024 Reserve List / Result", date: "16 May 2026", isNew: true, isHot: false, type: "result" },
  { slug: "bihar-board-10th-result-2026", title: "Bihar Board 10th Result 2026", date: "30 Apr 2026", isNew: false, isHot: false, type: "result" },
  { slug: "ssc-cgl-final-result-2025", title: "SSC CGL Final Result 2025", date: "01 May 2026", isNew: true, isHot: false, type: "result" },
  { slug: "ssc-cgl-final-result-2025", title: "RRB NTPC CBT-1 Result 2026", date: "28 Apr 2026", isNew: false, isHot: false, type: "result" },
  { slug: "ssc-cgl-final-result-2025", title: "UPSC NDA / NA-II Final Result 2025", date: "25 Apr 2026", isNew: false, isHot: false, type: "result" },
  { slug: "ssc-cgl-final-result-2025", title: "Bihar BPSC 70th Prelims Result 2026", date: "20 Apr 2026", isNew: false, isHot: false, type: "result" },
  { slug: "ssc-cgl-final-result-2025", title: "MP Board 12th Result 2026", date: "18 Apr 2026", isNew: false, isHot: false, type: "result" },
  { slug: "ssc-cgl-final-result-2025", title: "IBPS Clerk Mains Result 2025", date: "15 Apr 2026", isNew: false, isHot: false, type: "result" },
  { slug: "ssc-cgl-final-result-2025", title: "RPSC School Lecturer Result 2025", date: "10 Apr 2026", isNew: false, isHot: false, type: "result" },
  { slug: "ssc-cgl-final-result-2025", title: "UP Board 10th / 12th Result 2026", date: "08 Apr 2026", isNew: false, isHot: false, type: "result" },
];

export const HOME_ADMIT_CARDS: SectionLink[] = [
  { slug: "bihar-dcece-admit-card-2026", title: "Bihar DCECE Admit Card 2026", date: "14 May 2026", isNew: true, isHot: false, type: "admitCard" },
  { slug: "ssc-gd-admit-card-2025", title: "SSC GD Admit Card 2025", date: "12 May 2026", isNew: true, isHot: false, type: "admitCard" },
  { slug: "upsc-ias-admit-card-2026", title: "UPSC IAS Admit Card 2026", date: "10 May 2026", isNew: false, isHot: false, type: "admitCard" },
  { slug: "upsc-ias-admit-card-2026", title: "Railway RRB ALP Admit Card 2026", date: "08 May 2026", isNew: false, isHot: false, type: "admitCard" },
  { slug: "upsc-ias-admit-card-2026", title: "SBI PO Prelims Admit Card 2026", date: "05 May 2026", isNew: false, isHot: false, type: "admitCard" },
  { slug: "upsc-ias-admit-card-2026", title: "IBPS PO Prelims Admit Card 2026", date: "02 May 2026", isNew: false, isHot: false, type: "admitCard" },
  { slug: "upsc-ias-admit-card-2026", title: "MP Police Constable Admit Card 2026", date: "28 Apr 2026", isNew: false, isHot: false, type: "admitCard" },
  { slug: "upsc-ias-admit-card-2026", title: "Rajasthan High Court LDC Admit Card 2026", date: "25 Apr 2026", isNew: false, isHot: false, type: "admitCard" },
];

export const HOME_ANSWER_KEYS: SectionLink[] = [
  { slug: "ssc-chsl-answer-key-2026", title: "SSC CHSL Tier-I Answer Key 2026", date: "13 May 2026", isNew: true, isHot: false, type: "answerKey" },
  { slug: "ssc-chsl-answer-key-2026", title: "BPSC 70th Answer Key 2026", date: "10 May 2026", isNew: false, isHot: false, type: "answerKey" },
  { slug: "ssc-chsl-answer-key-2026", title: "Railway NTPC CBT-1 Answer Key 2026", date: "08 May 2026", isNew: false, isHot: false, type: "answerKey" },
  { slug: "ssc-chsl-answer-key-2026", title: "UP Police Constable Answer Key 2026", date: "05 May 2026", isNew: false, isHot: false, type: "answerKey" },
  { slug: "ssc-chsl-answer-key-2026", title: "RPSC RAS Prelims Answer Key 2026", date: "01 May 2026", isNew: false, isHot: false, type: "answerKey" },
  { slug: "ssc-chsl-answer-key-2026", title: "SSC MTS / Havaldar Answer Key 2026", date: "28 Apr 2026", isNew: false, isHot: false, type: "answerKey" },
];

export const HOME_SYLLABUS: SectionLink[] = [
  { slug: "ssc-cgl-2026", title: "SSC CGL Syllabus 2026 – Tier-I & Tier-II", date: "15 May 2026", isNew: true, isHot: false, type: "syllabus" },
  { slug: "ssc-cgl-2026", title: "UPSC Civil Services (IAS) Syllabus 2026", date: "10 Feb 2026", isNew: false, isHot: false, type: "syllabus" },
  { slug: "ssc-cgl-2026", title: "Railway ALP / Technician Syllabus 2026", date: "28 Apr 2026", isNew: false, isHot: false, type: "syllabus" },
  { slug: "ssc-cgl-2026", title: "Bihar Police Constable Syllabus 2026", date: "10 May 2026", isNew: false, isHot: false, type: "syllabus" },
  { slug: "ssc-cgl-2026", title: "IBPS PO Prelims + Mains Syllabus 2026", date: "01 May 2026", isNew: false, isHot: false, type: "syllabus" },
  { slug: "ssc-cgl-2026", title: "NDA / NA Exam Syllabus 2026", date: "20 Apr 2026", isNew: false, isHot: false, type: "syllabus" },
];

export const HOME_ADMISSION: SectionLink[] = [
  { slug: "ssc-cgl-2026", title: "JEE Main Session 2 Admission Form 2026", date: "10 May 2026", isNew: true, isHot: true, type: "admission" },
  { slug: "ssc-cgl-2026", title: "NEET UG Counselling Registration 2026", date: "05 May 2026", isNew: true, isHot: false, type: "admission" },
  { slug: "ssc-cgl-2026", title: "Bihar ITI Admission 2026", date: "01 May 2026", isNew: false, isHot: false, type: "admission" },
  { slug: "ssc-cgl-2026", title: "CUET UG Admission Form 2026", date: "28 Apr 2026", isNew: false, isHot: false, type: "admission" },
  { slug: "ssc-cgl-2026", title: "UP BEd JEE Form 2026", date: "25 Apr 2026", isNew: false, isHot: false, type: "admission" },
  { slug: "ssc-cgl-2026", title: "Rajasthan DELED Admission 2026", date: "20 Apr 2026", isNew: false, isHot: false, type: "admission" },
];

// Important links for homepage quick-access cards
export const IMPORTANT_LINKS_CARDS = [
  { title: "SSC CGL Online Form 2026", slug: "/jobs/ssc-cgl-2026", isNew: true },
  { title: "Bihar Police Constable 2026", slug: "/jobs/bihar-police-constable-2026", isNew: true },
  { title: "Navy SSC IT Online Form 2026", slug: "/jobs/navy-ssc-it-2026", isNew: true },
  { title: "Railway ALP Online Form 2026", slug: "/jobs/railway-alp-2026", isNew: false },
  { title: "UPSC IAS Admit Card 2026", slug: "/admit-card/upsc-ias-admit-card-2026", isNew: false },
  { title: "SSC GD Admit Card 2025", slug: "/admit-card/ssc-gd-admit-card-2025", isNew: true },
  { title: "Bihar Board 10th Result 2026", slug: "/results/bihar-board-10th-result-2026", isNew: false },
  { title: "SSC CGL Final Result 2025", slug: "/results/ssc-cgl-final-result-2025", isNew: true },
  { title: "Bihar DCECE Admit Card 2026", slug: "/admit-card/bihar-dcece-admit-card-2026", isNew: true },
  { title: "UPSC Civil Services Form 2026", slug: "/jobs/upsc-civil-services-2026", isNew: false },
  { title: "SSC CHSL Answer Key 2026", slug: "/answer-key/ssc-chsl-answer-key-2026", isNew: true },
  { title: "Navy INCET Result 2024", slug: "/results/navy-incet-2024-result", isNew: true },
];

// States list
export const STATES = [
  { value: "all", label: "All India" },
  { value: "bihar", label: "Bihar" },
  { value: "uttar-pradesh", label: "Uttar Pradesh" },
  { value: "rajasthan", label: "Rajasthan" },
  { value: "delhi", label: "Delhi" },
  { value: "madhya-pradesh", label: "Madhya Pradesh" },
  { value: "haryana", label: "Haryana" },
  { value: "punjab", label: "Punjab" },
  { value: "maharashtra", label: "Maharashtra" },
  { value: "gujarat", label: "Gujarat" },
  { value: "karnataka", label: "Karnataka" },
  { value: "jharkhand", label: "Jharkhand" },
  { value: "chhattisgarh", label: "Chhattisgarh" },
  { value: "uttarakhand", label: "Uttarakhand" },
  { value: "himachal-pradesh", label: "Himachal Pradesh" },
  { value: "odisha", label: "Odisha" },
  { value: "west-bengal", label: "West Bengal" },
  { value: "assam", label: "Assam" },
];

export function getJobBySlug(slug: string): Job | undefined {
  return JOBS.find((j) => j.slug === slug);
}
export function getResultBySlug(slug: string): Result | undefined {
  return RESULTS.find((r) => r.slug === slug);
}
export function getAdmitCardBySlug(slug: string): AdmitCard | undefined {
  return ADMIT_CARDS.find((a) => a.slug === slug);
}
export function getAnswerKeyBySlug(slug: string): AnswerKey | undefined {
  return ANSWER_KEYS.find((a) => a.slug === slug);
}
export function getSlugLabel(slug: string): string {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}