import type { Profile, Project, SkillGroup, TimelineItem } from "@/types/portfolio";

export const profile: Profile = {
  name: "Mahdi Qurbani",
  title: "Full-Stack Developer | ERP Systems Engineer",
  location: "Afghanistan",
  email: "mahdi.qurbani.dev@gmail.com",
  photo: "/images/mahdi.png",
  summary:
    "I am an independent Full-Stack Developer specializing in designing and developing real-world ERP systems and scalable business applications. I have approximately two years of professional hands-on experience building production-ready ERP solutions used by supermarkets, currency exchange offices, mobile shops, and computer stores.",
  heroHeadline: ["Building Intelligent Systems.", "Engineering Digital Experiences."],
  heroSubtitle:
    "I'm Mahdi Qurbani, a Full-Stack Developer specializing in ERP systems, scalable applications, and modern software architecture.",
  highlights: [
    "BSc Software Engineering, Avicenna University",
    "GPA 93%",
    "Independent ERP developer since January 2021",
    "Production ERP development since March 2023",
    "Systems used by supermarkets, currency exchange offices, mobile shops and computer stores",
    "Passion for scalable enterprise systems",
  ],
  languages: ["English", "Pashto", "Dari"],
  socials: [
    { label: "GitHub", href: "https://github.com/MahdiDevelop" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mahdi-qurbani/" },
  ],
};

export const skillGroups: SkillGroup[] = [
  { id: "frontend", title: "Frontend Development", items: ["React.js", "Next.js", "Redux Toolkit", "Material UI"] },
  { id: "backend", title: "Backend Development", items: ["Laravel", "PHP", "Node.js", "Django", "Python", "REST APIs"] },
  { id: "database", title: "Database Engineering", items: ["MySQL", "Database Design", "Query Optimization"] },
  { id: "mobile", title: "Mobile Development", items: ["React Native", "Expo"] },
  { id: "architecture", title: "Software Architecture", items: ["ERP Architecture", "System Design", "RBAC", "Git", "Linux"] },
];

export const timeline: TimelineItem[] = [
  {
    type: "work",
    title: "Independent Full-Stack Developer",
    organization: "Independent",
    period: "March 2023 – Present",
    description:
      "Designing and building ERP systems and business applications. Production ERP development since March 2023.",
  },
  {
    type: "education",
    title: "BSc Software Engineering",
    organization: "Avicenna University",
    period: "GPA: 93%",
    description: "Bachelor of Science in Software Engineering.",
  },
];

export const projects: Project[] = [
  {
    id: "enterprise-erp",
    title: "Enterprise ERP System",
    image: "/images/isoft.png",
    description:
      "A comprehensive business management platform used by supermarkets,  mobile stores, and computer shops.",
    stack: ["Laravel", "React", "MySQL", "Redux Toolkit", "Material UI"],
    features: ["Inventory", "Accounting", "Financial management", "Reporting", "RBAC", "Multilingual support"],
  },
  {
    id: "currency-exchange",
    title: "Currency Exchange & Financial Management System",
    image: "/images/yaddasht.png",
    description: "A specialized financial management solution for currency exchange businesses.",
    stack: ["Laravel", "Next.js", "React", "MySQL", "Redux Toolkit"],
    features: ["Financial transactions", "Exchange rates", "Accounting", "Reports", "Customer management"],
  },
  // {
  //   id: "mobile-erp",
  //   title: "Mobile ERP Application",
  //   description: "A mobile application designed to extend ERP functionality to smartphones.",
  //   stack: ["React Native", "Expo", "REST APIs"],
  // },
];
