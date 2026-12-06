export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Mobile"
  | "Databases"
  | "DevOps/Cloud"
  | "IT Support"
  | "Tools";

export interface SkillGroup {
  category: SkillCategory;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "React 19",
      "Next.js",
      "Vite",
      "Tailwind CSS",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Django",
      "Python",
      "Convex",
      "REST API design",
      "decimal.js",
      "Payment gateways (Paystack, Flutterwave)",
      "Webhook processing & HMAC authentication",
      "Clerk authentication",
      "Resend (transactional email)",
      "Google Calendar API",
    ],
  },
  {
    category: "Mobile",
    items: ["React Native", "Expo", "React Native Reanimated", "Expo Haptics"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "Neo4j (graph databases)", "Redis"],
  },
  {
    category: "DevOps/Cloud",
    items: [
      "Docker",
      "Kubernetes",
      "Vercel",
      "cPanel",
      "Azure (basics)",
      "AWS (basics)",
      "Google Workspace admin",
    ],
  },
  {
    category: "IT Support",
    items: [
      "Active Directory user management",
      "Windows Server (basics)",
      "Network troubleshooting",
      "Help desk & technical support",
      "Systems administration",
      "Remote desktop support (TeamViewer, AnyDesk, RDP)",
      "Hardware troubleshooting and repair",
      "Software installation, patching, and updates",
    ],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Figma"],
  },
];

export const aiAssistedDevelopment =
  "Uses Claude, Gemini Code Assist, ChatGPT, and Codex daily to accelerate coding, debugging, and project delivery.";
