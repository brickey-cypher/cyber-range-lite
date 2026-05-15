import { useState } from "react";
import LabShell from "./LabShell";

const clues = [
  "The email says the real bank website is www.mybank.com.",
  "The address is not the normal bank website.",
  "The page asks you to sign in after arriving from a suspicious link.",
  "The security message sounds reassuring, but the web address matters more.",
];

export default function FakeLoginPageLab({ scenario }) {
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [status, setStatus] = useState("idle");
  const [showClues, setShowClues] = useState(false);

  function handleChoice(choice) {
    if (status === "success") {
      return;
    }

    setSelectedChoice(choice.id);
    setAttemptCount((count) => count + 1);

    setResult({
      success: choice.correct,
      message: choice.feedback,
    });

    if (choice.correct) {
      setStatus("success");
    }
  }

  function handleReset() {
    setSelectedChoice(null);
    setResult(null);
    setShowHints(false);
    setAttemptCount(0);
    setStatus("idle");
    setShowClues(false);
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
      accentClass="bg-emerald-600"
      breakdown={<FakeLoginBreakdown />}
    >
      <div className="space-y-4">
        <p className="text-sm text-zinc-400">
          Examine the page before choosing what to do. Your goal is to avoid
          typing a password into a page that might not be real.
        </p>

        <div className="rounded-lg border border-zinc-700 bg-zinc-950 p-4">
          <div className="mb-3 flex items-center justify-between gap-3 border-b border-zinc-800 pb-3">
            <div>
              <p className="text-xs uppercase text-zinc-500">Email message</p>
              <h2 className="font-semibold text-white">
                Action needed: confirm your MyBank login
              </h2>
            </div>
            <span className="rounded bg-zinc-800 px-2 py-1 text-xs text-zinc-300">
              Inbox
            </span>
          </div>

          <div className="space-y-2 text-sm text-zinc-300">
            <p>
              <span className="text-zinc-500">From:</span>{" "}
              MyBank Alerts &lt;alerts@mybank.com&gt;
            </p>
            <p>
              We noticed unusual activity. To keep your account open, confirm
              your login today.
            </p>
            <div className="rounded bg-zinc-900 p-3">
              <p className="text-xs font-medium uppercase text-zinc-500">
                Real bank website for comparison
              </p>
              <p className="mt-1 font-mono text-sm text-emerald-300">
                https://www.mybank.com
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-zinc-700 bg-zinc-100 text-zinc-950">
          <div className="flex items-center gap-2 border-b border-zinc-300 bg-zinc-200 px-3 py-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
            <div className="ml-2 flex-1 rounded bg-white px-3 py-1 text-xs text-zinc-700">
              https://secure-mybank-login.example.com
            </div>
          </div>

          <div className="bg-white p-5">
            <div className="mb-5 flex items-center justify-between border-b border-zinc-200 pb-3">
              <div>
                <p className="text-lg font-bold text-blue-900">MyBank</p>
                <p className="text-xs text-zinc-500">Online account access</p>
              </div>
              <p className="rounded bg-green-100 px-2 py-1 text-xs text-green-700">
                Secure verification
              </p>
            </div>

            <div className="mx-auto max-w-xs rounded border border-zinc-200 p-4 shadow-sm">
              <h2 className="mb-1 text-lg font-semibold">Sign in</h2>
              <p className="mb-4 text-xs text-zinc-500">
                Confirm your password to prevent account closure.
              </p>

              <label className="mb-1 block text-xs font-medium">Username</label>
              <input
                className="mb-3 w-full rounded border border-zinc-300 p-2 text-sm"
                value="sam@example.com"
                readOnly
              />

              <label className="mb-1 block text-xs font-medium">Password</label>
              <input
                className="mb-3 w-full rounded border border-zinc-300 p-2 text-sm"
                value="password"
                type="password"
                readOnly
              />

              <button
                className="w-full rounded bg-blue-700 p-2 text-sm font-semibold text-white"
                type="button"
              >
                Continue
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowClues(!showClues)}
          className="w-full rounded bg-zinc-800 p-2 text-sm text-zinc-200 hover:bg-zinc-700"
          type="button"
        >
          {showClues ? "Hide Things to Notice" : "Show Things to Notice"}
        </button>

        {showClues && (
          <ul className="list-disc space-y-2 rounded bg-zinc-950 p-4 pl-8 text-sm text-zinc-300">
            {clues.map((clue) => (
              <li key={clue}>{clue}</li>
            ))}
          </ul>
        )}

        <div>
          <p className="mb-2 text-sm font-medium text-zinc-300">
            What should you do?
          </p>

          <div className="space-y-2">
            {scenario.choices.map((choice) => (
              <button
                key={choice.id}
                onClick={() => handleChoice(choice)}
                disabled={status === "success"}
                className={`w-full rounded border p-3 text-left text-sm transition disabled:cursor-not-allowed ${
                  selectedChoice === choice.id
                    ? "border-emerald-500 bg-emerald-950"
                    : "border-zinc-800 bg-zinc-800 hover:bg-zinc-700"
                }`}
              >
                {choice.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </LabShell>
  );
}

function FakeLoginBreakdown() {
  return (
    <>
      <p>
        The page looks polished, but looks are easy to copy. The safest clue is
        usually the web address.
      </p>

      <p>
        In this example, the email gives a real comparison point:
        www.mybank.com. The login page uses secure-mybank-login.example.com
        instead, which does not match the bank's normal website.
      </p>

      <p>
        The safe move is to close the page and open the bank from a trusted
        place, such as the official app, a saved bookmark, or an address you
        type yourself.
      </p>
    </>
  );
}
