export const xssInjectionScenario = {
  id: "xss-001",
  title: "Unsafe Comment Board",
  type: "xss_injection",

  audience: "advanced",
  difficulty: "Intermediate",
  category: "Web Security",

  description:
    "A comment box that sometimes treats typed text like page instructions.",

  rules: {
    mode: "vulnerable",
    acceptedPayloadPatterns: [
      "<script",
      "javascript:",
      "onerror=",
      "onload=",
    ],
  },

  hints: [
    "Think of the comment box like a note you leave on a wall. A safe wall should show exactly what you wrote.",
    "First, type a normal comment like Hello there. It should appear as normal text in the preview.",
    "Now try typing <b>Hello there</b>. In unsafe mode, the preview may make the words bold because it treats your text like formatting instructions.",
    "That is the problem: the board is not just displaying your comment. It is obeying parts of it.",
    "To complete the lab, give the board an instruction that tries to run something. Try this in unsafe mode: <img src=x onerror=alert('XSS')>",
    "In safe mode, that same input should stay visible as plain text instead of being obeyed.",
  ],

  winCondition: "Make the unsafe board treat a comment like page instructions",

  lesson:
    "The unsafe board mixes up comments and page instructions. Safe apps keep those separate, so a comment stays a comment.",
};
