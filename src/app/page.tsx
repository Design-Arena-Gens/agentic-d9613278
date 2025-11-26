import { Callout } from "@/components/ui/callout";
import { DataGenerator } from "@/components/data-generator";
import { TestInsights } from "@/components/test-insights";
import { TestRunner } from "@/components/test-runner";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 pb-20">
      <div className="mx-auto max-w-6xl px-6 pt-24">
        <header className="space-y-6 text-center sm:text-left">
          <span className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Testing testing
          </span>
          <h1 className="text-4xl font-bold leading-tight text-zinc-950 sm:text-5xl">
            Confidence toolkit for fast, fearless shipping.
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-zinc-600 sm:mx-0">
            Assemble your QA rituals in one playful dashboard: simulate CI runs,
            generate personas, and keep an eye on quality signals without
            leaving the browser.
          </p>
        </header>
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-10">
            <TestRunner />
            <DataGenerator />
          </div>
          <div className="space-y-10">
            <TestInsights />
            <Callout />
          </div>
        </div>
      </div>
    </main>
  );
}
