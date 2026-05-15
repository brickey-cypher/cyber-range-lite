export const suspiciousEmailScenario = {
  id: "email-001",
  title: "Suspicious Email Inbox",
  type: "choice_challenge",

  audience: "everyday",
  difficulty: "Beginner",
  category: "Email Safety",

  description:
    "Practice spotting a password-reset email that may be trying to steal your login.",

  winCondition: "Choose the safest response to the suspicious email",

  situationTitle: "An urgent email asks you to reset your password",
  situation:
    "You receive an email that says your streaming account will be locked in one hour unless you reset your password. The sender is support@netfl1x-help.com, and the button says Reset Now.",

  details: [
    "The message creates urgency so you feel rushed.",
    "The sender address uses netfl1x instead of netflix.",
    "The email asks you to use its button instead of going to the site yourself.",
  ],

  choices: [
    {
      id: "report",
      label: "Report it and visit the real site directly",
      correct: true,
      feedback:
        "Good choice. When an account email feels urgent, open a fresh browser tab and type the real website address yourself.",
    },
    {
      id: "click",
      label: "Click Reset Now because the message is urgent",
      correct: false,
      feedback:
        "That is risky. Scams often use urgency to make people click before checking the sender or link.",
    },
    {
      id: "reply",
      label: "Reply and ask if the email is real",
      correct: false,
      feedback:
        "Replying can confirm your address is active. It is safer to contact the company through its real website or app.",
    },
  ],

  hints: [
    "Pause when a message says something bad will happen very soon.",
    "Look closely at the sender address. Scammers often swap letters or add extra words.",
    "For account problems, open the real app or website yourself instead of using the email button.",
  ],

  lesson:
    "Phishing emails try to rush you into clicking. A safer habit is to avoid the link and check the account from the real app or website.",
};
