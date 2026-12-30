// All portfolio content and links live here. Leave a link as null until the real one exists:
// buttons and rows for missing links are hidden rather than pointing at made-up URLs.
import agricultureAsset from "@/assets/agriculture.jpg.asset.json";
import campuscartAsset from "@/assets/campuscart.jpg.asset.json";
import resumeAsset from "@/assets/Kottu-Akshara-Resume.pdf.asset.json";

export const links: {
  linkedin: string | null;
  github: string | null;
  resume: string | null;
} = {
  linkedin: "https://www.linkedin.com/in/akshara-kottu-a3a0182b7",
  github: "https://github.com/Akshara0246",
  resume: resumeAsset.url,
};

export const profile = {
  name: "Kottu Akshara",
  title: "Aspiring Software Developer",
  tagline: "Turning Ideas into Innovative Digital Solutions.",
  location: "Narsapuram, Andhra Pradesh, India",
  email: "kottuakshara@gmail.com",
  phone: "+91 7569992796",
  phoneHref: "tel:+917569992796",
  roles: [
    "Python Developer",
    "Full Stack Developer",
    "Software Development Enthusiast",
    "Problem Solver",
  ],
  intro:
    "Passionate about building meaningful applications, exploring new technologies, and creating solutions that make a difference.",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export const aboutParagraphs = [
  "I am Kottu Akshara, a Computer Science Engineering student at Swarnandhra College of Engineering and Technology with a strong interest in software development and emerging technologies.",
  "I enjoy developing web applications using Python, Django, HTML, CSS, JavaScript, and MySQL. I have hands-on experience through academic projects and an internship in Data Science, where I explored data preprocessing, exploratory data analysis, and basic predictive modeling.",
  "I believe in continuous learning, practical problem-solving, and building applications that address real-world challenges.",
  "My goal is to begin my professional journey as a software developer and contribute to innovative technology solutions.",
];

export const education = [
  {
    institution: "Swarnandhra College of Engineering and Technology",
    qualification: "B.Tech – Computer Science Engineering",
    duration: "2023 – 2027",
    score: "CGPA 8.6",
  },
  {
    institution: "Aditya Junior College",
    qualification: "Intermediate (MPC)",
    duration: "2021 – 2023",
    score: "CGPA 9.65",
  },
  {
    institution: "J Beera High School",
    qualification: "SSC",
    duration: "2021",
    score: "CGPA 10/10",
  },
];

export const experience = {
  role: "Data Science Intern",
  company: "Datavalley Pvt. Ltd.",
  duration: "May 2026 – July 2026",
  points: [
    "Learned Data Science, Artificial Intelligence, Machine Learning, and Deep Learning concepts.",
    "Performed data preprocessing and exploratory data analysis (EDA).",
    "Worked on basic predictive model building.",
    "Gained hands-on experience in handling real-world datasets.",
    "Identified meaningful patterns and insights to support data-driven decision-making.",
  ],
  tags: ["Python", "Data Science", "Machine Learning", "Deep Learning", "Pandas", "Data Analysis"],
};

export type Project = {
  title: string;
  badge: string;
  description: string;
  highlight: string;
  stack: string[];
  features: string[];
  image: string;
  imageAlt: string;
  liveUrl: string | null;
  githubUrl: string | null;
};

export const projects: Project[] = [
  {
    title: "CampusCart – Student-to-Student Marketplace",
    badge: "Full Stack Web Application",
    description:
      "CampusCart is a college-focused online marketplace that enables verified students to buy and sell pre-owned products within their college community.",
    highlight:
      "Designed to make buying and selling within college communities easier, safer, and more affordable by encouraging the reuse of products.",
    stack: ["Python", "Django", "HTML", "CSS", "Bootstrap", "MySQL"],
    features: [
      "Student registration and authentication",
      "Student verification",
      "Product management",
      "Product search and filtering",
      "Shopping cart and checkout",
      "Order tracking",
      "Seller dashboard",
      "Buyer-seller messaging",
      "Product reviews",
      "Product reporting",
      "Role-based access control for students, sellers, and administrators",
    ],
    image: campuscartAsset.url,
    imageAlt: "Illustration of a campus marketplace with product cards, a cart and a chat bubble",
    liveUrl: null,
    githubUrl: null,
  },
  {
    title: "Agriculture Management System",
    badge: "Python-Based Web Application",
    description:
      "A web-based Agriculture Management System designed to help farmers analyze soil-related information and receive fertilizer recommendations.",
    highlight:
      "Designed to support agricultural decision-making through soil analysis and data-driven fertilizer recommendations.",
    stack: ["HTML", "CSS", "JavaScript", "Flask", "Python", "NumPy", "Pandas", "Matplotlib"],
    features: [
      "Soil analysis",
      "Fertilizer recommendation",
      "Interactive user interface",
      "Backend development using Flask",
      "Agricultural data analysis",
      "Data visualization",
    ],
    image: agricultureAsset.url,
    imageAlt: "Illustration of a sprout growing from layered soil surrounded by data charts",
    liveUrl: null,
    githubUrl: null,
  },
];

export const certifications: { title: string; issuer: string; url: string | null }[] = [
  { title: "Joy of Computing Using Python", issuer: "NPTEL", url: null },
  { title: "AI for Management", issuer: "NPTEL", url: null },
  { title: "Python Full Stack Developer", issuer: "EduSkills", url: null },
  { title: "MongoDB Basics for Students", issuer: "MongoDB", url: null },
];

export const achievements = [
  {
    kind: "trophy" as const,
    title: "Third Prize – College Project Expo",
    description:
      "Secured Third Prize in the college Project Expo, demonstrating project development, technical knowledge, and presentation skills.",
  },
  {
    kind: "ai" as const,
    title: "Generative AI and Deep Learning Workshop",
    description:
      "Completed a hands-on workshop on Generative AI and Deep Learning, gaining practical knowledge of emerging AI technologies.",
  },
];
