"use client";

import { useState } from "react";

const prompts = [
  "Pair smoke tests with synthetic monitoring to catch public outages before your customers do.",
  "Encourage teammates to document flaky tests in plain language—it keeps triage from turning into archeology.",
  "Map every release to a single source of truth dashboard so stakeholders can self-serve status.",
  "Lean into contract testing when microservices start whispering in different dialects.",
];

export function Callout() {
  const [index, setIndex] = useState(0);

  function rotate() {
    setIndex((current) => (current + 1) % prompts.length);
  }

  return (
    <aside className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <header className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Field notes
        </h2>
        <button
          type="button"
          onClick={rotate}
          className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-semibold text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-900"
        >
          Shuffle
        </button>
      </header>
      <p className="mt-4 text-sm text-zinc-600">{prompts[index]}</p>
    </aside>
  );
}
