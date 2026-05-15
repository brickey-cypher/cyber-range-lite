import { useState } from "react";
import Home from "./pages/Home";
import Lab from "./pages/Lab";

export default function App() {
  const [currentScenario, setCurrentScenario] = useState(null);

  function handleSelectScenario(scenario) {
    setCurrentScenario(scenario);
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
