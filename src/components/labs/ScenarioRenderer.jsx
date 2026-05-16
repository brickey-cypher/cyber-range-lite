import ChoiceChallengeLab from "./ChoiceChallengeLab";
import DownloadTrapLab from "./DownloadTrapLab";
import FakeLoginPageLab from "./FakeLoginPageLab";
import LoginInjectionLab from "./LoginInjectionLab";
import XssInjectionLab from "./XssInjectionLab";

// ScenarioRenderer is the single dispatch point between scenario data and UI.
// For this project size, explicit branching is easier to follow than a registry.
export default function ScenarioRenderer({ scenario }) {
  const safeScenario = {
    title: "Unknown Scenario",
    type: "",
    winCondition: "",
    hints: [],
    lesson: "",
    rules: {},
    ...scenario,
  };

  if (safeScenario.type === "login_injection") {
    return <LoginInjectionLab scenario={safeScenario} />;
  }

  if (safeScenario.type === "xss_injection") {
    return <XssInjectionLab scenario={safeScenario} />;
  }

  if (safeScenario.type === "choice_challenge") {
    if (safeScenario.id === "download-001") {
      return <DownloadTrapLab scenario={safeScenario} />;
    }

    if (safeScenario.id === "login-page-001") {
      return <FakeLoginPageLab scenario={safeScenario} />;
    }

    return <ChoiceChallengeLab scenario={safeScenario} />;
  }

  return (
    <div className="text-white">
      Unsupported scenario type: {safeScenario.type || "unknown"}
    </div>
  );
}
