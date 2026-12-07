import { CODEVERSE_URLS } from "@/data/portfolio";
import { ArrowUpRightIcon } from "./Icons";

export function CtaFooter() {
  return (
    <>
      <section
        id="contact"
        className="scroll-mt-16 border-t border-border bg-background"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-10 lg:p-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-forest sm:text-3xl">
                Need Clarity Before You Build?
              </h2>
              <p className="mt-3 text-base leading-7 text-muted">
                Bring your operational bottlenecks, marketplace rules, or automation goals to a discovery call with CodeVerse Lab. We translate messy requirements into build-ready BRDs, workflows, and delivery scope before committing full engineering cycles.
              </p>
              <p className="mt-3 text-xs font-medium text-muted">
                NDA-protected initial scoping call — ask for E.T. Daniyel when submitting your inquiry.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={CODEVERSE_URLS.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-hover whitespace-nowrap"
              >
                Book a Discovery Call
                <ArrowUpRightIcon className="h-4 w-4" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={CODEVERSE_URLS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-forest/40 hover:bg-surface whitespace-nowrap"
              >
                CodeVerse Lab Portfolio
                <ArrowUpRightIcon className="h-4 w-4 text-forest" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-forest">E.T. Daniyel</span>
            <span aria-hidden="true" className="text-border-strong">
              ·
            </span>
            <span>
              Senior Business Analyst at{" "}
              <a
                href={CODEVERSE_URLS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center py-2.5 font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:text-forest hover:decoration-forest"
              >
                CodeVerse Lab
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium">
            <span>All engagements anonymized under client NDA</span>
            <a
              href={CODEVERSE_URLS.contact}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center py-2.5 text-forest hover:underline underline-offset-4"
            >
              Consultation &amp; Contact
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
