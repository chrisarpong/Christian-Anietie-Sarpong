export interface SocialLink {
  platform: "GitHub" | "LinkedIn";
  label: string;
  href: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

export interface StoryChapter {
  index: string;
  title: string;
  summary: string;
  highlights: string[];
  body: string;
}

export interface EducationItem {
  credential: string;
  institution: string;
  period: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  portrait: string;
  title: string;
  valueProposition: string;
  location: string;
  email: string;
  cvUrl: string | null;
  cvUnavailableNote: string;
  github: string;
  linkedin: string;
  socials: SocialLink[];
  highlights: HighlightMetric[];
  aboutStory: {
    eyebrow: string;
    title: string;
    lead: string;
    chapters: StoryChapter[];
    education: EducationItem[];
    certifications: string[];
  };
}

export const profile: ProfileData = {
  name: "Christian Anietie Sarpong",
  initials: "CAS",
  portrait: "/images/profile/portrait.jpg",
  title: "Software Engineer & IT Professional",
  valueProposition:
    "Building full-stack web platforms, fintech backends, and reliable IT systems in Accra.",
  location: "Accra, Ghana",
  email: "christiananietie10@gmail.com",
  cvUrl: "/cv",
  cvUnavailableNote: "The CV is not available for download right now.",
  github: "https://github.com/chrisarpong",
  linkedin: "https://www.linkedin.com/in/christian-sarpong-5751a626b/",
  socials: [
    {
      platform: "GitHub",
      label: "GitHub",
      href: "https://github.com/chrisarpong",
    },
    {
      platform: "LinkedIn",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/christian-sarpong-5751a626b/",
    },
  ],
  highlights: [
    {
      value: "72",
      label: "Mission & Embassy Websites",
      detail:
        "Designed, built, and deployed for Ghana's Ministry of Foreign Affairs.",
    },
    {
      value: "3 Years",
      label: "Engineering & IT Support",
      detail:
        "Spanning full-stack web, mobile apps, servers, and Active Directory.",
    },
    {
      value: "3 Projects",
      label: "Fintech, Mobile & Commerce",
      detail:
        "FactoPay remittance, PledgePay mobile savings, and Gabby Newluk.",
    },
  ],
  aboutStory: {
    eyebrow: "About",
    title: "From IT Support to Full-Stack & Mobile Engineering",
    lead: "My engineering approach comes from working directly across the full stack of real operations—diagnosing hardware and servers, supporting users, and architecting web and mobile applications.",
    chapters: [
      {
        index: "01",
        title: "IT Support & Systems Foundation",
        summary:
          "Hands-on support and systems work shaped a reliability-first approach.",
        highlights: [
          "Active Directory user management and systems administration.",
          "Network troubleshooting, hardware repair, and remote desktop support.",
          "BSc in Information Technology (2022–2025) and Alison IT Support Certificate.",
        ],
        body: "I started with hands-on technical support, systems administration, Active Directory user management, network troubleshooting, hardware repair, and remote desktop operations. Alongside earning my BSc in Information Technology at Ghana Communication Technology University (2022–2025) and completing Alison's IT Support Certificate, I learned how reliability at the infrastructure layer shapes every user-facing product.",
      },
      {
        index: "02",
        title: "Growing into Full-Stack & Mobile Engineering",
        summary:
          "Internship work in product delivery grew into full-stack and mobile contracts.",
        highlights: [
          "2024 Edfrica internship spanning UI/UX design and web development.",
          "PledgePay: a 30+ screen React Native and Expo savings app.",
          "FactoPay remittance backend and Gabby Newluk commerce platform.",
        ],
        body: "During my 2024 internship at Edfrica, I combined UI/UX design with React, Next.js, TypeScript, Node.js, Express.js, and Paystack integration, deploying production sites with Git and Vercel. From there I delivered freelance and contract products: PledgePay (a 30+ screen React Native and Expo savings app tuned for lower-end devices), FactoPay (a NestJS domain-driven remittance backend with Redis idempotency and decimal.js), and Gabby Newluk (a React 19 and Convex tailoring and e-commerce platform).",
      },
      {
        index: "03",
        title: "National Service at the Ministry of Foreign Affairs",
        summary:
          "National Service combined software delivery with operational IT support.",
        highlights: [
          "IT Support Officer and Software Developer from October 2025 to September 2026.",
          "Designed, built, and deployed 72 websites for Ghanaian missions and embassies.",
          "Supported servers, Active Directory onboarding, and internal tools.",
        ],
        body: "From October 2025 to September 2026, I served full-time as IT Support Officer and Software Developer at Ghana's Ministry of Foreign Affairs and Regional Integration. I designed, built, and deployed 72 websites for Ghanaian missions and embassies across Next.js, TypeScript, Node.js, Express.js, PostgreSQL, and Django on cPanel, stabilized at-risk servers to prevent downtime, managed Active Directory onboarding, and containerized internal tools with Docker, Convex, and PostgreSQL.",
      },
    ],
    education: [
      {
        credential: "BSc in Information Technology",
        institution: "Ghana Communication Technology University",
        period: "2022 – 2025",
      },
      {
        credential: "General Business Certificate Education",
        institution: "Lister Professional Institute",
        period: "2020 – 2021",
      },
      {
        credential: "General Science",
        institution: "St. Martins Senior High School",
        period: "2016 – 2019",
      },
    ],
    certifications: [
      "IT Support Certificate — Alison",
      "Full Stack Development Training — One Million Coders, Ghana",
    ],
  },
};
