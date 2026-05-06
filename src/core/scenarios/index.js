// file: src/core/scenarios/index.js

import { loginInjectionScenario } from "./loginInjection";
import { xssInjectionScenario } from "./xssInjection";

export const scenarios = [
  loginInjectionScenario,
  xssInjectionScenario,
];
