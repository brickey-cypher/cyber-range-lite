import { memo } from "react";
import { advancedScenarios, everydayScenarios } from "../core/scenarios";

const cardAccents = {
  "email-001": {
    bar: "bg-sky-400",
    badge: "bg-sky-950 text-sky-200 border-sky-800",
    tile: "bg-sky-500 text-sky-950",
    initials: "EM",
  },
  "sms-001": {
    bar: "bg-emerald-400",
    badge: "bg-emerald-950 text-emerald-200 border-emerald-800",
    tile: "bg-emerald-500 text-emerald-950",
    initials: "TX",
  },
  "login-page-001": {
    bar: "bg-amber-400",
    badge: "bg-amber-950 text-amber-200 border-amber-800",
    tile: "bg-amber-400 text-amber-950",
    initials: "PW",
  },
  "download-001": {
    bar: "bg-rose-400",
    badge: "bg-rose-950 text-rose-200 border-rose-800",
    tile: "bg-rose-400 text-rose-950",
    initials: "DL",
  },
  "permission-001": {
    bar: "bg-violet-400",
    badge: "bg-violet-950 text-violet-200 border-violet-800",
    tile: "bg-violet-400 text-violet-950",
    initials: "AP",
  },
  default: {
    bar: "bg-zinc-500",
    badge: "bg-zinc-800 text-zinc-300 border-zinc-700",
    tile: "bg-zinc-700 text-zinc-100",
    initials: "ADV",
  },
};

const Home = memo(function Home({ onSelectScenario }) {
  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <div className="border-b border-white/10 bg-zinc-950">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-medium uppercase text-emerald-300">
              Personal cyber safety practice
            </p>
            <h1 className="text-4xl font-bold sm:text-5xl">
              Cyber Range Lite
            </h1>
            <p className="mt-4 max-w-2xl text-base text-zinc-300">
              Learn safer internet habits by practicing realistic moments:
              emails, texts, logins, downloads, and app permissions.
            </p>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl space-y-12 px-6 py-10">
        <AboutProject />

        <ScenarioSection
          title="Everyday Internet Safety"
          description="Short practice labs for common online decisions."
          scenarios={everydayScenarios}
          onSelectScenario={onSelectScenario}
        />

        <ScenarioSection
          title="Advanced Web Basics"
          description="Technical labs for people curious about how web attacks work under the hood."
          scenarios={advancedScenarios}
          onSelectScenario={onSelectScenario}
          compact
        />
      </main>
    </div>
  );
});

export default Home;

const AboutProject = memo(function AboutProject() {
  return (
    <section className="grid gap-5 rounded-lg border border-white/10 bg-zinc-900 p-6 shadow-lg shadow-black/20 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <p className="mb-2 text-sm font-medium uppercase text-emerald-300">
          About this project
        </p>
        <h2 className="text-2xl font-bold">
          Interactive security awareness for everyday users
        </h2>
        <p className="mt-3 text-sm leading-6 text-zinc-300">
          Cyber Range Lite is a portfolio project built to make internet safety
          easier to practice. Instead of relying on lectures or technical
          jargon, it presents realistic situations where users inspect clues,
          make a choice, and learn why that choice matters.
        </p>
      </div>

      <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
        <p className="mb-3 text-sm font-semibold text-zinc-200">
          Skills demonstrated
        </p>
        <ul className="space-y-2 text-sm text-zinc-400">
          <li>React component architecture</li>
          <li>Scenario-driven learning design</li>
          <li>Cybersecurity awareness concepts</li>
          <li>Responsive UI and visual simulations</li>
          <li>Production build and Netlify deployment</li>
        </ul>
      </div>
    </section>
  );
});

const ScenarioSection = memo(function ScenarioSection({
  title,
  description,
  scenarios,
  onSelectScenario,
  compact = false,
}) {
  return (
    <section>
      <div className="mb-5 flex flex-col gap-1 border-l-4 border-emerald-400 pl-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-sm text-zinc-400">{description}</p>
      </div>

      <div
        className={`grid gap-5 ${compact ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3"
          }`}
      >
        {scenarios.map((scenario) => (
          <ScenarioCard
            key={scenario.id}
            scenario={scenario}
            onSelectScenario={onSelectScenario}
          />
        ))}
      </div>
    </section>
  );
});

const ScenarioCard = memo(function ScenarioCard({ scenario, onSelectScenario }) {
  const accent = cardAccents[scenario.id] ?? cardAccents.default;

  return (
    <button
      onClick={() => onSelectScenario?.(scenario)}
      className="
        group
        overflow-hidden
        rounded-lg
        border border-white/10
        bg-zinc-900
        text-left
        shadow-lg shadow-black/20
        transition
        hover:-translate-y-1
        hover:border-white/20
        hover:bg-zinc-800
        hover:shadow-xl
        hover:shadow-black/30
        focus:outline-none
        focus:ring-2
        focus:ring-emerald-400
        active:translate-y-0
      "
    >
      <div className={`h-1.5 ${accent.bar}`} />
      <div className="p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className={`rounded-md px-3 py-2 text-sm font-bold ${accent.tile}`}>
            {accent.initials}
          </div>

          <div className="flex flex-wrap justify-end gap-2 text-xs">
            <span className={`rounded-full border px-2 py-1 ${accent.badge}`}>
              {scenario.difficulty}
            </span>
            <span className="rounded-full border border-zinc-700 bg-zinc-800 px-2 py-1 text-zinc-300">
              {scenario.category}
            </span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-zinc-50">
          {scenario.title}
        </h3>

        <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-400">
          {scenario.description}
        </p>

        <p className="mt-5 text-sm font-semibold text-emerald-300">
          Start practice
        </p>
      </div>
    </button>
  );
});
