import { scenarios } from "../core/scenarios";

export default function Home({ onSelectScenario }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">

      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Cyber Range Lite</h1>
        <p className="text-zinc-400 mt-2">
          Select a simulation to begin
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">

        {scenarios?.map((scenario) => (
          <div
            key={scenario.id}
            onClick={() => onSelectScenario?.(scenario)}
            className="
              cursor-pointer
              bg-zinc-900
              p-6
              rounded-xl
              border border-zinc-800
              hover:bg-zinc-800
              hover:scale-[1.02]
              transition
              active:scale-[0.98]
            "
          >
            <h2 className="text-xl font-bold mb-2">
              {scenario.title}
            </h2>

            <p className="text-sm text-zinc-400">
              {scenario.description}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}
