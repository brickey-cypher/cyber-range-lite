export const scamTextScenario = {
  id: "sms-001",
  title: "Scam Text Message",
  type: "choice_challenge",

  audience: "everyday",
  difficulty: "Beginner",
  category: "Text Message Safety",

  description:
    "Decide what to do when a package delivery text asks you to pay a small fee.",

  winCondition: "Handle the suspicious text without using its link",

  situationTitle: "A text says your package is being held",
  situation:
    "A text message says: Your package could not be delivered. Pay $1.99 today to reschedule. It includes a short link you do not recognize.",

  details: [
    "The message asks for money through a text link.",
    "The link does not clearly belong to a real delivery company.",
    "Small fees are often used because they feel harmless.",
  ],

  choices: [
    {
      id: "official",
      label: "Open the delivery company's real app or website",
      correct: true,
      feedback:
        "Good choice. If there is a real delivery issue, it should show up through the official app or website.",
    },
    {
      id: "pay",
      label: "Pay the small fee so the package is released",
      correct: false,
      feedback:
        "That is risky. The small fee can be a trick to collect your card details.",
    },
    {
      id: "forward",
      label: "Forward the link to a friend to ask what they think",
      correct: false,
      feedback:
        "It is better not to spread suspicious links. Check through the official service instead.",
    },
  ],

  hints: [
    "Scam texts often mention packages, tolls, banks, or prizes.",
    "A tiny payment can still expose your card information.",
    "Use the official app or website instead of the text link.",
  ],

  lesson:
    "A suspicious text link is not the safest way to solve a problem. Go around the message and check through a trusted source.",
};
