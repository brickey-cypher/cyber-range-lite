import { useState } from "react";

// Shared frame for lab experiences. Individual labs supply the interactive body,
// while LabShell keeps result messaging, hints, and completion behavior consistent.
export default function LabShell({
  scenario,
  result,
  showHints,
  setShowHints,
  attemptCount,
  status,
  onReset,
  children,
  accentClass = "bg-blue-600",
  breakdown,
  afterHints,
}) {
  const [showBreakdown, setShowBreakdown] = useState(false);

  return (
    <div className="w-full max-w-3xl rounded-lg border border-white/10 bg-zinc-900 p-6 text-white shadow-2xl shadow-black/30">
      <div className="mb-5 border-b border-zinc-800 pb-4">
        <div className="mb-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full border border-emerald-800 bg-emerald-950 px-2 py-1 text-emerald-200">
            {scenario.difficulty}
          </span>
          <span className="rounded-full border border-zinc-700 bg-zinc-800 px-2 py-1 text-zinc-300">
            {scenario.category}
          </span>
        </div>

        <h1 className="text-2xl font-bold">{scenario.title}</h1>

        <p className="mt-2 text-sm text-zinc-400">
          Objective: {scenario.winCondition}
        </p>
      </div>

      {children}

      {result && (
        <div
          className={`mt-4 rounded-lg border p-4 text-sm ${
            result.success
              ? "border-emerald-700 bg-emerald-950 text-emerald-100"
              : "border-amber-700 bg-amber-950 text-amber-100"
          }`}
        >
          {result.message}
        </div>
      )}

      <button
        onClick={() => setShowHints(!showHints)}
        className="mt-4 rounded-full border border-sky-800 bg-sky-950 px-4 py-2 text-sm text-sky-200 hover:border-sky-700 hover:bg-sky-900"
      >
        {showHints ? "Hide Guided Hints" : "Show Guided Hints"}
      </button>

      {showHints && (
        <ol className="mt-3 list-decimal space-y-2 rounded-lg border border-sky-900 bg-zinc-950 p-4 pl-8 text-sm text-zinc-300">
          {scenario.hints.map((hint, index) => (
            <li key={index}>{hint}</li>
          ))}
        </ol>
      )}

      {afterHints}

      {status === "success" && (
        <div className="mt-6 rounded-lg border border-emerald-700 bg-emerald-950 p-5">
          <h2 className="text-lg font-bold text-emerald-200">
            Mission Complete
          </h2>

          <p className="mt-2 text-sm text-emerald-100">
            {scenario.winCondition}
          </p>

          {scenario.lesson && (
            <p className="text-sm text-zinc-300 mt-3">
              {scenario.lesson}
            </p>
          )}

          <p className="mt-3 text-xs text-emerald-300">
            Attempts used: {attemptCount}
          </p>

          <p className="mt-2 text-xs text-zinc-300">
            Vulnerability type: {scenario.type}
          </p>

          {breakdown && (
            <>
              <button
                onClick={() => setShowBreakdown(!showBreakdown)}
                className="mt-4 w-full rounded-lg bg-zinc-800 p-3 text-sm font-semibold hover:bg-zinc-700"
              >
                {showBreakdown ? "Hide Breakdown" : "Show How This Worked"}
              </button>

              {showBreakdown && (
                <div className="mt-4 space-y-3 rounded-lg bg-zinc-950 p-4 text-sm text-zinc-300">
                  {breakdown}
                </div>
              )}
            </>
          )}

          <button
            onClick={onReset}
            className={`mt-4 w-full rounded-lg ${accentClass} p-3 text-sm font-semibold disabled:opacity-50`}
          >
            Restart Scenario
          </button>
        </div>
      )}
    </div>
  );
}
