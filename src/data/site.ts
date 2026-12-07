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
  whatsappLabel: string;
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
    heroCtaSecondary: string;
    heroStatusLabel: string;
    featuredProjectsEyebrow: string;
    featuredProjectsTitle: string;
    featuredProjectsDescription: string;
    viewAllProjectsLabel: string;
    readCaseStudyLabel: string;
    experienceEyebrow: string;
    experienceTitle: string;
    experienceDescription: string;
    skillsEyebrow: string;
    skillsTitle: string;
    skillsDescription: string;
    aiWorkflowLabel: string;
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
    missingImageLabel: string;
    lightboxLabel: string;
    missingImageNoticePrefix: string;
    deviceShowcaseTitle: string;
    desktopScreenLabel: string;
    samsungDeviceLabel: string;
    iphoneDeviceLabel: string;
    liveCaptureLabel: string;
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
    storyEyebrow: string;
    storyTitle: string;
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
    whatsappRecipientLabel: string;
    whatsappRecipientHint: string;
    whatsappPreviewTitle: string;
    whatsappOpenLabel: string;
    whatsappMessageIntro: string;
    whatsappMessageLabels: {
      name: string;
      email: string;
      subject: string;
      message: string;
    };
    whatsappSendHint: string;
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
  siteDescription: `${profile.title} based in ${profile.location}.`,
  skipToContentLabel: "Skip to main content",
  primaryNavLabel: "Primary",
  mobileMenuLabel: "Menu",
  headerCtaLabel: "Download CV",
  footerIntroLabel: "Software Engineer · Accra, Ghana",
  footerContactLabel: "Let’s talk",
  whatsappLabel: "WhatsApp",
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
    heroCtaSecondary: "Download CV",
    heroStatusLabel: "Accra, Ghana · Full-Stack & IT Systems",
    featuredProjectsEyebrow: "01 / Selected Work",
    featuredProjectsTitle: "Featured Projects",
    featuredProjectsDescription:
      "Selected work spanning fintech remittance, mobile savings, and bespoke e-commerce.",
    viewAllProjectsLabel: "View all projects",
    readCaseStudyLabel: "Read case study",
    experienceEyebrow: "02 / Experience",
    experienceTitle: "Career Timeline",
    experienceDescription:
      "Roles across national government infrastructure, contract engineering, freelance fintech, and product internships.",
    skillsEyebrow: "03 / Capabilities",
    skillsTitle: "Skills & Systems",
    skillsDescription:
      "Structured across frontend, backend, mobile, databases, cloud deployment, and hands-on IT support.",
    aiWorkflowLabel: "AI-Assisted Workflow",
  },
  projectsPage: {
    eyebrow: "Work Archive",
    title: "Selected Projects & Systems",
    description:
      "Case studies covering full-stack web platforms, domain-driven financial backends, mobile apps, government sites, and graph-based fraud analysis.",
    filterAllLabel: "All",
    filterGroupLabel: "Filter projects by domain",
    emptyFilterMessage: "No projects match the selected filter.",
    showingCountSuffix: "projects",
    readCaseStudyLabel: "Explore case study",
    backToProjectsLabel: "Back to all projects",
    prevProjectLabel: "Previous project",
    nextProjectLabel: "Next project",
    galleryHint: "Select any preview to inspect full size.",
    openLightboxLabel: "Inspect preview",
    closeLightboxLabel: "Close preview",
    prevImageLabel: "Previous",
    nextImageLabel: "Next",
    missingImageLabel: "Screenshot needed",
    lightboxLabel: "Project screenshot viewer",
    missingImageNoticePrefix: "Image file to add:",
    deviceShowcaseTitle: "Website shown on devices",
    desktopScreenLabel: "Desktop browser",
    samsungDeviceLabel: "Samsung Galaxy",
    iphoneDeviceLabel: "iPhone 18 Pro Max",
    liveCaptureLabel: "Saved website capture · select to open live site",
    sections: {
      summary: "Summary",
      problem: "Problem",
      role: "My Role",
      architecture: "Architecture Overview",
      diagram: "System Diagram",
      keyDecisions: "Key Decisions & Trade-Offs",
      tradeOffLabel: "Trade-off",
      challenges: "Challenges & Solutions",
      outcome: "Outcome",
      techStack: "Tech Stack",
      links: "Live & Repository Links",
      images: "Screenshot Gallery",
    },
  },
  aboutPage: {
    storyEyebrow: "Background",
    storyTitle: "Career Journey",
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
      "Fill in your details, choose a WhatsApp number, then review and send your message in WhatsApp.",
    whatsappRecipientLabel: "Choose a WhatsApp number",
    whatsappRecipientHint: "Select where you would like to send your message.",
    whatsappPreviewTitle: "Your message is ready",
    whatsappOpenLabel: "Open WhatsApp",
    whatsappMessageIntro:
      "Hello, I found your portfolio and would like to get in touch.",
    whatsappMessageLabels: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
    },
    whatsappSendHint:
      "WhatsApp will open with this message filled in. Review it there and tap Send to deliver it.",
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
    submitLabel: "Prepare WhatsApp message",
    successMessage:
      "Open WhatsApp and tap Send when you are ready to deliver it.",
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
