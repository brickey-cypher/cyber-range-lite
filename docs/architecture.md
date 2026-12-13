# Architecture Overview

## Purpose

Cyber Range Lite is intentionally simple. The codebase favors explicit scenario wiring over abstraction-heavy patterns so new scenarios stay easy to reason about.

## High-level design

The app has three layers:

1. Presentation: pages and lab components under `src/pages` and `src/components`
2. Scenario content: scenario definitions under `src/core/scenarios`
3. Evaluation logic: rule-based scenario handlers in `src/core/engine`

The main control flow is:

```text
App state
  -> Home page scenario selection
  -> Lab page
  -> ScenarioRenderer dispatch
  -> Lab component
  -> Optional scenario engine evaluation
```

## Core files

### `src/App.jsx`

Owns the current scenario selection. There is no router; the application switches between the home screen and the active lab using local React state.

### `src/pages/Home.jsx`

Renders the catalog of scenarios. It imports `everydayScenarios` and `advancedScenarios` from the scenario index and presents them as selectable cards.

### `src/pages/Lab.jsx`

Wraps the active lab view and provides the single way back to the scenario list.

### `src/components/labs/ScenarioRenderer.jsx`

Maps a scenario to the correct lab component. This is the main dispatch point between data and UI:

- `choice_challenge` scenarios reuse the generic choice lab unless they need a richer simulation
- `login_injection` and `xss_injection` scenarios render dedicated technical labs

If scenario types grow, this file is the first place that needs updating.

### `src/components/labs/LabShell.jsx`

Defines the shared frame for most labs:

- title and metadata badges
- objective copy
- result panel
- guided hints
- optional extra/after-hints panels (such as sandbox boundary walkthroughs)
- success state and learning breakdown

Keeping this shared layout centralized is what makes the labs feel consistent.

### `src/components/labs/XssInjectionLab.jsx`

Renders the XSS injection lab where Unsafe Mode renders untrusted HTML/JS payloads inside an isolated `<iframe sandbox="allow-scripts allow-modals" srcDoc={...}>` (intentionally omitting `allow-same-origin`) to enforce an opaque `null` origin and block access to `window.parent`, cookies, or `localStorage`. It is paired with a collapsible DevTools sandbox boundary verification guide.

### `src/core/scenarios/*`

Each file exports one scenario object. The scenario index builds the full list and then derives audience-specific lists for the home page.

### `src/core/engine/scenarioEngine.js`

Handles the scenarios that need rule evaluation instead of simple correct/incorrect choices. Right now that means:

- login injection
- XSS injection

The engine is intentionally small. It is not a general rules framework; it is just a narrow dispatch layer for labs that simulate vulnerable behavior.

## Design choices

### Why there is no router

The app has only two user-facing states:

- scenario catalog
- active scenario

Using local state keeps the navigation logic obvious and avoids adding route setup that the current product does not need.

### Why the XSS lab uses an isolated iframe sandbox

Omitting `allow-same-origin` lets learners safely execute real XSS payloads and trigger alerts visually without exposing the host React application's DOM or storage.

### Why scenarios are data-first

Most learning content lives in plain objects instead of being buried in components. That makes it easier to:

- tune copy without changing control flow
- add new basic labs quickly
- keep learning content and UI responsibilities separate

### Why renderer dispatch is explicit

The code chooses clarity over cleverness. Explicit `type` and `id` checks are easier to maintain in a small project than a more abstract registration system.

## Extension points

### Add a new choice-based scenario

1. Create a new file in `src/core/scenarios/`
2. Export a scenario with `type: "choice_challenge"`
3. Add it to `src/core/scenarios/index.js`

If the generic `ChoiceChallengeLab` is enough, no other code changes are required.

### Add a new custom lab UI

1. Create a new component in `src/components/labs/`
2. Add a scenario definition with a stable `id` and `type`
3. Update `ScenarioRenderer.jsx` to route that scenario to the new component

### Add a new engine-backed scenario type

1. Add the scenario definition and its `rules`
2. Add an evaluator branch in `scenarioEngine.js`
3. Create or reuse a lab component that collects the right input state

## Testing guidance

There is no automated test suite yet. For now, manual verification should cover:

- home page scenario grouping
- scenario selection and back navigation
- success/failure feedback for each lab
- reset behavior after completing a lab
- exploit lab behavior in both vulnerable and safe paths
- XSS sandbox isolation in Unsafe Mode (verifying cross-origin SecurityError in DevTools Console)
