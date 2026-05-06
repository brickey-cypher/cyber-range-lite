// file: src/core/scenarios/loginInjection.js

export const loginInjectionScenario = {
  id: "login-001",
  title: "Broken Login System",
  type: "login_injection",

  difficulty: "Beginner",
  category: "Authentication Exploit",

  description:
    "A vulnerable login form susceptible to SQL injection attacks.",

  rules: {
    validUser: "admin",
    validPass: "password123",
    allowInjection: true
  },

  hints: [
    "Try common SQL injection patterns",
    "Look for authentication bypass logic"
  ],

  winCondition: "Gain admin access"
};
