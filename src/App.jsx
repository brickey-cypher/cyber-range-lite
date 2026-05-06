// file: src/App.jsx

import React from 'react';
import { useState } from "react";
import Home from "./pages/Home";
import Lab from "./pages/Lab";

export default function App() {
  const [currentScenario, setCurrentScenario] = useState(null);

  function handleSelectScenario(scenario) {
    // 🛡️ clone to break Vite reactive proxy issues
    setCurrentScenario(JSON.parse(JSON.stringify(scenario)));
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
