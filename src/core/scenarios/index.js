// Scenario definitions stay data-first so most content changes do not require UI edits.
// Lazy load scenarios to improve First Contentful Paint
export const scenarios = [
  {
    id: "email-001",
    loader: () => import("./suspiciousEmail").then(m => m.suspiciousEmailScenario)
  },
  {
    id: "sms-001",
    loader: () => import("./scamText").then(m => m.scamTextScenario)
  },
  {
    id: "login-page-001",
    loader: () => import("./fakeLogin").then(m => m.fakeLoginScenario)
  },
  {
    id: "download-001",
    loader: () => import("./downloadTrap").then(m => m.downloadTrapScenario)
  },
  {
    id: "permission-001",
    loader: () => import("./appPermission").then(m => m.appPermissionScenario)
  },
  {
    id: "login-injection-001",
    loader: () => import("./loginInjection").then(m => m.loginInjectionScenario)
  },
  {
    id: "xss-injection-001",
    loader: () => import("./xssInjection").then(m => m.xssInjectionScenario)
  },
];

// Get lightweight metadata for initial render without loading full scenarios
export const everydayScenarios = [
  { id: "email-001", audience: "everyday", title: "Suspicious Email", description: "Identify phishing signs in a realistic email.", difficulty: "Beginner", category: "Email" },
  { id: "sms-001", audience: "everyday", title: "Scam Text Message", description: "Spot red flags in a fraudulent SMS.", difficulty: "Beginner", category: "SMS" },
  { id: "login-page-001", audience: "everyday", title: "Fake Login Page", description: "Detect a phishing login attempt.", difficulty: "Beginner", category: "Phishing" },
  { id: "download-001", audience: "everyday", title: "Download Trap", description: "Avoid malicious software downloads.", difficulty: "Beginner", category: "Downloads" },
  { id: "permission-001", audience: "everyday", title: "App Permission Request", description: "Evaluate risky app permissions.", difficulty: "Beginner", category: "Privacy" },
];

export const advancedScenarios = [
  { id: "login-injection-001", audience: "advanced", title: "Login Injection", description: "Understand SQL injection in login forms.", difficulty: "Intermediate", category: "Injection" },
  { id: "xss-injection-001", audience: "advanced", title: "XSS Injection", description: "Learn cross-site scripting vulnerabilities.", difficulty: "Intermediate", category: "Injection" },
];
