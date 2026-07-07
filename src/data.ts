export interface Education {
  degree: string;
  institution: string;
  year: string;
  percentage: string;
  status?: string;
  achievements?: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'web' | 'console' | 'all';
  tagline: string;
  description: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Skill {
  name: string;
  category: 'programming' | 'web' | 'database' | 'soft' | 'other';
  level: number; // Percentage
  icon: string; // Lucide icon name placeholder
}

export interface Certification {
  name: string;
  organization: string;
  date: string;
  credentialUrl?: string;
}

export interface Achievement {
  title: string;
  event: string;
  year: string;
  description: string;
  type: 'hackathon' | 'workshop' | 'academic';
}

export const resumeData = {
  personal: {
    name: "DHARSHAN S",
    title: "Aspiring Software Developer",
    email: "dharshandharshan204@gmail.com",
    phone: "+91 9344366238",
    location: "Tamil Nadu, India",
    github: "https://github.com/dharshan-s",
    linkedin: "https://linkedin.com/in/dharshan-s",
    objective: "Aspiring Software Developer with a strong foundation in Java, SQL, and problem-solving. Seeking an opportunity to start career in a dynamic organization where I can apply my technical skills, learn new technologies, and contribute to business success.",
    bio: "I am an enthusiastic and dedicated aspiring software developer with a background in Computer Applications. I love solving analytical problems, writing clean object-oriented code, and building web systems. Currently pursuing my MCA, I look forward to taking on challenging roles in a growth-oriented organization.",
    strengths: [
      "Strong analytical and logical reasoning",
      "Quick learner of modern tech stacks",
      "Excellent team player with collaborative spirit",
      "Resourceful problem-solver in high-pressure scenarios"
    ],
    status: "Currently pursuing Master of Computer Applications (MCA)",
  },
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "KGiSL - Institute of Information Management",
      year: "Pursuing",
      percentage: "71%",
      achievements: [
        "Specialized coursework in Advanced Software Engineering, Cloud Computing, and Mobile Architecture",
        "Active member of the institution's tech innovation cell"
      ]
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Ayya Nadar Janaki Ammal College",
      year: "2022 - 2025",
      percentage: "74%",
      achievements: [
        "Developed custom database projects during curriculum",
        "Graduated with distinction in core computing subjects"
      ]
    },
    {
      degree: "Higher Secondary School (HSC)",
      institution: "K. Kamarajar Matric Higher Secondary School",
      year: "2021 - 2022",
      percentage: "80%",
      achievements: [
        "Focused on Mathematics, Physics, Chemistry, and Computer Science",
        "Top-tier performance in high school coding challenges"
      ]
    }
  ] as Education[],
  projects: [
    {
      id: "minmini-gift-shop",
      title: "MINMINI GIFT SHOP",
      category: "web",
      tagline: "Online Gift Shop E-Commerce Website",
      description: "Developed a simple, elegant online gift shop website where users can browse, search, filter, and order gifts online. Built the modern responsive frontend with standard web technologies and utilized PHP on the backend for highly reliable order processing and persistent storage.",
      features: [
        "Responsive, glassmorphic customer-facing storefront",
        "Interactive gift catalogs and search filtering",
        "Full PHP-based cart processing and persistent database integration",
        "Secure checkout and order placement simulation"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript (ES6)", "PHP", "MySQL", "Bootstrap"],
      githubUrl: "https://github.com/dharshan-s/minmini-gift-shop",
      liveUrl: "https://github.com/dharshan-s/minmini-gift-shop"
    },
    {
      id: "student-feedback",
      title: "STUDENT FEEDBACK SYSTEM",
      category: "console",
      tagline: "Console-Based Institutional Management Tool",
      description: "Designed and implemented a modular, console-based Student Feedback System using Java. This academic utility enables students to securely rate and comment on lecture sessions and practical labs, automatically calculating running averages and generating dynamic, menu-driven performance reports for administrators.",
      features: [
        "Object-Oriented design with modular class hierarchy",
        "Secure student review inputs for teaching and lab sessions",
        "Real-time mathematical average rating and comment analysis",
        "Admin dashboard utilizing menu-driven keyboard interfaces"
      ],
      technologies: ["Java", "OOP Principles", "Data Structures", "Console I/O"],
      githubUrl: "https://github.com/dharshan-s/student-feedback-system",
      liveUrl: "https://github.com/dharshan-s/student-feedback-system"
    }
  ] as Project[],
  skills: [
    // Programming Languages
    { name: "Java", category: "programming", level: 85, icon: "Coffee" },
    { name: "C++", category: "programming", level: 75, icon: "Code" },
    { name: "C", category: "programming", level: 80, icon: "Terminal" },
    { name: "Python", category: "programming", level: 70, icon: "FileCode" },
    
    // Web Development
    { name: "HTML5", category: "web", level: 90, icon: "FileHtml" },
    { name: "CSS3", category: "web", level: 85, icon: "Palette" },
    { name: "JavaScript", category: "web", level: 80, icon: "Cpu" },
    { name: "PHP", category: "web", level: 75, icon: "Server" },
    
    // Databases
    { name: "MySQL", category: "database", level: 85, icon: "Database" },
    
    // Soft Skills
    { name: "Communication", category: "soft", level: 90, icon: "MessageSquare" },
    { name: "Time Management", category: "soft", level: 85, icon: "Clock" },
    { name: "Team Player", category: "soft", level: 95, icon: "Users" },
    
    // Developer Tools & Others
    { name: "Git & GitHub", category: "other", level: 80, icon: "GitBranch" },
    { name: "Cloud Computing Basics", category: "other", level: 75, icon: "Cloud" },
    { name: "SQL Query Writing", category: "other", level: 85, icon: "Table" },
  ] as Skill[],
  certifications: [
    {
      name: "NPTEL for Cloud Computing",
      organization: "NPTEL / Swayam (IIT)",
      date: "2024",
      credentialUrl: "https://nptel.ac.in"
    },
    {
      name: "Certificate in Core Programming Java",
      organization: "IIT / Technical Academy",
      date: "2023",
      credentialUrl: "https://example.com"
    },
    {
      name: "Certificate in C Programming",
      organization: "Academic Training Center",
      date: "2022",
      credentialUrl: "https://example.com"
    }
  ] as Certification[],
  achievements: [
    {
      title: "National Level 30-Hour Hackathon",
      event: "Kreative Genesis 2026",
      year: "2026",
      description: "Awarded a Participation Certificate for designing and prototyping a rapid-turnaround digital solution during an intensive, continuous 30-hour team build.",
      type: "hackathon"
    },
    {
      title: "Cloud Computing Deep Dive",
      event: "NPTEL National Certification",
      year: "2024",
      description: "Successfully mastered fundamental cloud models, virtualization architectures, storage networks, and distributed processing schemas.",
      type: "workshop"
    },
    {
      title: "Active Tech Society Speaker",
      event: "College IT Symposium",
      year: "2023-2025",
      description: "Delivered presentations on object-oriented programming best practices and database structural designs.",
      type: "academic"
    }
  ] as Achievement[],
  stats: {
    projectsCount: 2,
    skillsCount: 15,
    certificationsCount: 4,
    hackathonHours: 30,
    academicGpa: "74% Avg"
  }
};
