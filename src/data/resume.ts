export const profile = {
  name: "Rajeev Hotlani",
  first: "Rajeev",
  last: "Hotlani",
  location: "Santa Clarita, CA",
  email: "ballinglikecurry387@gmail.com",
  phone: "818-294-5279",
  tagline: "Aerospace engineer & builder working at the seam of flight systems, research, and business.",
  intro:
    "Incoming UC Berkeley MET freshman studying Aerospace Engineering and Business Administration. I build real systems — from FAA-track flight software to STEM nonprofits — and like problems where hardware, code, and people all have to line up.",
  status: "Incoming Freshman · UC Berkeley MET",
} as const;

export type Stat = { value: string; label: string };
export const stats: Stat[] = [
  { value: "6", label: "Languages shipped" },
  { value: "$18k+", label: "Raised & earned" },
  { value: "700→1", label: "NASA GeneLab selection" },
  { value: "30+", label: "Students taught" },
];

export type Experience = {
  org: string;
  sub?: string;
  role: string;
  period: string;
  location?: string;
  tag: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    org: "AT² Aerospace",
    sub: "Lockheed Martin spinoff",
    role: "Aerospace Engineering Intern",
    period: "Jun 2025 — Present",
    tag: "Flight Systems",
    points: [
      "Modeled and simulated data communication between the RIU, VMC, and ECU on hybrid airship systems — work slated to be tested, certified, and integrated into the FAA-certified Operational Flight Program.",
      "Managed multi-rate system timing (1000 Hz real-time, 100 Hz OFP frames, 50 Hz engine frames) to guarantee accurate real-time behavior.",
      "Designed a 3D CAD gondola concept for next-generation hydrogen-powered flight.",
    ],
  },
  {
    org: "NASA GeneLab Research",
    role: "GeneLab Intern",
    period: "Jun 2025 — Aug 2025",
    tag: "1 of 700 selected nationwide",
    points: [
      "Analyzed RNA-seq data on Arabidopsis adaptation to spaceflight in Python; studied differential gene expression, molecular biology, and space biology (earned A+).",
      "Authored a paper submitted and presented at the ASGSR annual conference.",
      "Gained direct mentorship from NASA astrobiologists on space-biology research.",
    ],
  },
  {
    org: "ThinkNeuro",
    sub: "UC Berkeley & UCSD mentors",
    role: "Neuroscience Research Intern",
    period: "Jun 2025 — Aug 2025",
    tag: "Top-five author",
    points: [
      "Analyzed nanotech applications for predicting adolescent depression and anxiety using R.",
      "Developed the abstract and poster as a top-five author, presenting research to 2,000 attendees at a professional symposium.",
    ],
  },
];

export type Leadership = {
  org: string;
  role: string;
  period: string;
  badge?: string;
  points: string[];
};

export const leadership: Leadership[] = [
  {
    org: "Saugus FBLA / Gold Coast FBLA",
    role: "President (Saugus) · VP of Activities · Gold Coast VP",
    period: "May 2025 — Present",
    badge: "Gold Seal Plus Champion Chapter",
    points: [
      "Grew chapter membership 50%, led 25 members to State and 4+ to Nationals.",
      "As Gold Coast VP, advised 500 members, ran workshops and the State Kahoot, and directed a citywide $2,000 homelessness project with the mayor.",
      "State awards: 5th Mobile App Dev · 7th Intro to Programming.",
    ],
  },
  {
    org: "Leukemia & Lymphoma Society (LLS)",
    role: "Student Visionary of the Year · Leadership Committee",
    period: "Jul 2024 — Present",
    badge: "1 of 2,000 nationwide",
    points: [
      "Led a 2-member fundraising team that raised $7,242 through social-media campaigns and corporate outreach (Humanity MedTech, Boston Scientific).",
      "Mentored new teams, nominated 2 students, and organized events at UCLA.",
    ],
  },
  {
    org: "PRISM",
    role: "Founder & President",
    period: "2025 — Present",
    badge: "Promoting Research, Innovation, Science & Math",
    points: [
      "Teaching 30+ students across multiple locations through hands-on STEM workshops.",
      "Built the website (JavaScript/HTML), led a 15-member team, and partnered with the City of Santa Clarita Library system to reach hundreds of children.",
      "Planning expansion to UCLA and UCSD.",
    ],
  },
];

export type Project = {
  name: string;
  stack: string;
  blurb: string;
  metric?: string;
};

export const projects: Project[] = [
  {
    name: "TrailMatrix",
    stack: "JavaScript · React",
    blurb:
      "GPS-linked hiker safety-cache app with offline functionality and inventory sensors. Partnering with UCI students and the PCTA for Pacific Crest Trail deployment.",
    metric: "PCT deployment",
  },
  {
    name: "Nike Sneaker Bot Business",
    stack: "Java · Selenium",
    blurb:
      "Automated purchasing bot run as a real business — managed 30+ inventory items and coordinated client sales.",
    metric: "$11,400/yr · 25% ROI",
  },
  {
    name: "Engineering Builds",
    stack: "Steppers · Sensors · Arduino",
    blurb:
      "Automatic pancake maker (stepper motors, sensors, 4 toppings), a self-driving car (distance/color sensors), and a manufacturing conveyor prototype with sensor-based object detection.",
    metric: "3 hardware builds",
  },
];

export const skills = {
  Programming: ["Java", "JavaScript", "Python", "R", "C++", "Dart"],
  Engineering: [
    "CAD",
    "Arduino",
    "Microcontrollers",
    "Circuit Design",
    "RNA-seq Analysis",
    "Nanotech Research",
  ],
  Other: [
    "Leadership",
    "Entrepreneurship",
    "Project Management",
    "Public Speaking",
  ],
} as const;

export const awards: string[] = [
  "National Commended Scholar — 1460 PSAT",
  "City of Santa Clarita Award (1 of high school)",
  "U.S. Marine Corps Scholastic Excellence Award (1 of 2)",
  "Henry Mayo Scholarship ($4k)",
  "Jack V. Pistonetti Memorial Scholarship — Runner-up ($1k)",
  "Science CAPR (1 of grade)",
  "CA Boys & Girls State Nominee",
  "PSVA Nominee & U.S. Senate Recognition",
  "CA FBLA: 5th Mobile App Dev · 7th Intro to Programming · 6th International Business",
  "Gold Coast FBLA: 2nd & 3rd International Business · 9th Computer Problem Solving · 4th Impromptu Speaking",
];

export const education = {
  school: "University of California, Berkeley",
  program: "MET Program — Aerospace Engineering & Business Administration",
  status: "Incoming Freshman",
  grad: "May 2030",
  coursework: [
    "Calc I–III",
    "Linear Algebra",
    "Physics 220 (Mechanics)",
    "Physics 221 (E&M)",
    "APCSA",
    "APCSP",
    "Intro to Python",
    "AP Bio",
    "AP Chem",
  ],
};

export const sections = [
  { id: "about", label: "About", index: "01" },
  { id: "experience", label: "Experience", index: "02" },
  { id: "leadership", label: "Leadership", index: "03" },
  { id: "projects", label: "Projects", index: "04" },
  { id: "skills", label: "Skills", index: "05" },
  { id: "awards", label: "Awards", index: "06" },
  { id: "contact", label: "Contact", index: "07" },
] as const;
