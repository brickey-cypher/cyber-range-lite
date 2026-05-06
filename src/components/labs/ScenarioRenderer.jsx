// file: src/components/labs/ScenarioRenderer.jsx

import { useState } from "react";
import { evaluateScenario } from "../../core/engine/scenarioEngine";

export default function ScenarioRenderer({ scenario }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [input, setInput] = useState("");
  const [mode, setMode] = useState("vulnerable");

  const [result, setResult] = useState(null);
  const [showHints, setShowHints] = useState(false);

  // 🛡️ Safety wrapper (prevents crashes)
  const safeScenario = {
    title: "Unknown Scenario",
    type: "",
    winCondition: "",
    hints: [],
    rules: {},
    ...scenario,
  };

  function handleLogin(e) {
    e.preventDefault();

    const output = evaluateScenario(safeScenario, {
      username,
      password,
    });

    setResult(output);
  }

  function handleXSS(e) {
    e.preventDefault();

    const output = evaluateScenario(safeScenario, {
      input,
      mode,
    });

    setResult(output);
  }

  /* ---------------- LOGIN UI ---------------- */

  if (safeScenario.type === "login_injection") {
    return (
      <div className="max-w-md w-full p-6 bg-zinc-900 rounded-xl">
        <h1 className="text-xl font-bold mb-2">
          {safeScenario.title}
        </h1>

        <p className="text-sm text-zinc-400 mb-4">
          🎯 Objective: {safeScenario.winCondition}
        </p>

        <form onSubmit={handleLogin} className="space-y-3">
          <input
            className="w-full p-2 bg-zinc-800 rounded"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="w-full p-2 bg-zinc-800 rounded"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-blue-600 p-2 rounded">
            Attempt Login
          </button>
        </form>

        {result && (
          <div className="mt-4 p-3 bg-zinc-800 rounded">
            {result.message}
          </div>
        )}

        <button
          onClick={() => setShowHints(!showHints)}
          className="mt-3 text-sm text-blue-400"
        >
          {showHints ? "Hide Hints" : "Show Hints"}
        </button>

        {showHints && (
          <ul className="text-sm text-zinc-400 mt-2 list-disc ml-5">
            {(safeScenario.hints || []).map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  /* ---------------- XSS UI ---------------- */

  if (safeScenario.type === "xss_injection") {
    return (
      <div className="max-w-md w-full p-6 bg-zinc-900 rounded-xl">
        <h1 className="text-xl font-bold mb-2">
          {safeScenario.title}
        </h1>

        <p className="text-sm text-zinc-400 mb-4">
          🎯 Objective: {safeScenario.winCondition}
        </p>

        {/* Mode Toggle */}
        <div className="flex gap-2 mb-3">
          <button
            onClick={() => setMode("vulnerable")}
            className={`px-3 py-1 rounded ${
              mode === "vulnerable" ? "bg-red-600" : "bg-zinc-800"
            }`}
          >
            Vulnerable
          </button>

          <button
            onClick={() => setMode("safe")}
            className={`px-3 py-1 rounded ${
              mode === "safe" ? "bg-green-600" : "bg-zinc-800"
            }`}
          >
            Safe
          </button>
        </div>

        <form onSubmit={handleXSS} className="space-y-3">
          <textarea
            className="w-full p-2 bg-zinc-800 rounded"
            placeholder="Enter comment..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button className="w-full bg-purple-600 p-2 rounded">
            Post Comment
          </button>
        </form>

        {/* Preview */}
        <div className="mt-4 p-3 bg-black rounded">
          <p className="text-sm text-zinc-400">Preview:</p>

          <div className="mt-2">
            {mode === "vulnerable" ? (
              <div
                dangerouslySetInnerHTML={{ __html: input }}
              />
            ) : (
              <div>{input}</div>
            )}
          </div>
        </div>

        {result && (
          <div className="mt-3 p-3 bg-zinc-800 rounded">
            {result.message}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="text-white">
      Unsupported scenario type: {safeScenario.type || "unknown"}
    </div>
  );
}
