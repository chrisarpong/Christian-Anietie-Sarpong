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
  eyebrow: "Design System · 00",
  title: "Obsidian & Ghanaian Gold",
  description:
    "A dark-first visual system pairing architectural charcoal surfaces and a single restrained Ghanaian gold accent with a geometric-expressive type hierarchy.",
  sections: {
    palette: {
      eyebrow: "01 / Color Palette",
      title: "Surface Hierarchy & Accent",
      description:
        "Warm alabaster ink over deep obsidian surfaces with hairline structural borders. Warm gold appears exclusively for primary actions, active states, and index accents.",
      swatches: [
        {
          name: "Canvas",
          token: "--bg",
          darkValue: "#0B0C0E",
          lightValue: "#FBF9F4",
          usage: "Primary page background",
          swatchClass: "bg-background border border-border-strong",
        },
        {
          name: "Surface",
          token: "--surface",
          darkValue: "#121418",
          lightValue: "#F2EDE2",
          usage: "Cards, panels, popover menus",
          swatchClass: "bg-surface border border-border-strong",
        },
        {
          name: "Elevated",
          token: "--surface-elevated",
          darkValue: "#191C22",
          lightValue: "#FFFFFF",
          usage: "Interactive hover & nested layers",
          swatchClass: "bg-surface-elevated border border-border-strong",
        },
        {
          name: "Ink Primary",
          token: "--fg",
          darkValue: "#F4F1EA",
          lightValue: "#141619",
          usage: "Headings and body copy",
          swatchClass: "bg-foreground",
        },
        {
          name: "Ink Muted",
          token: "--fg-muted",
          darkValue: "#A1A6B0",
          lightValue: "#525761",
          usage: "Secondary copy & metadata",
          swatchClass: "bg-muted",
        },
        {
          name: "Ghanaian Gold",
          token: "--accent",
          darkValue: "#E2A83B",
          lightValue: "#D99B26",
          usage: "Primary CTA & active highlights (used sparingly)",
          swatchClass: "bg-accent",
        },
      ],
    },
    typography: {
      eyebrow: "02 / Typography",
      title: "Display, Sans & Mono Pairing",
      description:
        "Self-hosted variable fonts loaded via next/font/local for zero layout shift and reliable offline/production builds.",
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
            "Designing full-stack web platforms, domain-driven financial backends, and reliable IT infrastructure across Accra and remote teams.",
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
        "Small, accessible, keyboard-navigable building blocks ready to compose the portfolio pages.",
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
        accent: "Ghanaian Gold Accent",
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
        "Switches between the dark-first default and warm ivory light mode while persisting preference and updating meta[name=color-scheme].",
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
          title: "WCAG AA+ Contrast",
          body: "Text, borders, focus outlines, and gold indicators remain legible in both dark and light themes.",
        },
        {
          index: "03",
          title: "Reduced-Motion Safe",
          body: "Respects OS motion preferences automatically via MotionConfig and Reveal.",
        },
      ],
    },
  },
};
