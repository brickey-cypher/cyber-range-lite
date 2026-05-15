import { useState } from "react";
import { evaluateScenario } from "../../core/engine/scenarioEngine";
import LabShell from "./LabShell";

export default function LoginInjectionLab({ scenario }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [status, setStatus] = useState("idle");

  function handleSubmit(event) {
    event.preventDefault();

    const output = evaluateScenario(scenario, {
      username,
      password,
    });

    setResult(output);
    setAttemptCount((count) => count + 1);

    if (output.success) {
      setStatus("success");
    }
  }

  function handleReset() {
    setUsername("");
    setPassword("");
    setResult(null);
    setShowHints(false);
    setAttemptCount(0);
    setStatus("idle");
  }

  return (
    <LabShell
      scenario={scenario}
      result={result}
      showHints={showHints}
      setShowHints={setShowHints}
      attemptCount={attemptCount}
      status={status}
      onReset={handleReset}
      breakdown={<LoginInjectionBreakdown />}
    >
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="w-full p-2 bg-zinc-800 rounded"
          placeholder="Username"
          value={username}
          disabled={status === "success"}
          onChange={(event) => setUsername(event.target.value)}
        />

        <input
          className="w-full p-2 bg-zinc-800 rounded"
          type="password"
          placeholder="Password"
          value={password}
          disabled={status === "success"}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button
          className="w-full bg-blue-600 p-2 rounded disabled:opacity-50"
          disabled={status === "success"}
        >
          Attempt Login
        </button>
      </form>
    </LabShell>
  );
}

function LoginInjectionBreakdown() {
  return (
    <>
      <p>
        A normal login asks the database a yes-or-no question: is there an
        admin user with this exact password?
      </p>

      <div>
        <p className="mb-1 text-zinc-400">A safe-looking version is:</p>
        <code className="block rounded bg-black p-2 text-xs text-green-300">
          username = "admin" AND password = "password123"
        </code>
      </div>

      <p>
        The injection adds a new condition: OR '1'='1'. Since '1' always equals
        '1', that part of the question is always true.
      </p>

      <div>
        <p className="mb-1 text-zinc-400">The broken logic becomes:</p>
        <code className="block rounded bg-black p-2 text-xs text-green-300">
          username = "" OR "1" = "1"
        </code>
      </div>

      <p>
        Because the question now contains something that is always true, the
        app grants access even without the real password. Real apps prevent this
        by keeping user input separate from database instructions.
      </p>
    </>
  );
}
