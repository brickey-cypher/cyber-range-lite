export const appPermissionScenario = {
  id: "permission-001",
  title: "App Permission Check",
  type: "choice_challenge",

  audience: "everyday",
  difficulty: "Beginner",
  category: "Device Privacy",

  description:
    "Decide whether an app is asking for more access than it needs.",

  winCondition: "Spot the unnecessary permission request",

  situationTitle: "A flashlight app asks for private access",
  situation:
    "You install a flashlight app. Before it opens, it asks for your contacts, location, microphone, and camera.",

  details: [
    "A flashlight needs the light, not your contacts.",
    "Extra permissions can expose private information.",
    "Permission requests should match what the app actually does.",
  ],

  choices: [
    {
      id: "deny",
      label: "Deny the permissions and remove the app",
      correct: true,
      feedback:
        "Good choice. If the permissions do not match the app's purpose, choose a different app.",
    },
    {
      id: "allow",
      label: "Allow everything so the app works correctly",
      correct: false,
      feedback:
        "That is risky. Apps should not get broad access unless they truly need it.",
    },
    {
      id: "later",
      label: "Allow it now and check settings later",
      correct: false,
      feedback:
        "It is safer to pause before granting access. Many people forget to review permissions later.",
    },
  ],

  hints: [
    "Ask: does this permission make sense for what the app does?",
    "Simple apps should usually need fewer permissions.",
    "When an app asks for too much, look for a better option.",
  ],

  lesson:
    "Permissions are access to parts of your device. Grant only what makes sense for the app's job.",
};
