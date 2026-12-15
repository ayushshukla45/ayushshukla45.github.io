export const PROFILE = {
  name: "Ayush Shukla",
  shortName: "AYUSH.",
  role: "Software Developer & CS Undergraduate",
  headlineTop: "SOFTWARE",
  headlineBottom: "DEVELOPER",
  university: "SRM University, Andhra Pradesh",
  degree: "B.Tech in Computer Science and Engineering",
  degreeShort: "B.Tech CSE",
  graduation: "Aug 2024 – May 2028",
  cgpa: "8.79",
  location: "Andhra Pradesh, India",
  availability: "Open to Software Engineering & AI/ML Internships",
  email: "urayushshukla@gmail.com",
  portraitPath: "/Assets/profile/ayush-portrait.jpg",
  portraitAlt: "Black-and-white illustrated portrait of Ayush Shukla",
  resumePath: "/Assets/Resume/Ayush_Shukla_Resume.pdf",
  siteUrl: "https://ayushshukla45.github.io",
  githubUsername: "ayushshukla45",
  leetcodeUsername: "Ayushshukla67",
  codechefUsername: "ayush_shukla9",
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/ayushshukla45",
      handle: "@ayushshukla45",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/urayushshukla/",
      handle: "in/urayushshukla",
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/Ayushshukla67/",
      handle: "Ayushshukla67",
    },
    {
      name: "CodeChef",
      url: "https://www.codechef.com/users/ayush_shukla9",
      handle: "ayush_shukla9",
    },
    {
      name: "Email",
      url: "mailto:urayushshukla@gmail.com",
      handle: "urayushshukla@gmail.com",
    },
  ],
  aboutHeading: "WHO AM I?",
  aboutIntroLines: [
    "I am Ayush. A Computer Science student focused on building practical software",
    "and exploring applied AI. I bring intuition back to code. I write thoughtful,",
    "expressive code — and enjoy understanding how intelligent systems work.",
  ],
  aboutHighlightWord: "intuition",
  aboutBullets: [
    "Applied machine learning and AI projects.",
    "Full-stack development with React, TypeScript & MERN.",
    "Competitive programming and problem-solving.",
  ],
  academicFocus:
    "Focused on strong CS fundamentals alongside practical full-stack and applied ML engineering.",
  coreCoursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Applied Machine Learning",
    "Web Application Engineering",
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    title: "Programming",
    badge: "CORE_LANGS",
    accent: "bg-neo-yellow text-black",
    items: ["C++", "C", "Python", "JavaScript", "TypeScript"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    badge: "UI_ENGINEERING",
    accent: "bg-neo-blue text-white",
    items: [
      "HTML5",
      "CSS3",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Responsive Design",
      "Context API",
      "REST API Integration",
    ],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    badge: "PROJECT_EXPOSURE",
    accent: "bg-neo-green text-black",
    note: "Applied in full-stack & academic projects",
    items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "MySQL"],
  },
  {
    id: "ml",
    title: "Machine Learning & Data Science",
    badge: "APPLIED_ML",
    accent: "bg-neo-pink text-black",
    items: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Streamlit",
      "Data Preprocessing",
      "Feature Engineering",
      "Model Evaluation",
      "Classification & Regression",
      "ML & DL Fundamentals",
    ],
  },
  {
    id: "tools",
    title: "Core CS & Dev Tools",
    badge: "FUNDAMENTALS",
    accent: "bg-white text-black",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Git",
      "GitHub",
      "VS Code",
      "Linux",
    ],
  },
  {
    id: "genai-learning",
    title: "GenAI & Agentic AI",
    badge: "LEARNING_TOPICS",
    accent: "bg-neo-purple text-white",
    note: "Theoretical coursework & active exploration",
    items: [
      "LangChain",
      "LangGraph",
      "RAG",
      "Vectorless RAG",
      "Guardrails",
      "Evaluations",
    ],
  },
];

export const EXPERIENCES = [
  {
    id: "ccc-internship",
    role: "Intern — Product Engineering with AI",
    organization: "CCC Digital India Private Limited",
    program: "Experiential AI Product Development Program 2026",
    period: "May 2026 – July 2026",
    location: "Hyderabad, Telangana",
    accent: "bg-neo-yellow",
    badge: "REF: INT-05260726-367 · TOP 18 / 95 MERIT · 2026",
    credentialCode: "INT-05260726-367",
    credentialTier: "VERIFIED INTERNSHIP CERT",
    tierStyle: "bg-neo-yellow text-black",
    highlights: [
      "Earned a Certificate of Merit recognizing placement among the top 18 of 95 interns, along with an individual performance reward.",
      "Built Student and Instructor authentication workflows and guarded routes for the Student Readiness Score Engine using React, TypeScript, TanStack Router, and Better Auth Client.",
      "Implemented interactive analytics visualizations (grade distribution donut, topic performance bar chart, and score trend line charts) with Recharts, Tailwind CSS, and shadcn/ui.",
      "Wired TanStack Query hooks to 7 documented REST endpoints (/api/users/profile, assessment, and auth routes) with mock-first API contracts, plus OTP sign-in and chatbot interface routes.",
      "Collaborated in team Git/GitHub sprint workflows across 91 commits and 9 merged pull requests, performing cross-browser and light/dark theme UI testing.",
    ],
    technicalBreakdown: {
      projectTitle: "Student Readiness Score Engine",
      stack: [
        "React",
        "TypeScript",
        "TanStack Router",
        "TanStack Query",
        "Recharts",
        "Tailwind CSS",
        "shadcn/ui",
        "Better Auth Client",
      ],
      metrics: [
        "Top 18 / 95 Cohort Merit",
        "7 REST API Endpoints",
        "91 Commits · 9 Merged PRs",
      ],
      modules: [
        {
          area: "Auth & Role Routing",
          detail:
            "Student and Instructor login workflows, guarded routes with TanStack Router + Better Auth Client, and animated OTP sign-in.",
        },
        {
          area: "Analytics & UI",
          detail:
            "Recharts visualizations (grade donut, topic bar, score trend), AI chatbot interface routes, and dual-theme UI audits.",
        },
        {
          area: "API Contracts & Sprints",
          detail:
            "TanStack Query hooks across 7 documented REST endpoints (/api/users/profile, assessment, auth) in GitHub PR sprint workflows.",
        },
      ],
    },
  },
  {
    id: "google-ambassador",
    role: "Google Student Ambassador",
    organization: "Google Gemini Program",
    program: "Campus Developer Outreach",
    period: "Aug 2025 – Feb 2026",
    location: "SRM University, AP",
    accent: "bg-neo-blue",
    badge: "PARTICIPATION CERTIFICATE · DEC 2025",
    credentialTier: "COMMUNITY OUTREACH CERT",
    tierStyle: "bg-neo-blue text-white",
    highlights: [
      "Led AI adoption through developer tool sessions reaching 300+ students on campus.",
      "Organized 5+ technical sessions and hands-on workshops covering Google technologies.",
      "Contributed to planning and executing campus developer events to grow student participation in AI initiatives.",
    ],
  },
  {
    id: "next-tech-labs",
    role: "Frontend Developer Associate",
    organization: "Next Tech Labs",
    program: "Student Research & Product Lab",
    period: "Sep 2024 – Feb 2025",
    location: "SRM University, AP",
    accent: "bg-neo-green",
    badge: "FRONTEND ENGINEERING · RESUME",
    credentialTier: "CAMPUS LAB ROLE",
    tierStyle: "bg-neo-green text-black",
    highlights: [
      "Crafted a responsive coupon distribution web interface for 100+ users, improving usability across desktop and mobile.",
      "Built 10+ reusable React components using HTML, CSS, JavaScript, and React.js.",
      "Collaborated with a team of 5+ developers using Git and GitHub for feature development and bug fixes.",
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Flipkart GRiD 8.0 — Data Science Track",
    level: "National Semi-Finalist",
    year: "2026",
    detail:
      "Qualified as a National Semi-Finalist in Flipkart's flagship engineering & data science competition.",
    accent: "border-neo-yellow",
    tagBg: "bg-neo-yellow text-black",
  },
  {
    title: "CCC Digital India — Experiential AI Internship",
    level: "Certificate of Merit · Top 18 / 95",
    year: "Jul 2026",
    detail:
      "Recognized among the top 18 of 95 interns with a Certificate of Merit and individual performance reward.",
    credential: "Ref: INT-05260726-367",
    accent: "border-neo-purple",
    tagBg: "bg-neo-purple text-white",
  },
  {
    title: "Google Gemini — Student Ambassador Program",
    level: "Certificate of Participation",
    year: "Dec 2025",
    detail:
      "Recognized for campus participation in the Google Gemini Student Ambassador Program at SRM University, AP.",
    accent: "border-neo-green",
    tagBg: "bg-neo-green text-black",
  },
  {
    title: "MongoDB Certified Developer Associate",
    level: "Certification",
    year: "Apr 2026",
    detail:
      "Demonstrated schema modeling, CRUD operations, aggregation pipelines, and indexing fundamentals.",
    accent: "border-neo-blue",
    tagBg: "bg-neo-blue text-white",
  },
  {
    title: "Product Matters 5.0 Bootcamp",
    level: "IIT Guwahati · E-Cell",
    year: "May 2025",
    detail:
      "Completed the 4-week product management bootcamp with Product Space, focused on problem-solving and product strategy.",
    credential: "Credential ID: cc7894c7-d6e3-4ba1-bc7b-9c47a50201a0",
    accent: "border-neo-pink",
    tagBg: "bg-neo-pink text-black",
  },
  {
    title: "GirlScript Summer of Code (GSSoC)",
    level: "Open Source Contributor",
    year: "2025",
    detail:
      "Contributed code fixes, UI refinements, and collaborative pull requests across community repositories.",
    accent: "border-neo-orange",
    tagBg: "bg-neo-orange text-black",
  },
  {
    title: "Open Source Connect India (OSCI)",
    level: "Open Source Contributor",
    year: "2025",
    detail:
      "Participated in open-source feature development, issue triage, and Git/GitHub peer workflows.",
    accent: "border-neo-purple",
    tagBg: "bg-neo-purple text-white",
  },
  {
    title: "HACKX — Microsoft Student Community",
    level: "Hackathon",
    year: "2025",
    detail:
      "Designed and pitched a rapid prototype under timed hackathon constraints.",
    accent: "border-[#A5F3FC]",
    tagBg: "bg-[#A5F3FC] text-black",
  },
  {
    title: "UIMO & NSTSE National Olympiads",
    level: "AIR 843 (UIMO) · AIR 1948 (NSTSE)",
    year: "2021",
    detail:
      "Ranked among top national performers in mathematics and science olympiad examinations.",
    accent: "border-neo-yellow",
    tagBg: "bg-neo-yellow text-black",
  },
];

export const FEATURED_PROJECTS = [
  {
    id: "rentie",
    title: "Rentie — MERN Stack Clothing Rental Platform",
    tag: "FEATURED · TEAM PROJECT",
    accent: "group-hover:text-neo-purple",
    problem:
      "Occasional outfits are expensive for single-use events; Rentie enables customers to browse and rent apparel by date instead of buying.",
    description:
      "Collaborated on a team MERN clothing rental platform supporting date-based apparel browsing, cart management, admin inventory/order tracking, and Razorpay checkout flows; contributed project organization, environment configuration, and React UI workflows.",
    tech: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Context API",
      "Node.js (Exposure)",
      "Express.js (Exposure)",
      "MongoDB",
      "REST APIs",
    ],
    image: "/Assets/projects/rentie.jpg",
    imageAlt: "Rentie Summer 2026 clothing rental storefront interface",
    github: "https://github.com/ayushshukla45/cloth_rental",
    demo: "https://rentie-frontend.vercel.app/",
  },
  {
    id: "findash",
    title: "FinDash — Personal Finance Dashboard",
    tag: "FEATURED · TYPESCRIPT + REACT",
    accent: "group-hover:text-neo-blue",
    problem:
      "Students and early-career professionals need a unified view to monitor income, expenses, and spending patterns.",
    description:
      "Built an interactive financial dashboard with transaction CRUD, search and filtering, summary KPIs, monthly insights, Recharts Balance Trend (Area) & Spending Distribution (Donut) charts, Admin/Viewer role modes, and dark/light theme switching.",
    tech: [
      "React",
      "TypeScript",
      "Recharts",
      "Context API",
      "Tailwind CSS",
      "Date-fns",
    ],
    image: "/Assets/projects/findash.png",
    imageAlt: "FinDash dark-mode personal finance dashboard showing balance trend and spending distribution charts",
    github: "https://github.com/ayushshukla45/Finance-Dashboard",
    demo: "https://financedashboardayushshukla.netlify.app/",
  },
  {
    id: "student-predictor",
    title: "Academic Performance Prediction System",
    tag: "FEATURED · MACHINE LEARNING",
    accent: "group-hover:text-neo-green",
    problem:
      "Estimating GPA trajectories early helps identify academic risk factors across study habits and support indicators.",
    description:
      "Built a Random Forest Regression pipeline (Scikit-learn) and Streamlit prediction interface on 2,392 student records (12 input features, 80/20 split) with 6 EDA and diagnostic plots; project documentation reports R² = 0.87, RMSE = 0.33, and MAE = 0.22 alongside Linear and Ridge regression benchmarks.",
    tech: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Streamlit",
      "Matplotlib",
      "Seaborn",
    ],
    image: "/Assets/projects/student-predictor-card.svg",
    imageAlt: "Academic Performance Prediction System model metrics and architecture preview",
    github: "https://github.com/ayushshukla45/Student-Performance-Predictor",
    demo: null,
  },
];

export const ADDITIONAL_PROJECTS = [
  {
    id: "diabetes-predictor",
    title: "Diabetes Risk Prediction Web App",
    tag: "APPLIED ML · CLASSIFICATION",
    accent: "group-hover:text-neo-pink",
    problem:
      "Provides a fast, accessible interface for estimating diabetes risk from standard clinical measurements.",
    description:
      "Scikit-learn classification pipeline accepting 8 clinical features (glucose, BMI, blood pressure, insulin, age, etc.), serialized with Pickle and deployed on Streamlit for real-time inference.",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Streamlit"],
    image: "/Assets/projects/diabetes-predictor.png",
    imageAlt: "Diabetes Risk Prediction Streamlit web application",
    github: "https://github.com/ayushshukla45/Diabetes-Prediction-Web-App",
    demo: "https://diabetes-prediction-web-app-jojq89tjf5s5skfezpvps7.streamlit.app/",
  },
  {
    id: "srm-mail",
    title: "SrmMail — DSA Email Simulation",
    tag: "DATA STRUCTURES · SYSTEMS",
    accent: "group-hover:text-neo-blue",
    problem:
      "Demonstrates how core linked data structures drive inbox state, user accounts, and message traversal.",
    description:
      "Gmail-inspired web prototype paired with a hybrid CLI mode, backed by Doubly Linked Lists for O(1) user insertion and structured message chains across Inbox, Starred, Sent, and Trash views.",
    tech: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Doubly Linked Lists",
      "Data Structures",
    ],
    image: "/Assets/projects/srm-mail.png",
    imageAlt: "SrmMail email simulation web interface",
    github: "https://github.com/ayushshukla45/SRM_Mail",
    demo: null,
  },
];

export const CODING_PROFILES = {
  github: {
    handle: "ayushshukla45",
    url: "https://github.com/ayushshukla45",
    fallbackRepos: "13+",
    fallbackLabel: "Public Repositories",
  },
  leetcode: {
    handle: "Ayushshukla67",
    url: "https://leetcode.com/u/Ayushshukla67/",
    solved: "200+",
    note: "Verified resume snapshot",
    focus: ["Arrays & Hashing", "Trees & Graphs", "Dynamic Programming"],
  },
  codechef: {
    handle: "ayush_shukla9",
    url: "https://www.codechef.com/users/ayush_shukla9",
    solved: "200+",
    badge: "Bronze Badge",
    note: "Verified resume snapshot",
  },
};
