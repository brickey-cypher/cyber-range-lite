# Scenario Authoring Guide

## Goal

This project is easiest to extend when scenarios stay predictable. This guide documents the current scenario contract and the points where a new scenario needs code support.

## Shared scenario fields

Every scenario should define:

```js
{
  id: "stable-id",
  title: "Human-readable title",
  type: "choice_challenge" | "login_injection" | "xss_injection",
  audience: "everyday" | "advanced",
  difficulty: "Beginner" | "Intermediate" | "...",
  category: "Category name",
  description: "Card summary shown on the home page",
  winCondition: "Goal shown in the lab shell",
  hints: ["Guided hint 1", "Guided hint 2"],
  lesson: "Takeaway shown after success"
}
```

## Choice challenge contract

Choice-based scenarios also define:

```js
{
  situationTitle: "Short situation heading",
  situation: "Longer prompt or narrative",
  details: ["Clue 1", "Clue 2"],
  choices: [
    {
      id: "choice-id",
      label: "Visible option label",
      correct: true,
      feedback: "Result shown after selection"
    }
  ]
}
```

These scenarios work with `ChoiceChallengeLab` unless they need a custom simulation. The current custom `choice_challenge` labs are:

- `download-001` -> `DownloadTrapLab`
- `login-page-001` -> `FakeLoginPageLab`

## Engine-backed scenario contract

Technical labs rely on `rules` in addition to the shared fields.

### Login injection

Expected rule shape:

```js
{
  rules: {
    validUser: "admin",
    validPass: "password123",
    allowInjection: true,
    acceptedInjectionPatterns: ["' or '1'='1"]
  }
}
```

The lab sends:

```js
{
  username: "...",
  password: "..."
}
```

### XSS injection

Expected rule shape:

```js
{
  rules: {
    mode: "vulnerable",
    acceptedPayloadPatterns: ["<script", "onerror="]
  }
}
```

The lab sends:

```js
{
  input: "...",
  mode: "vulnerable" | "safe"
}
```

## How to add a new scenario

### Add a basic choice lab

1. Create `src/core/scenarios/<name>.js`
2. Export the scenario object
3. Add the export to `src/core/scenarios/index.js`
4. Confirm the scenario appears under the correct audience section on the home page

### Add a custom visual lab

Do the same steps as above, then:

1. Create a dedicated component in `src/components/labs/`
2. Update `src/components/labs/ScenarioRenderer.jsx`
3. Reuse `LabShell` unless there is a strong reason not to

### Add a new scenario type

1. Define the scenario shape and required input state
2. Add an evaluator branch in `src/core/engine/scenarioEngine.js` if rule-based logic is needed
3. Add a renderer branch in `src/components/labs/ScenarioRenderer.jsx`
4. Document the new type in this file

## Authoring guidelines

- Keep copy concrete and plain-language, especially for everyday scenarios
- Make `winCondition` action-oriented
- Prefer 3 choices for beginner decision labs
- Keep hints progressive: observation first, action second, explicit answer last
- Use stable `id` values because renderer logic may depend on them
- Put reusable learning content in scenario data, not hardcoded into page-level components

## Manual validation checklist

- Scenario card title, description, category, and difficulty render correctly
- The lab objective matches the intended task
- Hints reveal in the expected order and stay readable
- Correct answers reach the success state
- Reset returns the lab to a clean state
- Custom lab visuals still align with the scenario lesson
