export const fakeLoginScenario = {
  id: "login-page-001",
  title: "Fake Login Page",
  type: "choice_challenge",

  audience: "everyday",
  difficulty: "Beginner",
  category: "Password Safety",

  description:
    "Examine a realistic-looking login page before deciding whether to type a password.",

  winCondition: "Avoid entering a password on the fake login page",

  situationTitle: "A login page looks almost right",
  situation:
    "A page says it is your bank login, but the address bar shows secure-mybank-login.example.com instead of your bank's normal website.",

  details: [
    "The page design can be copied, so looks alone are not enough.",
    "The address has extra words and is not the normal bank domain.",
    "Typing a password into a fake page gives it directly to the scammer.",
  ],

  choices: [
    {
      id: "leave",
      label: "Close it and type the bank website yourself",
      correct: true,
      feedback:
        "Good choice. For important accounts, use your saved bookmark, app, or type the address yourself.",
    },
    {
      id: "login",
      label: "Log in because the page has the bank logo",
      correct: false,
      feedback:
        "That is risky. Scammers can copy logos and layouts. The address matters more than the design.",
    },
    {
      id: "test",
      label: "Enter a fake password to test it",
      correct: false,
      feedback:
        "Testing fake pages can still be risky. The safer move is to leave and use the official site.",
    },
  ],

  hints: [
    "A page can look real and still be fake.",
    "Before entering a password, check the address bar.",
    "When in doubt, leave the page and open the account from a trusted app, bookmark, or typed address.",
  ],

  lesson:
    "Passwords should only go into pages you reached through a trusted path. A familiar logo is not enough proof.",
};
