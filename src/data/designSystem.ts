export interface ColorSwatch {
  name: string;
  token: string;
  darkValue: string;
  lightValue: string;
  usage: string;
  swatchClass: string;
}

export interface TokenSpec {
  name: string;
  variable: string;
  value: string;
  notes: string;
}

export interface FontSpecimen {
  role: string;
  family: string;
  variable: string;
  sample: string;
  notes: string;
}

export interface DesignSystemContent {
  eyebrow: string;
  title: string;
  description: string;
  sections: {
    palette: {
      eyebrow: string;
      title: string;
      description: string;
      swatches: ColorSwatch[];
    };
    typography: {
      eyebrow: string;
      title: string;
      description: string;
      specimens: FontSpecimen[];
    };
    tokens: {
      eyebrow: string;
      title: string;
      description: string;
      spacingCardTitle: string;
      motionCardTitle: string;
      spacingAndRadius: TokenSpec[];
      motion: TokenSpec[];
    };
    components: {
      eyebrow: string;
      title: string;
      description: string;
      homeCtaLabel: string;
      buttonsLabel: string;
      buttonVariants: {
        primary: string;
        secondary: string;
        ghost: string;
        link: string;
        sizesLabel: string;
        sizeSmall: string;
        sizeMedium: string;
        sizeLarge: string;
      };
      badgesLabel: string;
      badgeLabels: {
        neutral: string;
        accent: string;
        outline: string;
      };
      cardsLabel: string;
      cardSamples: {
        staticEyebrow: string;
        staticTitle: string;
        staticBody: string;
        staticFooter: string;
        interactiveEyebrow: string;
        interactiveTitle: string;
        interactiveBody: string;
        interactiveTag: string;
      };
      themeAndLayoutLabel: string;
      themeToggleCaption: string;
      containerCaption: string;
      revealLabel: string;
      revealDescription: string;
      revealCards: {
        index: string;
        title: string;
        body: string;
      }[];
    };
  };
}

export const designSystemContent: DesignSystemContent = {
  eyebrow: "Design reference",
  title: "Ink, paper, and project evidence",
  description:
    "A neutral interface lets real project captures bring color, while clear type and simple rules keep the work easy to scan.",
  sections: {
    palette: {
      eyebrow: "01 / Color",
      title: "A neutral base",
      description:
        "Paper, ink, and restrained borders keep attention on the projects themselves.",
      swatches: [
        {
          name: "Canvas",
          token: "--bg",
          darkValue: "#111312",
          lightValue: "#F6F4EF",
          usage: "Primary page background",
          swatchClass: "bg-background border border-border-strong",
        },
        {
          name: "Surface",
          token: "--surface",
          darkValue: "#1B1E1C",
          lightValue: "#EDEBE5",
          usage: "Cards, panels, popover menus",
          swatchClass: "bg-surface border border-border-strong",
        },
        {
          name: "Elevated",
          token: "--surface-elevated",
          darkValue: "#252927",
          lightValue: "#FFFEFA",
          usage: "Interactive hover & nested layers",
          swatchClass: "bg-surface-elevated border border-border-strong",
        },
        {
          name: "Ink Primary",
          token: "--fg",
          darkValue: "#F4F3EE",
          lightValue: "#191C1A",
          usage: "Headings and body copy",
          swatchClass: "bg-foreground",
        },
        {
          name: "Ink Muted",
          token: "--fg-muted",
          darkValue: "#B7BBB6",
          lightValue: "#555A56",
          usage: "Secondary copy & metadata",
          swatchClass: "bg-muted",
        },
        {
          name: "Primary action",
          token: "--accent",
          darkValue: "#F4F3EE",
          lightValue: "#191C1A",
          usage: "Primary actions and focus accents",
          swatchClass: "bg-accent",
        },
      ],
    },
    typography: {
      eyebrow: "02 / Typography",
      title: "Display, sans, and mono",
      description: "Self-hosted variable fonts loaded with next/font/local.",
      specimens: [
        {
          role: "Display",
          family: "Bricolage Grotesque",
          variable: "--font-display",
          sample: "Software systems built for clarity and resilience.",
          notes: "Used for h1–h3 titles and editorial display anchors.",
        },
        {
          role: "Body Sans",
          family: "Plus Jakarta Sans",
          variable: "--font-sans",
          sample:
            "Building web and mobile applications, backend systems, and providing hands-on IT support.",
          notes:
            "Clean geometric-humanist sans for comfortable long-form reading.",
        },
        {
          role: "Technical Mono",
          family: "JetBrains Mono",
          variable: "--font-mono",
          sample: "01 // NEXT.JS · NESTJS · POSTGRESQL · NEO4J",
          notes: "Index labels, stack badges, dates, and code metadata.",
        },
      ],
    },
    tokens: {
      eyebrow: "03 / Tokens",
      title: "Spacing, Radius & Motion",
      description:
        "Consistent layout rhythm and reduced-motion-aware timing curves shared between CSS custom properties and Framer Motion.",
      spacingCardTitle: "Spacing & Radius",
      motionCardTitle: "Motion Tokens",
      spacingAndRadius: [
        {
          name: "Section Rhythm",
          variable: "--space-section",
          value: "clamp(3.5rem, 7vw, 6.5rem)",
          notes: "Vertical separation between major bands",
        },
        {
          name: "Container Max",
          variable: "--container-max",
          value: "72rem",
          notes: "Default grid ceiling (48rem narrow variant)",
        },
        {
          name: "Radius Small / Med / Large",
          variable: "--radius-sm / md / lg",
          value: "0.375rem / 0.625rem / 1rem",
          notes: "Restrained architectural corners",
        },
      ],
      motion: [
        {
          name: "Expo Ease-Out",
          variable: "--ease-out-expo",
          value: "cubic-bezier(0.16, 1, 0.3, 1)",
          notes: "Crisp deceleration with zero bounce",
        },
        {
          name: "Duration Scale",
          variable: "--duration-fast / base / slow",
          value: "150ms / 260ms / 480ms",
          notes: "Disabled or simplified under prefers-reduced-motion",
        },
      ],
    },
    components: {
      eyebrow: "04 / Components",
      title: "Reusable UI Primitives",
      description:
        "Shared examples of buttons, badges, cards, theme controls, and reveal components used across the portfolio.",
      homeCtaLabel: "View Home Route",
      buttonsLabel: "Button Variants & Sizes",
      buttonVariants: {
        primary: "Primary Action",
        secondary: "Secondary Action",
        ghost: "Ghost Action",
        link: "Link Action",
        sizesLabel: "Size Scale (SM / MD / LG)",
        sizeSmall: "Small",
        sizeMedium: "Medium",
        sizeLarge: "Large",
      },
      badgesLabel: "Badge Variants",
      badgeLabels: {
        neutral: "Neutral Tag",
        accent: "Primary Action",
        outline: "Outline Tag",
      },
      cardsLabel: "Card Surfaces",
      cardSamples: {
        staticEyebrow: "Static Surface",
        staticTitle: "Architectural Panel",
        staticBody:
          "High-contrast surface with 1px structural border, balanced line length, and consistent inner padding.",
        staticFooter: "Token: --surface",
        interactiveEyebrow: "Interactive Surface",
        interactiveTitle: "Hover & Focus Elevation",
        interactiveBody:
          "Subtle border strengthening and elevated surface shift when interactive, without noisy drop shadows.",
        interactiveTag: "Interactive",
      },
      themeAndLayoutLabel: "ThemeToggle & Container",
      themeToggleCaption:
        "Switches between light and dark monochrome palettes while persisting preference.",
      containerCaption:
        "Container enforces responsive inline gutters (--space-gutter) and max-width constraints across narrow, default, and wide widths.",
      revealLabel: "Reveal (Scroll Animation)",
      revealDescription:
        "Uses Framer Motion viewport intersection with useReducedMotion() support—animates smoothly when enabled and renders statically when reduced motion is requested.",
      revealCards: [
        {
          index: "01",
          title: "Composable Primitives",
          body: "Each component stays single-purpose and consumes tokens rather than one-off values.",
        },
        {
          index: "02",
          title: "Theme Contrast Review",
          body: "Review text, borders, focus outlines, and gold indicators in both theme palettes.",
        },
        {
          index: "03",
          title: "Reduced-Motion Support",
          body: "MotionConfig and Reveal respond to the operating system motion preference.",
        },
      ],
    },
  },
};
