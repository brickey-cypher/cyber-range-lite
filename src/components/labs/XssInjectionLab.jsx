import { useState, useEffect } from "react";
import { evaluateScenario } from "../../core/engine/scenarioEngine";
import LabShell from "./LabShell";

export default function XssInjectionLab({ scenario }) {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("vulnerable");
  const [result, setResult] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [status, setStatus] = useState("idle");

  function handleSubmit(event) {
    event.preventDefault();

    const output = evaluateScenario(scenario, {
      input,
      mode,
    });

    setResult(output);
    setAttemptCount((count) => count + 1);

    if (output.success) {
      setStatus("success");
    }
  }

  function handleReset() {
    setInput("");
    setMode("vulnerable");
    setResult(null);
    setShowHints(false);
    setAttemptCount(0);
    setStatus("idle");
  }

  const vulnerablePreviewDoc = `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      margin: 0;
      color: #ffffff;
      background: transparent;
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 1rem;
      line-height: 1.5;
      word-break: break-word;
    }
  </style>
</head>
<body>${input}</body>
</html>`;

  return (
    <LabShell
      scenario={scenario}
      result={result}
      showHints={showHints}
      setShowHints={setShowHints}
      attemptCount={attemptCount}
      status={status}
      onReset={handleReset}
      accentClass="bg-purple-600"
      breakdown={<XssInjectionBreakdown />}
    >
      <p className="mb-3 text-sm text-zinc-400">
        Try writing a comment and watch the preview. The unsafe mode may obey
        text that looks like page instructions.
      </p>

      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setMode("vulnerable")}
          className={`px-3 py-1 rounded ${
            mode === "vulnerable" ? "bg-red-600" : "bg-zinc-800"
          }`}
          type="button"
          disabled={status === "success"}
        >
          Unsafe Mode
        </button>

        <button
          onClick={() => setMode("safe")}
          className={`px-3 py-1 rounded ${
            mode === "safe" ? "bg-green-600" : "bg-zinc-800"
          }`}
          type="button"
          disabled={status === "success"}
        >
          Safe Mode
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          className="w-full p-2 bg-zinc-800 rounded"
          placeholder="Enter comment..."
          value={input}
          disabled={status === "success"}
          onChange={(event) => setInput(event.target.value)}
        />

        <button
          className="w-full bg-purple-600 p-2 rounded disabled:opacity-50"
          disabled={status === "success"}
        >
          Post Comment
        </button>
      </form>

      <div className="mt-4 p-3 bg-black rounded">
        <p className="text-sm text-zinc-400">Preview:</p>

        <div className="mt-2">
          {mode === "vulnerable" ? (
            <iframe
              sandbox="allow-scripts allow-modals"
              title="Unsafe comment preview"
              srcDoc={vulnerablePreviewDoc}
              className="w-full border-0 bg-transparent h-20"
            />
          ) : (
            <div>{input}</div>
          )}
        </div>
      </div>
    </LabShell>
  );
}

function XssInjectionBreakdown() {
  return (
    <>
      <p>
        A comment should be treated like a sticky note: the app should display
        the words, but it should not obey them.
      </p>

      <p>
        In unsafe mode, the board reads some comments as page instructions. That
        is why text like &lt;b&gt;Hello&lt;/b&gt; can change how the preview
        looks instead of appearing exactly as typed.
      </p>

      <p>
        The example with <code className="text-green-300">onerror</code> is a
        stronger version of the same mistake. It tells the browser, "if this
        image fails to load, run this action."
      </p>

      <p>
        Safe mode avoids the problem by treating everything you type as plain
        text. The browser can see the characters, but it does not treat them as
        instructions.
      </p>
    </>
  );
}

