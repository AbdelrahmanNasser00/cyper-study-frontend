import { createContext } from "react";

export const AuthContext = createContext();
export const TOKEN_KEY = "token";

export const COURSE_FALLBACK_IMAGE = "/Course.jpg";
export const AVATAR_FALLBACK_IMAGE = "/instructor-removebg-preview.png";

export const COURSE_LEVELS = ["beginner", "intermediate", "advanced"];

export const CATEGORIES = [
  {
    id: 1,
    title: "Design",
    slug: "Design",
    icon: "palette",
    courseCount: 10,
    color: "bg-gradient-to-br from-violet-500 to-purple-600",
    description: "UI/UX systems, product design, branding, and visual craft.",
  },
  {
    id: 2,
    title: "Data Science",
    slug: "Data Science",
    icon: "bar-chart",
    courseCount: 6,
    color: "bg-gradient-to-br from-indigo-500 to-blue-600",
    description: "Machine learning, Python analytics, AI models, and big data.",
  },
  {
    id: 3,
    title: "Language Learning",
    slug: "Language Learning",
    icon: "languages",
    courseCount: 6,
    color: "bg-gradient-to-br from-amber-500 to-orange-500",
    description: "Practical fluency for global teams, travel, and communication.",
  },
  {
    id: 4,
    title: "Finance & Accounting",
    slug: "Finance & Accounting",
    icon: "trending-up",
    courseCount: 6,
    color: "bg-gradient-to-br from-emerald-500 to-teal-600",
    description: "Financial modeling, investing, corporate finance, and ledgers.",
  },
  {
    id: 5,
    title: "Health & Fitness",
    slug: "Health & Fitness",
    icon: "heart-pulse",
    courseCount: 4,
    color: "bg-gradient-to-br from-rose-500 to-pink-600",
    description: "Evidence-based nutrition, mobility, training, and wellness.",
  },
  {
    id: 6,
    title: "Music",
    slug: "Music",
    icon: "music",
    courseCount: 5,
    color: "bg-gradient-to-br from-fuchsia-500 to-pink-600",
    description: "Music production, instruments, composition, and audio mixing.",
  },
  {
    id: 7,
    title: "Development",
    slug: "Development",
    icon: "code",
    courseCount: 5,
    color: "bg-gradient-to-br from-blue-600 to-cyan-500",
    description: "Full-stack web, mobile apps, cloud architecture, and APIs.",
  },
  {
    id: 8,
    title: "Cybersecurity",
    slug: "Cybersecurity",
    icon: "shield",
    courseCount: 5,
    color: "bg-gradient-to-br from-cyan-500 to-teal-600",
    description: "Ethical hacking, SOC operations, network defense, and DevSecOps.",
  },
];
