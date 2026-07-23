export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  category: 'AI & ML' | 'Full-Stack' | 'Data Science';
  tags: string[];
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  highlights: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string[];
  skills: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  badgeColor: string;
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  year: string;
  details: string;
}

export const portfolioConfig = {
  personal: {
    name: "Mrunal Javansingh Girase",
    firstName: "Mrunal",
    lastName: "Girase",
    title: "AI & Data Science Engineer | Full-Stack Developer",
    subtitle: "B.E. Final Year Student in AI & Data Science (CGPA: 9.3)",
    bio: "Passionate AI & Data Science engineer with expertise in machine learning, natural language processing, predictive modeling, and modern web development. Proven track record building AI-powered platforms pitched at state-level innovation competitions and developing full-stack applications.",
    summary: "Final-year B.E. student in AI & Data Science at Matoshri College of Engineering & Research Centre, Nashik (CGPA 9.3/10). Experienced in Python, ML algorithms, Generative AI, SQL, and full-stack web technologies. Seeking roles in AI Engineering, Data Science, or Software Development.",
    location: "Nashik, Maharashtra, India",
    email: "mrunalgirase82@gmail.com",
    phone: "+91 8275737148",
    status: "Available for Roles in AI, Data Science & Software Dev",
    linkedin: "https://linkedin.com/in/mrunal-girase",
    github: "https://github.com/mrunalgirase",
    resumeUrl: "#", // Can be updated with direct PDF link
    stats: [
      { label: "CGPA", value: "9.3", description: "Out of 10 in B.E. AI & DS" },
      { label: "Projects Completed", value: "6+", description: "AI, ML & Web Apps" },
      { label: "Certifications", value: "5+", description: "Google Cloud, Tata & More" },
      { label: "Hackathons & Events", value: "3+", description: "SPPU Olympiad, Eureka, DevFest" },
    ]
  },

  skills: {
    categories: [
      {
        name: "ML & AI",
        skills: [
          { name: "Machine Learning", level: 90, icon: "Brain" },
          { name: "Generative AI & LLMs", level: 85, icon: "Sparkles" },
          { name: "Natural Language Processing (NLP)", level: 85, icon: "MessageSquareCode" },
          { name: "Scikit-learn", level: 90, icon: "Cpu" },
          { name: "Predictive Modelling", level: 88, icon: "TrendingUp" }
        ]
      },
      {
        name: "Languages & Core",
        skills: [
          { name: "Python", level: 95, icon: "Code2" },
          { name: "SQL & PL/SQL", level: 88, icon: "Database" },
          { name: "JavaScript / TypeScript", level: 85, icon: "FileCode" },
          { name: "HTML5 / CSS3", level: 90, icon: "Layout" }
        ]
      },
      {
        name: "Data Analytics & BI",
        skills: [
          { name: "Pandas & NumPy", level: 92, icon: "Binary" },
          { name: "Power BI & Tableau", level: 82, icon: "BarChart3" },
          { name: "Data Cleaning & Prep", level: 90, icon: "Filter" },
          { name: "Matplotlib & Seaborn", level: 88, icon: "PieChart" }
        ]
      },
      {
        name: "Tools & Frameworks",
        skills: [
          { name: "Streamlit", level: 90, icon: "Layers" },
          { name: "Next.js & React", level: 82, icon: "Globe" },
          { name: "Git & GitHub", level: 88, icon: "GitBranch" },
          { name: "VS Code / Jupyter / Colab", level: 95, icon: "Terminal" }
        ]
      }
    ]
  },

  experiences: [
    {
      id: "cognifyz-intern",
      role: "Data Science Intern",
      company: "Cognifyz Technologies",
      location: "Remote / Online",
      period: "Jan 2026 – Feb 2026",
      type: "Internship",
      description: [
        "Preprocessed and analyzed complex datasets using Python and Pandas; engineered visual insight dashboards using Matplotlib and Seaborn.",
        "Applied supervised machine learning models with advanced feature engineering; evaluated model metrics utilizing precision, accuracy, and F1-score optimization."
      ],
      skills: ["Python", "Pandas", "Matplotlib", "Seaborn", "Scikit-Learn", "Machine Learning"]
    },
    {
      id: "nash-robotics-intern",
      role: "Intern – Development & Quality",
      company: "NASH Robotics",
      location: "Nashik, Maharashtra",
      period: "Dec 2024 – Feb 2025",
      type: "Internship",
      description: [
        "Developed a responsive full-stack Inventory Management Application utilizing HTML, CSS, and JavaScript to streamline hardware tracking.",
        "Executed thorough data validation and quality analysis, significantly reducing manual entry errors and enhancing inventory record accuracy."
      ],
      skills: ["JavaScript", "HTML/CSS", "Inventory Management", "Data Validation", "QA Testing"]
    }
  ] as Experience[],

  projects: [
    {
      id: "fintelligent",
      title: "Fintelligent",
      subtitle: "AI-Powered Financial Education Platform",
      description: "Personalized AI finance assistant tailored for students offering automated financial insights, smart budget tracking, and interactive learning modules.",
      longDescription: "Final Year Capstone Project. Fintelligent empowers students to master personal finance through conversational AI, automated spending pattern recognition, and tailored educational recommendations. Proudly pitched at the prestigious SPPU Startup Olympiad 2026 (SPPU, Pune).",
      category: "AI & ML",
      tags: ["Python", "NLP", "Streamlit", "Machine Learning", "AI Chatbot"],
      featured: true,
      githubUrl: "https://github.com/mrunalgirase",
      liveUrl: "#",
      highlights: [
        "Pitched at SPPU Startup Olympiad 2026 in Pune",
        "Natural Language Querying for Financial Analytics",
        "Automated spending categorization & student budget forecasting"
      ]
    },
    {
      id: "admission-prediction",
      title: "Admission Prediction ML System",
      subtitle: "Predictive College Admission Model",
      description: "Machine learning system that predicts student college admission probabilities based on historical academic scores, test results, and university rankings.",
      category: "Data Science",
      tags: ["Python", "Scikit-learn", "Pandas", "Predictive Analytics"],
      featured: true,
      githubUrl: "https://github.com/mrunalgirase",
      highlights: [
        "High accuracy regression & classification models",
        "Interactive feature selection and correlation heatmaps",
        "Data preprocessing pipeline with feature normalization"
      ]
    },
    {
      id: "cultural-heritage",
      title: "Cultural Heritage Platform",
      subtitle: "Location-Based Indian Culture Explorer",
      description: "Interactive web platform with integrated AI chatbot for discovering Indian historical heritage, regional customs, and national landmark information.",
      category: "Full-Stack",
      tags: ["HTML5", "CSS3", "JavaScript", "Chatbot API", "Web Platform"],
      featured: true,
      githubUrl: "https://github.com/mrunalgirase",
      highlights: [
        "Built during a competitive National Hackathon",
        "Real-time interactive cultural chatbot assistant",
        "Location-based heritage landmark exploration"
      ]
    },
    {
      id: "transformer-health",
      title: "Transformer Health Prediction",
      subtitle: "Predictive Maintenance for Electrical Grids",
      description: "Industrial machine learning model designed to predict failure probabilities and maintenance schedules for electrical power transformers.",
      category: "AI & ML",
      tags: ["Python", "Scikit-learn", "Pandas", "Predictive Maintenance"],
      featured: false,
      githubUrl: "https://github.com/mrunalgirase",
      highlights: [
        "Historical sensor data analysis & classification algorithms",
        "Early warning detection system for grid maintenance",
        "Feature importance scoring for key diagnostic metrics"
      ]
    }
  ] as Project[],

  education: {
    degree: "B.E. in Artificial Intelligence and Data Science",
    institution: "Matoshri College of Engineering and Research Centre",
    location: "Nashik, Maharashtra",
    period: "2022 – 2026",
    cgpa: "9.3 / 10",
    coursework: [
      "Machine Learning",
      "Data Science",
      "Database Management Systems (DBMS)",
      "Computer Networks",
      "Web Technology",
      "Human-Computer Interaction (HCI)"
    ]
  },

  certifications: [
    {
      id: "gcp-ai",
      title: "Google Cloud: Generative AI & Cloud Security",
      issuer: "Google Cloud",
      year: "2025",
      description: "Generative AI Fundamentals, Responsible AI, LLMs, Cloud Security, Infrastructure Modernisation.",
      badgeColor: "from-blue-500 to-emerald-500"
    },
    {
      id: "tata-genai",
      title: "GenAI Data Analytics",
      issuer: "Tata Group (via Forage)",
      year: "2025",
      description: "Applying Generative AI techniques to data analytics workflows and enterprise insights.",
      badgeColor: "from-purple-500 to-indigo-500"
    },
    {
      id: "accenture-analytics",
      title: "Data Analytics & Visualization",
      issuer: "Accenture NA (via Forage)",
      year: "2025",
      description: "Data modeling, insight extraction, and executive data presentation.",
      badgeColor: "from-pink-500 to-purple-500"
    },
    {
      id: "green-skills",
      title: "Green Skills & AI",
      issuer: "Skills4Future, Edunet Foundation & Shell",
      year: "Sep–Oct 2025",
      description: "Sustainable tech practices and AI applications for energy & environmental challenges.",
      badgeColor: "from-emerald-500 to-teal-500"
    }
  ] as Certification[],

  achievements: [
    {
      id: "seminars",
      title: "AI Tools & LinkedIn Optimization Seminars",
      event: "College Speaker & Mentor",
      year: "2025",
      details: "Conducted workshops and technical seminars guiding junior students on leveraging AI tools and optimizing professional LinkedIn profiles."
    },
    {
      id: "startup-olympiad",
      title: "Startup Olympiad 2026 Participant",
      event: "SPPU, Pune",
      year: "2026",
      details: "Pitched 'Fintelligent' AI Financial Assistant at SPPU University level Startup Olympiad."
    },
    {
      id: "eureka-2024",
      title: "National Enterprise Challenge",
      event: "Eureka 2024",
      year: "2024",
      details: "Selected participant in national-level entrepreneurship and tech innovation challenge."
    },
    {
      id: "devfest-2024",
      title: "GDG DevFest 2024 Attendee",
      event: "GDG Nashik",
      year: "2024",
      details: "Active attendee engaging in Google Developer Group technical sessions on Cloud, AI, and Android."
    }
  ] as Achievement[]
};
