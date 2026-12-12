import { useState } from "react";
import { evaluateScenario } from "../../core/engine/scenarioEngine";
import LabShell from "./LabShell";

const SAMPLE_PAYLOAD = `<img src=x onerror="console.log(window.parent.document.body)">`;

export default function XssInjectionLab({ scenario }) {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("vulnerable");
  const [result, setResult] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [showSandboxExplanation, setShowSandboxExplanation] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);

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
    setShowSandboxExplanation(false);
    setAttemptCount(0);
    setStatus("idle");
    setCopied(false);
  }

  function handleCopy() {
    navigator.clipboard.writeText(SAMPLE_PAYLOAD).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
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
      afterHints={
        <>
          <button
            onClick={() => setShowSandboxExplanation(!showSandboxExplanation)}
            className="mt-4 rounded-full border border-purple-800 bg-purple-950 px-4 py-2 text-sm text-purple-200 hover:border-purple-700 hover:bg-purple-900"
          >
            {showSandboxExplanation
              ? "Hide Under the Hood: Test the Sandbox Boundary"
              : "Under the Hood: Test the Sandbox Boundary"}
          </button>

          {showSandboxExplanation && (
            <XssSandboxExplanation
              samplePayload={SAMPLE_PAYLOAD}
              copied={copied}
              onCopy={handleCopy}
            />
          )}
        </>
      }
    >
      <p className="mb-3 text-sm text-zinc-400">
        Try writing a comment and watch the preview. The unsafe mode may obey
        text that looks like page instructions.
      </p>

      <XssModeSelector mode={mode} setMode={setMode} status={status} />

      <XssCommentForm
        input={input}
        setInput={setInput}
        status={status}
        onSubmit={handleSubmit}
      />

      <XssCommentPreview
        mode={mode}
        input={input}
        vulnerablePreviewDoc={vulnerablePreviewDoc}
      />
    </LabShell>
  );
}

function XssModeSelector({ mode, setMode, status }) {
  return (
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
  );
}

function XssCommentForm({ input, setInput, status, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="space-y-3">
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
  );
}

function XssCommentPreview({ mode, input, vulnerablePreviewDoc }) {
  return (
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
  );
}

function XssSandboxExplanation({ samplePayload, copied, onCopy }) {
  return (
    <div className="mt-6 rounded-lg border border-purple-900/50 bg-purple-950/20 p-4">
      <h2 className="text-sm font-semibold text-purple-200 mb-2">
        Under the Hood: Test the Sandbox Boundary
      </h2>
      <p className="text-sm text-zinc-300 mb-3">
        Unsafe Mode renders inside an isolated <code className="text-purple-300">&lt;iframe sandbox="allow-scripts allow-modals"&gt;</code> without <code className="text-purple-300">allow-same-origin</code>, assigning it an opaque <code className="text-purple-300">"null"</code> origin so scripts run visually without accessing <code className="text-purple-300">window.parent</code>, cookies, or <code className="text-purple-300">localStorage</code>.
      </p>

      <ol className="list-decimal list-inside space-y-2 text-sm text-zinc-300">
        <li>
          Open your browser&apos;s Developer Tools (<code className="text-zinc-200">F12</code> or <code className="text-zinc-200">Right-click -&gt; Inspect</code>) and switch to the <strong className="text-white">Console</strong> tab.
        </li>
        <li>
          Ensure the lab above is set to <strong className="text-white">Unsafe Mode</strong>.
        </li>
        <li>
          <div className="mt-1 mb-2">
            Copy and paste this simulated parent-DOM attack payload into the comment box:
          </div>
          <div className="flex items-center justify-between gap-2 rounded bg-black p-2 font-mono text-xs text-green-300">
            <span className="break-all select-all">{samplePayload}</span>
            <button
              type="button"
              onClick={onCopy}
              className="shrink-0 rounded bg-zinc-800 px-2 py-1 text-xs font-semibold text-zinc-200 hover:bg-zinc-700"
            >
              {copied ? "Copied!" : "Copy Payload"}
            </button>
          </div>
        </li>
        <li>
          Submit the comment and watch the Console print a red <code className="text-red-300">SecurityError</code> (<code className="text-zinc-300">Blocked a frame with origin "null" from accessing a cross-origin frame</code>)—proving the browser isolates the host app.
        </li>
      </ol>
    </div>
  );
}

function XssInjectionBreakdown() {
  return (
    <>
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

