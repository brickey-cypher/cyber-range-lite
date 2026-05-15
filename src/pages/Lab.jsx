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
    <div className="min-h-screen bg-[#09090b] px-4 py-6 text-white">
      <div className="mx-auto flex w-full max-w-5xl flex-col">
        <button
          onClick={onBack}
          className="mb-5 w-fit rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
        >
          Back to Menu
        </button>

        <div className="flex justify-center">
          <ScenarioRenderer scenario={scenario} />
        </div>
      </div>
    </div>
  );
}
