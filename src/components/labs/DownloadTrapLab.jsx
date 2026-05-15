import { useState } from "react";
import LabShell from "./LabShell";

const downloadChoices = [
  {
    id: "ad-top",
    label: "Large green Download Now button at the top",
    correct: false,
    feedback:
      "That button is an ad. Fake download buttons are often large, bright, and placed near the real content.",
  },
  {
    id: "official",
    label: "Official installer link under the app details",
    correct: true,
    feedback:
      "Good choice. The safer option is the download connected to the app details and official source.",
  },
  {
    id: "sidebar",
    label: "Fast Download button in the sidebar",
    correct: false,
    feedback:
      "That sidebar button is trying to pull attention away from the real download area.",
  },
  {
    id: "popup",
    label: "Recommended Driver Update download",
    correct: false,
    feedback:
      "That is unrelated to the photo editor. Extra software offers are a common warning sign.",
  },
];

export default function DownloadTrapLab({ scenario }) {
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
      breakdown={<DownloadTrapBreakdown />}
    >
      <div className="space-y-4">
        <p className="text-sm text-zinc-400">
          Examine the page and choose the safest download option. The biggest
          button may not be the real one.
        </p>

        <div className="overflow-hidden rounded-lg border border-zinc-700 bg-zinc-100 text-zinc-950">
          <div className="border-b border-zinc-300 bg-zinc-200 px-3 py-2 text-xs text-zinc-600">
            downloads.example-free-apps.com/photo-editor
          </div>

          <div className="grid gap-3 bg-white p-4 md:grid-cols-[1fr_150px]">
            <div className="space-y-3">
              <div className="rounded border border-lime-500 bg-lime-100 p-3 text-center">
                <p className="text-xs font-bold uppercase text-lime-700">
                  Advertisement
                </p>
                <button
                  onClick={() => handleChoice(downloadChoices[0])}
                  disabled={status === "success"}
                  className="mt-2 w-full rounded bg-lime-600 px-4 py-3 text-lg font-bold text-white shadow"
                  type="button"
                >
                  DOWNLOAD NOW
                </button>
              </div>

              <div className="rounded border border-zinc-200 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded bg-blue-100 text-xl font-bold text-blue-700">
                    PE
                  </div>
                  <div>
                    <h2 className="font-bold">PhotoEase Editor</h2>
                    <p className="text-xs text-zinc-500">
                      Version 4.2, Windows and Mac, from PhotoEase Software
                    </p>
                    <p className="mt-2 text-sm text-zinc-700">
                      Crop, resize, and touch up photos with a lightweight
                      editor.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleChoice(downloadChoices[1])}
                  disabled={status === "success"}
                  className="mt-4 rounded border border-blue-700 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-100"
                  type="button"
                >
                  Official installer
                </button>
              </div>

              <div className="rounded border border-yellow-300 bg-yellow-50 p-3">
                <p className="text-sm font-semibold text-yellow-900">
                  Recommended before installing
                </p>
                <p className="text-xs text-yellow-800">
                  Your drivers may be outdated.
                </p>
                <button
                  onClick={() => handleChoice(downloadChoices[3])}
                  disabled={status === "success"}
                  className="mt-2 rounded bg-yellow-500 px-3 py-2 text-sm font-bold text-white"
                  type="button"
                >
                  Download Driver Update
                </button>
              </div>
            </div>

            <aside className="space-y-3">
              <div className="rounded border border-zinc-300 bg-zinc-50 p-3 text-center">
                <p className="text-xs font-bold uppercase text-zinc-500">
                  Sponsored
                </p>
                <button
                  onClick={() => handleChoice(downloadChoices[2])}
                  disabled={status === "success"}
                  className="mt-2 rounded bg-orange-500 px-3 py-3 text-sm font-bold text-white"
                  type="button"
                >
                  Fast Download
                </button>
              </div>

              <div className="rounded border border-zinc-300 bg-zinc-50 p-3 text-xs text-zinc-600">
                <p className="font-semibold text-zinc-800">Page tip</p>
                <p className="mt-1">
                  Ads often sit above or beside the actual app information.
                </p>
              </div>
            </aside>
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-zinc-300">
            Which option did you choose?
          </p>

          <div className="space-y-2">
            {downloadChoices.map((choice) => (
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

function DownloadTrapBreakdown() {
  return (
    <>
      <p>
        Fake download pages use attention tricks. The largest button, brightest
        color, or top placement may be an ad instead of the real download.
      </p>

      <p>
        A safer download is usually tied to the app details, publisher name,
        official website, or your device's app store.
      </p>

      <p>
        Extra offers like driver updates, browser extensions, or speed boosters
        are warning signs when they are unrelated to the app you came for.
      </p>
    </>
  );
}
