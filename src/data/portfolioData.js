// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Meghna",
  role: "Backend & Full-Stack Developer",
  location: "Vellore, India · Open to relocation",
  email: "mmeghna1018@gmail.com",
  github: "https://github.com/Mmeghna10",
  linkedin: "https://www.linkedin.com/in/mmeghna1018/",
  leetcode: "https://leetcode.com/u/Mmeghna10/",
  resume: "/resume.pdf",
};

// Contact form delivery through Web3Forms. Messages go to mmeghna1018@gmail.com.
// The access key is public by design (it can only send mail to that inbox).
export const contactFormEndpoint = "https://api.web3forms.com/submit";
export const contactFormKey = "26113870-5ca8-4703-91d9-c8c443a48574";

// Words that rotate in the hero headline.
export const heroRoles = ["reliable backends", "scalable REST APIs", "full-stack web apps", "AI-powered tools"];

export const intro =
  "I'm an MCA student at Vellore Institute of Technology (CGPA 8.33, graduating 2027). I build web applications end to end, with most of my time on the backend: APIs, data models, authentication, and keeping data correct when many users act at once.";

export const heroStats = [
  { value: 8.33, decimals: 2, suffix: "", label: "CGPA at VIT Vellore" },
  { value: 2200, decimals: 0, suffix: "+", label: "requests/sec in load tests" },
  { value: 420, decimals: 0, suffix: "+", label: "automated tests written" },
  { value: 3, decimals: 0, suffix: "", label: "apps deployed and live" },
];

export const techStrip = [
  "Java", "Spring Boot", "Python", "FastAPI", "JavaScript", "React", "Node.js", "Express",
  "MySQL", "PostgreSQL", "pgvector", "MongoDB", "Redis", "Docker", "GitHub Actions", "Azure",
  "JUnit", "Playwright", "k6", "RAG", "Gemini API", "Ollama",
];

export const navLinks = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const featuredProjects = [
  {
    title: "PlacementHub",
    kind: "Campus recruitment platform",
    status: "Live",
    image: "/projects/placementhub.png",
    url: "placementhub · azurestaticapps.net",
    summary: "Recruitment portal for students, recruiters and admins, built with Spring Boot, MySQL and React, deployed on Azure.",
    points: [
      "600 simultaneous requests → exactly 200 applications, zero duplicates",
      "2,200+ requests/sec at 45 ms p95 in k6 load tests",
      "244 automated tests in a GitHub Actions CI/CD pipeline",
    ],
    tags: ["Java 17", "Spring Boot", "MySQL", "React", "Azure"],
    live: "https://agreeable-cliff-07cedfc00.1.azurestaticapps.net",
    github: "https://github.com/Mmeghna10/placementhub",
  },
  {
    title: "TravelByChance",
    kind: "Booking & payments platform",
    status: "Live",
    image: "/projects/travelbychance.png",
    url: "travel-by-chance-main.onrender.com",
    summary: "Stays-booking site for India that prevents double bookings and duplicate charges.",
    points: [
      "100 users racing for the last room → exactly 1 booking",
      "Razorpay payments with verified, idempotent webhooks",
      "180 automated tests against a real MongoDB replica set",
    ],
    tags: ["Node.js", "Express", "MongoDB", "Redis", "Docker"],
    live: "https://travel-by-chance-main.onrender.com",
    github: "https://github.com/Mmeghna10/travel-by-chance",
  },
  {
    title: "LiveRAG",
    kind: "Secure AI assistant · MCA dissertation",
    status: "In progress",
    image: "/projects/liverag.png",
    url: "LiveRAG · chat with cited answers",
    summary: "RAG chatbot over company records that gives cited answers and respects document permissions.",
    points: [
      "Hybrid vector + full-text search with a reranker",
      "Permission filter inside SQL: 0 leaks for 20 users in 5 groups",
      "100% of citations verified, safe fallback below a 0.1 score",
    ],
    tags: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Ollama"],
    github: "https://github.com/Mmeghna10/liverag",
  },
  {
    title: "CareerScript",
    kind: "Resume builder",
    status: "Live",
    image: "/projects/careerscript.png",
    url: "career-script.vercel.app",
    summary: "MERN resume builder with a guided editor, live preview, four templates and PDF export.",
    points: [
      "JWT + bcrypt auth with every query scoped to the user",
      "Image uploads and automatic resume thumbnails",
    ],
    tags: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://career-script.vercel.app",
    github: "https://github.com/Mmeghna10/CareerScript",
  },
  {
    title: "Recap",
    kind: "AI meeting summarizer",
    status: "Personal project",
    visual: "pipeline",
    summary: "Turns meeting recordings into summaries and action items, with a chatbot across past meetings.",
    points: [
      "Local transcription with faster-whisper; Gemini returns structured JSON",
      "RAG chat over all meetings with ChromaDB, answers show sources",
    ],
    tags: ["Python", "FastAPI", "Gemini", "ChromaDB", "React"],
    github: "https://github.com/Mmeghna10/meeting-summarizer",
  },
  {
    title: "GenePrivAI",
    kind: "ML research project",
    status: "Completed",
    visual: "chart",
    summary: "Classifies genetic variants while keeping training data private, using federated learning and differential privacy.",
    points: [
      "AUROC 0.978 with federated learning across 5 clients",
      "0.929 with differential privacy (ε ≈ 2.2)",
    ],
    tags: ["Python", "PyTorch", "Opacus", "FastAPI"],
  },
];

export const otherProjects = [
  { title: "Neopark", note: "Parking management", github: "https://github.com/Mmeghna10/Neopark" },
  { title: "HydroTrack Pro", note: "Water-intake tracker", github: "https://github.com/Mmeghna10/HydroTracker-Pro" },
  {
    title: "Lavender Snake",
    note: "Browser game",
    live: "https://lavender-snake-game.vercel.app",
    github: "https://github.com/Mmeghna10/LavenderSnakeGame",
  },
  { title: "Chair Shop", note: "E-commerce storefront", github: "https://github.com/Mmeghna10/Chair-Shop" },
  { title: "Weather Widget", note: "Weather API app", github: "https://github.com/Mmeghna10/weather_Widegt" },
  { title: "Simon Game", note: "Memory game", github: "https://github.com/Mmeghna10/Simmon-Game" },
];

export const skills = [
  { area: "Languages", items: "Java, Python, JavaScript, SQL, HTML5, CSS3" },
  { area: "Backend", items: "Spring Boot, Spring Security, FastAPI, Node.js, Express, REST APIs, JWT" },
  { area: "Frontend", items: "React, Vite, Tailwind CSS" },
  { area: "Databases", items: "MySQL, PostgreSQL, pgvector, MongoDB, Redis, SQLite" },
  { area: "AI & LLM", items: "RAG, Prompt engineering, Gemini API, Ollama, Claude Code" },
  { area: "DevOps & cloud", items: "Docker, GitHub Actions, Microsoft Azure, Render, Vercel" },
  { area: "Testing & tools", items: "JUnit, Playwright, Vitest, k6, Postman, Git" },
  { area: "Core CS", items: "DSA, OOP, DBMS, Operating Systems, Computer Networks" },
];

export const education = [
  {
    period: "2025 – 2027",
    degree: "Master of Computer Applications (MCA)",
    school: "Vellore Institute of Technology, Vellore",
    grade: "CGPA 8.33 / 10",
  },
  {
    period: "2021 – 2024",
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Institute of Management Studies, CCS University",
    grade: "CGPA 7.7 / 10",
  },
];

export const certifications = [
  { title: "Data Structures and Algorithms in Java", issuer: "Apna College" },
  { title: "The Ultimate Job Ready Data Science Course", issuer: "CodeWithHarry" },
];
