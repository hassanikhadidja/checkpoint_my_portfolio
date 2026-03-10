export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;       // path relative to /public, e.g. "/images/project1.png"
  emoji: string;       // fallback when no image is present
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  category: "web" | "mobile" | "design" | "other";
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Bloom — E-Commerce Store",
    description:
      "A full-stack flower shop with cart management, Stripe payments, and an admin dashboard. Built with Next.js App Router and Prisma.",
    image: "/picture.png",
    emoji: "🌸",
    tags: ["Next.js", "TypeScript", "Prisma", "Stripe", "Tailwind"],
    liveUrl: "https://bloom-store.vercel.app",
    githubUrl: "https://github.com/hassanikhadidja/bloom-store",
    featured: true,
    category: "web",
  },
  {
    id: 2,
    title: "Sakura Chat — Real-time Messaging",
    description:
      "A kawaii-themed real-time chat application using Socket.io, with rooms, emoji reactions, and end-to-end encryption.",
    image: "/picture.png",
    emoji: "🌷",
    tags: ["React", "Socket.io", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://sakura-chat.vercel.app",
    githubUrl: "https://github.com/hassanikhadidja/sakura-chat",
    featured: true,
    category: "web",
  },
  {
    id: 3,
    title: "PastelTask — Productivity App",
    description:
      "A beautiful Kanban-style task manager with drag-and-drop, priority labels, and local persistence.",
    image: "/picture.png",
    emoji: "✨",
    tags: ["React", "DnD Kit", "Zustand", "Framer Motion"],
    liveUrl: "https://pasteltask.vercel.app",
    githubUrl: "https://github.com/hassanikhadidja/pastel-task",
    featured: false,
    category: "web",
  },
  {
    id: 4,
    title: "Starlight — Portfolio Template",
    description:
      "An open-source Next.js portfolio template with kawaii aesthetics, dark/light mode, and MDX blog support.",
    image: "/picture.png",
    emoji: "⭐",
    tags: ["Next.js", "MDX", "CSS Modules", "TypeScript"],
    githubUrl: "https://github.com/hassanikhadidja/starlight-template",
    featured: false,
    category: "design",
  },
  {
    id: 5,
    title: "MoonAPI — RESTful Backend",
    description:
      "A production-ready REST API boilerplate with JWT auth, rate limiting, Swagger docs, and PostgreSQL.",
    image: "/picture.png",
    emoji: "🌙",
    tags: ["Node.js", "Express", "PostgreSQL", "JWT", "Swagger"],
    githubUrl: "https://github.com/hassanikhadidja/moon-api",
    featured: false,
    category: "other",
  },
  {
    id: 6,
    title: "Petal UI — Component Library",
    description:
      "A React component library with 30+ accessible, animated, pink-themed components published to npm.",
    image: "/picture.png",
    emoji: "🌺",
    tags: ["React", "TypeScript", "Storybook", "Rollup", "npm"],
    liveUrl: "https://petal-ui.vercel.app",
    githubUrl: "https://github.com/hassanikhadidja/petal-ui",
    featured: false,
    category: "design",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const categories = ["all", "web", "mobile", "design", "other"] as const;
export type Category = (typeof categories)[number];