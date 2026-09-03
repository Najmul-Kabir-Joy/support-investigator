import { AlertTriangle, FileSearch, HelpCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

const OUTCOMES = [
  {
    icon: FileSearch,
    title: "Evidence-backed answer",
    description:
      "A suggested resolution with citations back to the documentation, release notes, or known issue it came from.",
  },
  {
    icon: HelpCircle,
    title: "Targeted clarifying questions",
    description: "When the request is missing information needed to investigate safely.",
  },
  {
    icon: AlertTriangle,
    title: "Escalation summary",
    description:
      "An engineering-ready summary when the issue can't be resolved from available evidence.",
  },
] as const;

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-16 px-6 py-16 sm:py-24">
      <header className="flex flex-col gap-4">
        <span className="w-fit rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
          Early open-source experiment — not production software
        </span>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          AI Support Investigator
        </h1>
        <p className="text-lg text-muted-foreground">
          A copilot that investigates a customer&apos;s technical question against product
          documentation, release notes, and known issues before a support engineer replies.
        </p>
      </header>

      <section aria-labelledby="outcomes-heading" className="flex flex-col gap-6">
        <h2 id="outcomes-heading" className="text-sm font-medium text-muted-foreground">
          Every investigation ends in one of three outcomes
        </h2>
        <ul className="grid gap-6 sm:grid-cols-3">
          {OUTCOMES.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex flex-col gap-2">
              <Icon aria-hidden="true" className="size-5 text-foreground" />
              <h3 className="font-medium">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="preview-heading" className="flex flex-col gap-4">
        <h2 id="preview-heading" className="text-sm font-medium text-muted-foreground">
          Preview — investigation input (not yet functional)
        </h2>
        <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
          <label htmlFor="investigation-input" className="text-sm font-medium">
            Describe the customer&apos;s question
          </label>
          <textarea
            id="investigation-input"
            disabled
            aria-disabled="true"
            rows={4}
            placeholder="Investigation input will be available in a future milestone."
            className="w-full resize-none rounded-md border border-input bg-transparent p-3 text-sm text-muted-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed"
          />
          <Button disabled aria-disabled="true" className="w-fit">
            Start investigation
          </Button>
        </div>
      </section>

      <footer className="border-t border-border pt-6 text-sm text-muted-foreground">
        <p>
          Phase 1 targets a single public open-source developer product using only publicly
          available documentation, release notes, and issue trackers.
        </p>
      </footer>
    </main>
  );
}
