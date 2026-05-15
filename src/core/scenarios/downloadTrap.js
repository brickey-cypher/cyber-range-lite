export const downloadTrapScenario = {
  id: "download-001",
  title: "Download Button Trap",
  type: "choice_challenge",

  audience: "everyday",
  difficulty: "Beginner",
  category: "Safe Downloads",

  description:
    "Inspect a cluttered download page and choose the safest button.",

  winCondition: "Choose the safest download behavior",

  situationTitle: "A website shows several download buttons",
  situation:
    "You are trying to download a free photo editor. The page has three large green Download buttons, one small link that says Official installer, and several ads.",

  details: [
    "Fake download buttons are often ads.",
    "The biggest button is not always the real one.",
    "Installers from unknown sources may include unwanted software.",
  ],

  choices: [
    {
      id: "official",
      label: "Use the official app website or app store",
      correct: true,
      feedback:
        "Good choice. The safest download usually comes from the maker's site or your device's app store.",
    },
    {
      id: "biggest",
      label: "Click the biggest Download button",
      correct: false,
      feedback:
        "That can be risky. Fake buttons are often large and attention-grabbing.",
    },
    {
      id: "try-all",
      label: "Try buttons until one starts downloading",
      correct: false,
      feedback:
        "Trying multiple download buttons can lead to unsafe files. Step back and find the official source.",
    },
  ],

  hints: [
    "On cluttered pages, ads may look like real buttons.",
    "Look for the software maker's official site or your device's app store.",
    "If a download page feels confusing, that is a reason to slow down.",
  ],

  lesson:
    "Safe downloading is mostly about source. Choose the official source instead of trusting the loudest button.",
};
