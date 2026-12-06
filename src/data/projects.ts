export type ProjectCategory = "Web" | "Mobile" | "Fintech" | "Backend";

export interface ProjectLink {
  label: string;
  href: string | null;
  todo?: string;
}

export interface ProjectImage {
  src: string | null;
  expectedPath: string;
  alt: string;
  caption: string;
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
  keyDecisions: ProjectDecision[];
  challenges: string;
  outcome: string;
  techStack: string[];
  links: ProjectLink[];
  images: ProjectImage[];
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
      "A premium fashion brand needed one platform where clients could book bespoke fittings, shop ready-to-wear collections, and track orders in real time while staff managed measurements, inventory, and financials.",
    role: "Software Engineer (Contract, Remote) — architected and built the React 19 frontend, 20+ collection Convex serverless backend, 12+ module admin dashboard, and external integrations.",
    architecture:
      "React 19, TypeScript, and Vite client paired with a Convex serverless backend spanning 20+ database collections. Supports multi-currency billing (GHS and USD), variant-level stock tracking, deposit payments via Paystack, Clerk authentication, Google Calendar fitting bookings, Resend notifications, and a 12+ module RBAC admin suite with audit logging.",
    diagram: {
      title: "Gabby Newluk platform and service connections",
      steps: [
        {
          title: "Storefront & Admin",
          detail: "React 19 client with Clerk staff access",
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
          "Adopted Convex as a serverless backend spanning 20+ collections instead of maintaining a separate REST API and database cluster.",
        tradeOff:
          "Accelerated real-time order tracking and full-stack delivery within a compact timeline, while coupling data access patterns to Convex's document model.",
      },
      {
        decision:
          "Modeled multi-currency billing (GHS and USD), variant-level stock, and deposit payments directly inside order management.",
        tradeOff:
          "Added upfront schema complexity across checkout and admin financials, avoiding fragmented spreadsheets for bespoke vs. ready-to-wear orders.",
      },
      {
        decision:
          "Built RBAC and audit logging into the 12+ module admin dashboard alongside Clerk auth, Google Calendar, and Resend.",
        tradeOff:
          "Relies on specialized external services for auth, scheduling, and transactional email rather than custom-building those primitives.",
      },
    ],
    challenges:
      "TODO: Add specific engineering challenges encountered during implementation (not detailed in CV).",
    outcome:
      "Delivered a complete client storefront and bespoke tailoring workflow alongside a 12+ module operational admin suite. TODO: Add post-launch business or usage metrics if available.",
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
        href: null,
        todo: "TODO: Add verified live URL if public.",
      },
      {
        label: "GitHub Repository",
        href: null,
        todo: "TODO: Add GitHub repository URL if public.",
      },
    ],
    images: [
      {
        src: null,
        expectedPath: "/images/projects/gabby-newluk-storefront.png",
        alt: "Gabby Newluk storefront and bespoke fitting booking interface",
        caption: "Client storefront, ready-to-wear catalog, and fitting flow",
      },
      {
        src: null,
        expectedPath: "/images/projects/gabby-newluk-admin.png",
        alt: "Gabby Newluk 12+ module admin dashboard",
        caption:
          "Operational admin suite (orders, inventory, appointments, financials)",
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
      "Cross-border transfers require exact money arithmetic, end-to-end lifecycle orchestration, and strict protection against duplicate charges, double spending, and dropped payment webhooks.",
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
          "Structured the backend as a NestJS DDD modular monolith rather than premature microservices.",
        tradeOff:
          "Enforced strict domain boundaries across quoting, compliance, and wallets while keeping deployment, debugging, and transactional consistency simple.",
      },
      {
        decision:
          "Represented monetary values via reusable value objects and decimal.js in the shared domain layer.",
        tradeOff:
          "Incurred slight serialization overhead compared to raw numbers, eliminating floating-point rounding drift in cross-currency quotes.",
      },
      {
        decision:
          "Combined a Redis idempotency layer with safe read-check-write database operations and queued webhook retries.",
        tradeOff:
          "Requires maintaining Redis alongside the primary database, preventing double-spending races and lost provider confirmations.",
      },
    ],
    challenges:
      "Preventing duplicate transactions, double spending, and lost payment provider confirmations. Solved with a Redis-backed idempotency layer, safe read-check-write database operations, and a webhook pipeline using signature verification and queued retries.",
    outcome:
      "Shipped resilient core remittance modules and a reliable webhook confirmation pipeline so no payment confirmation was lost. TODO: Add production throughput or transaction metrics if available.",
    techStack: ["NestJS", "TypeScript", "Redis", "decimal.js", "REST APIs"],
    links: [
      {
        label: "Live Site",
        href: null,
        todo: "TODO: Add verified product URL if public.",
      },
      {
        label: "GitHub Repository",
        href: null,
        todo: "TODO: Add GitHub repository URL if public.",
      },
    ],
    images: [
      {
        src: null,
        expectedPath: "/images/projects/factopay-transfer-flow.png",
        alt: "FactoPay transfer lifecycle and idempotency verification view",
        caption: "Remittance engine and webhook retry pipeline snapshot",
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
      "Users in Ghana needed a cross-platform app for group and personal savings that matched Figma designs and stayed responsive on lower-end Android devices.",
    role: "Freelance Mobile App Developer (React Native) — built the cross-platform app from scratch, implemented theming and animations, optimized rendering performance, and integrated backend REST APIs.",
    architecture:
      "React Native and Expo client featuring a custom light and dark mode theme across 30+ screens, React Native Reanimated and Expo Haptics for responsive contribution actions, and backend REST API integration for secure login, real-time balances, and transaction history.",
    keyDecisions: [
      {
        decision:
          "Built with React Native and Expo for simultaneous iOS and Android delivery.",
        tradeOff:
          "Shared a single TypeScript codebase across 30+ screens, requiring careful native-thread performance tuning on lower-end hardware.",
      },
      {
        decision:
          "Wrote automation scripts to swap heavy visual effects for lighter, native-friendly alternatives.",
        tradeOff:
          "Dialed back costly layered effects on resource-constrained devices in exchange for consistently smooth scrolling and reduced lag.",
      },
    ],
    challenges:
      "Heavy visual effects caused noticeable lag on lower-end devices. Solved by writing automation scripts that replaced heavy visual effects with lighter, native-friendly alternatives while keeping Reanimated transitions and Expo Haptics responsive.",
    outcome:
      "Delivered a responsive cross-platform savings experience across 30+ light/dark themed screens with reduced lag on lower-end hardware. TODO: Add app store link or user metrics if available.",
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "React Native Reanimated",
      "Expo Haptics",
      "REST APIs",
    ],
    links: [
      {
        label: "App Store / Play Store",
        href: null,
        todo: "TODO: Add store or product URL if public.",
      },
      {
        label: "GitHub Repository",
        href: null,
        todo: "TODO: Add GitHub repository URL if public.",
      },
    ],
    images: [
      {
        src: null,
        expectedPath: "/images/projects/pledgepay-light-dark.png",
        alt: "PledgePay light and dark mode interface across savings screens",
        caption: "Custom light and dark mode theming across 30+ screens",
      },
      {
        src: null,
        expectedPath: "/images/projects/pledgepay-contributions.png",
        alt: "PledgePay group savings contribution and transaction history",
        caption: "Group savings contributions and real-time balance history",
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
    keyDecisions: [
      {
        decision:
          "Deployed mission and embassy web properties onto the Ministry's existing cPanel hosting environment while containerizing internal tools with Docker.",
        tradeOff:
          "Worked smoothly within institutional hosting constraints for the 72 public sites while isolating newer internal services in containers.",
      },
      {
        decision:
          "Paired full-stack Next.js/TypeScript delivery with Django, Node.js/Express.js, and PostgreSQL backends.",
        tradeOff:
          "Allowed adapting to varied mission requirements and existing server stacks, requiring strong operational discipline across multiple runtimes.",
      },
    ],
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
        href: null,
        todo: "TODO: Add verified public Ministry/mission URLs if shareable.",
      },
    ],
    images: [
      {
        src: null,
        expectedPath: "/images/projects/ministry-embassy-portal.png",
        alt: "Ghanaian diplomatic mission website layout preview",
        caption: "Public-facing mission and embassy web presence",
      },
    ],
  },
  {
    slug: "mobile-money-fraud-detection",
    title: "Graph-Based Fraud Detection System for Mobile Money Transactions",
    period: "2022 – 2025 (Final Year University Project)",
    categories: ["Fintech", "Backend"],
    summary:
      "Neo4j graph database modeling system designed to uncover suspicious mobile money transaction patterns and account connections in Ghana.",
    problem:
      "Tabular transaction checks struggle to expose multi-hop relationships and suspicious networks connecting accounts in mobile money ecosystems.",
    role: "Sole Developer (Final Year University Project, BSc Information Technology at Ghana Communication Technology University) — designed the Neo4j graph model and fraud-pattern analysis.",
    architecture:
      "Modeled mobile money accounts and transfer events as nodes and relationships in Neo4j to query suspicious transaction patterns and multi-account connections.",
    keyDecisions: [
      {
        decision:
          "Used Neo4j graph modeling instead of relational SQL joins for account-to-account relationship discovery.",
        tradeOff:
          "Made multi-hop connection queries natural and expressive, while introducing specialized graph database modeling.",
      },
    ],
    challenges:
      "TODO: Add specific graph modeling or query performance challenges and how they were solved (not detailed in CV).",
    outcome:
      "Completed as University Final Year Project demonstrating graph-based detection of suspicious mobile money transaction networks. TODO: Add evaluation metrics or dataset summary if available.",
    techStack: ["Neo4j", "Graph Modeling"],
    links: [
      {
        label: "GitHub Repository",
        href: null,
        todo: "TODO: Add GitHub repository URL if public.",
      },
    ],
    images: [
      {
        src: null,
        expectedPath: "/images/projects/fraud-detection-neo4j-graph.png",
        alt: "Neo4j graph visualization of mobile money account connections",
        caption: "Neo4j account and transaction relationship graph",
      },
    ],
  },
];
