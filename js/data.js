/* All portfolio content lives here. Every number comes from the resume. */
window.DATA = {
  profile: {
    name: "Sahithi Kanjarla",
    sub: "B.Tech CSE '26 · Hyderabad",
    // Leave a link empty ("") to hide that button.
    links: {
      github: "https://github.com/sahithi-kanjarla",
      linkedin: "https://www.linkedin.com/in/sahithi-kanjarla-569025289/",
      resume: "https://drive.google.com/file/d/1fTAdwOz51cyY4eoqt8VzbML1drL_w7U1/view?usp=sharing",
      email: "sahithikanjarla4082@gmail.com"
    },
    // Add the public GoatCounter site code here after creating the site.
    // Example: { code: "your-site-code" }
    goatcounter: { code: "sahithi-portfolio-count" },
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
      mode: "Online",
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
      mode: "Offline",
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
      mode: "Online",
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
      video: "media/videos/analyst-studio-promo.mp4", loop: "media/videos/analyst-studio-promo-loop.mp4", poster: "media/videos/analyst-studio-promo.jpg",
      desc: "Turn raw datasets into clear insights. Upload your files and Analyst Studio connects them, cleans the data, performs exploratory analysis, and generates reports, interactive dashboards, and actionable recommendations.",
      stats: [
        { n: "~90%", l: "less analysis time" },
        { n: "&lt;5 min", l: "for a full run" },
        { n: "14", l: "stage LangGraph pipeline" },
        { n: "8", l: "files supported per analysis" }
      ],
      points: [
        "<b>Trust by design:</b> The AI never receives raw data rows. A 14-stage LangGraph pipeline orchestrates the analysis, while code handles every calculation.",
  "<b>Critic step:</b> Challenges analytical findings before they reach the user. Every key figure in the demo report was independently verified.",
  "<b>Lens, an AI analysis assistant:</b> Lets users ask questions about completed analyses in plain language, explore findings, and interact with dashboard and report views.",
  "<b>Automatic data integration:</b> Discovers relationships across up to 8 uploaded files and combines related data for analysis.",
  "<b>Transparent cleaning:</b> Every data-cleaning change is logged and explained in plain language."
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
      desc: "A multi-agent AI debate system for comparing answers from different models. Three models from Gemini, Groq and Mistral answer independently, critique each other's responses anonymously, and a judge delivers the final verdict.",
      stats: [
        { n: "85%", l: "on 60 held-out MMLU-Pro questions" },
        { n: "63–83%", l: "single-model range" },
        { n: "77%", l: "majority vote" }
      ],
      points: [
        "<b>Evaluation:</b> Scored 85% on 60 held-out MMLU-Pro questions, compared with 77% for majority voting and 63–83% across individual models.",
    "<b>Custom orchestration:</b> Used Python asyncio to coordinate parallel answers, anonymous critique rounds, revisions, and the final judge.",
    "<b>Live debate:</b> Users can follow the discussion, inspect disagreements, see answer changes, and replay completed debates."
  
      ],
      tech: ["Python", "FastAPI", "React", "TypeScript", "Docker"], extraTech: ["asyncio", "Gemini", "Groq", "Mistral"],
      links: [
        { label: "Live app", url: "https://tribunal-a8kg.onrender.com" },
        { label: "GitHub", url: "https://github.com/sahithi-kanjarla/AgentDebate_System.git" }
      ]
    },
    {
      id: "trigger-atlas", title: "Trigger Atlas", tag: "Rain-insurance calculator",
      image: "media/projects/trigger-atlas.jpg", hue: ["#3b6fb6", "#a7c4e8"],
      desc: "A tool that works out who should be paid, and how much, when heavy rain floods an area. It uses real rainfall data and sample insurance policies, and is not connected to any payment system. I ran it over 20 years of Hyderabad rainfall to see who would have qualified and who would have been missed.",
      stats: [
        { n: "74%", l: "of heavy-rain days flooded one area but not the one next to it" },
        { n: "20 yrs", l: "of real rainfall checked" },
        { n: "18 → 7", l: "people missed, after my fairer rule" }
      ],
      points: [
        "<b>Daily check:</b> Every morning it reads the official rainfall, checks each sample policy, and calculates who qualifies and the amount owed. Missing or bad data is flagged for review instead.",
        "<b>Found a real gap:</b> Rain is very local, so one person's area can flood and not qualify while an area 5 km away does. This happened on most heavy-rain days.",
        "<b>Tested a fairer rule:</b> Also counting very heavy rain in a neighbouring area cut the number of people missed from 18 to 7."
      ],
      tech: ["Python", "FastAPI", "React", "TypeScript", "Docker", "PostgreSQL"], extraTech: ["Apache Airflow", "MapLibre", "SQLAlchemy", "GitHub Actions", "pytest"],
      links: [
        { label: "Live demo", url: "https://trigger-atlas-ochre.vercel.app" },
        { label: "GitHub", url: "https://github.com/sahithi-kanjarla/trigger-atlas" }
      ]
    },
    {
      id: "safewrite-mcp", title: "safewrite-mcp", tag: "Safety guard for AI agents that change databases", image: "media/projects/safewrite-mcp.gif", hue: ["#5d7a4f", "#a9c28b"],
      desc: "What happens when an AI agent accidentally deletes a thousand customer records? SafeWrite MCP adds a safety layer to AI-driven database operations, previewing changes before execution and putting approval, blocking, and undo controls in place.",
      stats: [
  { n: "Byte-exact", l: "database restoration on undo" }
],
      points: [
  "<b>Impact preview:</b> Shows affected rows and cascading changes before a database write is executed.",
  "<b>Risk-based controls:</b> Routine writes run automatically, risky ones require approval, and prohibited operations are blocked by default.",
  "<b>Recovery:</b> Supports undo with byte-exact database restoration and maintains an audit log.",
  "<b>MCP integration:</b> Connects AI agents to databases through the Model Context Protocol."
],
      tech: ["Python", "SQLite", "GitHub Actions"], extraTech: ["MCP", "sqlglot", "pytest", "PyPI"],
      links: [
        { label: "GitHub", url: "https://github.com/sahithi-kanjarla/Safewrite_mcp.git" }
      ]
    },
    /* ---- More projects ---- */
    {
      id: "doodledance", title: "DoodleDance", tag: "Real-time multiplayer dance app",
      image: "media/projects/doodledance.png", hue: ["#e98f55", "#c9a24a"],
      desc: "An interactive web app that brings your hand-drawn stick figures to life using webcam-based pose tracking, with real-time multiplayer dance parties.",
      stats: [
        { n: "12", l: "players per room" },
        { n: "100%", l: "character-based interaction" }
      ],
      points: [
    "<b>Draw-to-animate:</b> Automatically rigs hand-drawn characters into skeletons, with manual joint correction.",
    "<b>Pose-driven multiplayer:</b> Uses MediaPipe BlazePose to animate custom drawings and synchronizes up to 12 players through a custom WebSocket server.",
    "<b>Synchronized music:</b> Keeps playback aligned across players using shared music state and clock-offset correction, including for late joiners."
  ],
      tech: ["React", "TypeScript", "JavaScript", "Vite", "Node.js", "Docker"],
      extraTech: ["HTML5 Canvas", "MediaPipe", "WebSockets", "Web Audio API", "Render"],
      links: [
        { label: "Live demo", url: "https://doodledance.onrender.com" },
        { label: "Source", url: "https://github.com/sahithi-kanjarla/DoodleDance" }
      ]
    },
    {
      id: "chemical-visualizer", title: "Chemical Parameter Visualizer", tag: "Full-stack web app",
      video: "media/videos/chemical-visualizer.mp4", loop: "media/videos/chemical-visualizer-loop.mp4", poster: "media/videos/chemical-visualizer.jpg",
desc: "A chemical equipment analysis application with both web and desktop interfaces. Upload engineering CSV datasets to explore flowrate, pressure and temperature parameters, view equipment-wise statistics, and generate PDF reports.",
      stats: [],
      points: [
  "<b>Dual applications:</b> Developed web and desktop versions that share a Django REST API and SQLite database.",
  "<b>Equipment analysis:</b> Uses Pandas to calculate statistical summaries and equipment-wise metrics, with interactive charts for flowrate, pressure and temperature.",
  "<b>Authentication and reports:</b> Implemented JWT-based sign-in, user-specific dataset management, upload history, and downloadable PDF reports."
],
      tech: ["React", "JavaScript", "Python", "Django", "SQLite"],
extraTech: ["PyQt5", "Pandas", "Chart.js", "Matplotlib", "JWT"],

links: [
  {
    label: "GitHub",
    url: "https://github.com/sahithi-kanjarla/Chemical-Equipment-Parameter-Visualizer.git"
  }
]
    },
    {
      id: "hemolink", title: "HemoLink", tag: "Group project · Blood donation platform", image: "media/projects/hemolink.png",
      desc: "A cloud-based blood donation platform that brings patients, donors, and volunteers together through role-based dashboards and a serverless AWS backend.",

  stats: [],

  points: [
    "Designed an <b>AWS serverless architecture</b> integrating Lambda, DynamoDB, and Cognito.",
    "<b>Role-based coordination:</b> Developed workflows to coordinate patients, donors, and volunteers through dedicated dashboards.",
    "<b>Authentication and data management:</b> Used Amazon Cognito for authentication and DynamoDB for storing platform data."
  ],
      tech: ["React.js", "AWS"], extraTech: ["AWS Lambda", "DynamoDB", "Amazon Cognito"], links: []
    },
    {
      // TODO: drop the screenshot at media/projects/greenswap.png (a green placeholder shows until then)
      id: "greenswap", title: "GreenSwap", tag: "AI shopping research agent (in progress)", image: "media/projects/greenswap.png", hue: ["#5d7a4f", "#a9c28b"],
desc: "An AI agent in development that helps users find sustainable alternatives to everyday products by searching shopping results and evaluating environmental claims against available evidence.",
      stats: [],
      points: [
  "<b>Adaptive search:</b> Identifies relevant environmental factors for a product and plans search strategies.",
  "<b>Evidence-based evaluation:</b> Classifies product claims as seller-stated, supported, conflicting, or unverified.",
  "<b>Product suitability:</b> Evaluates whether alternatives serve the same purpose as the original product.",
  "<b>Model integration:</b> Uses Gemini and Groq with fallback handling."
],
      tech: ["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI"], extraTech: ["Gemini", "Groq", "SerpApi"],
      links: [
        { label: "GitHub", url: "https://github.com/sahithi-kanjarla/GreenSwap.git" }
      ]
    },
    {
  id: "videomind",
  title: "VideoMind",
  tag: "Multilingual RAG Assistant",
  image: null,
  hue: ["#7f9d6a", "#c9d6a3"],

  desc: "An AI assistant that lets users ask questions about video and audio content and get answers grounded in their transcripts, including across languages.",

  stats: [],

  points: [
    "Built transcription workflows using <b>Whisper, Sarvam AI and YouTube Transcript API</b>.",
    "Experimented with MiniLM, Sarvam-assisted translation and BGE-M3 before selecting <b>multilingual E5</b> for retrieval.",
    "Implemented <b>RAG with ChromaDB and CrossEncoder reranking</b>.",
    "Added <b>follow-up question understanding and query rewriting</b> using Groq, with Gemini for answer generation."
  ],

  tech: ["Python", "FastAPI"],
  extraTech: ["ChromaDB", "Multilingual E5", "CrossEncoder", "Whisper", "Sarvam AI", "Gemini", "Groq"],

  links: [
    { label: "GitHub", url: "https://github.com/sahithi-kanjarla/Video_mind.git" }
  ]
},
    {
  id: "nutrisense",
  title: "NutriSense",
  tag: "AI-Powered Pantry & Nutrition Platform",
  image: "media/projects/nutrisense.png",
  hue: ["#d98b4a", "#f2c78f"],
  desc: "A digital pantry and nutrition platform that helps users manage ingredients, log meals, track nutritional intake and make informed food choices with AI-assisted recommendations.",
  stats: [],
  points: [
    "Built a <b>digital pantry and meal tracker</b> to manage ingredients, meals and nutritional intake.",
    "Integrated <b>Gemini AI</b> for meal recommendations based on available pantry ingredients.",
    "Added <b>personalized nutrition insights and AI-assisted diet balancing</b> to support users' nutrition goals."
  ],
  tech: ["React", "TypeScript", "Supabase"],
  extraTech: ["PostgreSQL", "Gemini API", "Tailwind CSS"],
  links: [
    { label: "GitHub", url: "https://github.com/sahithi-kanjarla/nutrisense2.git" }
  ]
},
    {
  id: "visionvoice",
  title: "VisionVoice AI",
  tag: "Assistive Computer Vision",
  image: "media/projects/visionvoice.png",
  hue: ["#5d7a4f", "#a9c28b"],
  desc: "An AI-powered assistive system that uses computer vision to understand surrounding scenes and provide audio descriptions for visually impaired users.",
  stats: [],
  points: [
    "Integrated <b>YOLOv8</b> for object detection, <b>BLIP</b> for image captioning, and <b>gTTS</b> to convert scene descriptions into audio."
  ],
  tech: ["Python", "OpenCV"],
  extraTech: ["YOLOv8", "BLIP", "gTTS"],
  links: []
},
    {
  id: "retail-dashboard",
  title: "Retail Sales Performance Dashboard",
  tag: "Power BI",
  image: "media/projects/retail-dashboard.png",
  hue: ["#e0b35a", "#f6e3b0"],
  desc: "An interactive dashboard exploring retail sales, profitability, customer activity, product performance, payment methods and regional trends.",
  stats: [],
  points: [
    "Transformed raw order data using <b>Power Query</b>, established data relationships, and created <b>DAX measures</b> and interactive visuals to analyse sales and profitability."
  ],
  tech: ["Power BI"],
  extraTech: ["Power Query", "DAX"],
  links: [
    { label: "GitHub", url: "https://github.com/sahithi-kanjarla/Retail_Sales_Performance_Dashboard.git" }
  ]
},
{
  id: "fashion-sales",
  title: "Fashion Store Sales Analysis",
  tag: "Excel Data Analysis",
  image: "media/projects/fashion-sales.png",
  hue: ["#c97b5a", "#f1c1a6"],
  desc: "An Excel-based analysis of annual fashion store sales, exploring customer purchasing patterns, regional performance, product categories and sales channels.",
  stats: [],
  points: [
    "Used <b>PivotTables and PivotCharts</b> to explore customer demographics, order status and sales trends, bringing the findings together in an interactive dashboard."
  ],
  tech: ["Excel"],
  extraTech: ["PivotTables", "PivotCharts"],
  links: [
    { label: "GitHub", url: "https://github.com/sahithi-kanjarla/Fashion-store-excel-dashboard.git" }
  ]
},
{
  id: "hr-analytics",
  title: "Employee Performance & Retention Analytics",
  tag: "Power BI",
  image: "media/projects/hr-analytics.png",
  hue: ["#6f8f8a", "#bcd3c6"],
  desc: "An HR analytics dashboard exploring employee attrition, workforce demographics, performance patterns and retention trends.",
  stats: [],
  points: [
    "Built an interactive <b>Power BI dashboard</b> to examine attrition patterns, compare workforce segments and explore factors associated with employee retention."
  ],
  tech: ["Power BI"],
  extraTech: [],
  links: [
    { label: "GitHub", url: "https://github.com/sahithi-kanjarla/HR-Analytics-Dashboard.git" }
  ]
},
{
  id: "smart-cane",
  title: "Smart Cane Stick",
  tag: "IoT & Assistive Technology",
  video: "media/videos/smart-cane.mp4",
  loop: "media/videos/smart-cane-loop.mp4",
  poster: "media/videos/smart-cane.jpg",
  desc: "An assistive walking stick that detects nearby obstacles using an ultrasonic sensor and alerts the user through an audible buzzer.",
  stats: [],
  points: [
    "Used an <b>ultrasonic sensor</b> to measure the distance to nearby obstacles.",
    "Programmed an <b>Arduino Uno</b> to trigger a buzzer when an obstacle comes within a set distance.",
    "Built as an assistive technology project using embedded systems and sensor-based detection."
  ],
  tech: ["Arduino"],
  extraTech: ["Ultrasonic Sensor", "Buzzer"],
  links: [
    { label: "GitHub", url: "https://github.com/sahithi-kanjarla/Smart-Cane-Stick.git" }
  ]
},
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
    "Founded the <b>Google Developer Groups on Campus</b> chapter at ICFAI Foundation for Higher Education and built its founding core team of <b>7 members</b>.",
    "Grew the community to <b>70+ members</b> by organizing technical events, fun tech activities and <b>study jams</b> .",
    "Led the chapter's activities throughout the <b>2024–2025 academic year</b>."
  ]
    },
    {
  id: "wtm",
  title: "Google Women Techmakers",
  role: "Event Volunteer",
  time: "",
  mono: "WTM",
  logo: "media/leadership/wtm-logo.png",
  image: "media/leadership/wtm.jpg",
  blurb: "Supported event management and attendee coordination.",
  text: [
    "Volunteered at a <b>Google Women Techmakers</b> event, helping with event coordination, registrations, on-ground arrangements and conducting icebreaker activities."
  ]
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
  {
    g: "Programming Languages",
    items: ["Python", "Java", "JavaScript", "SQL"]
  },
  {
    g: "Frontend & Backend",
    items: ["HTML", "CSS", "React.js", "Django", "FastAPI", "REST APIs"]
  },
  {
    g: "Cloud & Databases",
    items: ["AWS", "MySQL", "PostgreSQL", "Supabase"]
  },
  {
    g: "Tools & Platforms",
    items: ["Git", "GitHub", "Postman", "Power BI", "Excel"]
  },
  {
    g: "Core CS",
    items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"]
  },
  {
    g: "AI & Machine Learning",
    items: ["Generative AI", "LLMs", "RAG", "Agentic AI", "Prompt Engineering"]
  }
],

  education: [
    { n: "B.Tech, Computer Science & Engineering", logo: "media/logos/icfai-tech.png", mono: "IT", s: "ICFAI Tech, Hyderabad", t: "2022 – 2026", v: "8.74", u: "CGPA" },
    { n: "Intermediate (Class XII)", logo: "media/logos/sri-chaitanya.png", mono: "SC", s: "Sri Chaitanya Educational Institutions", t: "2020 – 2022", v: "97.6%", u: "" },
    { n: "Senior Secondary (Class X)", logo: "media/logos/kendriya-vidyalaya.png", mono: "KV", s: "Kendriya Vidyalaya", t: "2020", v: "91.4%", u: "" }
  ],

  /* Fun mode galleries: files are media/fun/<folder>/1.jpg, 2.jpg, … */
  fun: { art: 21, crafts: 6 },

  /* Tech name → local icon file (media/icons/<file>.svg). No match = text chip. */
  icons: {
    "Python": "python", "Java": "java", "JavaScript": "javascript", "TypeScript": "typescript",
    "React": "react", "React.js": "react", "HTML": "html5", "CSS": "css3", "Django": "django",
    "FastAPI": "fastapi", "Docker": "docker", "Tailwind CSS": "tailwindcss", "SQLite": "sqlite",
    "Node.js": "nodejs", "pandas": "pandas", "Vite": "vitejs", "MySQL": "mysql", "AWS": "aws",
    "Git": "git", "GitHub": "github", "GitHub Actions": "githubactions", "Postman": "postman",
    "PHP": "php", "Bootstrap": "bootstrap", "OpenCV": "opencv", "Arduino Uno": "arduino",
    "Supabase": "supabase", "SQL": "microsoftsqlserver", "Power BI": "powerbi", "PyTorch": "pytorch"
  }
};
