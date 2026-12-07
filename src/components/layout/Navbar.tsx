"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";

function isActivePath(pathname: string, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavItems({ pathname }: { pathname: string }) {
  return (
    <>
      {siteConfig.navItems.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-10 w-full items-center rounded-[var(--radius-md)] px-3 py-2 text-sm transition-colors duration-150 ${
                active
                  ? "bg-accent-subtle font-semibold text-accent-text underline decoration-accent decoration-2 underline-offset-4"
                  : "text-muted hover:bg-surface-elevated hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </>
  );
}

function ActiveNavItems({
  menuRef,
  headerRef,
}: {
  menuRef: React.RefObject<HTMLUListElement | null>;
  headerRef: React.RefObject<HTMLElement | null>;
}) {
  const pathname = usePathname();

  useEffect(() => {
    const menu = menuRef.current;
    const header = headerRef.current;
    if (!menu || !header || header.classList.contains("is-wide")) return;
    if (
      typeof menu.matches === "function" &&
      menu.matches(":popover-open") &&
      typeof menu.hidePopover === "function"
    ) {
      menu.hidePopover();
    }
  }, [pathname, menuRef, headerRef]);

  return <NavItems pathname={pathname} />;
}

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastWideWidthRef = useRef<number>(0);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const updateLayout = (forceMeasure = false) => {
      const currentlyWide = header.classList.contains("is-wide");
      const currentWidth = header.clientWidth;

      if (
        !currentlyWide &&
        !forceMeasure &&
        currentWidth <= lastWideWidthRef.current
      ) {
        return;
      }

      const wasOpen =
        !currentlyWide &&
        typeof menu.matches === "function" &&
        menu.matches(":popover-open");

      header.classList.add("is-measuring", "is-wide");
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth;

      if (!fits) {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        lastWideWidthRef.current = currentWidth;
        if (wasOpen && typeof menu.showPopover === "function") {
          menu.showPopover();
        }
      } else {
        lastWideWidthRef.current = 0;
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    updateLayout(true);

    const observer = new ResizeObserver(() => {
      updateLayout(false);
    });
    observer.observe(header);
    observer.observe(menu);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="site-header sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80"
    >
      <div
        ref={innerRef}
        className="header-inner mx-auto flex max-w-[var(--container-max)] items-center justify-between gap-6 px-[var(--space-gutter)] py-3"
      >
        <Link
          href="/"
          aria-label={profile.name}
          className="inline-flex min-h-10 items-center gap-3 font-display text-base font-bold tracking-tight text-foreground transition-colors hover:text-accent-text"
        >
          <Image
            src={profile.portrait}
            alt=""
            width={40}
            height={40}
            className="size-9 rounded-full border border-accent object-cover object-center"
          />
          <span className="hidden max-w-[12rem] truncate sm:inline">
            {profile.name}
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <nav className="site-nav" aria-label={siteConfig.primaryNavLabel}>
            <button
              type="button"
              popoverTarget="site-menu"
              popoverTargetAction="toggle"
              aria-controls="site-menu"
              className="menu-button inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-border-strong bg-surface px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent-text hover:bg-surface-elevated"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4 fill-none stroke-current"
                strokeWidth={2}
                strokeLinecap="round"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
              <span>{siteConfig.mobileMenuLabel}</span>
            </button>

            <ul
              ref={menuRef}
              id="site-menu"
              popover="auto"
              className="site-menu gap-1 rounded-[var(--radius-lg)] border border-border-strong bg-surface p-2 shadow-xl"
            >
              <Suspense fallback={<NavItems pathname="" />}>
                <ActiveNavItems menuRef={menuRef} headerRef={headerRef} />
              </Suspense>
            </ul>
          </nav>

          <Link
            href={profile.cvUrl ?? "/contact"}
            className="inline-flex min-h-10 items-center justify-center rounded-[var(--radius-pill)] border border-accent bg-accent px-4 py-2 text-sm font-semibold text-[#17120a] shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="hidden sm:inline">
              {siteConfig.headerCtaLabel}
            </span>
            <span className="sm:hidden" aria-hidden="true">
              CV
            </span>
          </Link>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
