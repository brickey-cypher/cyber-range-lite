import { useState } from "react";
import Home from "./pages/Home";
import Lab from "./pages/Lab";
import { scenarios } from "./core/scenarios";

// The app currently has only two views: the scenario catalog and the active lab.
// Local state keeps that flow explicit without adding a router.
export default function App() {
  const [currentScenario, setCurrentScenario] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSelectScenario(scenarioMetadata) {
    setIsLoading(true);
    const scenarioLoader = scenarios.find(s => s.id === scenarioMetadata.id)?.loader;
    if (scenarioLoader) {
      const fullScenario = await scenarioLoader();
      setCurrentScenario(fullScenario);
    }
    setIsLoading(false);
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center text-white">
        <div className="text-zinc-400">Loading scenario...</div>
      </div>
    );
  }

  return currentScenario ? (
    <Lab
      scenario={currentScenario}
      onBack={() => setCurrentScenario(null)}
    />
  ) : (
    <Home onSelectScenario={handleSelectScenario} />
  );
}
