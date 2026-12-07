import { METHODOLOGY_STEPS } from "@/data/portfolio";

export function MethodologyStrip() {
  return (
    <section
      id="process"
      className="scroll-mt-16 border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-forest sm:text-3xl">
            How I Work
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Every CodeVerse Lab engagement follows a structured four-stage Business Analysis lifecycle designed to eliminate requirement ambiguity before engineering investment scales.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {METHODOLOGY_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col justify-between bg-surface p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-rose-border bg-rose-tint px-2 py-0.5 text-xs font-semibold text-rose-ink">
                    <span>Stage</span>
                    <span className="font-mono tabular-nums">{item.step}</span>
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-muted">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <p className="text-xs font-semibold text-forest mb-2">
                  Primary Outputs
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {item.outputs.map((output) => (
                    <li
                      key={output}
                      className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium text-body"
                    >
                      {output}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
