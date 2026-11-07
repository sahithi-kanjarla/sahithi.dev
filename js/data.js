/* All portfolio content lives here. Every number comes from the resume. */
window.DATA = {
  profile: {
    name: "Sahithi Kanjarla",
    sub: "B.Tech CSE '26 · Hyderabad",
    // Leave a link empty ("") to hide that button.
    links: {
      github: "https://github.com/sahithi-kanjarla",
      linkedin: "https://www.linkedin.com/in/sahithi-kanjarla-569025289/",
      resume: "media/resume.pdf",
      email: "sahithikanjarla4082@gmail.com"
    },
    // Shown in the LinkedIn hover card (LinkedIn has no public API). Leave a field "" to hide it.
    linkedinCard: {
      headline: "CSE Graduate ’26 | GenAI · RAG · Python · AWS | Ex-AI Intern @ Nu10 | Founding Organizer, Google Developer Groups on Campus IFHE",
      location: "Hyderabad, India",
      connections: "",
      followers: "2.5K+",
      extra: ""
    }
  },

  /* Proof strip under the hero: number, label, where it comes from */
  proof: [
    { n: "8.74", l: "CGPA", s: "B.Tech CSE, ICFAI Tech" },
    { n: "97%", l: "extraction accuracy", s: "Nu10 pipeline" },
    { n: "43", l: "document types", s: "Document Quality Engine" },
    { n: "419", l: "automated tests", s: "Analyst Studio" },
    { n: "100+", l: "active members", s: "Google Developer Groups on Campus IFHE" },
    { n: "₹7.25L", l: "merit scholarship", s: "Academic excellence" }
  ],

  experience: [
    {
      company: "Nu10 Technologies",
      mono: "N10",
      logo: "media/logos/nu10.png",
      role: "AI Intern",
      time: "Jan 2026 – Jun 2026",
      points: [
        "Built a <b>Document Quality Engine</b> for an AI-powered document processing workflow, combining OCR and computer-vision metrics with Gemini VLM-based legibility assessment across <b>43 document types</b>.",
        "Designed a <b>0–100 document quality scoring system</b> for automated routing, supporting a pipeline with <b>97% extraction accuracy</b>.",
        "Implemented validation checks for classification confidence, schema integrity and data consistency across a <b>multi-agent</b> processing pipeline, using ground-truth data to improve AI workflow reliability."
      ],
      tech: ["OCR", "Python", "Claude Skills", "API integration", "Testing"],
      cert: "https://drive.google.com/file/d/1l9k2WxBX__Y4O8zAZROXJjkP74TpdV2-/view?usp=sharing"
    },
    {
      company: "Ordnance Factory Medak",
      mono: "OFM",
      logo: "media/logos/ordnance-factory.png",
      role: "Web Developer Intern",
      time: "May 2026 – Jun 2026",
      points: [
        "Developed a <b>production dashboard</b> using PHP and MySQL to visualize production metrics and vehicle dispatch data.",
        "Implemented <b>financial-year-based reporting</b> with dynamic database queries and detailed, category-wise vehicle dispatch breakdowns."
      ],
      tech: ["PHP", "MySQL"],
      cert: "https://drive.google.com/file/d/1d_s4cM9Vcb1f5MJrTolMSa0tRhdTckFi/view?usp=sharing"
    },
    {
      company: "CodePlayers Business Pvt. Ltd.",
      mono: "CP",
      logo: "media/logos/codeplayers.png",
      role: "Software Development Intern",
      time: "May 2024 – Jul 2024",
      points: [
        "Contributed to <b>Infinity X</b>, an enterprise ERP product, developing features for sales orders, TMT registers and weighbridge management.",
        "Implemented <b>API-based authentication</b>, license validation and company-specific login workflows.",
        "Contributed to a <b>live-client industrial ERP</b> application with dashboard interfaces for security-gate operations and vehicle movement.",
        "Developed search, filtering and historical data views for operational statistics and voucher management."
      ],
      tech: ["React.js", "CSS", "Bootstrap", "REST API"],
      cert: "https://drive.google.com/file/d/172_oTx72SyXjDAPgkY_IbLTo2JUfvIDD/view?usp=sharing"
    }
  ],

  /* The first four are featured on the page; the rest live under "More projects". */
  projects: [
    {
      id: "analyst-studio", title: "Analyst Studio", tag: "Agentic AI data analyst",
      video: "media/videos/analyst-studio.mp4", loop: "media/videos/analyst-studio-loop.mp4", poster: "media/videos/analyst-studio.jpg",
      desc: "An AI-powered data analyst that transforms messy sales data into validated insights, actionable strategies and interactive reports.",
      stats: [
        { n: "5/12 → 12/12", l: "planted-answer benchmark" },
        { n: "419", l: "automated tests" },
        { n: "31,047", l: "rows cross-checked vs Excel pivots" },
        { n: "13", l: "stage LangGraph pipeline" }
      ],
      points: [
        "<b>13-stage LangGraph pipeline</b> for profiling, relationship detection, clarification, cleaning, analysis, critique, strategy generation and reporting.",
        "<b>Multi-file analysis:</b> up to 8 CSV, Excel or JSON files (50 MB total) with safe joins and automatic ER diagram generation.",
        "<b>Automated cleaning</b> of inconsistent dates, prices, labels and duplicates, with a log of every change.",
        "<b>Business-ready outputs:</b> interactive dashboards, evidence-backed reports, ranked strategies, KPIs and a Power BI starter pack.",
        "<b>Reliability engineering:</b> deterministic calculations, numerical-claim validation and a rules-only fallback."
      ],
      tech: ["Python", "LangGraph", "FastAPI", "React", "TypeScript", "Vite", "pandas", "SciPy"],
      links: [{ label: "GitHub", url: "https://github.com/sahithi-kanjarla/Analyst_Studio.git" }]
    },
    {
      id: "tribunal", title: "Tribunal", tag: "Multi-agent AI debate system",
      video: "media/videos/tribunal.mp4", loop: "media/videos/tribunal-loop.mp4", poster: "media/videos/tribunal.jpg",
      desc: "A multi-agent system that uses independent AI models to solve problems, challenge each other's reasoning and produce a judge-selected final answer.",
      stats: [
        { n: "471", l: "backend tests passed" },
        { n: "339", l: "frontend tests passed" },
        { n: "3", l: "debaters: Solver, Skeptic, Fact-Checker" },
        { n: "2", l: "benchmarks: GSM8K, MATH-500" }
      ],
      points: [
        "<b>Multi-agent debate:</b> 3 debaters independently answer and critique one another across 1–3 rounds before a judge selects the final response.",
        "<b>Reasoning visualization:</b> live debate interface with an interactive debate graph, critique tracking, consensus charts and a “mistakes caught” verdict.",
        "<b>Reliable orchestration:</b> anonymous response labeling, provider fallback chains, retries, response caching and live progress via <b>Server-Sent Events</b>.",
        "<b>Evaluation framework:</b> benchmark harness comparing single models, majority voting and debate, with statistical tests.",
        "<b>Testing &amp; deployment:</b> lint checks passed, GitHub Actions CI and a Docker-based deployment setup."
      ],
      tech: ["Python", "FastAPI", "React", "TypeScript", "Tailwind CSS", "SQLite", "Docker", "GitHub Actions"],
      links: [{ label: "GitHub", url: "https://github.com/sahithi-kanjarla/AgentDebate_System.git" }]
    },
    {
      id: "safewrite-mcp", title: "safewrite-mcp", tag: "Safety layer for AI agents that write to databases", image: "media/projects/safewrite-mcp.gif", hue: ["#5d7a4f", "#a9c28b"],
      desc: "A safety layer for AI agents that write to databases. It previews the real impact of a change, asks a human before risky ones, and can undo them.",
      stats: [
        { n: "72/72", l: "test attacks blocked" },
        { n: "60/72", l: "reached the data with no guard" }
      ],
      points: [
        "Lets an AI agent propose database writes but not make risky ones without a human.",
        "Each change is <b>dry-run, audited and undoable</b>.",
        "Blocked <b>72 of 72</b> test attacks, versus 60 of 72 reaching the data with no guard."
      ],
      tech: ["Python", "MCP", "SQLite", "sqlglot", "pytest", "GitHub Actions"], extraTech: ["AI agent safety"],
      links: [{ label: "GitHub", url: "https://github.com/sahithi-kanjarla/Safewrite_mcp.git" }]
    },
    {
      id: "doodledance", title: "DoodleDance", tag: "Real-time multiplayer dance app",
      image: "media/projects/doodledance.png", hue: ["#e98f55", "#c9a24a"],
      desc: "An interactive web app that brings your hand-drawn stick figures to life using webcam-based pose tracking, with real-time multiplayer dance parties.",
      stats: [
        { n: "12", l: "players per room" },
        { n: "0 video", l: "streamed: only compact pose data" }
      ],
      points: [
        "<b>Draw-to-animate:</b> auto-rigging detects the head, body and limbs in a drawing, with manual joint correction.",
        "<b>Real-time pose tracking:</b> MediaPipe BlazePose animates custom drawings from webcam movement, with smoothed motion and proportion-preserving bone rotation.",
        "<b>Multiplayer rooms:</b> a dependency-free WebSocket server with synchronized movement and host-controlled party settings.",
        "<b>Synchronized music:</b> shared playback state and clock-offset correction keep everyone aligned, even when joining mid-song.",
        "<b>Privacy-conscious:</b> tracking runs in the browser; added message validation, rate limiting and reconnect support."
      ],
      tech: ["React", "TypeScript", "JavaScript", "Vite", "Node.js", "Docker"],
      extraTech: ["HTML5 Canvas", "MediaPipe", "WebSockets", "Web Audio API", "Render"],
      links: [
        { label: "Live demo", url: "https://doodledance.onrender.com" },
        { label: "Source", url: "https://github.com/sahithi-kanjarla/DoodleDance" }
      ]
    },

    /* ---- More projects ---- */
    {
      id: "chemical-visualizer", title: "Chemical Parameter Visualizer", tag: "Full-stack web app",
      video: "media/videos/chemical-visualizer.mp4", loop: "media/videos/chemical-visualizer-loop.mp4", poster: "media/videos/chemical-visualizer.jpg",
      desc: "A React web app with account sign-in for visualizing chemical equipment parameters.",
      stats: [],
      points: [
        "Secure sign-in flow in front of the visualizer dashboard.",
        "<i>Add more detail here: what data it ingests, which charts it draws, and any numbers worth proving.</i>"
      ],
      tech: ["React", "JavaScript", "CSS"],
      links: []
    },
    {
      id: "hemolink", title: "HemoLink", tag: "Group project · Blood donation platform", image: "media/projects/hemolink.png",
      desc: "A cloud-based blood donation management platform with role-based dashboards, built on a serverless AWS architecture.",
      stats: [],
      points: [
        "Designed an <b>end-to-end serverless architecture</b> integrating AWS Lambda, DynamoDB and Cognito.",
        "Implemented a <b>donor-patient matching workflow</b> using Lambda for automated processing, DynamoDB for data storage and Cognito for secure authentication."
      ],
      tech: ["React.js", "AWS"], extraTech: ["AWS Lambda", "DynamoDB", "Amazon Cognito"], links: []
    },
    {
      // TODO: drop the screenshot at media/projects/greenswap.png (a green placeholder shows until then)
      id: "greenswap", title: "GreenSwap", tag: "Sustainable swapping platform", image: "media/projects/greenswap.png", hue: ["#5d7a4f", "#a9c28b"],
      desc: "Placeholder description: a platform that helps people swap, reuse and give away items instead of throwing them out.",
      stats: [],
      points: [
        "<i>Placeholder: describe the main feature, e.g. listing items and finding nearby swaps.</i>",
        "<i>Placeholder: add technical details and any numbers worth proving.</i>"
      ],
      tech: ["React", "JavaScript"], links: []
    },
    {
      id: "videomind", title: "Videomind", tag: "RAG application", image: null, hue: ["#7f9d6a", "#c9d6a3"],
      desc: "A retrieval-augmented generation (RAG) project.",
      stats: [], points: ["<i>Add details: what it retrieves from, how answers are grounded, and results.</i>"],
      tech: ["Python"], links: []
    },
    {
      id: "nutrisense", title: "NutriSense", tag: "AI-powered nutrition & digital pantry", image: "media/projects/nutrisense.png", hue: ["#d98b4a", "#f2c78f"],
      desc: "A full-stack nutrition app that combines pantry management, meal tracking, personalized food suggestions and AI-powered meal planning.",
      stats: [],
      points: [
        "<b>Smart pantry:</b> track quantities and expiry dates; scan packaged-food labels with AI, with validation and user confirmation before saving.",
        "<b>Nutrition tracking:</b> analyze meals from text or photos, calculate calories and macros, and review detected foods before logging.",
        "<b>Meal planning:</b> pantry-based diet balancing, allergy-aware recipes, weekly plans and automatic grocery lists.",
        "<b>Safety-first AI:</b> code-level checks for allergies, dietary restrictions and harmful advice, with fallback handling for unsafe outputs.",
        "<b>Reliable calculations:</b> known foods computed from ingredient quantities; AI estimates validated; missing nutrients kept distinct from zero."
      ],
      tech: ["JavaScript", "Node.js", "React", "TypeScript", "Tailwind CSS", "SQLite", "Docker"],
      extraTech: ["Gemini API", "Groq API"], links: []
    },
    {
      id: "visionvoice", title: "VisionVoice AI", tag: "Assistive computer vision", image: "media/projects/visionvoice.png", hue: ["#5d7a4f", "#a9c28b"],
      desc: "An AI-powered assistive system that combines real-time object detection and scene understanding to generate audio-based environmental descriptions for visually impaired users.",
      stats: [],
      points: ["Integrated <b>YOLOv8</b>, <b>BLIP</b> and text-to-speech to identify surrounding objects, caption the scene and deliver natural audio assistance from visual input."],
      tech: ["Python", "OpenCV"], extraTech: ["YOLOv8", "BLIP", "gTTS"], links: []
    },
    {
      id: "retail-dashboard", title: "Retail Sales Performance Dashboard", tag: "Power BI", image: "media/projects/retail-dashboard.png", hue: ["#e0b35a", "#f6e3b0"],
      desc: "An interactive Power BI dashboard analysing retail sales, profit, customer activity, product performance, payment methods and regional trends.",
      stats: [],
      points: ["Cleaned and transformed raw order data with <b>Power Query</b>, built dataset relationships, and created <b>DAX</b> metrics and interactive visuals to surface sales and profitability patterns."],
      tech: [], extraTech: ["Power BI", "Power Query", "DAX"], links: []
    },
    {
      id: "fashion-sales", title: "Fashion Store Sales Analysis", tag: "Excel PivotCharts", image: "media/projects/fashion-sales.png", hue: ["#c97b5a", "#f1c1a6"],
      desc: "Analysis of annual fashion store sales to identify trends, customer purchasing patterns, regional performance, product categories and sales channels.",
      stats: [],
      points: ["Cleaned and explored the data with <b>PivotTables and PivotCharts</b> and built an interactive dashboard across customer demographics, order status and sales performance."],
      tech: [], extraTech: ["Excel", "PivotTables"], links: []
    },
    {
      id: "hr-analytics", title: "Employee Performance & Retention Analytics", tag: "Power BI", image: "media/projects/hr-analytics.png", hue: ["#6f8f8a", "#bcd3c6"],
      desc: "HR analytics in Power BI covering employee attrition, performance, workforce demographics and retention.",
      stats: [],
      points: ["Built an interactive dashboard to explore factors associated with attrition and workforce trends, giving data-driven insight into performance and retention."],
      tech: [], extraTech: ["Power BI"], links: []
    },
    {
      id: "smart-cane", title: "Smart Cane Stick", tag: "IoT",
      video: "media/videos/smart-cane.mp4", loop: "media/videos/smart-cane-loop.mp4", poster: "media/videos/smart-cane.jpg",
      desc: "An IoT walking-stick project that senses obstacles and alerts the user.",
      stats: [],
      points: ["Built with an <b>ultrasonic sensor</b>, a <b>buzzer</b> and an <b>Arduino Uno</b>."],
      tech: [], extraTech: ["Arduino Uno", "Ultrasonic sensor", "Buzzer"], links: []
    }
    // {
    //   id: "origami-studio", title: "Origami Studio", tag: "Experimental · 3D paper-folding engine", experimental: true, image: "media/projects/origami-studio.png",
    //   desc: "Type what you want to fold, pick a design, watch every fold in 3D, then follow the steps to make it. Built with zero dependencies and its own small 3D renderer on a canvas.",
    //   stats: [],
    //   points: [
    //     "<b>Custom fold engine:</b> paper is modelled as convex polygons joined by hinges; folds that would tear the paper or pass through itself are rejected.",
    //     "<b>3D step-by-step viewer:</b> a hand-written canvas renderer with orbit camera, shading, depth ordering and shadows.",
    //     "<b>Optional AI helper:</b> maps an idea to the closest design and can propose new flat folds, which are only shown if they survive the simulator (with retry feedback).",
    //     "<b>Zero build step:</b> plain HTML, CSS and JavaScript modules, deployable on any static host."
    //   ],
    //   tech: ["JavaScript", "HTML", "CSS"], extraTech: ["Canvas 3D", "Gemini API", "Groq API"], links: []
    // }
  ],

  leadership: [
    {
      id: "gdg", title: "Google Developer Groups on Campus IFHE", role: "Founding Lead", time: "Academic year 2024 – 2025",
      mono: "GDG", logo: "media/leadership/gdg-logo.png", image: "media/leadership/gdg.jpg",
      blurb: "Built the chapter from scratch.",
      text: [
        "Built the Google Developer Groups on Campus chapter at ICFAI Foundation for Higher Education <b>from scratch</b>.",
        "Organized technical events and study jams that grew community engagement to <b>100+ active members</b>.",
        "Recognised with a Certificate of Acknowledgement for serving as Lead Organizer for the 2024 – 2025 academic year."
      ]
    },
    {
      id: "wtm", title: "Google Women Techmakers", role: "Event Volunteer", time: "",
      mono: "WTM", logo: "media/leadership/wtm-logo.png", image: "media/leadership/wtm.jpg",
      blurb: "Event management volunteer.",
      text: ["Volunteered at a Google Women Techmakers event, supporting <b>event management</b> and on-ground coordination."]
    },
    {
      id: "gai", title: "Global AI Secunderabad", role: "Events & Track Host", time: "",
      mono: "GAI", logo: "media/leadership/global-ai-logo.png", image: "media/leadership/global-ai.jpg",
      blurb: "Events at Microsoft, AgentCon track host.",
      text: [
        "Managed events for the Global AI Secunderabad community and <b>conducted events at Microsoft</b>.",
        "<b>Anchored and managed a track</b> for the international event <b>AgentCon</b>."
      ]
    }
  ],

  achievements: [
    { t: "AWS Gen AI Hackathon 2024", r: "Runner-Up", d: "Built an AI-powered food recommendation app using AWS PartyRock." },
    { t: "Smart India Hackathon (internal) 2025", r: "3rd Position", d: "Solution for digitizing tribal governance records and paper-based workflows." },
    { t: "NPTEL Elite + Top 5%", r: "Certification", d: "Introduction to Industry 4.0 and Industrial Internet of Things." },
    { t: "Merit Scholarship", r: "₹7.25 Lakhs", d: "Awarded for consistent academic excellence." }
  ],
  certs: [
    { t: "AWS Academy Cloud Foundations Graduate · 2025", url: "https://drive.google.com/file/d/1nlYAxRQMePm6hZn5cZ9SxKASKqKviUk1/view?usp=sharing" },
    { t: "NASSCOM Gold Certification · Exploratory Data Analysis", url: "https://drive.google.com/file/d/1-w8shJkeViZnwpRhX7oukbM5x88Y9RUP/view?usp=sharing" },
    { t: "NASSCOM Silver Certification · Data Processing & Visualization", url: "https://drive.google.com/file/d/1ReQBl5bIKbxuLjEpf4fD7gOrmBjxXTto/view?usp=sharing" }
  ],

  skills: [
    { g: "Languages", items: ["Python", "Java", "SQL", "JavaScript", "HTML", "CSS"] },
    { g: "Software development", items: ["React.js", "Django", "REST API", "Full-stack apps", "RAG"] },
    { g: "Cloud & databases", items: ["AWS", "MySQL", "Supabase", "Chroma DB"] },
    { g: "Tools", items: ["Git", "GitHub", "Power BI", "Excel", "Postman"] },
    { g: "Core CS", items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks", "SDLC"] }
  ],

  education: [
    { n: "B.Tech, Computer Science & Engineering", logo: "media/logos/icfai-tech.png", mono: "IT", s: "ICFAI Tech, Hyderabad", t: "2022 – 2026", v: "8.74", u: "CGPA" },
    { n: "Intermediate (Class XII)", logo: "media/logos/sri-chaitanya.png", mono: "SC", s: "Sri Chaitanya Educational Institutions", t: "2020 – 2022", v: "97.6%", u: "" },
    { n: "Senior Secondary (Class X)", logo: "media/logos/kendriya-vidyalaya.png", mono: "KV", s: "Kendriya Vidyalaya", t: "2020", v: "91.4%", u: "" }
  ],

  /* Fun mode galleries: files are media/fun/<folder>/1.jpg, 2.jpg, … */
  fun: { art: 21, crafts: 6, communities: 15 },

  /* Tech name → local icon file (media/icons/<file>.svg). No match = text chip. */
  icons: {
    "Python": "python", "Java": "java", "JavaScript": "javascript", "TypeScript": "typescript",
    "React": "react", "React.js": "react", "HTML": "html5", "CSS": "css3", "Django": "django",
    "FastAPI": "fastapi", "Docker": "docker", "Tailwind CSS": "tailwindcss", "SQLite": "sqlite",
    "Node.js": "nodejs", "pandas": "pandas", "Vite": "vitejs", "MySQL": "mysql", "AWS": "aws",
    "Git": "git", "GitHub": "github", "GitHub Actions": "githubactions", "Postman": "postman",
    "PHP": "php", "Bootstrap": "bootstrap", "OpenCV": "opencv", "Arduino Uno": "arduino",
    "Supabase": "supabase", "SQL": "mysql", "PyTorch": "pytorch"
  }
};
