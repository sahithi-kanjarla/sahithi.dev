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
      id: "analyst-studio", title: "Analyst Studio", tag: "AI data analyst for small vendors",
      video: "media/videos/analyst-studio.mp4", loop: "media/videos/analyst-studio-loop.mp4", poster: "media/videos/analyst-studio.jpg",
      desc: "Small vendors often spend hours turning sales files into answers. Analyst Studio does that work in minutes: upload your files and it links them, cleans them, runs exploratory data analysis, and returns a report, a dashboard and insights in separate tabs.",
      stats: [
        { n: "~90%", l: "less analysis time" },
        { n: "&lt;5 min", l: "for a full run" },
        { n: "14", l: "stage LangGraph pipeline" },
        { n: "8", l: "linked files joined automatically" }
      ],
      points: [
        "<b>Trust by design:</b> the AI never touches the raw data. A 14-stage LangGraph pipeline plans the analysis, and code does every calculation.",
        "<b>Critic step</b> checks the results before they reach you. Every key figure in the demo report matched an independent calculation.",
        "<b>Lens, an AI agent,</b> lets you ask plain-language questions about any tab. It joins up to 8 linked files automatically.",
        "<b>Transparent cleaning:</b> every cleaning change is logged in plain language."
      ],
      tech: ["Python", "FastAPI", "LangGraph", "React", "TypeScript"], extraTech: ["DuckDB"],
      links: [
        { label: "Live app", url: "http://analyst-studio.up.railway.app/" },
        { label: "GitHub", url: "https://github.com/sahithi-kanjarla/Analyst_Studio.git" }
      ]
    },
    {
      id: "tribunal", title: "Tribunal", tag: "Multi-agent LLM debate system",
      video: "media/videos/tribunal.mp4", loop: "media/videos/tribunal-loop.mp4", poster: "media/videos/tribunal.jpg",
      desc: "Gemini, Groq and Mistral agents answer each question independently, critique each other anonymously, and a judge agent gives the verdict. Built from scratch without an agent framework.",
      stats: [
        { n: "85%", l: "on 60 held-out MMLU-Pro questions" },
        { n: "63–83%", l: "single-model range" },
        { n: "77%", l: "majority vote" }
      ],
      points: [
        "<b>Beat every baseline:</b> scored <b>85%</b> on 60 held-out MMLU-Pro questions, ahead of every single model (63% to 83%) and a majority vote (77%).",
        "<b>Rigorous evaluation:</b> the test set was frozen and the comparison declared in advance. A guard blocks any run if the prompts or config change.",
        "<b>Built from scratch:</b> independent answers, anonymous critiques and a judge, with no agent framework.",
        "<b>Production setup:</b> deployed with Docker on Render, with CI and rate limits."
      ],
      tech: ["Python", "FastAPI", "React", "TypeScript", "Docker"], extraTech: ["asyncio", "Gemini", "Groq", "Mistral"],
      links: [
        { label: "Live app", url: "https://tribunal-a8kg.onrender.com" },
        { label: "GitHub", url: "https://github.com/sahithi-kanjarla/AgentDebate_System.git" }
      ]
    },
    {
      id: "safewrite-mcp", title: "safewrite-mcp", tag: "Safety guard for AI agents that change databases", image: "media/projects/safewrite-mcp.gif", hue: ["#5d7a4f", "#a9c28b"],
      desc: "AI agents with database write access can do real damage. safewrite-mcp sits between the agent and the database: it shows what a change will actually do before it runs, asks a human before risky changes, blocks dangerous ones, and can undo the last change.",
      stats: [
        { n: "72/72", l: "dangerous statements stopped without approval" },
        { n: "Byte-exact", l: "undo restores the database" }
      ],
      points: [
        "Tested on <b>72 dangerous SQL statements</b>, including missing WHERE clauses, hidden cascades and stacked commands. None ran without a human's approval.",
        "<b>Undo restores the database exactly, byte for byte.</b>",
        "Works with <b>Claude Code</b> and <b>VS Code Copilot</b>.",
        "<b>Published on PyPI.</b>"
      ],
      tech: ["Python", "SQLite", "GitHub Actions"], extraTech: ["MCP", "sqlglot", "pytest", "PyPI"],
      links: [
        { label: "GitHub", url: "https://github.com/sahithi-kanjarla/Safewrite_mcp.git" }
      ]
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
      id: "greenswap", title: "GreenSwap", tag: "AI shopping research agent (in progress)", image: "media/projects/greenswap.png", hue: ["#5d7a4f", "#a9c28b"],
      desc: "An agent that finds sustainable alternatives to products you already buy. It decides which factors matter for each product, searches live shopping results, and labels every claim by how well it is supported.",
      stats: [],
      points: [
        "<b>Plans its own searches</b> and works out the relevant environmental factors for each product.",
        "<b>Claim labels:</b> marks each claim as seller-stated, supported, conflicting or unverified.",
        "<b>Guardrails</b> check product type and suitability, and it falls back between Gemini and Groq when one API fails.",
        "Covered by <b>Pytest</b> regression tests."
      ],
      tech: ["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI"], extraTech: ["Gemini", "Groq", "SerpApi"],
      links: [
        { label: "GitHub", url: "https://github.com/sahithi-kanjarla/GreenSwap.git" }
      ]
    },
    {
      id: "videomind", title: "Videomind", tag: "AI voice and video assistant", image: null, hue: ["#7f9d6a", "#c9d6a3"],
      desc: "Ask questions about a YouTube video, an MP4 or an MP3 and get answers with timestamps. It also handles Indian-language audio.",
      stats: [],
      points: [
        "<b>One pipeline</b> handles all three input types.",
        "Uses <b>YouTube transcripts</b> when they exist, and transcribes audio with <b>Whisper</b> or <b>Sarvam AI</b> otherwise.",
        "Answers come from <b>RAG over ChromaDB</b>, with timestamp-aware retrieval and follow-up questions."
      ],
      tech: ["Python", "FastAPI"], extraTech: ["LangChain", "ChromaDB", "Whisper", "Sarvam AI", "Gemini"],
      links: [
        { label: "GitHub", url: "https://github.com/sahithi-kanjarla/Video_mind.git" }
      ]
    },
    {
      id: "nutrisense", title: "NutriSense", tag: "AI pantry and nutrition platform", image: "media/projects/nutrisense.png", hue: ["#d98b4a", "#f2c78f"],
      desc: "Track meals, nutrition, pantry inventory and health goals. Gemini recommends meals from the ingredients you already have, with culturally relevant nutrition insights.",
      stats: [],
      points: [
        "Tracks <b>meals, nutrition, pantry inventory</b> and health goals in one place.",
        "<b>Gemini</b> recommends meals from the ingredients you already have.",
        "Gives <b>culturally relevant</b> nutrition insights."
      ],
      tech: ["React", "Supabase"], extraTech: ["Gemini API", "PostgreSQL"],
      links: [
        { label: "GitHub", url: "https://github.com/sahithi-kanjarla/nutrisense2.git" }
      ]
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
      id: "smart-cane", title: "Smart Cane Stick", tag: "Obstacle-detecting walking stick (IoT)",
      video: "media/videos/smart-cane.mp4", loop: "media/videos/smart-cane-loop.mp4", poster: "media/videos/smart-cane.jpg",
      desc: "An assistive walking stick that warns the user about obstacles ahead. An ultrasonic sensor measures the distance to what's in front, and an Arduino Uno sounds a buzzer when something gets close.",
      stats: [],
      points: [
        "An <b>ultrasonic sensor</b> measures the distance to what's in front of the user.",
        "An <b>Arduino Uno</b> sounds a <b>buzzer</b> when something gets close.",
        "<b>Area:</b> IoT, embedded systems, assistive technology."
      ],
      tech: [], extraTech: ["Arduino Uno", "Ultrasonic sensor", "Buzzer"],
      links: []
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
