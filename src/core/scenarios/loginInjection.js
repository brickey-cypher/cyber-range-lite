export const loginInjectionScenario = {
  id: "login-001",
  title: "Broken Login System",
  type: "login_injection",

  audience: "advanced",
  difficulty: "Beginner",
  category: "Authentication Exploit",

  description:
    "A vulnerable login form susceptible to SQL injection attacks.",

  rules: {
    validUser: "admin",
    validPass: "password123",
    allowInjection: true,
    acceptedInjectionPatterns: [
      "' or '1'='1",
      "or '1'='1",
      "' or 1=1",
      "or 1=1",
      "admin' --",
      "'--",
    ],
  },

  hints: [
    "This login is intentionally broken. It checks the username and password as if they were part of a database question.",
    "Attackers sometimes type extra database logic into a form field. In this lab, focus on the username box first.",
    "A single quote can change how a database reads the username. Try starting the username with a quote character: '",
    "The phrase OR 1=1 is a classic bypass because 1=1 is always true. Try combining it with a quote in the username.",
    "Example username to try: ' OR '1'='1",
    "The password can be anything for this vulnerable version.",
  ],

  winCondition: "Gain admin access",

  lesson:
    "The vulnerable login treats user input as part of a query. A crafted username can change the query logic so the password check is bypassed.",
};
