"use client";

import { useEffect, useMemo, useState } from "react";

type Insight = {
  id: number;
  metric: string;
  value: string;
  delta: number;
  trend: Array<{ label: string; value: number }>;
};

const metricLabels = [
  "Unit coverage",
  "E2E reliability",
  "Lighthouse score",
  "Regression duration",
];

const metricValues = ["92%", "88%", "96", "14m"];

export function TestInsights() {
  const [timestamp, setTimestamp] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setTimestamp(new Date()), 1000 * 60);
    return () => clearInterval(id);
  }, []);

  const insights = useMemo<Insight[]>(() => {
    const random = mulberry32(timestamp.getTime());
    return metricLabels.map((label, index) => {
      const trend = Array.from({ length: 6 }, (_, i) => ({
        label: `Sprint ${i + 1}`,
        value: Math.round(70 + random() * 30),
      }));
      return {
        id: index,
        metric: label,
        value: metricValues[index] ?? `${80 + index * 3}%`,
        delta: Number((random() * 6 - 3).toFixed(1)),
        trend,
      };
    });
  }, [timestamp]);

  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-950">
            Quality signal board
          </h2>
          <p className="text-sm text-zinc-500">
            A high-level glance at the metrics that keep your releases honest.
          </p>
        </div>
        <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold uppercase text-zinc-500">
          Updated {timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </header>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {insights.map((insight) => (
          <article
            key={insight.id}
            className="rounded-2xl border border-zinc-100 bg-zinc-50 p-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
                {insight.metric}
              </h3>
              <span
                className={`text-xs font-semibold ${
                  insight.delta >= 0 ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {insight.delta >= 0 ? "+" : ""}
                {insight.delta}%
              </span>
            </div>
            <p className="mt-2 text-3xl font-semibold text-zinc-900">
              {insight.value}
            </p>
            <TrendLine points={insight.trend} />
          </article>
        ))}
      </div>
    </section>
  );
}

type TrendLineProps = {
  points: Array<{ label: string; value: number }>;
};

function TrendLine({ points }: TrendLineProps) {
  const max = Math.max(...points.map((point) => point.value));
  return (
    <div className="mt-4">
      <ul className="flex h-24 items-end justify-between gap-2">
        {points.map((point) => (
          <li key={point.label} className="flex-1">
            <div
              className="rounded-md bg-zinc-200 transition-all"
              style={{
                height: `${Math.round((point.value / max) * 100)}%`,
                minHeight: "20px",
              }}
            />
            <p className="mt-2 text-xs font-medium text-zinc-500">
              {point.label}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function mulberry32(seed: number) {
  // Generates deterministic pseudo-random numbers derived from the timestamp.
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
