export const profileInfo = {
  name: "Uday Kumar N",
  title: "Software Engineer",
  location: "Hyderabad, Telangana, India",
  phone: "+91 97318 67223",
  email: "uday.devnur223@gmail.com",
  heroSummary:
    "Software Engineer with nearly 2 years of experience building and optimizing full-stack web applications using React.js, Next.js, TypeScript, JavaScript, Node.js, Express.js, REST APIs, and SQL databases. Experienced in frontend performance optimization, reusable component systems, API integration, and delivering production-ready features end to end.",
  footerSummary:
    "Software Engineer building and optimizing scalable, production-ready full-stack web applications with React.js, Next.js, TypeScript, Node.js, and SQL databases.",
};

export const socialMediaLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/udaykumar-n-83907a230/",
    icon: "fa-brands fa-linkedin",
  },
  {
    name: "GitHub",
    url: "https://github.com/uday7223",
    icon: "fa-brands fa-github",
  },
  {
    name: "Email",
    url: "mailto:uday.devnur223@gmail.com",
    icon: "fa-solid fa-envelope",
  },
  // {
  //   name: "Upwork",
  //   url: "https://www.upwork.com/freelancers/~019b9d4e75bb0703b3",
  //   icon: "fa-brands fa-square-upwork",
  // },
  // {
  //   name: "Instagram",
  //   url: "https://www.instagram.com/omfg_its_uday/",
  //   icon: "fa-brands fa-square-instagram",
  // },
  // {
  //   name: "YouTube",
  //   url: "https://www.youtube.com/channel/UCOwD3tDeafAGYw3dT8imHIg",
  //   icon: "fa-brands fa-youtube fa-xs",
  // },
];

export const skillCategories = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Java", "SQL", "HTML", "CSS"],
  },
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TanStack Query",
      "Tailwind CSS",
      "Vite",
      "Responsive Design",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "bcrypt",
      "TypeORM",
    ],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL"],
  },
  {
    category: "Tools & Practices",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "Docker",
      "AWS (EC2)",
      "Postman",
      "Agile",
      "Intersection Observer API",
    ],
  },
];

export const experiences = [
  {
    company: "Dheyo AI Private Limited",
    role: "Software Engineer",
    location: "Hyderabad, India",
    period: "07/2025 – 09/2026",
    highlights: [
      "Core frontend contributor to the Heyo AI Content Generation platform, building scalable features with React.js, Next.js, TypeScript, Tailwind CSS, Vite, and Docker.",
      "Improved content loading by 55–65% through optimized data fetching and UI rendering; designed the video rendering pipeline using lazy loading with Intersection Observer and skeleton-based progressive loading.",
      "Migrated application-wide data fetching to TanStack Query, enabling efficient caching, background updates, and reduced API load.",
      "Reduced the initial JavaScript bundle from 2.4MB to 40KB (~98%) and improved load time by ~77% using Vite manual chunking and route-based lazy loading.",
      "Built the complete Admin Panel from scratch, integrating multiple REST APIs and managing data workflows.",
      "Developed a dynamic feature control system that allows product features to be enabled or disabled per release.",
      "Built reusable, modular UI components used across the application and co-owned product release coordination for smooth production deployments.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Tailwind CSS",
      "Vite",
      "Docker",
      "Intersection Observer",
    ],
  },
  {
    company: "Techasoft Private Limited",
    role: "React.js Developer Intern",
    location: "Bengaluru, India",
    period: "09/2024 – 03/2025",
    highlights: [
      "Developed responsive web interfaces using React.js, JavaScript, HTML, and CSS, focusing on performance, usability, and maintainability.",
      "Built reusable components and custom UI elements, reducing redundant code across the application.",
      "Collaborated with backend engineers to integrate REST APIs, discuss enhancements, and resolve frontend issues.",
      "Worked in an Agile environment and used GitLab for branching, merging, pull requests, and collaborative development.",
    ],
    technologies: ["React.js", "JavaScript", "HTML", "CSS", "REST APIs", "GitLab", "Agile"],
  },
];

export const educationAndCertifications = [
  {
    title: "Master of Computer Applications (MCA)",
    institution: "BMSIT Avalahalli, Bengaluru",
    period: "02/2022 – 09/2023",
    type: "Education",
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    institution: "Surana College, Bengaluru",
    period: "06/2018 – 08/2021",
    type: "Education",
  },
  {
    title: "Java Full Stack Development",
    institution: "J-Spiders Hebbal, Bengaluru",
    period: "02/2024 – 08/2024",
    type: "Certification",
  },
];

export const resumeProjects = [
  {
    title: "User Access Management System",
    date: "04/2025",
    highlights: [
      "Developed a full-stack access management application using React.js, Vite, Tailwind CSS, Node.js, Express.js, PostgreSQL, and TypeORM.",
      "Implemented JWT-based authentication with bcrypt password hashing and role-based authorization for Employees, Managers, and Admins.",
      "Built software request and approval workflows with secure access controls, a responsive UI, and database-backed data management.",
    ],
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "TypeORM",
      "JWT",
    ],
  },
  {
    title: "Digi Library",
    date: "07/2024",
    highlights: [
      "Developed a responsive web-based library application using HTML, CSS, JavaScript, and React.js with Admin and User roles.",
      "Implemented user and book management for Admins, along with login, book reading, and cart functionality for Users.",
    ],
    technologies: ["React.js", "JavaScript", "HTML", "CSS", "Role-Based UI"],
  },
  {
    title: "PrimeCatalog",
    date: "05/2024",
    highlights: [
      "Built a full-stack inventory management application using React.js, Node.js, Express.js, and MySQL for managing categories, sub-categories, and products.",
      "Developed REST APIs for product and category management and integrated them with the React.js frontend.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "REST APIs"],
  },
  {
    title: "Smart Health Monitoring System (IoT)",
    date: "04/2023",
    highlights: [
      "Built an IoT system tracking pulse rate, body temperature, humidity, and SpO2, viewable on Wi-Fi-connected devices via its network IP.",
    ],
    technologies: ["IoT", "Sensors", "Wi-Fi Networking", "Embedded Systems"],
  },
];
