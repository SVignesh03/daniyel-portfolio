"use client";

import { useEffect, useRef, useState } from "react";
import { CODEVERSE_URLS } from "@/data/portfolio";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "./Icons";

const NAV_LINKS = [
  { id: "about", label: "About", href: "#about" },
  { id: "case-studies", label: "Case Studies", href: "#case-studies" },
  { id: "process", label: "Process", href: "#process" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 120;
      if (atBottom) {
        setActiveSection("contact");
      }
    };

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 120;
          if (atBottom) {
            setActiveSection("contact");
            return;
          }

          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            setActiveSection(visible[0].target.id);
          }
        },
        {
          rootMargin: "-20% 0px -55% 0px",
          threshold: [0.1, 0.35, 0.6],
        }
      );

      for (const section of sections) {
        observer.observe(section);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    mediaQuery.addEventListener("change", handleMediaChange);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 border-b border-border bg-surface"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 min-w-0">
          <a
            href="#about"
            className="text-base sm:text-lg font-bold tracking-tight text-forest whitespace-nowrap py-1"
          >
            E.T. Daniyel
          </a>
          <a
            href={CODEVERSE_URLS.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-1 rounded-md border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-forest/40 hover:text-forest whitespace-nowrap"
          >
            <span>CodeVerse Lab</span>
            <ArrowUpRightIcon className="h-3 w-3 text-forest" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`inline-flex min-h-[44px] items-center py-2 text-sm transition-colors underline-offset-4 hover:text-forest hover:underline ${
                  isActive
                    ? "font-semibold text-forest underline decoration-forest"
                    : "font-medium text-body"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CODEVERSE_URLS.contact}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex sm:hidden min-h-[44px] items-center gap-1 rounded-lg bg-forest px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-hover whitespace-nowrap"
          >
            Book a Call
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>

          <a
            href={CODEVERSE_URLS.contact}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-hover whitespace-nowrap"
          >
            Book a Discovery Call
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-background md:hidden"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-border bg-surface px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm transition-colors hover:bg-background hover:text-forest ${
                    isActive
                      ? "bg-background font-semibold text-forest"
                      : "font-medium text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={CODEVERSE_URLS.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:border-forest/40 hover:text-forest"
            >
              <span>CodeVerse Lab Portfolio</span>
              <ArrowUpRightIcon className="h-4 w-4 text-forest" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={CODEVERSE_URLS.contact}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-hover"
            >
              Book a Discovery Call
              <ArrowUpRightIcon className="h-4 w-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
