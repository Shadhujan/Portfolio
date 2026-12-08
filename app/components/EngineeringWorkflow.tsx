import { aboutData } from "@/lib/portfolioData";

const workflow = [
  {
    title: "Start with context",
    detail: "Read past decisions and find the closest existing implementation before writing code.",
  },
  {
    title: "Keep the evidence",
    detail: "Record design choices, review findings, and QA results with their sources.",
  },
  {
    title: "Publish the walkthrough",
    detail: "A scheduled Atlas workflow turns verified changes into release notes and code walkthroughs.",
  },
];

export default function EngineeringWorkflow() {
  return (
    <section
      id="engineering-workflow"
      aria-labelledby="engineering-workflow-title"
      className="scroll-mt-24 border-y border-emerald-900/50 bg-slate-950 px-4 py-14 sm:py-20"
    >
      <article className="relative isolate mx-auto grid max-w-5xl gap-8 overflow-hidden rounded-3xl border border-emerald-800/60 bg-[#061810] p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.88fr)] lg:items-center lg:gap-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#0478574d,transparent_60%),repeating-linear-gradient(0deg,#6ee7b70a_0px,#6ee7b70a_1px,transparent_1px,transparent_24px)]" />
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Software Engineer / Team automation
          </p>
          <h2 id="engineering-workflow-title" className="mt-4 max-w-[14ch] text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl">
            Engineering knowledge that stays with the team
          </h2>
          <p className="mt-5 max-w-[55ch] text-base leading-relaxed text-emerald-50/85">
            I built a shared Engineering Context workflow so developers can follow existing code patterns, understand why changes were made, and find the evidence behind a release without digging through old chats.
          </p>
          <p className="mt-3 max-w-[55ch] text-base leading-relaxed text-emerald-50/85">
            Reusable AI instructions give each review the same starting point. Review findings, decisions, and test evidence stay together for the next developer.
          </p>
          <a
            href={aboutData.resumePath}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md px-1 font-semibold text-emerald-300 underline decoration-emerald-500/80 underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
          >
            View my CV
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4">
              <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
        <div className="min-w-0 overflow-hidden rounded-2xl border border-emerald-800/80 bg-[#08130f]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-900/80 bg-emerald-950/35 px-4 py-3 font-mono text-xs sm:px-5">
            <p className="font-semibold text-emerald-200">The workflow</p>
            <p className="text-emerald-300/80">Context → evidence → release</p>
          </div>
          <ol className="divide-y divide-emerald-900/75">
            {workflow.map(({ title, detail }, index) => (
              <li className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 px-4 py-4 sm:px-5" key={title}>
                <span aria-hidden="true" className="rounded-md border border-emerald-800/80 bg-emerald-950 px-2 py-1 font-mono text-xs font-medium leading-none text-emerald-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-emerald-50">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-emerald-100/75">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </article>
    </section>
  );
}
