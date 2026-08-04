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
  bio: "Final-year B.E. CSE student with a strong academic record (GPA 8.91) and hands-on experience in full-stack development, data analytics, and AI integration. Proficient in Java, Python, and the MERN stack. Seeking SDE, Full-Stack, or Data engineering roles to contribute and grow professionally.",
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
  { label: "Projects Completed", value: 10, suffix: "+", description: "Real-world web & AI projects" },
  { label: "Technologies Mastered", value: 15, suffix: "+", description: "Languages, frameworks & tools" },
  { label: "Certifications", value: 5, suffix: "+", description: "AWS, Cloud, Anthropic & Full Stack" },
  { label: "LeetCode & DSA Solved", value: 250, suffix: "+", description: "Data Structures & Algorithms" }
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
    github: "https://github.com/sudhiksha-prabhakar/airbnb-clone-mern",
    demo: "#",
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
    github: "https://github.com/sudhiksha-prabhakar/green-city-simulator",
    demo: "#",
    timeline: "3 Months (2024)"
  },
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
    issuer: "Amazon Web Services (AWS)",
    date: "2024",
    icon: "FaAws",
    badgeColor: "from-amber-500 to-orange-600",
    description: "Hands-on expertise in AWS cloud services, IAM security, EC2 deployment, S3 storage, Lambda serverless functions, and CloudFormation.",
    credentialUrl: "https://aws.amazon.com/training/"
  },
  {
    title: "Google Cloud Foundation Certification",
    issuer: "Google Cloud Platform (GCP)",
    date: "2024",
    icon: "SiGooglecloud",
    badgeColor: "from-blue-500 to-indigo-600",
    description: "Core cloud architecture concepts, Compute Engine, BigQuery analytics, Google Cloud storage, and DevOps fundamentals.",
    credentialUrl: "https://cloud.google.com/certification"
  },
  {
    title: "Full Stack Programming (MERN & Java)",
    issuer: "Industry Certification",
    date: "2023 - 2024",
    icon: "Code2",
    badgeColor: "from-emerald-500 to-teal-600",
    description: "Comprehensive mastery in HTML5, CSS3, JavaScript ES6+, React.js, Node.js, Java OOP, and RESTful API engineering.",
    credentialUrl: "#"
  },
  {
    title: "Claude 101, Platform 101 & Claude Code 101",
    issuer: "Anthropic",
    date: "2024",
    icon: "BrainCircuit",
    badgeColor: "from-purple-500 to-pink-600",
    description: "Advanced AI prompt engineering, API integrations, agentic workflows, and LLM application development certified by Anthropic.",
    credentialUrl: "https://anthropic.com"
  },
  {
    title: "Advanced Python Programming",
    issuer: "Specialization Certificate",
    date: "2023",
    icon: "SiPython",
    badgeColor: "from-yellow-500 to-amber-600",
    description: "Deep dive into Python object-oriented programming, data structures, file I/O, decorators, generators, and data analytics libraries.",
    credentialUrl: "#"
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
    stats: "250+ Problems Solved | DSA Mastery",
    color: "from-amber-600 to-yellow-600",
    url: "https://leetcode.com/sudhikshap",
    badge: "50+ Days Streak",
    highlights: ["Array & Hashing", "Trees & Graphs", "Dynamic Programming"]
  },
  {
    name: "HackerRank",
    username: "Sudhiksha P",
    icon: "FaHackerrank",
    stats: "5-Star Badges in Python & Problem Solving",
    color: "from-emerald-600 to-teal-700",
    url: "https://hackerrank.com",
    badge: "5 Stars",
    highlights: ["Python Specialist", "SQL Gold Badge", "Data Structures"]
  },
  {
    name: "CodeChef",
    username: "sudhiksha_p",
    icon: "SiCodechef",
    stats: "Competitive Programming Participant",
    color: "from-amber-700 to-orange-800",
    url: "https://codechef.com",
    badge: "Competitive",
    highlights: ["Algorithm Challenges", "Contest Participant", "C++ & Java"]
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
