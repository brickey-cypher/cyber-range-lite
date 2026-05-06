// file: src/core/engine/scenarioEngine.js

export function evaluateScenario(scenario, inputState) {
  switch (scenario.type) {
    case "login_injection":
      return evaluateLoginInjection(scenario, inputState);

    case "xss_injection":
      return evaluateXSS(scenario, inputState);

    default:
      return {
        success: false,
        message: "Unknown scenario type"
      };
  }
}

/* ---------------- LOGIN ---------------- */

function evaluateLoginInjection(scenario, inputState) {
  const { username, password } = inputState;

  const isInjectionAttempt =
    username.includes("'") ||
    username.toLowerCase().includes("or 1=1");

  if (isInjectionAttempt && scenario.rules.allowInjection) {
    return {
      success: true,
      message: "Access granted via injection (vulnerability exploited)"
    };
  }

  if (
    username === scenario.rules.validUser &&
    password === scenario.rules.validPass
  ) {
    return {
      success: true,
      message: "Access granted (valid credentials)"
    };
  }

  return {
    success: false,
    message: "Access denied"
  };
}

/* ---------------- XSS ---------------- */

function evaluateXSS(scenario, inputState) {
  const { input, mode } = inputState;

  const containsScript =
    input.toLowerCase().includes("<script>") ||
    input.toLowerCase().includes("javascript:");

  // Vulnerable mode (no sanitization)
  if (mode === "vulnerable" && containsScript) {
    return {
      success: true,
      message: "XSS executed (unsafe rendering detected)"
    };
  }

  // Safe mode (sanitized)
  if (mode === "safe") {
    return {
      success: false,
      message: "Input sanitized — script blocked"
    };
  }

  return {
    success: false,
    message: "No exploit detected"
  };
}
