export const personalInfo = {
  name: "Sudhiksha Prabhakar",
  roleTitle: "Computer Science Engineering Student",
  typingRoles: [
    "Full-Stack Developer",
    "AI & GenAI Enthusiast",
    "MERN Stack Developer",
    "Java Programmer",
    "Data Analytics Enthusiast"
  ],
  bio: [
    "I like building things that make people say, \"Wait... you made this?\"",
    "From AI-powered applications and data analytics dashboards to full-stack platforms and backend services, I enjoy taking an idea from a blank screen to a working product.",
    "My playground includes Java, Python, React, Node.js, MongoDB, SQL, REST APIs, Git, and cloud platforms. When I'm not coding, I'm probably debugging, learning a new framework, or pretending one more LeetCode problem won't take an hour.",
    "I'm always curious, always building, and always looking for the next interesting problem to solve."
  ],
  email: "sudhikshap3@gmail.com",
  phone: "+91 7019896429",
  location: "Bengaluru, Karnataka, India",
  github: "https://github.com/sudhiksha-prabhakar",
  linkedin: "https://linkedin.com/in/sudhikshap",
  profileImage: "/profile.jpg",
  lastUpdated: "August 2026",
  resumeUrl: "#resume"
};

export const stats = [
  { label: "Projects Completed", value: 12, suffix: "+", description: "Real-world web & AI projects" },
  { label: "Technologies Mastered", value: 15, suffix: "+", description: "Languages, frameworks & tools" },
  { label: "Certifications", value: 10, suffix: "+", description: "AWS, Cloud, Anthropic & Full Stack" },
  { label: "LeetCode & DSA Solved", value: 100, suffix: "+", description: "Data Structures & Algorithms" }
];

export const education = [
  {
    institution: "Jyothy Institute of Technology, Bengaluru",
    degree: "B.E. Computer Science & Engineering",
    period: "2023 – 2027",
    score: "GPA: 8.91 / 10",
    details: "Focusing on Software Development, Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, and Artificial Intelligence."
  },
  {
    institution: "National PU College, Bengaluru",
    degree: "Pre-University Course (PCMB)",
    period: "2021 – 2023",
    score: "92.8%",
    details: "Completed Pre-University education with distinctions in Physics, Chemistry, Mathematics, and Computer Science."
  },
  {
    institution: "National High School, Bengaluru",
    degree: "Secondary School Leaving Certificate (SSLC)",
    period: "2021",
    score: "90.0%",
    details: "Strong foundation in mathematics and science with distinction performance."
  }
];

export const skillCategories = [
  {
    name: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Python", level: 92, icon: "SiPython", category: "Python" },
      { name: "Java", level: 88, icon: "FaJava", category: "Java" },
      { name: "C / C++", level: 82, icon: "SiCplusplus", category: "Languages" },
      { name: "JavaScript (ES6+)", level: 90, icon: "SiJavascript", category: "Web" },
      { name: "SQL", level: 88, icon: "SiMysql", category: "Database" },
      { name: "PHP", level: 80, icon: "SiPhp", category: "Web" }
    ]
  },
  {
    name: "Web Technologies & Frameworks",
    icon: "Layout",
    skills: [
      { name: "React.js", level: 90, icon: "SiReact", category: "MERN" },
      { name: "Node.js & Express.js", level: 85, icon: "SiNodedotjs", category: "MERN" },
      { name: "HTML5 & CSS3", level: 95, icon: "SiHtml5", category: "Web" },
      { name: "Tailwind CSS & Bootstrap", level: 90, icon: "SiTailwindcss", category: "Web" },
      { name: "Streamlit", level: 85, icon: "SiStreamlit", category: "Python" }
    ]
  },
  {
    name: "AI / ML & GenAI Integration",
    icon: "BrainCircuit",
    skills: [
      { name: "Gemini API & OpenAI", level: 88, icon: "SiGoogle", category: "AI" },
      { name: "OpenCV & YOLO", level: 85, icon: "SiOpencv", category: "AI" },
      { name: "PyTorch & Speech Recognition", level: 80, icon: "BrainCircuit", category: "AI" },
      { name: "Pandas, NumPy & Matplotlib", level: 85, icon: "SiPandas", category: "Python" }
    ]
  },
  {
    name: "Databases, Cloud & Hardware Tools",
    icon: "Database",
    skills: [
      { name: "MySQL & MongoDB", level: 88, icon: "SiMongodb", category: "MERN" },
      { name: "AWS (Amazon Web Services)", level: 80, icon: "FaAws", category: "Cloud" },
      { name: "GCP (Google Cloud Platform)", level: 78, icon: "SiGooglecloud", category: "Cloud" },
      { name: "Raspberry Pi & Git/GitHub", level: 85, icon: "FaGithub", category: "Tools" }
    ]
  }
];

export const experienceData = [
  {
    role: "Student Placement Coordinator",
    company: "Jyothy Institute of Technology",
    period: "2024 – Present",
    type: "Leadership / Coordination",
    location: "Bengaluru, India",
    description: "Coordinated end-to-end campus recruitment drives, acting as a crucial liaison between top tech recruiters and final-year students.",
    highlights: [
      "Organized recruitment drives for over 20+ visiting tech companies.",
      "Managed recruiter relationships, interview scheduling, logistics, and candidate screening.",
      "Facilitated student training sessions for technical interviews, resume building, and mock tests."
    ],
    skillsUsed: ["Leadership", "Communication", "Event Management", "Recruitment Coordination"]
  },
  {
    role: "Full Stack Development Trainee (Virtual)",
    company: "CodeAlpha",
    period: "2024",
    type: "Internship / Training",
    location: "Remote",
    description: "Completed hands-on full-stack development training focusing on real-world web application development using modern frameworks.",
    highlights: [
      "Built responsive, accessible web applications with clean frontend component architectures.",
      "Implemented RESTful APIs, JWT authentication, and backend database integrations.",
      "Collaborated with peers via version control (Git/GitHub) following industry best practices."
    ],
    skillsUsed: ["React.js", "Node.js", "Express.js", "MongoDB", "Git"]
  }
];

export const projectsData = [
  {
    id: "sightsense-ai",
    title: "SightSense – AI Powered Visual System",
    subtitle: "Real-Time Visual Interpretation for Visually Impaired (Major Academic Project)",
    category: "AI",
    tags: ["AI", "Python", "OpenCV", "YOLO", "PyTorch", "Raspberry Pi", "Text-to-Speech"],
    featured: true,
    image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=1200&auto=format&fit=crop",
    shortDescription: "Assistive system for visually impaired users that detects objects in real time and provides voice feedback.",
    fullDescription: "SightSense is a major academic research project engineered to empower visually impaired individuals. Combining edge computer vision (YOLOv8 + OpenCV) hosted on Raspberry Pi hardware, it detects obstacle locations, depth cues, and text signs in real-time, converting them into natural spoken audio feedback.",
    features: [
      "Real-time object detection and spatial classification using optimized YOLO and OpenCV models.",
      "PyTorch neural network inference running efficiently on Raspberry Pi edge hardware.",
      "Text-to-Speech (TTS) audio synthesizer delivering clear, contextual voice cues.",
      "Obstacle distance estimation and auditory warnings for safe navigation.",
      "Published research paper detailing system architecture and low-latency computer vision pipeline."
    ],
    techStack: ["Python", "OpenCV", "YOLO", "PyTorch", "Raspberry Pi", "Text-to-Speech"],
    architecture: "Raspberry Pi camera input -> OpenCV video frame preprocessing -> YOLO/PyTorch object detection inference -> Distance math engine -> Text-to-Speech audio synthesizer output.",
    challenges: "Optimizing YOLO neural network weights to achieve high FPS inference on resource-constrained Raspberry Pi hardware without frame drop.",
    learnings: "Advanced computer vision, model quantization, edge device hardware integration, and accessibility engineering.",
    github: "https://github.com/sudhiksha-prabhakar/sightsense-ai",
    demo: "#",
    timeline: "4 Months (2024)"
  },
  {
    id: "monday-bi-agent",
    title: "Monday.com BI Agent",
    subtitle: "AI-Powered Business Intelligence Assistant",
    category: "AI",
    tags: ["AI", "FastAPI", "Python", "Monday.com API", "Gemini AI", "REST APIs"],
    featured: true,
    image: "/projects/monday-bi-agent.png",
    shortDescription: "AI-powered business intelligence assistant integrating with Monday.com API to analyze workspace data and answer natural language queries.",
    fullDescription: "Developed an AI-powered business intelligence assistant that integrates with the Monday.com API to analyze workspace data and answer natural language queries. Leveraged Gemini AI to generate actionable insights, automate reporting, and simplify project analytics through a scalable FastAPI backend.",
    features: [
      "AI-powered natural language query analysis and contextual workspace intent extraction.",
      "Seamless Monday.com GraphQL & REST API integration for real-time board item fetching.",
      "Real-time data insights, automated executive summary reporting, and KPI metric calculation.",
      "Scalable RESTful backend architecture built with Python and FastAPI asynchronous endpoints."
    ],
    techStack: ["FastAPI", "Python", "Monday.com API", "Gemini AI", "REST APIs"],
    architecture: "Natural Language Query -> FastAPI Backend Gateway -> Monday.com API Data Retrieval -> Gemini AI Analytics Engine -> Automated Insights Output.",
    challenges: "Handling complex GraphQL query pagination across Monday.com boards while ensuring low-latency prompt execution with Gemini AI.",
    learnings: "Mastered GraphQL API integration, building asynchronous BI analytics microservices, and crafting domain-specific LLM data processing pipelines.",
    github: "https://github.com/sudhiksha-prabhakar/monday-bi-agent",
    demo: "#",
    timeline: "2026"
  },
  {
    id: "ai-interview-copilot",
    title: "AI Interview Copilot",
    subtitle: "Adaptive Mock Interview & Candidate Prep Platform",
    category: "AI",
    tags: ["AI", "Python", "FastAPI", "React", "Gemini AI", "PostgreSQL", "JWT"],
    featured: true,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop",
    shortDescription: "Full-stack AI mock interview platform featuring adaptive difficulty, resume ATS parsing, automated answer grading, and PDF report generation.",
    fullDescription: "AI Interview Copilot is a production-quality, full-stack mock interview platform designed to prepare candidates for technical recruitment rounds. It extracts skill graphs from uploaded PDF/DOCX resumes, generates adaptive interview questions matching target profiles, evaluates candidate answers across multiple coaching dimensions, and delivers downloadable PDF reports with recruiter-ready employability scores.",
    features: [
      "Secure Auth Gateway with JWT validation and bcrypt password salting.",
      "Resume ATS Stack Extractor parsing PDF/DOCX attachments into structured skill graphs.",
      "Adaptive Mock Interview Simulator using Google Gemini AI for Easy/Medium/Hard difficulty scaling.",
      "Coaching Scoreboards grading responses across Technical, Communication, Problem Solving, Confidence, and Completeness.",
      "Employability PDF Reports generated dynamically using ReportLab with detailed transcripts and study roadmaps.",
      "Analytics Dashboard rendering practice heatmaps, progress trends, and company readiness trackers."
    ],
    techStack: ["React (Vite)", "Tailwind CSS", "FastAPI", "Python", "Google Gemini API", "ReportLab", "PostgreSQL", "JWT"],
    architecture: "React SPA frontend -> FastAPI backend REST gateway -> Gemini LLM API integration & resume file parser -> PostgreSQL database & ReportLab PDF generator.",
    challenges: "Calibrating Gemini prompt pipelines to output deterministic JSON scoring formats and implementing real-time adaptive difficulty scaling during session execution.",
    learnings: "Mastered full-stack LLM application engineering, async FastAPI architecture, prompt design, structured JSON output validation, and PDF report generation.",
    github: "https://github.com/sudhiksha-prabhakar/ai-interview-copilot",
    demo: "https://ai-interview-copilot-sigma.vercel.app",
    timeline: "2026"
  },
  {
    id: "airbnb-clone",
    title: "Airbnb Clone",
    subtitle: "Full-Stack MERN Property Rental Platform",
    category: "MERN",
    tags: ["MERN", "MongoDB", "Express.js", "React", "Node.js", "Web"],
    featured: true,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
    shortDescription: "A full-stack property rental platform with user authentication, property listings, search, filtering, and responsive UI.",
    fullDescription: "A comprehensive MERN stack platform mimicking core Airbnb capabilities. Allows hosts to publish property listings with images, amenities, and location details, while travelers can search, filter, check availability, and place bookings securely.",
    features: [
      "User Authentication & Authorization using JWT (JSON Web Tokens) and bcrypt hashing.",
      "Property Listings CRUD with multi-image upload and location tags.",
      "Interactive Booking System with date conflict prevention and cost calculation.",
      "Search & Filtering by location, price range, property type, and amenity tags.",
      "Responsive React UI designed with custom modern components and smooth state management."
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "JWT"],
    architecture: "React Single Page Application communicating via RESTful API routes with Express/Node server connected to MongoDB Atlas for persistence.",
    challenges: "Handling complex date range overlaps during booking validation and ensuring optimal state sync between cart, booking, and user profile components.",
    learnings: "Mastered MERN architecture, secure JWT session management, custom database schemas, and state normalization.",
    github: "https://github.com/sudhiksha-prabhakar/airbnb",
    demo: "https://airbnb-cyan-gamma.vercel.app",
    timeline: "2.5 Months (2024)"
  },
  {
    id: "green-city-simulator",
    title: "Green City Simulator – AI Solar Planning",
    subtitle: "AI-Powered Microgrid & Solar Energy Generation Estimation",
    category: "AI",
    tags: ["AI", "Python", "Streamlit", "Gemini AI", "Google Maps API", "MySQL"],
    featured: true,
    image: "https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1200&auto=format&fit=crop",
    shortDescription: "AI-powered application that recommends optimal solar panel placement and estimates energy generation using maps and AI.",
    fullDescription: "Green City Simulator is an intelligent sustainability decision-support tool. It processes geographical and consumption parameters, leverages Gemini AI for climate and irradiance estimations, and generates accurate solar panel sizing, ROI forecasts, and microgrid distribution strategies.",
    features: [
      "AI-assisted solar panel sizing and angle recommendation using Gemini API.",
      "Google Maps API integration for spatial rooftop location mapping and irradiance calculation.",
      "Microgrid energy output and financial ROI calculator with custom tariff structures.",
      "MySQL database integration to track historical simulations and city energy metrics.",
      "Interactive Streamlit dashboard with real-time visual charts and interactive sliders."
    ],
    techStack: ["Python", "Streamlit", "Gemini AI", "Google Maps API", "MySQL", "Pandas"],
    architecture: "Frontend built with Streamlit rendering interactive charts -> Backend Python microservices calling Gemini API and Google Maps API for spatial solar analytics -> MySQL database storing user scenarios.",
    challenges: "Calibrating Gemini AI prompt parameters to return structured JSON energy estimations while preventing latency bottlenecks.",
    learnings: "Deepened expertise in prompt engineering, integrating LLM APIs into Python analytical pipelines, and building clean data visualization UIs.",
    github: "https://github.com/sudhiksha-prabhakar/GreenCity",
    demo: "#",
    timeline: "3 Months (2024)"
  },
  {
    id: "ecommerce-django",
    title: "Django E-Commerce Platform",
    subtitle: "Full-Stack Online Retail & Shopping Store",
    category: "Web",
    tags: ["Python", "Django", "SQLite", "PostgreSQL", "Bootstrap", "Web"],
    featured: false,
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1200&auto=format&fit=crop",
    shortDescription: "A feature-rich e-commerce store built with Django including product catalog, shopping cart, user accounts, and checkout workflows.",
    fullDescription: "A full-featured web application engineered with Python and Django framework. Includes customer user registration, interactive product catalogue, cart management, order placement system, payment flow integration, and custom Django Admin portal for product inventory control.",
    features: [
      "Dynamic Product Catalog with category filtering, search, and detail views.",
      "Shopping Cart & Checkout system with real-time price calculations and order summaries.",
      "User Authentication with account profile registration, login, and order history.",
      "Django ORM Relational Schema mapping products, categories, users, orders, and order items.",
      "Admin Portal for inventory management, stock updates, and order status management."
    ],
    techStack: ["Python", "Django", "HTML5", "CSS3", "JavaScript", "SQLite / PostgreSQL", "Bootstrap"],
    architecture: "Django MVT (Model-View-Template) architectural pattern powered by Django ORM connected to relational SQL database.",
    challenges: "Implementing session-based shopping carts for unauthenticated guests and transitioning seamless order records upon login.",
    learnings: "Deepened expertise in Django framework, relational database models, authentication decorators, and backend web security.",
    github: "https://github.com/sudhiksha-prabhakar/ecommerce-django",
    demo: "#",
    timeline: "2025"
  },
  {
    id: "mini-social-app",
    title: "Mini Social Media Platform",
    subtitle: "Express.js & Web Social Networking App",
    category: "Web",
    tags: ["JavaScript", "Express.js", "Node.js", "HTML", "CSS", "Web"],
    featured: false,
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop",
    shortDescription: "A lightweight social networking app built with Express.js enabling post feeds, user profiles, and real-time updates.",
    fullDescription: "A mini social media application created to provide core social interaction capabilities. Enables users to publish posts, interact with continuous feed updates, view user profile pages, and handle simple status interactions.",
    features: [
      "Interactive Post Feed displaying user posts and activity updates.",
      "User Profile pages displaying individual posts and bio details.",
      "RESTful Express.js route controllers managing post creation and retrieval.",
      "Clean, modern UI designed with Vanilla CSS and responsive HTML5 structures."
    ],
    techStack: ["Node.js", "Express.js", "JavaScript", "HTML5", "CSS3"],
    architecture: "Node/Express backend handling REST routing and server-side logic -> HTML/CSS client rendering interactive social feed.",
    challenges: "Structuring RESTful route handlers for clean URL parameter handling and state updates.",
    learnings: "Hands-on experience in backend Express.js route architecture, middleware implementation, and web component styling.",
    github: "https://github.com/sudhiksha-prabhakar/mini-social-app",
    demo: "#",
    timeline: "2025"
  },
  {
    id: "leetcode-solutions",
    title: "LeetCode & DSA Solutions Library",
    subtitle: "Collection of 100+ Data Structures & Algorithms Solutions",
    category: "Web",
    tags: ["Python", "C++", "Java", "DSA", "Algorithms", "LeetCode"],
    featured: true,
    image: "https://images.unsplash.com/photo-1516116211223-48a989688602?q=80&w=1200&auto=format&fit=crop",
    shortDescription: "Curated repository of 100+ optimized algorithmic solutions on LeetCode.",
    fullDescription: "A structured codebase repository compiling well-documented solutions for 100+ Data Structures and Algorithms problems solved on LeetCode and competitive programming platforms. Covers Arrays, Strings, Hashing, Two Pointers, Trees, Graphs, Dynamic Programming, and Backtracking.",
    features: [
      "100+ Verified Solutions with optimal time and space complexity annotations.",
      "Category breakdown covering Arrays, Graphs, Dynamic Programming, Recursion, and Sorting.",
      "Multi-language code implementations written in Python, C++, and Java.",
      "Unit test cases and runtime benchmarks included for algorithmic verification."
    ],
    techStack: ["Python", "C++", "Java", "DSA", "Algorithms"],
    architecture: "Modular directory organization categorized by problem difficulty (Easy, Medium, Hard) and data structure topic.",
    challenges: "Optimizing algorithmic space complexity and achieving optimal runtime percentiles on competitive judge systems.",
    learnings: "Mastery of fundamental data structures, memory complexity optimization, and problem-solving patterns.",
    github: "https://github.com/sudhiksha-prabhakar/leetcode-solutions",
    demo: "https://leetcode.com/sudhikshap",
    timeline: "Ongoing (2024 - Present)"
  },
  {
    id: "podcast-summarizer",
    title: "Podcast Summarizer",
    subtitle: "AI Audio Transcription & Automated NLP Summary Generator",
    category: "AI",
    tags: ["AI", "Python", "Speech Recognition", "NLP", "Python"],
    featured: false,
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1200&auto=format&fit=crop",
    shortDescription: "Converts podcast audio into text and generates concise summaries using speech recognition and NLP.",
    fullDescription: "Podcast Summarizer automates the tedious task of listening to long audio podcasts. Uploading an audio file (MP3/WAV) converts speech to text, extracts key discussion topics, and generates bulleted executive summaries using state-of-the-art Natural Language Processing models.",
    features: [
      "Speech-to-Text conversion with high precision audio transcription.",
      "NLP text summarization using extractive and abstractive language models.",
      "Key topics extraction and bullet-point highlight generation.",
      "Audio timestamp indexing linked directly to transcript summaries.",
      "Clean web export format for quick reading and archiving."
    ],
    techStack: ["Python", "Speech Recognition", "NLP", "NLTK", "Transformers", "Streamlit"],
    architecture: "Audio File Input -> Speech Recognition STT Engine -> Text Normalization & Tokenization -> NLP Transformer Summarizer -> Interactive Streamlit UI.",
    challenges: "Handling background noise in podcast audio and splitting long audio files into chunked buffers for continuous Speech-to-Text processing.",
    learnings: "Hands-on experience with audio DSP, speech recognition models, NLP tokenization, and text summarization algorithms.",
    github: "https://github.com/sudhiksha-prabhakar/podcast-summarizer",
    demo: "#",
    timeline: "1.5 Months (2024)"
  },
  {
    id: "census-management",
    title: "Census Management System",
    subtitle: "Relational Database Citizen Record System",
    category: "Web",
    tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Web"],
    featured: false,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
    shortDescription: "Web application for managing citizen census records with CRUD operations and database integration.",
    fullDescription: "A comprehensive web portal designed for municipal census data entry, record management, and demographic reporting. Provides administrative user authentication, citizen profile creation, family relationship mapping, and SQL query filters.",
    features: [
      "Full CRUD operations for citizen demographic records and household census details.",
      "MySQL relational database schema with foreign key constraints across households and citizens.",
      "Administrative authentication and role-based data modification access.",
      "Filter and search records by state, district, age bracket, and employment status.",
      "Data export functionality generating tabular reports for demographic analysis."
    ],
    techStack: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    architecture: "Client HTML/CSS/JS frontend -> Apache Server running PHP backend scripts -> MySQL database management system.",
    challenges: "Designing normalized relational schemas that handle multi-member household relationships cleanly without data redundancy.",
    learnings: "Mastered PHP server-side processing, SQL relational database design, data validation, and web security against SQL injection.",
    github: "https://github.com/sudhiksha-prabhakar/census-management-system",
    demo: "#",
    timeline: "2 Months (2023)"
  },
  {
    id: "resume-portfolio",
    title: "Resume Portfolio Website",
    subtitle: "Modern, Interactive Personal Showcase Platform",
    category: "Web",
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion", "MERN", "Web"],
    featured: true,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop",
    shortDescription: "Personal portfolio showcasing skills, projects, certifications, and resume with interactive CLI terminal & AI chatbot.",
    fullDescription: "This state-of-the-art interactive portfolio website built with React 18, Vite, and Tailwind CSS. Features an interactive CLI terminal widget, SudhiBot AI assistant, smooth scroll animations, glassmorphism UI, project case study modals, and dark/light themes.",
    features: [
      "Interactive CLI Terminal supporting `help`, `about`, `projects`, `skills`, `gpa`, and `contact` commands.",
      "Embedded SudhiBot AI Chatbot equipped with resume knowledge base for instantaneous candidate evaluation.",
      "Filterable Projects section with expand modal case studies and image carousels.",
      "Dark / Light theme mode with localStorage persistence.",
      "Zero-lag hardware-accelerated custom cursor and lightweight particle canvas background."
    ],
    techStack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "React Icons"],
    architecture: "Modular React component hierarchy -> Tailwind CSS styling design system -> Hardware-accelerated canvas and cursor background animations -> Stateful AI & CLI modal widgets.",
    challenges: "Optimizing 60fps frame rates and zero-lag custom cursor rendering while embedding rich Framer Motion micro-animations.",
    learnings: "Refined modern React application architecture, performance optimization techniques, and user interface design.",
    github: "https://github.com/sudhiksha-prabhakar/resume-website",
    demo: "#",
    timeline: "1 Month (2024)"
  }
];

export const certificationsData = [
  {
    title: "AWS Academy Graduate – Cloud Developing",
    issuer: "AWS Academy",
    date: "2024",
    icon: "FaAws",
    skillsCovered: "Cloud computing fundamentals, AWS services, application deployment, cloud development concepts.",
    description: "Cloud computing fundamentals, AWS services, application deployment, cloud development concepts."
  },
  {
    title: "Google Cloud Foundation Certification",
    issuer: "Google Cloud",
    date: "2024",
    icon: "SiGooglecloud",
    skillsCovered: "Google Cloud Platform (GCP), compute, storage, networking, IAM, cloud fundamentals.",
    description: "Google Cloud Platform (GCP), compute, storage, networking, IAM, cloud fundamentals."
  },
  {
    title: "Full Stack Programming (HTML, CSS, Java, JavaScript)",
    issuer: "Training Institute",
    date: "2024",
    icon: "Code2",
    skillsCovered: "Frontend development (HTML, CSS, JavaScript), Core Java, web application development.",
    description: "Frontend development (HTML, CSS, JavaScript), Core Java, web application development."
  },
  {
    title: "Core Java",
    issuer: "Training Institute",
    date: "2024",
    icon: "FaJava",
    skillsCovered: "OOP, classes, objects, inheritance, polymorphism, exception handling, collections, file handling.",
    description: "OOP, classes, objects, inheritance, polymorphism, exception handling, collections, file handling."
  },
  {
    title: "JDBC & GUI Fundamentals",
    issuer: "Training Institute",
    date: "2024",
    icon: "SiMysql",
    skillsCovered: "Java Database Connectivity (JDBC), MySQL integration, Swing/AWT GUI development.",
    description: "Java Database Connectivity (JDBC), MySQL integration, Swing/AWT GUI development."
  },
  {
    title: "Advanced Python Programming",
    issuer: "Training Institute",
    date: "2023",
    icon: "SiPython",
    skillsCovered: "Python programming, modules, file handling, OOP, advanced concepts, automation.",
    description: "Python programming, modules, file handling, OOP, advanced concepts, automation."
  },
  {
    title: "Data Exchange Formats – XML & JSON",
    issuer: "Training Institute",
    date: "2024",
    icon: "FiLayers",
    skillsCovered: "XML, JSON, parsing, API data formats, data serialization.",
    description: "XML, JSON, parsing, API data formats, data serialization."
  },
  {
    title: "Introduction to Claude",
    issuer: "Anthropic",
    date: "2024",
    icon: "BrainCircuit",
    skillsCovered: "Fundamentals of Claude AI, prompt engineering, AI-assisted workflows.",
    description: "Fundamentals of Claude AI, prompt engineering, AI-assisted workflows."
  },
  {
    title: "Claude 101",
    issuer: "Anthropic",
    date: "2024",
    icon: "BrainCircuit",
    skillsCovered: "Claude basics, effective prompting, reasoning techniques.",
    description: "Claude basics, effective prompting, reasoning techniques."
  },
  {
    title: "Claude Platform 101",
    issuer: "Anthropic",
    date: "2024",
    icon: "BrainCircuit",
    skillsCovered: "Using the Claude platform, APIs, integrations, developer workflow.",
    description: "Using the Claude platform, APIs, integrations, developer workflow."
  },
  {
    title: "Claude Code 101",
    issuer: "Anthropic",
    date: "2024",
    icon: "BrainCircuit",
    skillsCovered: "AI-assisted coding, debugging, software development with Claude.",
    description: "AI-assisted coding, debugging, software development with Claude."
  }
];

export const codingProfiles = [
  {
    name: "GitHub",
    username: "@sudhiksha-prabhakar",
    icon: "FaGithub",
    stats: "20+ Repositories | Active Contributions",
    color: "from-slate-700 to-slate-900",
    url: "https://github.com/sudhiksha-prabhakar",
    badge: "Active Contributor",
    highlights: ["MERN Stack Apps", "Python AI Scripts", "SQL Analytics"]
  },
  {
    name: "LeetCode",
    username: "@sudhikshap",
    icon: "SiLeetcode",
    stats: "100+ Problems Solved | DSA Mastery",
    color: "from-amber-600 to-yellow-600",
    url: "https://leetcode.com/sudhikshap",
    badge: "Active Solved",
    highlights: ["Array & Hashing", "Trees & Graphs", "Dynamic Programming"]
  }
];

export const currentlyLearning = [
  { name: "Next.js 14 & App Router", category: "Frontend Framework", progress: 85, icon: "SiNextdotjs" },
  { name: "Docker & Containerization", category: "DevOps / Cloud", progress: 75, icon: "SiDocker" },
  { name: "Advanced LangChain & RAG", category: "Generative AI", progress: 80, icon: "BrainCircuit" },
  { name: "System Design & Microservices", category: "Architecture", progress: 70, icon: "Server" },
  { name: "GraphQL & Prisma ORM", category: "API / Database", progress: 65, icon: "SiGraphql" }
];

export const achievements = [
  {
    title: "SightSense - Major Academic AI Research",
    category: "Academic & Research",
    date: "2024",
    icon: "BookOpen",
    description: "Developed and published research on SightSense — an AI-powered real-time visual interpretation system for visually impaired users."
  },
  {
    title: "B.E. Computer Science GPA 8.91 / 10",
    category: "Academic Excellence",
    date: "2023 - 2027",
    icon: "Award",
    description: "Consistently maintained top-tier academic performance throughout B.E. Computer Science at Jyothy Institute of Technology."
  },
  {
    title: "Student Placement Coordinator",
    category: "Leadership",
    date: "2024",
    icon: "Users",
    description: "Selected to lead and coordinate end-to-end placement drives for 20+ visiting tech companies at college level."
  },
  {
    title: "Volunteer & Event Coordinator",
    category: "Extra-Curricular",
    date: "2023 - 2024",
    icon: "Trophy",
    description: "Active volunteer for CSI Programmers' Day and lead coordinator for Pranati College Cultural Fest."
  }
];
