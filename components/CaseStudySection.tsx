"use client";

import { useMemo, useRef } from "react";
import {
  CASE_STUDIES,
  CATEGORY_TABS,
  type CaseStudy,
  type CaseStudyCategory,
} from "@/data/portfolio";
import { ArrowRightIcon } from "./Icons";

interface CaseStudySectionProps {
  activeCategory: "All" | CaseStudyCategory;
  onCategoryChange: (category: "All" | CaseStudyCategory) => void;
  filteredStudies: CaseStudy[];
  onOpenStudy: (id: string) => void;
  registerTrigger: (id: string, element: HTMLButtonElement | null) => void;
}

export function CaseStudySection({
  activeCategory,
  onCategoryChange,
  filteredStudies,
  onOpenStudy,
  registerTrigger,
}: CaseStudySectionProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const categoryCounts = useMemo(() => {
    const counts: Record<"All" | CaseStudyCategory, number> = {
      All: CASE_STUDIES.length,
      "E-Commerce & Marketplaces": 0,
      "SaaS & Operations": 0,
      "Workflow Automation": 0,
    };
    for (const study of CASE_STUDIES) {
      counts[study.category] += 1;
    }
    return counts;
  }, []);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = -1;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % CATEGORY_TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + CATEGORY_TABS.length) % CATEGORY_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = CATEGORY_TABS.length - 1;
    }

    if (nextIndex >= 0) {
      event.preventDefault();
      const nextTab = CATEGORY_TABS[nextIndex];
      onCategoryChange(nextTab);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="case-studies" className="scroll-mt-16 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-forest sm:text-3xl">
              Selected CodeVerse Lab Engagements
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              Shipped software engagements scoped and documented under client NDA. Select any engagement to inspect the full specification dossier, artifacts produced, and functional scope delivered.
            </p>
            <p
              aria-live="polite"
              aria-atomic="true"
              className="mt-2 text-xs font-medium text-muted"
            >
              Showing {filteredStudies.length} of {CASE_STUDIES.length} engagements
              {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter case studies by engagement domain"
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_TABS.map((category, index) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${index}`}
                  aria-selected={isActive}
                  aria-controls="case-study-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => onCategoryChange(category)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "border-rose bg-rose text-white"
                      : "border-border bg-surface text-body hover:border-rose-border hover:bg-rose-tint/50 hover:text-rose-ink"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums rounded-full px-1.5 py-0.5 font-semibold ${
                      isActive
                        ? "bg-white text-rose-ink"
                        : "bg-background text-muted"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="case-study-panel"
          role="tabpanel"
          aria-labelledby={`tab-${CATEGORY_TABS.indexOf(activeCategory)}`}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {filteredStudies.map((study, idx) => {
            const isFullWidthLast =
              filteredStudies.length % 2 === 1 && idx === filteredStudies.length - 1;
            const remainingArtifactCount =
              study.deliverables.length - study.featuredDeliverables.length;

            return (
              <article
                key={study.id}
                className={`group relative flex flex-col justify-between rounded-xl border border-border bg-surface p-6 text-left transition-all duration-150 motion-reduce:transition-none hover:border-forest/45 hover:shadow-[0_10px_28px_-12px_rgba(6,95,70,0.16)] has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-forest has-[button:focus-visible]:ring-offset-2 sm:p-7 ${
                  isFullWidthLast ? "md:col-span-2" : ""
                }`}
              >
                <div className="w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-rose-border bg-rose-tint px-2.5 py-0.5 text-xs font-semibold text-rose-ink">
                      {study.category}
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-muted">
                      {study.code}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground transition-colors motion-reduce:transition-none group-hover:text-forest">
                    {study.title}
                  </h3>

                  <div
                    className={`mt-5 grid grid-cols-1 gap-4 border-t border-border pt-4 ${
                      isFullWidthLast ? "lg:grid-cols-2 lg:gap-8" : ""
                    }`}
                  >
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.05em] text-muted">
                        Business Problem
                      </h4>
                      <p className="mt-1.5 text-sm leading-6 text-muted">
                        {study.businessProblem}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.05em] text-forest">
                        BA Approach &amp; Shipped Scope
                      </h4>
                      <p className="mt-1.5 text-sm leading-6 text-body">
                        {study.baApproachAndScope}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex w-full flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <ul
                      aria-label="Primary deliverable artifacts"
                      className="flex flex-wrap gap-1.5"
                    >
                      {study.featuredDeliverables.map((pill) => (
                        <li
                          key={pill}
                          className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-body"
                        >
                          {pill}
                        </li>
                      ))}
                    </ul>
                    {remainingArtifactCount > 0 && (
                      <span className="px-1 text-xs font-medium text-muted">
                        +{remainingArtifactCount} in dossier
                      </span>
                    )}
                  </div>

                  <button
                    ref={(el) => registerTrigger(study.id, el)}
                    type="button"
                    onClick={() => onOpenStudy(study.id)}
                    aria-label={`Inspect specification for ${study.title}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-forest whitespace-nowrap focus-visible:outline-2 focus-visible:outline-transparent after:absolute after:inset-0 after:rounded-xl after:content-['']"
                  >
                    <span>Inspect Specification</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 motion-reduce:transition-none group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
