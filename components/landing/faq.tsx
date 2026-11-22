import type { CSSProperties } from "react";
import { FeatureSection, Heading, Label } from "@/components/landing/feature-sections";

// Native <details name="faq"> gives a one-open-at-a-time accordion with no
// JS (browsers without exclusive-details support just allow several open).

const faqs = [
  {
    q: "Can I use AI?",
    a: "Yes. Use the workspace assistant to explore code, ask questions, and work on a fix. You still need to understand the changes and check that they work. Use AI. Own the code.",
  },
  {
    q: "Are these actual production codebases?",
    a: "Yes. Every problem is a real bug from a real open-source repository. You get the whole codebase at the commit the bug was in and an incident report written like a user complaint, never a hint of the cause.",
  },
  {
    q: "Which languages and tools are covered?",
    a: "The listed library stacks include Node.js, TypeScript, Python, Go, React, Next.js, PostgreSQL, Redis, JWT, and WebSockets. Check the individual case before starting.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. The editor, terminal, AI assistant, and tests run in your browser.",
  },
  {
    q: "What affects my score?",
    a: "Points = speed × AI efficiency × code quality. AI efficiency looks at tokens, prompts, iterations and first-run success. Code quality comes from an AI review of your fix.",
  },
  {
    q: "Can I retry for a better score?",
    a: "Your first successful result is final. Take the lesson into your next case.",
  },
  {
    q: "What does Pro include?",
    a: "1M AI tokens a day with Claude Haiku (about 25 solves), all company problems, AI feedback after every solve and rank up emails. €19.99 a month, or €219 a year (€18.25/month).",
  },
  {
    q: "Do I need an account to start?",
    a: "No. Answer a short onboarding, then fix a guided first bug. Create the account afterwards to keep the points. Sign in with Google or email.",
  },
  {
    q: "What are company problems?",
    a: "Real bugs from the public codebases of well-known tech companies, rebuilt as Bugdr problems. You fix them like any other problem: the real code, an incident report, your own AI tool. Each company has its own page with its tech stack and its problems, easiest first. The 3 easiest problems of every company are free for everyone; the rest need Pro or Max. New accounts get a 2-week Pro trial, no card needed. After 3 solves you get a suitability score out of 100 for that company.",
  },
  {
    q: "Are they really from these companies?",
    a: "They are built from real bugs that were fixed in the companies' public open-source repositories. Bugdr is not affiliated with or endorsed by these companies, and they don't review your solutions. Company names and logos belong to their owners.",
  },
  {
    q: "Will a company track get me a job?",
    a: "A track gives you relevant practice and a benchmark. It cannot promise an interview or a job. Hiring decisions belong to employers.",
  },
];

export function Faq() {
  return (
    <FeatureSection id="faq" bg="fs-bg-faq">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="rv" style={{ "--i": 0 } as CSSProperties}>
          <Label dot="blue">FAQ</Label>
          <Heading>Questions, answered.</Heading>
        </div>
        <div className="rv space-y-3" style={{ "--i": 1 } as CSSProperties}>
          {faqs.map((f) => (
            <details
              key={f.q}
              name="faq"
              className="faq group rounded-2xl border border-border bg-surface transition-colors open:border-[color-mix(in_srgb,var(--action)_35%,transparent)]"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-6 rounded-2xl px-6 py-5 text-left text-base font-medium text-text transition-colors hover:text-action focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action md:text-[17px]">
                {f.q}
                <span aria-hidden className="faq-icon text-xl leading-none text-muted">+</span>
              </summary>
              <p className="max-w-[65ch] px-6 pb-6 text-[15px] leading-[1.65] text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </FeatureSection>
  );
}
