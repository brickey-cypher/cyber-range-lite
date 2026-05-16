// Engine-backed scenarios use a small evaluator instead of baking all logic into
// React components. Each branch accepts a scenario definition plus lab input state.
export function evaluateScenario(scenario, inputState) {
  switch (scenario.type) {
    case "login_injection":
      return evaluateLoginInjection(scenario, inputState);

    case "xss_injection":
      return evaluateXSS(scenario, inputState);

    default:
      return {
        success: false,
        message: "Unknown scenario type",
      };
  }
}

function evaluateLoginInjection(scenario, inputState) {
  const { username, password } = inputState;
  const normalizedUsername = username
    .trim()
    .toLowerCase()
    .replace(/[.;]+$/g, "")
    .replace(/\s+/g, " ");
  const acceptedPatterns = scenario.rules.acceptedInjectionPatterns ?? [];

  const isInjectionAttempt = acceptedPatterns.some((pattern) =>
    normalizedUsername.includes(pattern)
  );

  if (isInjectionAttempt && scenario.rules.allowInjection) {
    return {
      success: true,
      message: "Access granted via injection. The username changed the query logic.",
    };
  }

  if (
    username === scenario.rules.validUser &&
    password === scenario.rules.validPass
  ) {
    return {
      success: true,
      message: "Access granted with valid credentials.",
    };
  }

  return {
    success: false,
    message: "Access denied",
  };
}

function evaluateXSS(scenario, inputState) {
  const { input, mode } = inputState;
  const normalizedInput = input.trim().toLowerCase();
  const acceptedPatterns = scenario.rules.acceptedPayloadPatterns ?? [];

  const containsScript = acceptedPatterns.some((pattern) =>
    normalizedInput.includes(pattern)
  );

  if (mode === "vulnerable" && containsScript) {
    return {
      success: true,
      message: "XSS executed. Unsafe rendering detected.",
    };
  }

  if (mode === "safe") {
    return {
      success: false,
      message: "Input sanitized: script blocked",
    };
  }

  return {
    success: false,
    message: "No exploit detected",
  };
}
