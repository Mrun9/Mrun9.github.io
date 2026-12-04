export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "publications", label: "Papers" },
  { id: "contact", label: "Contact" },
];

export const profile = {
  name: "Mrunal Vibhute",
  location: "Gainesville, FL · Open to Relocate",
  availability: "M.S. AI Systems, UF (May 2027) · Seeking Full-Time FDE, SWE, ML & AI Roles",
  roleWords: [
    "Forward Deployed Engineer",
    "Software Engineer",
    "ML Engineer",
    "AI Systems Engineer",
  ],
  email: "mvibhute@ufl.edu",
  github: "https://github.com/Mrun9/",
  linkedin: "https://linkedin.com/in/mrunal-vibhute-b6b392235/",
  orcid: "https://orcid.org/0009-0009-5843-7559",
  scholar: "https://scholar.google.com/citations?hl=en",
  medium: "https://medium.com/@mrunalvibhute09",
  resume: "/Mrunal Vibhute ___ Resume.pdf",
  photo: "/mrunalvibhutePHOTO.jpeg",
};

export const stats = [
  { value: "4", label: "Industry & Research Roles" },
  { value: "5", label: "Published Papers" },
  { value: "4×", label: "Hackathon Winner" },
  { value: "3.89", label: "M.S. GPA / 4.0" },
];

export const roleTracks = [
  {
    id: "FDE",
    title: "Forward Deployed Engineer (FDE)",
    summary:
      "Turn messy customer problems into working AI products fast—integrating APIs, guardrails, eval dashboards, and human-review workflows end to end.",
  },
  {
    id: "SWE",
    title: "Software Engineer (SWE)",
    summary:
      "Ship tested full-stack web apps, TypeScript/React interfaces, FastAPI/Express backends, SQLite/DuckDB/MongoDB data layers, and Dockerized services.",
  },
  {
    id: "ML",
    title: "Machine Learning Engineer (ML)",
    summary:
      "Train, fine-tune, quantize, and benchmark PyTorch, Vision-Language (BiomedCLIP), GNN, and time-series models on NVIDIA A100 clusters and edge Jetson GPUs.",
  },
  {
    id: "AI",
    title: "AI & Agentic Systems Engineer (AI)",
    summary:
      "Build multi-agent pipelines (LangGraph, AutoGen, ReAct/LATS) with strict JSON schemas, deterministic fact checking, and live LLM-as-a-Judge observability.",
  },
];

export const skills = [
  {
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "C++", "Java", "SQL", "R"],
  },
  {
    title: "AI & Agentic Systems",
    items: [
      "LLMs & VLMs (BiomedCLIP, Gemini, Nemotron)",
      "LangGraph & LangChain",
      "AutoGen",
      "ReAct / LATS / Reflexion",
      "RAG & FAISS",
      "LLM-as-a-Judge & Guardrails",
      "Structured JSON Outputs",
    ],
  },
  {
    title: "Machine Learning & CV",
    items: [
      "PyTorch",
      "LoRA / DoRA Fine-Tuning",
      "Quantization (INT4, FP8, AWQ, GPTQ)",
      "Graph Neural Networks",
      "Time-Series Forecasting",
      "OpenCV & MediaPipe",
      "Whisper / NeMo ASR & Kokoro TTS",
      "SHAP & LIME",
    ],
  },
  {
    title: "Full-Stack & Systems",
    items: [
      "React & React Three Fiber (Three.js)",
      "FastAPI & Flask",
      "Node.js & Express",
      "Docker & Cloud Run",
      "DuckDB, MongoDB, Redis, SQLite FTS5",
      "HiPerGator (SLURM / A100)",
      "NVIDIA Jetson Orin Nano",
      "Prometheus & Grafana",
    ],
  },
  {
    title: "Cloud & Engineering",
    items: [
      "Azure (Azure OpenAI)",
      "AWS",
      "GCP",
      "Firebase",
      "Git & GitHub Actions",
      "Pytest, Vitest & Playwright",
      "Linux & Nginx",
    ],
  },
  {
    title: "Coursework Highlights",
    items: [
      "Pattern Recognition in Intelligent Systems",
      "Agentic AI",
      "Engineering Innovation",
      "Trustworthy ML",
      "Computer Vision",
      "AI Ethics",
      "Applied Deep Learning",
      "Distributed Systems",
      "DevOps",
    ],
  },
];

export const education = [
  {
    date: "Aug 2025 - Expected May 2027",
    title: "M.S. Artificial Intelligence Systems",
    organization: "University of Florida - Gainesville, FL",
    detail: "GPA: 3.89/4.0",
    description:
      "Coursework: Agentic AI, Pattern Recognition in Intelligent Systems, Applied Deep Learning, Trustworthy ML, Computer Vision & Image Processing, Engineering Innovation, and AI Ethics.",
  },
  {
    date: "Aug 2021 - Jun 2025",
    title: "B.Tech, Computer Engineering",
    organization: "Cummins College of Engineering - Pune, India",
    detail: "GPA: 8.7/10",
    description:
      "Honors in Data Science & ML. Core foundations: Data Structures & Algorithms, Software Engineering, Distributed Systems, Operating Systems, Networks & Security, DBMS, DevOps.",
  },
  {
    date: "2019 - 2021",
    title: "Higher Secondary Certificate / High School Diploma",
    organization:
      "Maharashtra State Board of Secondary and Higher Secondary Education (MSBSHSE)",
    detail: "Percentage: 92.50%",
    description: "Ambrosia Junior College of Science - Nashik, India.",
  },
  {
    date: "2005 - 2019",
    title: "Secondary School Certificate / Grade 10",
    organization:
      "Maharashtra State Board of Secondary and Higher Secondary Education (MSBSHSE)",
    detail: "Percentage: 91.20%",
    description: "St. Philomena Convent High School - Nashik, India.",
  },
];

export const experiences = [
  {
    date: "Jun 2026 - Aug 2026",
    title: "Software Intern, Digital Cloud Solutions",
    organization: "KPMG India",
    roles: ["FDE", "SWE", "AI"],
    description:
      "Built enterprise AI tools on Azure OpenAI and LangChain, plus a reusable 4-layer multi-agent platform that automates KPI discovery and software delivery.",
    cvBullets: [
      "Automated cloud software delivery monitoring across enterprise teams by building Azure OpenAI, LangChain, and GitHub Copilot workflows, reducing manual tracking overhead.",
      "Designed a domain-independent, 4-layer multi-agent analytics platform (ingestion, reasoning, prediction, output) to turn raw business tables into repeatable KPIs, insights, and predictive reports.",
    ],
  },
  {
    date: "Apr 2026 - Sep 2026",
    title: "AI Software Engineer",
    organization: "Prepify - Evy",
    roles: ["FDE", "SWE", "AI"],
    description:
      "Improved a live AI voice-interview platform by fixing LLM failure modes and shipping a turn-by-turn evaluation and latency dashboard.",
    cvBullets: [
      "Diagnosed live AI voice-interview failure modes—including repeated questions, weak follow-ups, and off-track turns—and shipped prompt and workflow fixes to stabilize dialogue quality.",
      "Built a full-stack observability dashboard (TypeScript, React, Express, FastAPI) combining heuristic checks and Gemini judge scoring with unit/route tests, giving engineers turn-level visibility into EOT-to-LLM/TTS latency, hallucinations, and guardrails.",
    ],
    links: [{ label: "Visit Evy", href: "https://evy.io/" }],
  },
  {
    date: "Jan 2026 - Present",
    title: "Graduate Student Assistant",
    organization: "SERMOS Lab - University of Florida",
    roles: ["ML", "SWE", "AI"],
    description:
      "Benchmarked 10+ forecasting models on A100 GPUs, cut geospatial pipeline latency by 35%, and built a computer vision privacy pipeline for 2,472 disaster images.",
    cvBullets: [
      "Benchmarked 10+ time-series and transformer architectures (TimesFM, Chronos, TabPFN, PatchTST, iTransformer) on UF HiPerGator NVIDIA A100 GPUs to evaluate hazard forecasting accuracy under extreme events.",
      "Built an automated and human-reviewed CV de-identification pipeline (YuNet, YOLOX-S, YOLOv9-S, PP-OCRv3/Tesseract) that redacted 2,566 privacy regions across 2,472 Hurricane Ian images for safe public DesignSafe release.",
      "Cut geospatial and traffic data ingestion latency by 35% by redesigning Python preprocessing and caching workflows.",
    ],
    links: [
      {
        label: "Visit SERMOS Lab",
        href: "https://faculty.eng.ufl.edu/sermos-lab/",
      },
      {
        label: "Validation Repo",
        href: "https://github.com/Mrun9/hurricane-ian-privacy-enhancement",
      },
    ],
  },
  {
    date: "Jun 2024 - Dec 2024",
    title: "Research Intern (iSURE Fellow)",
    organization: "Center for Research Computing - University of Notre Dame, IN",
    roles: ["ML", "SWE", "AI"],
    description:
      "Automated data collection across 200+ adversarial web pages in 92 minutes using Selenium, OpenCV, and multimodal LLMs with 93.3% CAPTCHA accuracy.",
    cvBullets: [
      "Automated cybersecurity data extraction across 200+ adversarial web pages blocked by visual puzzle CAPTCHAs by building a Selenium, OpenCV, and multimodal LLM agent.",
      "Benchmarked OpenAI and Anthropic vision models across puzzle difficulty levels, processing 200+ environments in 92 minutes at 93.3% CAPTCHA accuracy and co-authoring Springer LNAI 16516 and ICAART 2025 papers.",
    ],
    links: [
      { label: "Visit CRC", href: "https://crc.nd.edu/" },
      {
        label: "Read Medium blog",
        href: "https://medium.com/@mrunalvibhute09/solo-at-20-my-journey-from-india-to-notre-dame-af9c1d75c917",
      },
    ],
  },
];

export const projectDomains = [
  {
    id: "ai-systems",
    title: "AI Systems & Agents",
    description: "Language intelligence, multimodal systems, AI safety, and agent collaboration.",
    image: "/project-domains/ai-systems.jpg",
    imageAlt: "Abstract neural network and security shield representing intelligent AI systems",
  },
  {
    id: "perception-ml",
    title: "Perception & Predictive ML",
    description: "Models that interpret speech, vision, sentiment, and real-world signals.",
    image: "/project-domains/perception-ml.jpg",
    imageAlt: "Abstract hand gesture, speech waveform, and analytical contours representing perception models",
  },
  {
    id: "software-web",
    title: "Software Products & Web",
    description: "User-facing applications that turn technical ideas into usable experiences.",
    image: "/project-domains/software-web-v2.jpg",
    imageAlt: "Layered web and mobile interfaces representing software products",
  },
];

export const projects = [
  {
    title: "AI Insight Reporter — Evidence-Grounded Local Analytics Platform",
    domain: "ai-systems",
    roles: ["FDE", "SWE", "AI"],
    timeframe: "2026",
    summary:
      "Local-first analytics app where Python owns all metric calculations and local Ollama models write verified, zero-hallucination reports.",
    bullets: [
      "Eliminated LLM arithmetic hallucinations and external data leakage by separating deterministic DuckDB/SciPy computation from local Ollama prose generation.",
      "Built CSV, JSON, and XLSX ingestion, derived KPI formulas, Tukey IQR anomaly detection, interactive chart building, and Q&A chat in Flask with fact-ID output verification.",
      "Delivered auditable HTML, JSON, and print-ready PDF exports with offline fallbacks, verified across 33 automated test files.",
    ],
    tags: ["Python", "Flask", "DuckDB", "SciPy", "Ollama", "SQLite", "PDF/HTML Export"],
    website: "/apps/ai-reporter/",
    websiteLabel: "Interactive App",
    github: "https://github.com/Mrun9/Ollama_AI_reports",
    featured: true,
  },
  {
    title: "Co-Wingman — Edge AI & Real-Time Speech Anxiety Assistant",
    domain: "perception-ml",
    roles: ["ML", "AI", "SWE"],
    timeframe: "2025 - 2026",
    summary:
      "Real-time speech-anxiety assistant achieving 96% recall at 1.2–1.5s latency using PyTorch CNN-LSTM, NeMo ASR, and Nemotron 30B on NVIDIA Jetson Orin Nano.",
    bullets: [
      "Detected speech-freeze and anxiety events at 96% recall within 1.2–1.5s latency by training a PyTorch CNN-LSTM on 5-second MFCC audio windows with SHAP attribution.",
      "Fit on-device 13M-param NeMo Conformer-CTC ASR and sequential FastPitch/HiFi-GAN TTS inside an 8 GB NVIDIA Jetson Orin Nano memory budget with zero transcript logging.",
      "Enforced strict 256-token JSON-schema recovery cues via NVIDIA Nemotron (30B) and instrumented Docker, Prometheus, and Grafana telemetry.",
    ],
    tags: ["PyTorch", "NVIDIA Jetson", "Nemotron", "CNN-LSTM", "NeMo ASR", "SHAP", "Docker"],
    website: "https://co-wingman-ai.github.io/Co-Wingman-Edge-AI/website/",
    websiteLabel: "GitHub Page",
    github: "https://github.com/Mrun9/Co-Wingman-AIS-Project",
    edgeGithub: "https://github.com/Co-Wingman-AI/Co-Wingman-Edge-AI",
    demo: "https://youtu.be/-m-4j05gbFc",
    featured: true,
  },
  {
    title: "PRISM — Pre-Launch Product Risk & Failure Simulation Agent",
    domain: "ai-systems",
    roles: ["FDE", "AI", "SWE"],
    timeframe: "2026",
    summary:
      "Evidence-grounded multi-agent risk tester backed by 351 passing tests and 21,691 empirical failure cases across 6 product risk areas.",
    bullets: [
      "Replaced generic LLM launch checklists with a 5-stage Python pipeline combining budgeted ReAct web search, LATS branching failure simulation, and Reflexion claim verification.",
      "Engineered Pydantic data contracts, SSRF-guarded search, SQLite FTS5 indexing over 21,691 failure cases, and a human-in-the-loop assumption control center.",
      "Delivered citation-verified Markdown, JSON, and CLI validation pilots with zero uncited failure claims, validated by 351 passing unit and integration tests.",
    ],
    tags: ["Python", "ReAct / LATS / Reflexion", "Pydantic", "SQLite FTS5", "Pytest (351 tests)"],
    website: "/apps/prism/",
    websiteLabel: "Interactive App",
    github: "https://github.com/Mrun9/PRISM",
    demo: "https://youtu.be/sfdFqIs0DLA",
    featured: true,
  },
  {
    title: "RAMPART — Spatial Graph Neural Network for Solar Grid Alerts",
    domain: "perception-ml",
    roles: ["ML", "AI"],
    timeframe: "2026",
    summary:
      "Spatial GNN cutting solar ramp false alarms by 5.4× (9.48% vs. 50.92% LSTM) across 137 stations with 27.8-minute advance warning on A100 GPUs.",
    bullets: [
      "Captured incoming cloud-front propagation across neighboring plants by building a PyTorch MeshGraphNet-style GNN over a 137-station, 685-edge directed k-NN graph.",
      "Paired MAE regression with a focal-loss ramp classification head and benchmarked via Slurm on UF HiPerGator A100 GPUs across 2,336 strict chronological test windows.",
      "Cut false alarms by 5.4× (9.48% vs. 50.92% LSTM), lowered MAE to 0.0359, and delivered 27.8-minute lead time (~166.7 tons/day projected CO2 savings).",
    ],
    tags: ["PyTorch", "Graph Neural Networks", "MeshGraphNet", "HiPerGator A100", "Slurm"],
    website: "/apps/rampart/",
    websiteLabel: "Interactive App",
    featured: true,
  },
  {
    title: "HushGrid — 3D AeroAcoustic Data Center Digital Twin",
    domain: "software-web",
    roles: ["SWE", "FDE"],
    timeframe: "2026",
    summary:
      "3D Three.js digital twin simulating data center cooling noise, live Web Audio sound, PUE energy, and curfew compliance across 5 global sites.",
    bullets: [
      "Enabled pre-construction noise mitigation testing against 40–45 dBA municipal curfews using a React + Three.js digital twin with ISO 9613-2 propagation and Maekawa diffraction.",
      "Engineered a live Web Audio API 'listen at neighbor's porch' synthesizer, chiller COP/PUE/carbon modeling, and nocturnal load shifting across 5 global sites.",
      "Automated municipal compliance and CapEx/OPEX comparison reports, verified by 20 physics, acoustic, and energy unit tests.",
    ],
    tags: ["React", "Three.js", "Web Audio API", "ISO 9613-2", "Digital Twin", "JavaScript"],
    website: "/apps/hushgrid/",
    websiteLabel: "Interactive 3D Twin",
    github: "https://github.com/Mrun9/mini-datacenter-digital-twin",
    demo: "https://youtu.be/Z4_6y3WAGTc",
    featured: true,
  },
  {
    title: "FeedForward — AI Educational Discovery Platform",
    domain: "ai-systems",
    roles: ["SWE", "FDE", "AI"],
    timeframe: "2026 · Google DevFest Track Winner",
    summary:
      "Led a 4-person team to Track Winner honors at Google DevFest 2026, shipping a React Flow + FastAPI + Gemma 4 reading and quiz platform.",
    bullets: [
      "Led a 4-engineer team to Track Winner honors at Google DevFest 2026, coordinating frontend, backend, and AI API contracts from ideation to live demo.",
      "Built PyMuPDF PDF/arXiv ingestion, interactive React Flow concept maps, cited AI chat (Ollama / Gemma 4), flashcards, scored quizzes, and RSS publisher previews.",
      "Verified end-to-end reliability using Playwright map checks, pytest API tests, and strict TypeScript schema validation.",
    ],
    tags: ["React", "TypeScript", "FastAPI", "React Flow", "Gemma 4", "Ollama"],
    website: "/apps/feedforward/",
    websiteLabel: "Interactive App",
    github: "https://github.com/FeedForward-DevFest/feedforward",
    featured: true,
  },
  {
    title: "Medical Image Classification Using BiomedCLIP",
    domain: "perception-ml",
    roles: ["ML", "AI"],
    timeframe: "2026 · IC3 Hackathon",
    summary:
      "Fine-tuned BiomedCLIP with spatial LoRA/DoRA adapters on UF HiPerGator GPUs, reaching 99.4% validation and 93% unseen test accuracy across 8 organs.",
    bullets: [
      "Adapted BiomedCLIP to classify multi-view CT scans across 8 anatomical organs and 3 imaging views without expensive full-model fine-tuning.",
      "Implemented convolutional spatial adapters alongside layer-aware LoRA and DoRA weight updates with paired augmentation in PyTorch.",
      "Achieved 99.4% validation accuracy and 93% unseen test accuracy across 5-fold stratified cross-validation on UF HiPerGator GPUs in a 2-day sprint.",
    ],
    tags: ["PyTorch", "BiomedCLIP", "LoRA / DoRA", "Vision Transformers", "HiPerGator GPUs"],
  },
  {
    title: "Hurricane Ian Flood Assessment Agent",
    domain: "ai-systems",
    roles: ["AI", "FDE", "SWE"],
    timeframe: "2026",
    summary:
      "LangChain tool-calling agent (Mistral Small 3.1) over live NOAA 6-minute tide gauges and USGS flood marks in a 4-view Streamlit app.",
    bullets: [
      "Eliminated elevation datum mix-ups and LLM number fabrication in coastal surge reporting by wiring Mistral Small 3.1 (UF NaviGator) to deterministic NOAA/USGS tools.",
      "Added SHA-256 artifact caching, automated datum alignment, and an output guard rejecting unverified numbers in generated flood summaries.",
      "Flagged the 7.257 ft Fort Myers gauge (8725520) peak against 3 NOAA flood thresholds inside a 4-view Streamlit app (chat, KPIs, Lee County map, redacted logs).",
    ],
    tags: ["LangChain", "Mistral Small 3.1", "Streamlit", "NOAA / USGS APIs", "Python"],
    website: "/apps/hurricane-ian/",
    websiteLabel: "Interactive App",
    github: "https://github.com/Mrun9/hurricane-ian-flood-assessment-agent",
    demo: "https://youtube.com/shorts/UHaUihtzUL0",
  },
  {
    title: "Adversarial Jailbreak Detection System for LLMs",
    domain: "ai-systems",
    roles: ["AI", "ML", "SWE"],
    timeframe: "2026",
    summary:
      "Two-stage LLM guardrail pairing a FAISS semantic cache with fine-tuned DistilBERT to hit 89% detection accuracy and 30% lower latency.",
    bullets: [
      "Defended downstream LLMs against mutated prompt injections by pairing a sub-millisecond FAISS semantic vector cache with a fine-tuned DistilBERT classifier.",
      "Built an NLP prompt mutator for robustness evaluation and exposed calibrated balanced (0.51) and strict (0.85) operating modes in a Flask dashboard and browser extension.",
      "Reached 89% detection accuracy under adversarial prompt shifts while cutting screening latency by 30%, presented at the UF EED Research Symposium 2026.",
    ],
    tags: ["DistilBERT", "FAISS", "Adversarial ML", "Flask", "Browser Extension", "Python"],
    website: "/apps/jailbreak/",
    websiteLabel: "Interactive App",
    github: "https://github.com/Mrun9/Jailbreaking-Detection",
    demo: "https://youtu.be/2m1bjQLTjmw",
  },
  {
    title: "SurgiTwin — 3D Laparoscopic Surgical Dexterity Simulator",
    domain: "software-web",
    roles: ["SWE", "ML"],
    timeframe: "2026",
    summary:
      "Browser-based 3D peg-transfer surgical simulator built with React, TypeScript, Three.js, Rapier 3D rigid-body physics, and MediaPipe hand tracking.",
    bullets: [
      "Replaced costly physical peg-transfer trainers with a zero-install browser simulator built in React, TypeScript, Three.js / React Three Fiber, and Rapier 3D.",
      "Engineered 8-segment compound hollow ring colliders and integrated MediaPipe 21-landmark hand tracking with pinch hysteresis, palm-scale depth, and Mouse Demo fallback.",
      "Tracked real-time dexterity telemetry—completion time, path length, movement efficiency, drops, and grasp misses—at interactive local frame rates.",
    ],
    tags: ["React", "TypeScript", "Three.js", "Rapier 3D", "MediaPipe"],
    website: "/apps/surgitwin/",
    websiteLabel: "Interactive 3D Sim",
  },
  {
    title: "ClosetTwin — Gesture-Controlled Fashion Digital Twin",
    domain: "software-web",
    roles: ["SWE", "ML"],
    timeframe: "2026",
    summary:
      "Local-first webcam fashion mirror using MediaPipe Hand/Pose tracking, browser AR garment overlays, and IndexedDB wardrobe persistence.",
    bullets: [
      "Built a privacy-preserving virtual try-on mirror running fully in the browser via MediaPipe Hand and Pose Landmarkers in React and TypeScript.",
      "Implemented touchless pinch-click navigation, shoulder/torso-aligned AR garment overlays with per-item calibration, and persistent IndexedDB wardrobe storage.",
      "Added explainable local outfit recommendations and worn-history tracking, verified with Vitest and synthetic mirror-geometry tests.",
    ],
    tags: ["React", "TypeScript", "MediaPipe", "IndexedDB", "Computer Vision"],
    website: "/apps/closettwin/",
    websiteLabel: "Interactive App",
  },
  {
    title: "GeoAI-Act 2.0 — Multi-Agent Mobility Copilot",
    domain: "ai-systems",
    roles: ["AI", "SWE"],
    timeframe: "2026",
    summary:
      "Closed-loop mobility copilot with a dual-timescale cognitive loop, OpenStreetMap ray-casting, and a <2 KB private user habit graph.",
    bullets: [
      "Distinguished brief traffic-light stops from genuine errands in real time using a causal sliding-window stay detector and OpenStreetMap 2D parcel ray-casting.",
      "Coordinated a fast-loop traffic-jam retraction critic with a slow-loop nightly reflection agent in zero-dependency Python.",
      "Minimized user prompts to ambiguous multi-tenant plazas while persisting personal commute routines in a <2 KB JSON habit graph.",
    ],
    tags: ["Python", "Multi-Agent Systems", "GeoAI", "OpenStreetMap", "Spatial AI"],
  },
  {
    title: "AutoGen Research Paper Scout & Reviewer",
    domain: "ai-systems",
    roles: ["AI", "SWE"],
    timeframe: "2026",
    summary:
      "Microsoft AutoGen 3-agent team querying live arXiv APIs to filter papers, critique methods, and eliminate single-LLM citation hallucinations.",
    bullets: [
      "Eliminated fabricated citations in automated literature reviews by coordinating ResearchCoordinator, PaperScout, and LiteratureReviewer agents in Microsoft AutoGen.",
      "Connected PaperScout to the live public arXiv XML API with support for OpenAI, Gemini, local Ollama, and an offline simulation mode.",
      "Generated structured Markdown comparison tables detailing methodology pros/cons alongside verified abstracts and direct arXiv PDF links.",
    ],
    tags: ["Python", "Microsoft AutoGen", "arXiv API", "Multi-Agent Systems", "Ollama / Gemini"],
  },
  {
    title: "Currency Exchange Rate Prediction via Sentiment Analysis",
    domain: "perception-ml",
    roles: ["ML"],
    summary:
      "Combined 10+ years of historical FX data with 2,000+ NLP-scored tweets to predict USD-INR rates at 90% test accuracy (Mined Hackathon Winner).",
    bullets: [
      "Captured market-sentiment swings alongside macroeconomic history by pairing 10+ years of FX data with 2,000+ NLTK-scored tweets.",
      "Trained Decision Tree Regressors inside a Streamlit forecasting app, reaching 90% testing accuracy and winning 1st place at Mined Hackathon 2023.",
      "Extended the forecasting pipeline with deep LSTM architectures published at Springer ICICT 2024.",
    ],
    tags: ["Scikit-learn", "NLTK", "Sentiment Analysis", "Streamlit"],
    github: "https://github.com/Mrun9/Speech_Alchemy",
  },
  {
    title: "CruxCapture — Multimodal Summarization Android App",
    domain: "ai-systems",
    roles: ["SWE", "AI"],
    timeframe: "Jan 2024 - Apr 2024",
    summary:
      "Android app summarizing text, audio, and video in under 10 seconds with Firebase authentication, cloud sync, and PDF export.",
    bullets: [
      "Consolidated lecture, voice-note, and video condensation into a single Java Android Studio app integrating external multimodal AI APIs.",
      "Added Firebase Authentication, cloud persistence, and one-tap PDF export with email and messaging sharing, delivering summaries in under 10 seconds.",
    ],
    tags: ["Java", "Android Studio", "Firebase", "REST APIs", "AI APIs"],
    github: "https://github.com/sayli2003/Summerizer",
  },
  {
    title: "Quiz Application — Full-Stack Secure Assessment Platform",
    domain: "software-web",
    roles: ["SWE"],
    timeframe: "Jan 2025 - Apr 2025",
    summary:
      "Role-based Flask and SQL assessment app with performance analytics, hardened against SQL injection and XSS vulnerabilities.",
    bullets: [
      "Built a role-based assessment portal using Flask, SQL, and JavaScript to isolate instructor administration from timed student quizzes and score analytics.",
      "Conducted security testing across form inputs and query handlers, patching SQL injection and XSS vectors across user-facing routes.",
    ],
    tags: ["Python", "Flask", "SQL", "JavaScript", "App Security"],
    github: "https://github.com/aaditeeiche/quiz-master-isl",
  },
  {
    title: "Sign Language Detection using KNN",
    domain: "perception-ml",
    roles: ["ML"],
    summary:
      "Real-time alphabet sign language classifier built with OpenCV hand-feature extraction and K-Nearest Neighbors at 96% accuracy.",
    bullets: [
      "Translated live webcam hand gestures into readable alphabet text using an OpenCV feature-extraction pipeline and KNN classifier in Python.",
      "Achieved 96% average classification accuracy across alphabet signs during real-time evaluation.",
    ],
    tags: ["Machine Learning", "Computer Vision", "KNN", "Python", "OpenCV"],
    github: "https://github.com/Aditi-Wagh/signrecognition.git",
  },
  {
    title: "Pawsitivity — Rescue Center Path Finder",
    domain: "perception-ml",
    roles: ["SWE"],
    summary:
      "Emergency animal-rescue routing utility modeling city waypoints as a weighted graph in Java with Dijkstra's shortest-path algorithm.",
    bullets: [
      "Modeled city waypoints and animal shelters as a weighted graph in Java and implemented Dijkstra's shortest-path algorithm to locate nearest rescue centers.",
    ],
    tags: ["Data Structures", "Algorithms", "Dijkstra", "Java"],
    github: "https://github.com/Mrun9/Pawsitivity.git",
  },
  {
    title: "Stock Prediction using CrewAI",
    domain: "ai-systems",
    roles: ["AI"],
    summary:
      "CrewAI multi-agent workflow coordinating researcher, financial analyst, and report-writer agents to compile structured investment briefs.",
    bullets: [
      "Automated multi-source equity research by assigning distinct researcher, financial analyst, and report-writer roles in CrewAI powered by OpenAI.",
      "Synthesized market news, financial metrics, and risk factors into structured company investment briefs.",
    ],
    tags: ["Python", "CrewAI", "OpenAI", "Multi-Agent Systems", "Financial Analysis"],
    github: "https://github.com/Mrun9/Stock_Prediction-using-CrewAI",
  },
  {
    title: "Outings — Trip Planning Website",
    domain: "software-web",
    roles: ["SWE"],
    summary:
      "Responsive trip-planning and destination discovery web application built with HTML, CSS, Bootstrap, and JavaScript.",
    bullets: [
      "Designed and shipped a multi-page trip-discovery and itinerary interface using HTML, CSS, Bootstrap, and JavaScript.",
    ],
    tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    github: "https://github.com/Mrun9/Outings",
    demo: "https://youtu.be/QwQYDMSwCes",
  },
  {
    title: "Modern Elegance — Event Planning Website",
    domain: "software-web",
    roles: ["SWE"],
    summary:
      "Client-facing event planning website showcasing service packages, brand aesthetics, and interactive browsing.",
    bullets: [
      "Built a responsive service showcase and package-browsing site using custom HTML, CSS, and JavaScript layouts.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Web Design"],
    github: "https://github.com/Mrun9/Modern-Elegance-Website.git",
  },
];

export const hackathons = [
  {
    title: "Google DevFest 2026 Hackathon",
    achievement: "Track Winner · Team Lead",
    timeframe: "2026",
    details: [
      "Led a 4-person engineering team to Track Winner honors by shipping FeedForward, an AI study platform turning dense PDFs and arXiv papers into interactive knowledge maps.",
      "Architected the React, TypeScript, FastAPI, PyMuPDF, React Flow, and Gemma 4 / Ollama stack with cited AI chat, flashcards, scored quizzes, and schema-checked API contracts.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/FeedForward-DevFest/feedforward" },
    ],
  },
  {
    title: "IC3 Hackathon 2026",
    achievement: "Participant",
    timeframe: "2026 · 2-day sprint",
    details: [
      "Adapted BiomedCLIP to classify CT scans across 8 organs and 3 views under a 2-day compute budget using spatial and layer-aware LoRA/DoRA adapters.",
      "Validated via 5-fold stratified cross-validation on UF HiPerGator GPUs, achieving 99.4% validation and 93% unseen test accuracy.",
    ],
  },
  {
    title: "GatorHack 2026",
    achievement: "Participant",
    timeframe: "2026",
    details: [
      "Built Wings, a mobile conversational recovery assistant for speech anxiety using Expo, React Native, TypeScript, FastAPI, Google STT, Vertex AI Gemini/Gemma, and Firestore.",
      "Implemented rolling 4-second audio chunking and session recovery to deliver low-friction conversational prompts in real time.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/honeyreddydaram/Wings" },
    ],
  },
  {
    title: "DataFest 2026",
    achievement: "Finalist",
    timeframe: "2026",
    details: [
      "Analyzed multi-table clinical healthcare records in JMP to isolate risk drivers and statistical patterns.",
      "Selected as Finalist for translating messy healthcare tables into clear, actionable takeaways and an executive narrative.",
    ],
  },
  {
    title: "All India Women Hackathon 2024",
    achievement: "Finalist",
    timeframe: "2024",
    details: [
      "Designed a haptic-touch Braille learning application for visually impaired children, reaching the finals with tactile, accessible interaction flows.",
    ],
  },
  {
    title: "Smart India Hackathon 2023",
    achievement: "Winner · Top 5 Nationwide",
    timeframe: "2023 · 36-hour offline sprint",
    details: [
      "Engineered an automated crawling and discovery strategy to enumerate non-indexed dark-web URLs within a strict 36-hour offline sprint, placing in the top 5 nationwide to win.",
    ],
  },
  {
    title: "Mined Hackathon 2023",
    achievement: "Winner",
    timeframe: "2023",
    details: [
      "Built a USD-to-INR forecasting system combining 10+ years of historical rates with NLTK sentiment over 2,000+ tweets, winning 1st place at 90% test accuracy and leading to a Springer ICICT 2024 paper.",
    ],
  },
  {
    title: "Aavishkar 2022",
    achievement: "Winner · Zonal & Collegiate Level",
    timeframe: "2022 · University research competition",
    details: [
      "Built a smart IoT energy monitor with PIR occupancy sensors, relay switches, and an Android control app, winning both Zonal and Collegiate levels for automated power reduction.",
    ],
  },
];

export const achievements = [
  {
    year: "Nov 2026 - Present",
    description:
      "Selected as M.S. in Artificial Intelligence Systems (MS AIS) Social Media Ambassador at the University of Florida.",
  },
  {
    year: "2026",
    description:
      "Won Track Winner honors as Team Lead of a 4-engineer team at Google DevFest 2026 with FeedForward.",
  },
  {
    year: "2026",
    description:
      "Built a spatial LoRA/DoRA BiomedCLIP classifier achieving 99.4% validation and 93% unseen test accuracy across 8 CT organs at IC3 Hackathon 2026.",
  },
  {
    year: "2026",
    description:
      "Built Co-Wingman (Wings), a mobile conversational recovery assistant with Expo, FastAPI, Google STT, and Vertex AI Gemini/Gemma at GatorHack 2026.",
  },
  {
    year: "2026",
    description:
      "Selected as a Finalist at DataFest 2026 for translating complex healthcare datasets into clear analytical findings.",
  },
  {
    year: "2024 - 2026",
    description:
      "Published five AI/ML research papers across Springer, SciTePress, and arXiv, including four first-author publications.",
  },
  {
    year: "2024 - 2026",
    description:
      "Presented research at three academic symposia hosted by the University of Notre Dame and the University of Florida.",
  },
  {
    year: "2025",
    description:
      "Graduated with a B.Tech in Computer Engineering and Honors in Data Science & ML (8.7/10 GPA); nominated for Best Outgoing Student.",
  },
  {
    year: "2024",
    description:
      "Selected for the fully funded International Summer Undergraduate Research Experience (iSURE) at the University of Notre Dame.",
  },
  {
    year: "2024",
    description:
      "Selected as a Finalist in the All India Women Hackathon for designing a haptic Braille-learning app for children.",
  },
  {
    year: "2023",
    description:
      "Won Smart India Hackathon (top 5 nationwide) with a dark-web URL enumeration system built in a 36-hour sprint.",
  },
  {
    year: "2023",
    description:
      "Won the Mined Hackathon with a USD-INR forecasting system combining historical exchange-rate data and NLP sentiment analysis.",
  },
  {
    year: "2022",
    description:
      "Won Aavishkar at both Zonal and Collegiate levels with an IoT system for monitoring and reducing electricity consumption.",
  },
  {
    year: "2021",
    description:
      "Named Best Outgoing Student upon completing high school.",
  },
];

export const leadership = [
  {
    timeframe: "Nov 2026 - Present",
    title: "MS AIS Social Media Ambassador",
    organization: "University of Florida · M.S. Artificial Intelligence Systems",
    description:
      "Represent UF's M.S. in Artificial Intelligence Systems program through student project spotlights, storytelling, and prospective-student outreach.",
  },
  {
    timeframe: "2 years",
    title: "Administrative Head",
    organization: "Satellite Club · Cummins College of Engineering",
    description:
      "Managed club operations and coordinated student-led engineering activities and workshops over two years.",
  },
  {
    timeframe: "B.Tech",
    title: "Student Committee Member",
    organization: "Curriculum and Syllabus Review Committee",
    description:
      "Represented student feedback during Computer Engineering curriculum and syllabus updates.",
  },
  {
    timeframe: "3 years",
    title: "Organizing Committee Member",
    organization: "Annual Inter-Collegiate Sports Event",
    description:
      "Coordinated logistics and scheduling for the college's annual inter-collegiate sports tournament for three consecutive years.",
  },
  {
    timeframe: "75+ participants",
    title: "Hackathon Organizer",
    organization: "Front-End Development Hackathon",
    description:
      "Organized and ran a front-end engineering hackathon with 75+ student participants.",
  },
];

export const posters = [
  {
    title: "Solving Captchas via Computer Vision Techniques in Multimodal LLMs",
    symposium: "Summer Undergraduate Research Symposium",
    date: "July 2024",
    location: "University of Notre Dame",
    description:
      "Presented my Notre Dame iSURE research on solving visual puzzle CAPTCHAs using OpenCV preprocessing inside a multimodal LLM web agent workflow (93.3% accuracy across 200+ environments).",
    images: [
      {
        src: "/posters/captcha_research_poster.jpg",
        alt: "Research poster explaining CAPTCHA solving with computer vision and multimodal language models",
        caption: "Research poster: CAPTCHA solving with computer vision and multimodal LLMs",
      },
      {
        src: "/posters/isure_symposium.jpeg",
        alt: "Mrunal Vibhute presenting her CAPTCHA research poster at the University of Notre Dame",
        caption: "Presenting at the Notre Dame Summer Undergraduate Research Symposium · July 2024",
      },
      {
        src: "/posters/isure_symposium_certificate.jpeg",
        alt: "Certificate of achievement awarded to Mrunal Vibhute by the University of Notre Dame",
        caption: "Certificate of Achievement · International Summer Undergraduate Research Experience",
      },
    ],
  },
  {
    title: "Co-Wingman: Real-Time Speech Anxiety Detection",
    symposium: "AI Systems Course Symposium",
    date: "December 2025",
    location: "University of Florida",
    description:
      "Presented Co-Wingman's real-time speech anxiety detection architecture (96% recall, 1.2–1.5s latency) connecting MFCC audio modeling, SHAP attribution, and edge deployment.",
    images: [
      {
        src: "/posters/Co-wingman-poster.jpeg",
        alt: "Co-Wingman real-time speech anxiety detection research poster",
        caption: "Co-Wingman system poster · AI Systems Course Symposium",
      },
      {
        src: "/posters/AIS_symposium.jpeg",
        alt: "Students and faculty gathered at the University of Florida AI Systems Course Symposium",
        caption: "AI Systems Course Symposium cohort · University of Florida, December 2025",
      },
    ],
  },
  {
    title: "Adversarial Jailbreak Prompt Detection for LLMs",
    symposium: "EED Research Symposium",
    date: "April 2026",
    location: "University of Florida",
    description:
      "Presented our two-stage defense combining a FAISS semantic cache and fine-tuned DistilBERT classifier (89% accuracy, 30% lower latency) to block jailbreak attempts in live browser traffic.",
    images: [
      {
        src: "/posters/Jailbreak_poster.png",
        alt: "Adversarial jailbreak prompt detection for large language models research poster",
        caption: "Research poster: two-stage adversarial jailbreak prompt detection for LLMs",
      },
      {
        src: "/posters/eed_symposium.jpeg",
        alt: "Mrunal Vibhute standing beside her adversarial jailbreak prompt detection poster",
        caption: "Presenting the jailbreak detection project at the EED Research Symposium · April 2026",
      },
    ],
  },
];

export const publications = [
  {
    year: "2026",
    title: "PEMAND: Persona-Enriched Multi-Agent Negotiation for Household Decision-Making",
    authors: [
      "Yuran Sun",
      "Mustafa Sameen",
      "Yaotian Zhang",
      "Rongguan Gu",
      "Mrunal Vibhute",
      "Chia-yu Wu",
      "Yuanyuan Lei",
      "Xilei Zhao",
    ],
    venue: "arXiv preprint",
    description:
      "Introduces a multi-agent framework modeling household personas and structured negotiation, outperforming state-of-the-art benchmarks on travel behavior and residential mobility datasets.",
    read: "https://arxiv.org/html/2604.10475v2",
  },
  {
    year: "2026",
    title: "Evaluating Multimodal LLMs on CAPTCHAs with LLM Puzzler",
    authors: ["Mrunal Vibhute", "Kristina Radivojevic", "Paul Brenner"],
    venue: "Agents and Artificial Intelligence (ICAART 2025) - Springer LNAI 16516",
    description:
      "Evaluates OpenAI and Anthropic multimodal models on visual puzzle CAPTCHAs, providing a reproducible framework to measure visual reasoning accuracy and response time.",
    read: "https://link.springer.com/chapter/10.1007/978-3-032-25029-2_9",
  },
  {
    year: "2025",
    title: "Multimodal Web Agents for Automated (Dark) Web Navigation",
    authors: ["Mrunal Vibhute", "Neol Gutierrez", "Kristina Radivojevic", "Paul R. Brenner"],
    venue: "ICAART 2025 - Lecture Notes in Artificial Intelligence (LNAI)",
    description:
      "Proposes an autonomous browsing agent using visual and text cues to navigate surface and hidden websites for complex data collection.",
    read: "https://www.scitepress.org/Papers/2025/131716/131716.pdf",
  },
  {
    year: "2025",
    title: "Interpretable Fake News Detection Using Neural Networks and LIME",
    authors: ["Mrunal Vibhute", "Anjali Naik"],
    venue: "ISD4SD 2025 - Springer",
    description:
      "Builds a transparent misinformation classifier that highlights readable evidence inside articles to explain why a claim is flagged.",
    read: "https://www.researchgate.net/publication/397062758_Interpretable_Fake_News_Detection_Using_Neural_Networks_and_LIME",
  },
  {
    year: "2024",
    title: "USD-INR Exchange Rate Prediction Using LSTM",
    authors: ["Mrunal Vibhute", "Shreya Mote", "Varsha Pimprale"],
    venue: "ICICT 2024 - Springer",
    description:
      "Analyzes macroeconomic indicators and historical FX rates with LSTM networks to forecast currency movements.",
    read: "https://www.researchgate.net/profile/Mrunal-Vibhute/publication/382630572_USD_to_INR_Exchange_Rate_Prediction_A_Deep_Learning_Approach_for_Forecasting_Currency_Exchange_Rates_Using_Different_Techniques_of_LSTM/links/66b981018f7e1236bc50821f/USD-to-INR-Exchange-Rate-Prediction-A-Deep-Learning-Approach-for-Forecasting-Currency-Exchange-Rates-Using-Different-Techniques-of-LSTM.pdf",
  },
];
