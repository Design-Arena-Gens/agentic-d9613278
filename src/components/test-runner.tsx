"use client";

import { useMemo, useState } from "react";

type TestResult = {
  id: number;
  name: string;
  status: "idle" | "running" | "passed" | "failed";
  logs: string[];
  durationMs: number | null;
};

const baseTests: Array<Pick<TestResult, "id" | "name">> = [
  { id: 1, name: "API health check" },
  { id: 2, name: "Authentication flow" },
  { id: 3, name: "Accessibility scan" },
  { id: 4, name: "Regression suite" },
];

const statusStyles: Record<TestResult["status"], string> = {
  idle: "text-zinc-500 bg-zinc-100 border-zinc-200",
  running: "text-blue-600 bg-blue-50 border-blue-200",
  passed: "text-emerald-600 bg-emerald-50 border-emerald-200",
  failed: "text-rose-600 bg-rose-50 border-rose-200",
};

const statusLabels: Record<TestResult["status"], string> = {
  idle: "Idle",
  running: "Running",
  passed: "Passed",
  failed: "Failed",
};

export function TestRunner() {
  const [results, setResults] = useState<TestResult[]>(() =>
    baseTests.map((test) => ({
      ...test,
      status: "idle",
      logs: ["Awaiting execution..."],
      durationMs: null,
    }))
  );
  const [isRunning, setIsRunning] = useState(false);
  const passRate = useMemo(() => {
    const completed = results.filter((result) =>
      ["passed", "failed"].includes(result.status)
    );
    if (!completed.length) return null;
    const passes = completed.filter((result) => result.status === "passed");
    return Math.round((passes.length / completed.length) * 100);
  }, [results]);

  async function executeSuite() {
    if (isRunning) return;
    setIsRunning(true);
    for (const test of baseTests) {
      const start = performance.now();
      setResults((prev) =>
        prev.map((item) =>
          item.id === test.id
            ? {
                ...item,
                status: "running",
                logs: ["Bootstrapping environment...", "Starting run..."],
                durationMs: null,
              }
            : item
        )
      );
      await new Promise((resolve) => setTimeout(resolve, 450));
      const passed = Math.random() > 0.25;
      const duration = Math.round(performance.now() - start);
      setResults((prev) =>
        prev.map((item) =>
          item.id === test.id
            ? {
                ...item,
                status: passed ? "passed" : "failed",
                logs: [
                  `Completed in ${duration}ms`,
                  passed
                    ? "Assertions satisfied"
                    : "AssertionError: Expected 200, received 500",
                ],
                durationMs: duration,
              }
            : item
        )
      );
    }
    setIsRunning(false);
  }

  function resetSuite() {
    if (isRunning) return;
    setResults(
      baseTests.map((test) => ({
        ...test,
        status: "idle",
        logs: ["Awaiting execution..."],
        durationMs: null,
      }))
    );
  }

  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-zinc-950">
            Automated test runner
          </h2>
          <p className="text-sm text-zinc-500">
            Trigger a simulated CI pass to validate the pipeline end-to-end.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={resetSuite}
            disabled={isRunning}
            className="rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={executeSuite}
            disabled={isRunning}
            className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRunning ? "Running..." : "Run tests"}
          </button>
        </div>
      </header>
      <div className="mt-6 space-y-4">
        {results.map((result) => (
          <article
            key={result.id}
            className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-medium text-zinc-900">
                  {result.name}
                </h3>
                <p className="text-sm text-zinc-500">
                  Duration:{" "}
                  {result.durationMs !== null ? `${result.durationMs}ms` : "—"}
                </p>
              </div>
              <span
                className={`inline-flex items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${statusStyles[result.status]}`}
              >
                {statusLabels[result.status]}
              </span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600">
              {result.logs.map((log, index) => (
                <li key={`${result.id}-log-${index}`}>
                  <span className="font-medium text-zinc-900">•</span>{" "}
                  {log}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <footer className="mt-6 grid gap-3 rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase text-zinc-400">Total scenarios</p>
          <p className="text-lg font-semibold text-zinc-900">
            {results.length}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase text-zinc-400">Pass rate</p>
          <p className="text-lg font-semibold text-zinc-900">
            {passRate === null ? "—" : `${passRate}%`}
          </p>
        </div>
      </footer>
    </section>
  );
}
