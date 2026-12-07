import { CODEVERSE_URLS, DOMAIN_STRENGTHS } from "@/data/portfolio";
import { HeroPortrait } from "./HeroPortrait";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons";

export function Hero() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-8">
            <h1 className="max-w-2xl text-[2.125rem] leading-[1.12] font-bold tracking-[-0.03em] text-forest sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08] text-balance">
              Senior Business Analyst turning complex operations into shipped software.
            </h1>

            <p className="mt-4 max-w-[65ch] text-base leading-7 text-body sm:mt-5 sm:text-lg sm:leading-8">
              I am <strong className="font-semibold text-foreground">E.T. Daniyel</strong>, Senior Business Analyst at{" "}
              <a
                href={CODEVERSE_URLS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-forest underline decoration-forest/40 underline-offset-4 transition-colors hover:decoration-forest"
              >
                CodeVerse Lab
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              . Before a single sprint begins, I work directly with founders and operational teams to resolve ambiguous workflows, formalize BRD and SRS specifications, and align engineering around functional scope that holds up in production.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href={CODEVERSE_URLS.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-hover"
              >
                Book a Discovery Call
                <ArrowUpRightIcon className="h-4 w-4" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>

              <a
                href="#case-studies"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-forest/40 hover:bg-surface"
              >
                Inspect Case Studies
                <ArrowRightIcon className="h-4 w-4 text-forest" />
              </a>
            </div>

            <p className="mt-3 text-xs text-muted">
              30-minute NDA-safe scoping call via CodeVerse Lab — ask for E.T. Daniyel to lead requirements discovery.
            </p>
          </div>

          <div className="lg:col-span-4">
            <HeroPortrait />
          </div>
        </div>

        <div
          role="region"
          aria-labelledby="pillars-heading"
          className="mt-8 overflow-hidden rounded-xl border border-border bg-background"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface px-5 py-3">
            <h2
              id="pillars-heading"
              className="text-sm font-bold tracking-tight text-forest"
            >
              Core Practice Pillars
            </h2>
            <span className="text-xs font-medium text-muted">
              Pre-sprint discovery through UAT sign-off
            </span>
          </div>

          <dl className="grid grid-cols-1 gap-px bg-border lg:grid-cols-3">
            {DOMAIN_STRENGTHS.map((strength) => (
              <div key={strength.title} className="bg-background p-4 sm:p-5">
                <dt className="text-base font-bold tracking-tight text-foreground">
                  {strength.title}
                </dt>
                <dd className="mt-1.5 text-sm leading-6 text-muted">
                  {strength.description}
                </dd>
                <dd className="mt-2.5 text-xs font-semibold text-forest">
                  {strength.artifacts}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
