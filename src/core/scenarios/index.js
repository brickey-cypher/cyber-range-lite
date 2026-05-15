import { appPermissionScenario } from "./appPermission";
import { downloadTrapScenario } from "./downloadTrap";
import { fakeLoginScenario } from "./fakeLogin";
import { loginInjectionScenario } from "./loginInjection";
import { scamTextScenario } from "./scamText";
import { suspiciousEmailScenario } from "./suspiciousEmail";
import { xssInjectionScenario } from "./xssInjection";

export const scenarios = [
  suspiciousEmailScenario,
  scamTextScenario,
  fakeLoginScenario,
  downloadTrapScenario,
  appPermissionScenario,
  loginInjectionScenario,
  xssInjectionScenario,
];

export const everydayScenarios = scenarios.filter(
  (scenario) => scenario.audience === "everyday"
);

export const advancedScenarios = scenarios.filter(
  (scenario) => scenario.audience === "advanced"
);
