export type ProjectCategory = "Web" | "Mobile" | "Fintech" | "Backend";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectImage {
  src: string | null;
  expectedPath: string;
  alt: string;
  caption: string;
  kind?: "capture" | "concept";
}

export interface ProjectDeviceShowcase {
  desktopImage: string;
  desktopAlt: string;
  mobileImage: string;
  mobileAlt: string;
}

export interface ProjectDiagram {
  title: string;
  steps: Array<{
    title: string;
    detail: string;
  }>;
}

export interface ProjectDecision {
  decision: string;
  tradeOff: string;
}

export interface Project {
  slug: string;
  title: string;
  period: string;
  categories: ProjectCategory[];
  summary: string;
  problem: string;
  role: string;
  architecture: string;
  diagram?: ProjectDiagram;
  keyDecisions?: ProjectDecision[];
  challenges?: string;
  outcome: string;
  techStack: string[];
  links: ProjectLink[];
  images: ProjectImage[];
  deviceShowcase?: ProjectDeviceShowcase;
}

export const projectCategories: ProjectCategory[] = [
  "Web",
  "Mobile",
  "Fintech",
  "Backend",
];

export const projects: Project[] = [
  {
    slug: "gabby-newluk",
    title: "Gabby Newluk — Custom-Fit Tailoring & E-Commerce Platform",
    period: "July 2026",
    categories: ["Web", "Backend"],
    summary:
      "Full-stack fashion e-commerce and bespoke tailoring platform with multi-currency billing, fitting bookings, and a 12+ module admin dashboard.",
    problem:
      "Project scope covered a platform for bespoke fitting bookings, ready-to-wear shopping, real-time order tracking, measurements, inventory, and financial workflows.",
    role: "Software Engineer (Contract, Remote) — architected and built the React 19 frontend, 20+ collection Convex serverless backend, 12+ module admin dashboard, and external integrations.",
    architecture:
      "React 19, TypeScript, and Vite client paired with a Convex serverless backend spanning 20+ database collections. Supports multi-currency billing (GHS and USD), variant-level stock tracking, deposit payments via Paystack, Clerk authentication, Google Calendar fitting bookings, Resend notifications, and a 12+ module RBAC admin suite with audit logging.",
    diagram: {
      title: "Gabby Newluk platform and service connections",
      steps: [
        {
          title: "Storefront & Admin",
          detail: "React 19 client with Clerk authentication",
        },
        {
          title: "Convex Backend",
          detail: "Server functions and 20+ data collections",
        },
        {
          title: "Commerce Workflows",
          detail: "Orders, stock, fittings and financials",
        },
        {
          title: "Connected Services",
          detail: "Paystack, Google Calendar and Resend",
        },
      ],
    },
    keyDecisions: [
      {
        decision:
          "Use Convex server functions and collections for the platform's commerce workflows.",
        tradeOff:
          "Application data and backend workflows depend on Convex's serverless platform.",
      },
      {
        decision:
          "Use Clerk authentication alongside role-based admin access and audit logging.",
        tradeOff:
          "Staff access depends on correct role configuration and the identity provider integration.",
      },
    ],
    outcome:
      "Built a full-stack tailoring and e-commerce platform with bespoke fittings, ready-to-wear shopping, real-time order tracking, and a 12+ module admin dashboard.",
    techStack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Convex",
      "Paystack",
      "Clerk",
      "Resend",
      "Google Calendar API",
    ],
    links: [
      {
        label: "Live Site",
        href: "https://gabby-clothings.vercel.app/",
      },
    ],
    deviceShowcase: {
      desktopImage: "/images/projects/gabby-newluk-live-desktop.jpg",
      desktopAlt:
        "Captured desktop view of the live Gabby Newluk fashion storefront",
      mobileImage: "/images/projects/gabby-newluk-live-mobile.jpg",
      mobileAlt:
        "Captured mobile view of the live Gabby Newluk fashion storefront",
    },
    images: [
      {
        src: "/images/projects/gabby-newluk-live-desktop.jpg",
        expectedPath: "/images/projects/gabby-newluk-live-desktop.jpg",
        alt: "Captured desktop view of the live Gabby Newluk storefront",
        caption: "Live website capture: desktop storefront",
        kind: "capture",
      },
      {
        src: "/images/projects/gabby-newluk-live-mobile.jpg",
        expectedPath: "/images/projects/gabby-newluk-live-mobile.jpg",
        alt: "Captured mobile view of the live Gabby Newluk storefront",
        caption: "Live website capture: mobile storefront",
        kind: "capture",
      },
      {
        src: null,
        expectedPath: "/images/projects/gabby-newluk-staff-login-desktop.png",
        alt: "Screenshot needed for the Gabby Newluk staff sign-in page",
        caption: "Staff sign-in page · desktop screenshot needed",
      },
      {
        src: null,
        expectedPath: "/images/projects/gabby-newluk-staff-login-mobile.png",
        alt: "Screenshot needed for the Gabby Newluk staff sign-in page on mobile",
        caption: "Staff sign-in page · mobile screenshot needed",
      },
      {
        src: null,
        expectedPath:
          "/images/projects/gabby-newluk-admin-dashboard-desktop.png",
        alt: "Screenshot needed for the authenticated Gabby Newluk admin dashboard",
        caption: "Admin dashboard · desktop screenshot needed",
      },
      {
        src: null,
        expectedPath:
          "/images/projects/gabby-newluk-admin-dashboard-mobile.png",
        alt: "Screenshot needed for the authenticated Gabby Newluk admin dashboard on mobile",
        caption: "Admin dashboard · mobile screenshot needed",
      },
    ],
  },
  {
    slug: "factopay",
    title: "FactoPay — Cross-Border Remittance Backend",
    period: "May 2026 – July 2026",
    categories: ["Fintech", "Backend"],
    summary:
      "Domain-driven NestJS backend powering low-fee remittance transfers from Europe and North America to Africa.",
    problem:
      "The backend work addressed exact money calculations, duplicate transaction and double-spending safeguards, transfer lifecycle orchestration, and payment webhook confirmations.",
    role: "Freelance Backend Developer — owned core backend modules, the shared domain layer, the transfer engine, idempotency safeguards, and payment provider webhook processing.",
    architecture:
      "Structured as a NestJS modular monolith following domain-driven design (DDD). A shared domain layer provides exact currency math via decimal.js, custom error handling, and reusable value objects, driving a full-lifecycle transfer engine from exchange rate quoting and compliance checks through wallet updates, on-ramp/off-ramp provider calls, and signature-verified queued webhooks.",
    diagram: {
      title: "FactoPay transfer lifecycle",
      steps: [
        {
          title: "Transfer Request",
          detail: "Client submits transfer with an idempotency key",
        },
        {
          title: "Quote & Checks",
          detail: "Exact currency quote and compliance validation",
        },
        {
          title: "Transfer Engine",
          detail: "Safe state changes and Redis duplicate protection",
        },
        {
          title: "Wallet & Provider",
          detail: "Wallet updates and on-ramp or off-ramp calls",
        },
        {
          title: "Verified Webhook",
          detail: "Signature check, queue and retry confirmation",
        },
      ],
    },
    keyDecisions: [
      {
        decision:
          "Use decimal.js for currency calculations and Redis-backed idempotency for duplicate-transfer protection.",
        tradeOff:
          "Money values need explicit decimal handling, and request retries depend on preserving idempotency keys.",
      },
      {
        decision:
          "Verify payment webhook signatures and process confirmations through a queued retry flow.",
        tradeOff:
          "Signature checks and queued retries add processing steps and can delay final confirmation.",
      },
    ],
    challenges:
      "Preventing duplicate transactions, double spending, and lost payment provider confirmations. Solved with a Redis-backed idempotency layer, safe read-check-write database operations, and a webhook pipeline using signature verification and queued retries.",
    outcome:
      "Developed the transfer engine and integrated payment providers with signature verification and queued webhook retries for payment confirmations.",
    techStack: ["NestJS", "TypeScript", "Redis", "decimal.js", "REST APIs"],
    links: [],
    images: [
      {
        src: "/images/projects/factopay-transfer-flow.webp",
        expectedPath: "/images/projects/factopay-transfer-flow.webp",
        alt: "Illustrative cross-border transfer lifecycle concept",
        caption:
          "Concept artwork: remittance orchestration and webhook retry flow",
        kind: "concept",
      },
      {
        src: null,
        expectedPath: "/images/projects/factopay-transfer-dashboard.jpg",
        alt: "Screenshot needed for the FactoPay transfer dashboard or API output",
        caption: "Real transfer dashboard or API output screenshot needed",
      },
    ],
  },
  {
    slug: "pledgepay",
    title: "PledgePay — Cross-Platform Savings Mobile App",
    period: "December 2025 – February 2026",
    categories: ["Fintech", "Mobile"],
    summary:
      "React Native and Expo mobile application enabling personal and group savings across 30+ themed screens in Ghana.",
    problem:
      "Project scope covered a cross-platform personal and group savings app built from Figma designs, with performance improvements for lower-end devices.",
    role: "Freelance Mobile App Developer (React Native) — built the cross-platform app from scratch, implemented theming and animations, optimized rendering performance, and integrated backend REST APIs.",
    architecture:
      "React Native and Expo client featuring a custom light and dark mode theme across 30+ screens, React Native Reanimated and Expo Haptics for responsive contribution actions, and backend REST API integration for secure login, real-time balances, and transaction history.",
    keyDecisions: [
      {
        decision:
          "Replace heavy visual effects with lighter native-friendly alternatives for lower-end devices.",
        tradeOff:
          "The interface uses fewer demanding visual effects in exchange for smoother performance on constrained devices.",
      },
    ],
    challenges:
      "Heavy visual effects caused lag on lower-end devices. Automation scripts replaced those effects with lighter native-friendly alternatives; React Native Reanimated and Expo Haptics were also used for animations and feedback.",
    outcome:
      "Built a cross-platform savings app with a light and dark theme across 30+ screens, and reduced lag on lower-end devices by replacing heavy visual effects.",
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "React Native Reanimated",
      "Expo Haptics",
      "REST APIs",
    ],
    links: [],
    images: [
      {
        src: "/images/projects/pledgepay-light-dark.webp",
        expectedPath: "/images/projects/pledgepay-light-dark.webp",
        alt: "Illustrative mobile savings app concept in light and dark themes",
        caption: "Concept artwork: personal and group savings app themes",
        kind: "concept",
      },
      {
        src: "/images/projects/pledgepay-contributions.webp",
        expectedPath: "/images/projects/pledgepay-contributions.webp",
        alt: "Illustrative group savings contribution concept for mobile",
        caption: "Concept artwork: group contributions and balance history",
        kind: "concept",
      },
      {
        src: null,
        expectedPath: "/images/projects/pledgepay-app-screens.jpg",
        alt: "Screenshots needed from the PledgePay savings application",
        caption: "Real app screenshots of savings and contributions needed",
      },
    ],
  },
  {
    slug: "ministry-embassy-websites",
    title: "Ghanaian Missions & Embassies Web Platform (72 Websites)",
    period: "October 2025 – September 2026",
    categories: ["Web", "Backend"],
    summary:
      "Design, development, deployment, and server stabilization of 72 websites for Ghanaian diplomatic missions and embassies.",
    problem:
      "Ghanaian missions and embassies required 72 dedicated public websites, while existing Ministry web properties faced hosting and server issues risking extended downtime.",
    role: "IT Support Officer and Software Developer (National Service) — designed, built, and deployed all 72 mission/embassy sites, stabilized at-risk servers, and containerized internal tools.",
    architecture:
      "Built across Next.js, TypeScript, Node.js, Express.js, PostgreSQL, and Django hosted on cPanel, alongside Docker, Convex, and PostgreSQL for internal and mission-specific tooling.",
    keyDecisions: [],
    challenges:
      "Hosting and server issues placed Ministry websites at risk of going offline. Solved by diagnosing server and hosting faults directly and restoring affected platforms before extended downtime occurred.",
    outcome:
      "Successfully deployed 72 mission and embassy websites and safeguarded existing Ministry websites against extended downtime.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Django",
      "Docker",
      "Convex",
      "cPanel",
    ],
    links: [
      {
        label: "Representative Mission URL",
        href: "https://london.mfa.gov.gh/",
      },
    ],
    deviceShowcase: {
      desktopImage: "/images/projects/ministry-missions-live-desktop.jpg",
      desktopAlt:
        "Captured desktop view of the High Commission of Ghana in London website",
      mobileImage: "/images/projects/ministry-missions-live-mobile.jpg",
      mobileAlt:
        "Captured mobile view of the High Commission of Ghana in London website",
    },
    images: [
      {
        src: "/images/projects/ministry-missions-live-desktop.jpg",
        expectedPath: "/images/projects/ministry-missions-live-desktop.jpg",
        alt: "Captured desktop view of the High Commission of Ghana in London website",
        caption: "Live website capture: desktop mission website",
        kind: "capture",
      },
      {
        src: "/images/projects/ministry-missions-live-mobile.jpg",
        expectedPath: "/images/projects/ministry-missions-live-mobile.jpg",
        alt: "Captured mobile view of the High Commission of Ghana in London website",
        caption: "Live website capture: mobile mission website",
        kind: "capture",
      },
      {
        src: null,
        expectedPath: "/images/projects/ghana-missions-additional-sites.jpg",
        alt: "Screenshots needed from additional Ghanaian mission websites",
        caption: "Additional mission website screenshots needed",
      },
    ],
  },
  {
    slug: "mobile-money-fraud-detection",
    title: "Graph-Based Fraud Detection System for Mobile Money Transactions",
    period: "Final Year University Project",
    categories: ["Fintech", "Backend"],
    summary:
      "Neo4j graph database modeling system designed to uncover suspicious mobile money transaction patterns and account connections in Ghana.",
    problem:
      "The project focused on identifying suspicious transaction patterns and connections between accounts in Ghanaian mobile money transactions.",
    role: "Final Year University Project — designed and built a fraud detection system using Neo4j graph database modeling.",
    architecture:
      "Used Neo4j graph database modeling to identify suspicious transaction patterns and connections between accounts.",
    keyDecisions: [],
    outcome:
      "Designed and built a graph-based fraud detection system for mobile money transactions as a university final-year project.",
    techStack: ["Neo4j", "Graph Modeling"],
    links: [],
    images: [
      {
        src: "/images/projects/fraud-detection-neo4j-graph.webp",
        expectedPath: "/images/projects/fraud-detection-neo4j-graph.webp",
        alt: "Illustrative graph of mobile money accounts and transaction connections",
        caption: "Concept artwork: account and transaction relationship graph",
        kind: "concept",
      },
      {
        src: null,
        expectedPath: "/images/projects/fraud-detection-neo4j-results.jpg",
        alt: "Screenshot needed of the mobile money fraud detection analysis",
        caption: "Real Neo4j query or analysis screenshot needed",
      },
    ],
  },
];
