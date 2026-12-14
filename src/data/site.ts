import { profile } from "./profile";

export interface NavItem {
  label: string;
  href: string;
}

export interface PageStubContent {
  title: string;
  description: string;
  eyebrow: string;
  placeholderNote: string;
}

export interface SiteConfig {
  siteName: string;
  siteDescription: string;
  skipToContentLabel: string;
  primaryNavLabel: string;
  mobileMenuLabel: string;
  headerCtaLabel: string;
  footerIntroLabel: string;
  footerContactLabel: string;
  themeToggleLabels: {
    toLight: string;
    toDark: string;
    lightLabel: string;
    darkLabel: string;
  };
  navItems: NavItem[];
  footerNote: string;
  footerNavLabel: string;
  home: {
    heroCtaPrimary: string;
    heroContactLabel: string;
    heroHeadline: string;
    heroProofEyebrow: string;
    heroProofCta: string;
    featuredProjectsEyebrow: string;
    featuredProjectsTitle: string;
    featuredProjectsDescription: string;
    viewAllProjectsLabel: string;
    readCaseStudyLabel: string;
    experienceEyebrow: string;
    experienceTitle: string;
    experienceDescription: string;
  };
  projectsPage: {
    eyebrow: string;
    title: string;
    description: string;
    filterAllLabel: string;
    filterGroupLabel: string;
    emptyFilterMessage: string;
    showingCountSuffix: string;
    readCaseStudyLabel: string;
    backToProjectsLabel: string;
    prevProjectLabel: string;
    nextProjectLabel: string;
    galleryHint: string;
    openLightboxLabel: string;
    closeLightboxLabel: string;
    prevImageLabel: string;
    nextImageLabel: string;
    lightboxLabel: string;
    liveCaptureBadge: string;
    sections: {
      summary: string;
      problem: string;
      role: string;
      architecture: string;
      diagram: string;
      keyDecisions: string;
      tradeOffLabel: string;
      challenges: string;
      outcome: string;
      techStack: string;
      links: string;
      images: string;
    };
  };
  aboutPage: {
    skillsEyebrow: string;
    skillsTitle: string;
    skillsDescription: string;
    educationEyebrow: string;
    educationTitle: string;
    certificationsEyebrow: string;
    certificationsTitle: string;
    ctaLabel: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    description: string;
    directChannelsLabel: string;
    emailLabel: string;
    locationLabel: string;
    socialLabel: string;
    formTitle: string;
    formDescription: string;
    emailPreviewTitle: string;
    emailOpenLabel: string;
    emailMessageIntro: string;
    emailMessageLabels: {
      name: string;
      email: string;
      subject: string;
      message: string;
    };
    emailSendHint: string;
    fields: {
      nameLabel: string;
      nameHint: string;
      emailLabel: string;
      emailHint: string;
      subjectLabel: string;
      subjectHint: string;
      messageLabel: string;
      messageHint: string;
    };
    submitLabel: string;
    successMessage: string;
  };
  routes: {
    home: PageStubContent;
    projects: PageStubContent;
    projectDetail: PageStubContent;
    about: PageStubContent;
    contact: PageStubContent;
  };
  notFoundPage: {
    eyebrow: string;
    title: string;
    description: string;
    homeLinkLabel: string;
    projectsLinkLabel: string;
  };
}

export const siteConfig: SiteConfig = {
  siteName: profile.name,
  siteDescription: profile.valueProposition,
  skipToContentLabel: "Skip to main content",
  primaryNavLabel: "Primary",
  mobileMenuLabel: "Menu",
  headerCtaLabel: "Download CV",
  footerIntroLabel: "Software Engineer · Accra, Ghana",
  footerContactLabel: "Let’s talk",
  themeToggleLabels: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    lightLabel: "Light",
    darkLabel: "Dark",
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerNote: `${profile.location} · ${profile.title}`,
  footerNavLabel: "Footer",
  home: {
    heroCtaPrimary: "View Projects",
    heroContactLabel: "Get in touch",
    heroHeadline: "I build digital products and the systems behind them.",
    heroProofEyebrow: "Work for Ghana’s Ministry of Foreign Affairs",
    heroProofCta: "See the project",
    featuredProjectsEyebrow: "Selected work",
    featuredProjectsTitle: "Selected projects",
    featuredProjectsDescription:
      "Public service delivery, commerce, fintech, and mobile work.",
    viewAllProjectsLabel: "View all projects",
    readCaseStudyLabel: "Read case study",
    experienceEyebrow: "Experience",
    experienceTitle: "Career Timeline",
    experienceDescription:
      "Roles across national government infrastructure, contract engineering, freelance fintech, and product internships.",
  },
  projectsPage: {
    eyebrow: "Selected work",
    title: "Projects",
    description:
      "A selection of public service, commerce, fintech, mobile, and data projects.",
    filterAllLabel: "All",
    filterGroupLabel: "Filter projects by domain",
    emptyFilterMessage: "No projects match the selected filter.",
    showingCountSuffix: "projects",
    readCaseStudyLabel: "Explore case study",
    backToProjectsLabel: "Back to all projects",
    prevProjectLabel: "Previous project",
    nextProjectLabel: "Next project",
    galleryHint: "Select a live capture to inspect it full size.",
    openLightboxLabel: "Inspect preview",
    closeLightboxLabel: "Close preview",
    prevImageLabel: "Previous",
    nextImageLabel: "Next",
    lightboxLabel: "Project screenshot viewer",
    liveCaptureBadge: "Live capture",
    sections: {
      summary: "Overview",
      problem: "Context",
      role: "My contribution",
      architecture: "How it works",
      diagram: "System flow",
      keyDecisions: "Key Decisions & Trade-Offs",
      tradeOffLabel: "Trade-off",
      challenges: "Challenges & Solutions",
      outcome: "Outcome",
      techStack: "Tech Stack",
      links: "Project links",
      images: "Project Visuals",
    },
  },
  aboutPage: {
    skillsEyebrow: "Technical range",
    skillsTitle: "What I work with",
    skillsDescription:
      "A broad toolkit across software engineering, cloud delivery, and hands-on IT support.",
    educationEyebrow: "Education",
    educationTitle: "Academic Foundation",
    certificationsEyebrow: "Certifications & Training",
    certificationsTitle: "Verified Programs",
    ctaLabel: "Get in touch",
  },
  contactPage: {
    eyebrow: "Contact",
    title: "Start a Conversation",
    description:
      "Reach out regarding software engineering roles, full-stack or mobile contracts, or IT support collaborations.",
    directChannelsLabel: "Direct Channels",
    emailLabel: "Email",
    locationLabel: "Location",
    socialLabel: "Profiles",
    formTitle: "Send a Message",
    formDescription:
      "Fill in your details, then review your message in your email app before sending it.",
    emailPreviewTitle: "Your email draft is ready",
    emailOpenLabel: "Open email draft",
    emailMessageIntro:
      "Hello, I found your portfolio and would like to get in touch.",
    emailMessageLabels: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
    },
    emailSendHint:
      "Your email app will open with the subject and message filled in. Review the draft and send it from there.",
    fields: {
      nameLabel: "Full name",
      nameHint: "Your name or organization.",
      emailLabel: "Email address",
      emailHint: "Format: you@example.com",
      subjectLabel: "Subject",
      subjectHint:
        "Brief topic (e.g., Frontend Engineer role, Contract scope).",
      messageLabel: "Message",
      messageHint:
        "Share project context, timeline, or question (at least 10 characters).",
    },
    submitLabel: "Prepare email draft",
    successMessage: "Review the message in your email app before sending it.",
  },
  routes: {
    home: {
      eyebrow: "Home",
      title: profile.name,
      description: profile.valueProposition,
      placeholderNote: "",
    },
    projects: {
      eyebrow: "Projects",
      title: "Selected Projects & Systems",
      description:
        "Selected projects and engineering case studies across web, mobile, and infrastructure.",
      placeholderNote: "",
    },
    projectDetail: {
      eyebrow: "Case Study",
      title: "Project Details",
      description: "Architecture, challenges, and technical outcomes.",
      placeholderNote: "",
    },
    about: {
      eyebrow: profile.aboutStory.eyebrow,
      title: profile.aboutStory.title,
      description: profile.aboutStory.lead,
      placeholderNote: "",
    },
    contact: {
      eyebrow: "Contact",
      title: "Start a Conversation",
      description: "Send a message or connect via email, GitHub, or LinkedIn.",
      placeholderNote: "",
    },
  },
  notFoundPage: {
    eyebrow: "404 / Page not found",
    title: "This page could not be found.",
    description:
      "The link may be out of date, or the page may have moved. Head back to the portfolio or browse the project archive.",
    homeLinkLabel: "Go to homepage",
    projectsLinkLabel: "Browse projects",
  },
};
