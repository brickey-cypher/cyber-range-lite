import { useState } from "react";
import LabShell from "./LabShell";

export default function ChoiceChallengeLab({ scenario }) {
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [status, setStatus] = useState("idle");

  function handleChoice(choice) {
    if (status === "success") {
      return;
    }

    setSelectedChoice(choice.id);
    setAttemptCount((count) => count + 1);

    const output = {
      success: choice.correct,
      message: choice.feedback,
    };

    setResult(output);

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
      breakdown={<ChoiceBreakdown scenario={scenario} />}
    >
      <div className="space-y-4">
        <div className="rounded bg-zinc-950 p-4 border border-zinc-800">
          <h2 className="font-semibold text-white">
            {scenario.situationTitle}
          </h2>
          <p className="mt-2 text-sm text-zinc-300">
            {scenario.situation}
          </p>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-zinc-300">
            What is the safest choice?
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

function ChoiceBreakdown({ scenario }) {
  return (
    <>
      <p>{scenario.lesson}</p>

      <div>
        <p className="mb-2 font-medium text-zinc-200">
          Clues worth noticing:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          {scenario.details.map((detail, index) => (
            <li key={index}>{detail}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
