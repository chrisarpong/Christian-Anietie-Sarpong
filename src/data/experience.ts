export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  employmentType: string;
  period: string;
  location?: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "ministry-of-foreign-affairs",
    organization: "Ministry of Foreign Affairs and Regional Integration, Ghana",
    role: "IT Support Officer and Software Developer",
    employmentType: "National Service",
    period: "October 2025 – September 2026",
    highlights: [
      "Designed, built, and deployed 72 websites for Ghanaian missions and embassies using Next.js, TypeScript, Node.js, Express.js, PostgreSQL, and Django on cPanel.",
      "Diagnosed and resolved server and hosting failures to restore at-risk Ministry websites and prevent extended downtime.",
      "Managed Active Directory user accounts, access controls, and departmental onboarding records.",
      "Supported and containerized internal tools and mission-specific applications with Docker, Convex, and PostgreSQL.",
    ],
  },
  {
    id: "gabby-newluk",
    organization: "Gabby Newluk",
    role: "Software Engineer",
    employmentType: "Contract (Remote)",
    period: "July 2026",
    highlights: [
      "Built a full-stack custom-fit tailoring and e-commerce platform using React 19, TypeScript, Vite, and Convex for bespoke fitting bookings, ready-to-wear shopping, and real-time order tracking.",
      "Architected a serverless backend across 20+ collections supporting multi-currency billing (GHS and USD), variant-level stock tracking, deposit payments, and Paystack.",
      "Delivered a 12+ module admin dashboard covering inventory, orders, appointments, financials, CMS, role-based access control, and audit logging.",
      "Implemented a tailoring workflow with measurement capture, photo uploads, Google Calendar fitting bookings, Clerk authentication, and Resend email notifications.",
    ],
  },
  {
    id: "factopay",
    organization: "FactoPay",
    role: "Backend Developer",
    employmentType: "Freelance",
    period: "May 2026 – July 2026",
    highlights: [
      "Owned core backend modules in a NestJS domain-driven modular monolith powering low-fee transfers from Europe and North America to Africa.",
      "Built the shared domain layer with decimal.js for exact money calculations, custom error handling, and reusable value objects.",
      "Prevented duplicate transactions and double spending via a Redis-backed idempotency layer and safe read-check-write database operations.",
      "Developed the full-lifecycle transfer engine and integrated on-ramp/off-ramp payment providers with signature-verified, retry-queued webhooks so no confirmation was lost.",
    ],
  },
  {
    id: "pledgepay",
    organization: "PledgePay",
    role: "Mobile App Developer (React Native)",
    employmentType: "Freelance",
    period: "December 2025 – February 2026",
    highlights: [
      "Built a cross-platform group and personal savings mobile app for users in Ghana from the ground up using React Native and Expo.",
      "Translated Figma designs into a responsive UI with a custom light and dark mode theme across 30+ screens, enhanced with Reanimated and Expo Haptics.",
      "Reduced lag on lower-end devices through automation scripts that replaced heavy visual effects with lighter native-friendly alternatives.",
      "Integrated backend REST APIs for secure authentication, real-time balance updates, and transaction history.",
    ],
  },
  {
    id: "edfrica",
    organization: "Edfrica",
    role: "UI/UX Designer and Frontend Developer",
    employmentType: "Internship",
    period: "January 2024 – December 2024",
    highlights: [
      "Designed and implemented responsive web platform interfaces using React, Next.js, and TypeScript.",
      "Created graphic design assets used across the company website and marketing materials.",
      "Worked with Node.js and Express.js on backend tasks and helped integrate the Paystack payment gateway.",
      "Managed version control with Git and deployed projects to production on Vercel.",
    ],
  },
];
