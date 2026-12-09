import { useState, lazy, Suspense } from "react";
import Home from "./pages/Home";
import { scenarios } from "./core/scenarios";

const Lab = lazy(() => import("./pages/Lab"));

function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-[#09090b] px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 h-8 w-48 animate-pulse rounded bg-zinc-800" />
        <div className="mb-4 h-12 w-96 animate-pulse rounded bg-zinc-800" />
        <div className="mb-12 h-4 w-2/3 animate-pulse rounded bg-zinc-800" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-48 animate-pulse rounded-lg border border-white/10 bg-zinc-900" />
          ))}
        </div>
      </div>
    </div>
  );
}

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
    return <LoadingSkeleton />;
  }

  return currentScenario ? (
    <Suspense fallback={<LoadingSkeleton />}>
      <Lab
        scenario={currentScenario}
        onBack={() => setCurrentScenario(null)}
      />
    </Suspense>
  ) : (
    <Home onSelectScenario={handleSelectScenario} />
  );
}
