"use client";

import { useEffect, useSyncExternalStore } from "react";
import { siteConfig } from "@/data/site";

type Theme = "dark" | "light";

const STORAGE_KEY = "cas-theme";
const THEME_EVENT = "cas-theme-change";

function getClientTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Ignore storage access errors
  }
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", theme);
  }
}

function subscribe(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      applyTheme(getClientTheme());
      callback();
    }
  };
  const onThemeEvent = () => callback();

  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_EVENT, onThemeEvent);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_EVENT, onThemeEvent);
  };
}

export interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

const getServerTheme = (): Theme => "dark";

export function ThemeToggle({
  showLabel = false,
  className = "",
}: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribe, getClientTheme, getServerTheme);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const handleToggle = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors
    }
    applyTheme(nextTheme);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const isLight = mounted && theme === "light";
  const actionLabel = isLight
    ? siteConfig.themeToggleLabels.toDark
    : siteConfig.themeToggleLabels.toLight;
  const statusText = isLight
    ? siteConfig.themeToggleLabels.lightLabel
    : siteConfig.themeToggleLabels.darkLabel;

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={actionLabel}
      aria-pressed={isLight}
      className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-foreground transition-colors duration-150 hover:border-accent-text hover:bg-surface-elevated ${className}`.trim()}
    >
      {isLight ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4 fill-none stroke-current text-accent-text"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4 fill-none stroke-current text-accent-text"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      )}
      <span className={showLabel ? "font-mono" : "visually-hidden"}>
        {statusText}
      </span>
    </button>
  );
}
