"use client";

import { useEffect, useRef } from "react";
import { type CaseStudy, CODEVERSE_URLS } from "@/data/portfolio";
import {
  ArrowUpRightIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from "./Icons";

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  onClose: () => void;
  onNavigate: (direction: "prev" | "next") => void;
  currentIndex: number;
  totalCount: number;
}

export function CaseStudyDrawer({
  study,
  onClose,
  onNavigate,
  currentIndex,
  totalCount,
}: CaseStudyDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const isOpen = study !== null;

    if (isOpen && !wasOpenRef.current) {
      const frame = requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
      wasOpenRef.current = true;
      return () => cancelAnimationFrame(frame);
    }

    if (!isOpen) {
      wasOpenRef.current = false;
    }
  }, [study]);

  useEffect(() => {
    if (!study) return;
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [study]);

  useEffect(() => {
    if (!study) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-study-title"
      aria-describedby="drawer-study-problem"
    >
      <div
        className="animate-backdrop fixed inset-0 bg-foreground/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        className="animate-drawer-panel relative z-10 mt-12 flex h-[calc(100%-3rem)] w-full flex-col rounded-t-2xl border-t border-border bg-surface shadow-2xl focus:outline-none md:mt-0 md:h-full md:max-w-2xl md:rounded-none md:border-t-0 md:border-l"
      >
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          Viewing {study.code}: {study.title} ({currentIndex + 1} of {totalCount})
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-border bg-background px-5 py-5 sm:px-7">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-semibold tabular-nums text-muted">
                {study.code}
              </span>
              <span className="inline-flex items-center rounded-full border border-rose-border bg-rose-tint px-2.5 py-0.5 text-xs font-semibold text-rose-ink">
                {study.category}
              </span>
              <span className="text-xs font-medium text-muted">
                Anonymized · NDA Compliant
              </span>
            </div>

            <h2
              id="drawer-study-title"
              className="mt-2.5 text-xl font-bold tracking-tight text-forest sm:text-2xl"
            >
              {study.title}
            </h2>

            <ul
              aria-label="Deliverable artifacts produced"
              className="mt-3 flex flex-wrap gap-1.5"
            >
              {study.deliverables.map((pill) => (
                <li
                  key={pill}
                  className="rounded-md border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-body"
                >
                  {pill}
                </li>
              ))}
            </ul>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study specification"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-body transition-colors hover:border-forest/40 hover:text-forest"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={bodyRef}
          tabIndex={0}
          aria-label="Specification details"
          className="flex-1 overflow-y-auto px-5 py-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest sm:px-7"
        >
          <div className="divide-y divide-border">
            <section className="pb-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-forest">
                Problem Statement
              </h3>
              <p
                id="drawer-study-problem"
                className="mt-2.5 text-sm leading-6 text-body sm:text-[0.95rem] sm:leading-7"
              >
                {study.drawer.problemStatement}
              </p>
            </section>

            <section className="py-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-forest">
                Requirement Artifacts Produced
              </h3>
              <ul className="mt-3 space-y-2.5">
                {study.drawer.requirementArtifacts.map((artifact) => (
                  <li
                    key={artifact}
                    className="flex items-start gap-2.5 text-sm leading-6 text-body"
                  >
                    <CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-forest" />
                    <span>{artifact}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="py-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-forest">
                Stakeholder Groups Aligned
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {study.drawer.stakeholderGroups.map((group) => (
                  <li
                    key={group}
                    className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
                  >
                    {group}
                  </li>
                ))}
              </ul>
            </section>

            <section className="py-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-forest">
                Key Business Rules &amp; Edge Cases Resolved
              </h3>
              <ul className="mt-3 space-y-2.5">
                {study.drawer.businessRulesResolved.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-start gap-2.5 text-sm leading-6 text-body"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose"
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="pt-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-forest">
                Functional Scope Delivered
              </h3>
              <ul className="mt-3 space-y-2.5">
                {study.drawer.functionalScopeDelivered.map((scope) => (
                  <li
                    key={scope}
                    className="flex items-start gap-2.5 text-sm leading-6 text-body"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest"
                    />
                    <span>{scope}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="border-t border-border bg-background px-5 py-4 sm:px-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {totalCount > 1 ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate("prev")}
                  aria-label="Previous engagement"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-border bg-surface px-4 py-2 text-xs font-semibold text-body transition-colors hover:border-forest/40 hover:text-forest"
                >
                  <ChevronLeftIcon className="h-3.5 w-3.5" />
                  Prev
                </button>
                <span className="font-mono text-xs tabular-nums text-muted px-1">
                  {currentIndex + 1} / {totalCount}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate("next")}
                  aria-label="Next engagement"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-border bg-surface px-4 py-2 text-xs font-semibold text-body transition-colors hover:border-forest/40 hover:text-forest"
                >
                  Next
                  <ChevronRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <span className="text-xs font-medium text-muted">
                Single engagement in selected domain
              </span>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={CODEVERSE_URLS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-forest/40"
              >
                CodeVerse Lab
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-forest" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={CODEVERSE_URLS.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-forest px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-hover"
              >
                Book a Discovery Call
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
