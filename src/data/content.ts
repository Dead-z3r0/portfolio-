export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Systems & Concurrency' | 'Client-Side AI' | 'Full-Stack Platform';
  description: string;
  longDescription: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  problem: string;
  approach: string;
  architecture: string[];
  impact: string[];
  liveUrl: string;
  sourceUrl: string;
  hasInteractiveDemo: boolean;
  demoType?: 'ncd-cas' | 'zero-trust-sanitizer';
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  category: 'Engineering' | 'AI' | 'Education & Mentoring';
  bullets: string[];
  skills: string[];
}

export interface HonorItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  link?: string;
  highlight?: boolean;
}

export interface SkillNode {
  name: string;
  category: string;
  level: number; // 1-100
  relatedProjectIds: string[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Abhishek Pandey",
    handle: "SilverCrow",
    roleEyebrow: "SDE · QUANT DEV · COMPETITIVE PROGRAMMER",
    headline: "I build fast systems and think in algorithms.",
    subline: "B.Tech CSE @ IIIT Vadodara. Full-stack engineer, AI systems builder, Codeforces Expert, Knight on LeetCode.",
    status: "Quant Dev & AI Intern @ QuantCore",
    email: "ap7458725@gmail.com",
    phone: "+91 92658 66132",
    location: "Vadodara / Bhopal, India",
    timezone: "Asia/Kolkata",
    // Marked TODO placeholders for easy user replacement:
    resumeUrl: "/Abhishek_Pandey_Resume.pdf", // TODO: place your PDF in public/Abhishek_Pandey_Resume.pdf
    avatarUrl: "/abhishek-portrait.jpg", // TODO: place your photo in public/abhishek-portrait.jpg
    typewriterLines: [
      "concurrency · order books · atomic locks",
      "LLM evaluation · on-device WebGPU · client-side AI",
      "DSA · competitive programming · sub-millisecond audit",
      "full-stack · zero-trust privacy · high-throughput systems"
    ],
    bio: [
      "I am a Computer Science undergraduate at Indian Institute of Information Technology, Vadodara (CGPA 7.85/10), operating at the intersection of high-concurrency systems, client-side AI, and algorithmic problem solving.",
      "Under the handle SilverCrow, I compete globally—ranking in the top 2.8% on Codeforces (Expert), achieving Knight status on LeetCode, and authoring contest problems for platforms like Eolymp. I don't just solve problems theoretically; I build production systems that withstand aggressive concurrency, race conditions, and heavy throughput without falling apart.",
      "From engineering atomic Compare-And-Swap allocation engines for retail bonds to deploying zero-trust PII sanitizers running BERT completely inside browser WebGPU threads, I design software with correctness, privacy, and raw speed as first-class constraints."
    ]
  },

  socials: {
    linkedin: "https://www.linkedin.com/in/abhishek-pandey-659104315/",
    github: "https://github.com/Dead-z3r0",
    codeforces: "https://codeforces.com/profile/SilverCrow429",
    leetcode: "https://leetcode.com/u/SilverCrow431/",
    codechef: "https://www.codechef.com/users/silvercrow430",
    eolymp: "https://eolymp.com/en/users/Silvercrow_433",
    metaHackerCupCert: "https://drive.google.com/file/d/1fwLa74y6LopTzTJCFVWPabPFSdgu1J2a/view?usp=sharing",
    eolympContest: "https://eolymp.com/contests/br27"
  },

  stats: [
    { value: 870, label: "Global Rank in CF Round 1020", suffix: "", subtext: "Top 2.8% out of 30,417" },
    { value: 7, label: "All India Rank CODEWARS '26", prefix: "AIR ", subtext: "Organised by IIT Jodhpur" },
    { value: 250, label: "Contest Participants", suffix: "+", subtext: "Eolymp Blitz Round 27 Author" },
    { value: 50, label: "Engineers Mentored", suffix: "+", subtext: "Active platform students" },
    { value: 10000, label: "Simulated Concurrent CAS Req", suffix: "+", subtext: "Zero over-allocation error" }
  ],

  education: [
    {
      institution: "Indian Institute of Information Technology, Vadodara",
      degree: "B.Tech in Computer Science and Engineering",
      period: "2024 – 2028",
      grade: "CGPA: 7.85 / 10.0",
      details: "Core focus on Distributed Systems, Advanced Algorithms, Concurrency Control, and Machine Learning."
    },
    {
      institution: "Delhi Public School, Bhopal",
      degree: "Senior Secondary (12th Boards) & Secondary (10th Boards)",
      period: "2020 – 2024",
      grade: "12th: 95.0% | 10th: 98.2%",
      details: "Ranked among top school performers in Mathematics and Computer Science."
    }
  ],

  projects: [
    {
      id: "ncd-engine",
      title: "High-Concurrency NCD Allocation Engine",
      subtitle: "Atomic CAS Inventory & Fair Retail Distribution with Nanosecond Rate Limiting",
      category: "Systems & Concurrency",
      description: "Engineered an atomic Compare-And-Swap (CAS) inventory engine with SQLite WAL and distributed locking, eliminating race conditions with zero over-allocation error across 10,000 concurrent investor requests.",
      longDescription: "High-concurrency NCD (Non-Convertible Debentures) IPO bond allocation engine engineered with atomic CAS inventory control, dynamic token bucket rate limiting, SEBI-aligned fair retail queueing, and sub-millisecond cryptographic audit verification.",
      stack: ["Node.js", "Express", "SQLite WAL", "React", "WebSockets", "Distributed Locking", "SHA-256 Ledger"],
      metrics: [
        { label: "Concurrent Requests", value: "10,000+" },
        { label: "Over-Allocation Error", value: "0.00%" },
        { label: "Arrival Normalization", value: "25ms Window" },
        { label: "Audit Ledger", value: "SHA-256 Chain" }
      ],
      problem: "During oversubscribed debt issuances (NCDs), institutional HNIs with ultra-low latency co-located connections front-run retail investors on jittery mobile networks. Traditional relational transactions lock entire tables, inducing severe bottlenecks or catastrophic double-allocation race conditions under 10k+ burst spikes.",
      approach: "Engineered an optimistic atomic Compare-And-Swap (CAS) state machine leveraging SQLite Write-Ahead Logging (WAL) for lock-free parallel reads and zero-penalty sequential writes. Neutralized network jitter via a 25ms arrival normalization window, pairing it with token bucket throttling and an immutable tamper-evident SHA-256 cryptographic audit chain.",
      architecture: [
        "Distributed In-Memory Lock Manager paired with Atomic Compare-And-Swap (CAS) updates",
        "SQLite Write-Ahead Logging (WAL) ensuring non-blocking reads while persisting transactional commits",
        "25ms Arrival Normalization Time-Bucket to defeat HNI network-hop front running",
        "Token Bucket rate limiting calibrated to nanosecond resolution to mitigate DDOS bursts",
        "Cryptographic Merkle/Hash ledger linking every allocation state to preceding SHA-256 digest"
      ],
      impact: [
        "100% atomic consistency across 10,000 simulated parallel requests with zero inventory drift",
        "Equalized retail allotment probability by dampening mobile packet delay variation (PDV)",
        "Instant audit verification time (<0.1ms per transaction block hash validation)"
      ],
      liveUrl: "https://ncd-simulation.vercel.app/",
      sourceUrl: "https://github.com/Dead-z3r0/NCD-Simulation",
      hasInteractiveDemo: true,
      demoType: "ncd-cas",
      featured: true
    },
    {
      id: "zero-trust-ai",
      title: "Zero-Trust AI Data Sanitizer",
      subtitle: "100% Client-Side On-Device PII Redaction Powered by WebGPU and Web Workers",
      category: "Client-Side AI",
      description: "Client-side DLP engine using a Hugging Face BERT model for 100% offline PII redaction with zero server transit, sustaining 60FPS UI responsiveness via WebGPU and background Web Workers.",
      longDescription: "A 100% local, browser-based AI tool that securely redacts sensitive data (PII) with zero cloud transit. Powered by WebGPU and background Web Workers, it delivers lightning fast inference while keeping the UI perfectly responsive.",
      stack: ["React", "TypeScript", "WebGPU", "Web Workers", "Hugging Face Transformers.js", "BERT", "Canvas API"],
      metrics: [
        { label: "Data Sent to Server", value: "0 Bytes" },
        { label: "UI Thread Framerate", value: "60 FPS Locked" },
        { label: "Inference Environment", value: "Local WebGPU" },
        { label: "Sub-Word Fragment Match", value: "Spatial Engine" }
      ],
      problem: "Sending proprietary enterprise transcripts, medical records, or confidential financial documents to centralized cloud NLP APIs creates acute compliance violations (GDPR/HIPAA) and exposes organizations to data leaks.",
      approach: "Built a zero-trust architecture running Hugging Face BERT NER models completely within the user's browser client via WebGPU hardware acceleration. Offloaded heavy tensor manipulation and matrix operations to dedicated background Web Workers, eliminating UI thread jank.",
      architecture: [
        "In-browser ONNX / Transformers runtime with WebGPU compute shaders",
        "Dual Web Worker pipeline separating tokenizer parsing and model inference from the DOM",
        "Spatial coordinate redaction engine mapping bounding tokens to sub-word character fragments",
        "Zero network transit guarantee verified by CSP and offline Service Worker enforcement"
      ],
      impact: [
        "Guaranteed 100% privacy: completely operable in airplane mode with zero external telemetry",
        "Sub-second document sanitation without incurring recurring cloud inference API costs",
        "Bypassed tokenizer splitting biases in compound emails, alphanumeric IDs, and phone formats"
      ],
      liveUrl: "https://zero-trust-sanitizer.vercel.app/",
      sourceUrl: "https://github.com/Dead-z3r0/zero-trust-sanitizer",
      hasInteractiveDemo: true,
      demoType: "zero-trust-sanitizer",
      featured: true
    },
    {
      id: "coding-gurukul",
      title: "Coding Gurukul Platform",
      subtitle: "Full-Stack EdTech Architecture with Real-Time Problem Synchronization",
      category: "Full-Stack Platform",
      description: "Engineered official full-stack platform for 50+ students, managing end-to-end SDLC with 100% production uptime and sub-200ms latency problem synchronization via MongoDB Atlas.",
      longDescription: "Architected official full-stack education platform serving 50+ active students; designed responsive React frontend, modular Express REST backend, Zustand state management, and robust JWT authorization pipeline.",
      stack: ["React", "Node.js", "Express", "MongoDB Atlas", "Zustand", "JWT Auth", "Render"],
      metrics: [
        { label: "Active Students", value: "50+" },
        { label: "API Query Latency", value: "<200ms" },
        { label: "Production Uptime", value: "100%" },
        { label: "Downtime Reduction", value: "40%" }
      ],
      problem: "Mentoring cohorts lacked a unified interface for tracking competitive programming assignments, curated problem sets, and real-time submission progress across diverse coding platforms.",
      approach: "Architected a scalable full-stack web application with optimized MongoDB Atlas indexation for instant search, modular Zustand client stores, and resilient CORS and session handling on Render cloud.",
      architecture: [
        "Layered Express.js service architecture with strict controller-service-repository pattern",
        "Compound indexed MongoDB collections for sub-200ms query times on problem archives",
        "Client-side atomic cache hydration using Zustand with selective rerendering",
        "Encrypted JWT authorization with rolling refresh tokens and RBAC middleware"
      ],
      impact: [
        "Accelerated student assignment turnarounds by 3x through unified contest dashboards",
        "Cut infrastructure latency and streamlined cross-origin credential security, reducing downtime by 40%"
      ],
      liveUrl: "https://github.com/Dead-z3r0",
      sourceUrl: "https://github.com/Dead-z3r0",
      hasInteractiveDemo: false,
      featured: true
    }
  ] as Project[],

  experience: [
    {
      id: "quantcore",
      role: "Quant Dev & AI Intern",
      company: "QuantCore",
      period: "October 2026 – Present",
      category: "AI",
      bullets: [
        "Prototyping industry-focused quantitative and AI models, driving data analysis for custom financial product workflows.",
        "Conducting deep technical research and designing scalable AI-driven architectures to support end-to-end product delivery.",
        "Implementing statistical signal analysis and data pipelines optimizing model inference and feature engineering."
      ],
      skills: ["Quant Modeling", "AI Architecture", "Data Pipelines", "Statistical Analysis", "Python"]
    },
    {
      id: "coding-gurukul-exp",
      role: "SDE + DSA Mentor",
      company: "Coding Gurukul",
      period: "June 2026 – August 2026",
      category: "Engineering",
      bullets: [
        "Engineered the official full-stack platform; architected backend microservices and an interactive, responsive frontend for 50+ students.",
        "Conducted intensive DSA training sessions and mentored students in competitive programming strategies and interview preparation.",
        "Created systematic problem-solving frameworks covering graph theory, dynamic programming, and greedy heuristics."
      ],
      skills: ["React", "Node.js", "Express", "Zustand", "DSA Coaching", "System Architecture"]
    },
    {
      id: "newton-school",
      role: "Technical Interviewer Intern",
      company: "Newton School",
      period: "May 2026 – June 2026",
      category: "Education & Mentoring",
      bullets: [
        "Conducted rigorous technical interviews evaluating candidates' proficiency in Data Structures, Algorithms, and core CS fundamentals.",
        "Evaluated code efficiency, space-time complexities, edge-case mitigation, and problem-solving clarity.",
        "Authored structured evaluation rubrics and granular candidate feedback reports."
      ],
      skills: ["Technical Assessment", "DSA", "Code Review", "Complexity Analysis"]
    },
    {
      id: "airdawg-labs",
      role: "AI Systems Evaluation Intern",
      company: "AirDawg Labs",
      period: "April 2026 – May 2026",
      category: "AI",
      bullets: [
        "Evaluated LLM outputs via complex prompt engineering to ensure high-fidelity, structured enterprise responses.",
        "Designed evaluation benchmark datasets for hallucination detection, contextual grounding, and syntactic adherence.",
        "Analyzed failure modes in chain-of-thought prompting and fine-tuned few-shot guardrails."
      ],
      skills: ["LLM Evaluation", "Prompt Engineering", "Benchmark Datasets", "RAG Evaluation", "Generative AI"]
    },
    {
      id: "cipherschools",
      role: "Problem Setter Intern",
      company: "CipherSchools",
      period: "March 2026 – May 2026",
      category: "Engineering",
      bullets: [
        "Drafted original DSA problems, robust test suites, and multi-language editorial solutions for platform contests.",
        "Engineered edge-case test generators to eliminate non-optimal O(N²) solutions and enforce tight time limits.",
        "Authored formal mathematical proofs of correctness and optimal editorial approaches."
      ],
      skills: ["Problem Setting", "Test Suite Generation", "C++", "Competitive Programming", "Algorithm Design"]
    }
  ] as ExperienceItem[],

  arena: {
    platforms: [
      {
        platform: "Codeforces",
        handle: "SilverCrow429",
        rank: "Expert",
        color: "#3B82F6", // Expert Blue
        rating: "1600+",
        percentile: "Top 2.8%",
        badgeUrl: "https://codeforces.com/profile/SilverCrow429",
        metric: "Global Rank 870 / 30,417 (Round 1020)",
        bgGlow: "rgba(59, 130, 246, 0.15)"
      },
      {
        platform: "LeetCode",
        handle: "SilverCrow431",
        rank: "Knight",
        color: "#F59E0B", // LeetCode Knight Orange
        rating: "Top Tier",
        percentile: "Top 5%",
        badgeUrl: "https://leetcode.com/u/SilverCrow431/",
        metric: "Knight Tier Achievement",
        bgGlow: "rgba(245, 158, 11, 0.15)"
      },
      {
        platform: "CodeChef",
        handle: "silvercrow430",
        rank: "4 Star ★★★★",
        color: "#9333EA", // Purple
        rating: "4 Star",
        percentile: "High Division",
        badgeUrl: "https://www.codechef.com/users/silvercrow430",
        metric: "Consistently rated 4-Star division",
        bgGlow: "rgba(147, 51, 234, 0.15)"
      },
      {
        platform: "Eolymp",
        handle: "Silvercrow_433",
        rank: "Expert & Author",
        color: "#10B981", // Emerald
        rating: "Expert",
        percentile: "Contest Author",
        badgeUrl: "https://eolymp.com/en/users/Silvercrow_433",
        metric: "Problem Author: Blitz Round 27 (250+ coders)",
        bgGlow: "rgba(16, 185, 129, 0.15)"
      }
    ],
    honors: [
      {
        id: "cf-1020",
        title: "Codeforces Round 1020 (Div. 2)",
        badge: "Top 2.8% Global",
        description: "Achieved Global Rank 870 out of 30,417 international participants.",
        link: "https://codeforces.com/profile/SilverCrow429",
        highlight: true
      },
      {
        id: "codewars",
        title: "CODEWARS 2026 — IIT Jodhpur",
        badge: "AIR 7 (All India Rank)",
        description: "Ranked 7th nationally in Round 1 of the collegiate algorithmic challenge organized by IIT Jodhpur.",
        highlight: true
      },
      {
        id: "eolymp-br27",
        title: "Eolymp Blitz Round 27 Contest Author",
        badge: "Contest Author",
        description: "Authored original competitive algorithmic problem with full test generator and multi-language solutions for 250+ global competitors.",
        link: "https://eolymp.com/contests/br27"
      },
      {
        id: "hackiiitv",
        title: "HackIIITV '25 Winner",
        badge: "1st Place",
        description: "Champion of the flagship IIIT Vadodara technical hackathon building resilient real-time architecture.",
        highlight: true
      },
      {
        id: "meta-hackercup",
        title: "Meta Hacker Cup 2025 (Round 2)",
        badge: "Global Rank 3,179",
        description: "Advanced into Round 2 of Meta's premier annual global programming competition.",
        link: "https://drive.google.com/file/d/1fwLa74y6LopTzTJCFVWPabPFSdgu1J2a/view?usp=sharing"
      }
    ] as HonorItem[],
    mockRatingGraph: [
      { round: "R1", rating: 1240 },
      { round: "R2", rating: 1360 },
      { round: "R3", rating: 1410 },
      { round: "R4", rating: 1485 },
      { round: "R5", rating: 1530 },
      { round: "R6", rating: 1590 },
      { round: "R7", rating: 1645 },
      { round: "R8", rating: 1680 }
    ]
  },

  skills: {
    clusters: [
      {
        name: "Languages",
        description: "High-performance systems & algorithmic syntax",
        nodes: ["C/C++", "Python", "Java", "JavaScript", "TypeScript"],
        relatedProjectIds: ["ncd-engine", "zero-trust-ai", "coding-gurukul"]
      },
      {
        name: "Frontend & State",
        description: "Fluid reactive interfaces & client state engines",
        nodes: ["React", "HTML5", "CSS3", "Tailwind CSS", "Zustand"],
        relatedProjectIds: ["zero-trust-ai", "coding-gurukul", "ncd-engine"]
      },
      {
        name: "Backend & Databases",
        description: "High-throughput APIs & persistent transactional stores",
        nodes: ["Node.js", "Express.js", "Flask", "MongoDB", "SQLite (WAL)", "REST APIs"],
        relatedProjectIds: ["ncd-engine", "coding-gurukul"]
      },
      {
        name: "Tools & Systems",
        description: "Concurrency primitives & distributed infrastructure",
        nodes: ["Git", "Docker", "Render", "WebSockets", "WebGPU", "Web Workers", "Distributed Locking"],
        relatedProjectIds: ["ncd-engine", "zero-trust-ai"]
      },
      {
        name: "Core CS & AI",
        description: "Theoretical rigor, optimization & intelligent workflows",
        nodes: ["DSA", "Concurrency Control", "OOP", "Gen AI", "RAG", "MCP", "HLD"],
        relatedProjectIds: ["ncd-engine", "zero-trust-ai", "coding-gurukul"]
      }
    ]
  },

  principles: [
    {
      title: "Correctness Under Load",
      tagline: "Concurrency is not an afterthought; race conditions belong in tests, never in production.",
      description: "Whether managing 10,000 investor allocations or balancing order books, systems must guarantee mathematical atomicity, monotonic state transitions, and zero inventory leakage.",
      provenBy: "High-Concurrency NCD Allocation Engine"
    },
    {
      title: "Privacy by Architecture",
      tagline: "Don't promise not to look at user data; design architectures where you can't.",
      description: "True zero-trust means data never departs the client's memory bus. Leveraging WebGPU and background Web Workers, heavyweight AI inference runs locally without cloud latency or compliance risk.",
      provenBy: "Zero-Trust AI Data Sanitizer"
    },
    {
      title: "Teach What You Build",
      tagline: "True algorithmic mastery means distilling complex invariants into intuitive mental models.",
      description: "Mentoring 50+ student engineers and authoring international contest problems on Eolymp proves that clarity of thought translates directly into scalable software architecture.",
      provenBy: "Coding Gurukul Platform & Eolymp Problem Authoring"
    }
  ]
};
