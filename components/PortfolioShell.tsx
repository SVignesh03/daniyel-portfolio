"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CASE_STUDIES,
  CATEGORY_TABS,
  type CaseStudy,
  type CaseStudyCategory,
} from "@/data/portfolio";
import { CaseStudyDrawer } from "./CaseStudyDrawer";
import { CaseStudySection } from "./CaseStudySection";
import { Navbar } from "./Navbar";

interface PortfolioShellProps {
  hero: ReactNode;
  methodology: ReactNode;
  footer: ReactNode;
}

function parseCategoryParam(value: string | null): "All" | CaseStudyCategory {
  if (!value) return "All";
  const match = CATEGORY_TABS.find(
    (tab) => tab.toLowerCase() === value.toLowerCase()
  );
  return match ?? "All";
}

function parseStudyParam(value: string | null): string | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  const match = CASE_STUDIES.find(
    (study) =>
      study.code.toLowerCase() === normalized ||
      study.id.toLowerCase() === normalized
  );
  return match ? match.id : null;
}

function updateUrlParams(
  category: "All" | CaseStudyCategory,
  studyId: string | null,
  mode: "push" | "replace"
) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);

  if (category === "All") {
    url.searchParams.delete("category");
  } else {
    url.searchParams.set("category", category);
  }

  if (studyId) {
    const matched = CASE_STUDIES.find((s) => s.id === studyId);
    url.searchParams.set("study", matched ? matched.code : studyId);
  } else {
    url.searchParams.delete("study");
  }

  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  if (mode === "push") {
    window.history.pushState(null, "", nextUrl);
  } else {
    window.history.replaceState(null, "", nextUrl);
  }
}

export function PortfolioShell({
  hero,
  methodology,
  footer,
}: PortfolioShellProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | CaseStudyCategory>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastTriggerId = useRef<string | null>(null);
  const prevStudyIdRef = useRef<string | null>(null);
  const pushedForDrawerRef = useRef(false);

  useEffect(() => {
    const syncFromLocation = () => {
      const params = new URLSearchParams(window.location.search);
      const nextStudyId = parseStudyParam(params.get("study"));
      let nextCategory = parseCategoryParam(params.get("category"));

      if (nextStudyId && nextCategory !== "All") {
        const study = CASE_STUDIES.find((s) => s.id === nextStudyId);
        if (study && study.category !== nextCategory) {
          nextCategory = "All";
        }
      }

      if (nextStudyId) {
        lastTriggerId.current = nextStudyId;
      }

      setActiveCategory(nextCategory);
      setSelectedId(nextStudyId);
    };

    const handlePopState = () => {
      pushedForDrawerRef.current = false;
      syncFromLocation();
    };

    syncFromLocation();
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const filteredStudies = useMemo(() => {
    if (activeCategory === "All") return CASE_STUDIES;
    return CASE_STUDIES.filter((study) => study.category === activeCategory);
  }, [activeCategory]);

  const selectedIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredStudies.findIndex((study) => study.id === selectedId);
  }, [filteredStudies, selectedId]);

  const selectedStudy: CaseStudy | null =
    selectedIndex >= 0 ? filteredStudies[selectedIndex] : null;

  useEffect(() => {
    const currentId = selectedStudy?.id ?? null;
    const prevId = prevStudyIdRef.current;

    if (prevId !== null && currentId === null) {
      const targetId = lastTriggerId.current ?? prevId;
      requestAnimationFrame(() => {
        triggerRefs.current[targetId]?.focus();
      });
    }

    prevStudyIdRef.current = currentId;
  }, [selectedStudy]);

  const handleCategoryChange = useCallback(
    (category: "All" | CaseStudyCategory) => {
      pushedForDrawerRef.current = false;
      setSelectedId(null);
      setActiveCategory(category);
      updateUrlParams(category, null, "replace");
    },
    []
  );

  const handleOpenStudy = useCallback(
    (id: string) => {
      lastTriggerId.current = id;
      setSelectedId(id);
      updateUrlParams(activeCategory, id, "push");
      pushedForDrawerRef.current = true;
    },
    [activeCategory]
  );

  const handleCloseDrawer = useCallback(() => {
    if (pushedForDrawerRef.current) {
      pushedForDrawerRef.current = false;
      window.history.back();
      return;
    }

    setSelectedId(null);
    updateUrlParams(activeCategory, null, "replace");
  }, [activeCategory]);

  const handleNavigateDrawer = useCallback(
    (direction: "prev" | "next") => {
      if (filteredStudies.length <= 1 || selectedIndex < 0) return;
      const offset = direction === "next" ? 1 : -1;
      const nextIndex =
        (selectedIndex + offset + filteredStudies.length) % filteredStudies.length;
      const nextStudy = filteredStudies[nextIndex];
      lastTriggerId.current = nextStudy.id;
      setSelectedId(nextStudy.id);
      updateUrlParams(activeCategory, nextStudy.id, "replace");
    },
    [activeCategory, filteredStudies, selectedIndex]
  );

  return (
    <>
      <div
        inert={selectedStudy !== null || undefined}
        className="flex min-h-full flex-1 flex-col"
      >
        <Navbar />
        <main id="main-content" className="flex-1">
          {hero}
          <CaseStudySection
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            filteredStudies={filteredStudies}
            onOpenStudy={handleOpenStudy}
            registerTrigger={(id, el) => {
              triggerRefs.current[id] = el;
            }}
          />
          {methodology}
        </main>
        {footer}
      </div>

      <CaseStudyDrawer
        study={selectedStudy}
        onClose={handleCloseDrawer}
        onNavigate={handleNavigateDrawer}
        currentIndex={selectedIndex}
        totalCount={filteredStudies.length}
      />
    </>
  );
}
