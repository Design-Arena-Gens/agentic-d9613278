"use client";

import { useMemo, useState } from "react";

type Persona = {
  id: number;
  name: string;
  email: string;
  role: string;
  scenario: string;
};

const roles = ["QA Engineer", "Product Manager", "Developer", "Designer"];
const scenarios = [
  "Verifies login rate limiting",
  "Reviews release notes",
  "Executes regression suite",
  "Audits accessibility issues",
  "Measures performance budget",
];

const names = [
  "Alex Johnson",
  "Priya Desai",
  "Marcus Lee",
  "Sofia Alvarez",
  "Mia Robinson",
  "Jamal Turner",
  "Chen Wei",
  "Isabella Rossi",
];

export function DataGenerator() {
  const [seed, setSeed] = useState(() => Date.now());
  const profileCount = 5;

  const personas = useMemo<Persona[]>(() => {
    const random = mulberry32(seed);
    return Array.from({ length: profileCount }, (_, index) => {
      const name = pick(random, names);
      const role = pick(random, roles);
      const scenario = pick(random, scenarios);
      const email = `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`;
      return {
        id: index,
        name,
        email,
        role,
        scenario,
      };
    });
  }, [seed]);

  function regenerate() {
    setSeed((prev) => prev + 1);
  }

  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-950">
            Persona data generator
          </h2>
          <p className="text-sm text-zinc-500">
            Spin up playful sample personas for your test plans.
          </p>
        </div>
        <button
          type="button"
          onClick={regenerate}
          className="rounded-full border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-900"
        >
          Refresh data
        </button>
      </header>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {personas.map((persona) => (
          <li
            key={persona.id}
            className="rounded-2xl border border-zinc-100 bg-zinc-50 p-5"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
              #{persona.id + 1}
            </p>
            <p className="mt-1 text-lg font-semibold text-zinc-900">
              {persona.name}
            </p>
            <p className="text-sm text-zinc-500">{persona.email}</p>
            <p className="mt-3 text-sm font-medium text-zinc-700">
              {persona.role}
            </p>
            <p className="text-sm text-zinc-500">{persona.scenario}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function pick(random: () => number, pool: string[]) {
  const index = Math.floor(random() * pool.length);
  return pool[index];
}

function mulberry32(seed: number) {
  // Deterministic PRNG to create predictable datasets from a seed.
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
