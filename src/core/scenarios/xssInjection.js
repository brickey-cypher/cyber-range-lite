// file: src/core/scenarios/xssInjection.js

export const xssInjectionScenario = {
  id: "xss-001",
  title: "Unsafe Comment Board",
  type: "xss_injection",

  difficulty: "Intermediate",
  category: "Web Security",

  description:
    "A comment system that dangerously renders user input.",

  rules: {
    mode: "vulnerable"
  },

  hints: [
    "Try injecting HTML tags",
    "Observe unsafe rendering behavior",
    "Compare safe vs vulnerable mode"
  ],

  winCondition: "Execute script in unsafe rendering context"
};
