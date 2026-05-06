// file: src/pages/Lab.jsx

import ScenarioRenderer from "../components/labs/ScenarioRenderer";

export default function Lab({ scenario, onBack }) {
  if (!scenario) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        No scenario selected
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">

      <button
        onClick={onBack}
        className="mb-4 text-sm text-zinc-400 hover:text-white"
      >
        ← Back to Menu
      </button>

      <ScenarioRenderer scenario={scenario} />
    </div>
  );
}
