# Cyber Range Lite

Cyber Range Lite is a small React application for practicing common security decisions in a low-friction, browser-based format. It combines beginner-friendly awareness scenarios with a couple of intentionally vulnerable labs that explain basic web security concepts.

The project is structured around scenario data. The UI reads a scenario definition, picks the appropriate lab experience, and then renders guidance, hints, and outcomes from that data.

## What it includes

- Everyday safety labs for phishing, scam texts, fake login pages, unsafe downloads, and app permissions
- Introductory technical labs for SQL injection and XSS (with iframe sandbox isolation for untrusted XSS payloads)
- A lightweight scenario engine for labs that need rule-based evaluation
- A Vite + React frontend with Tailwind utility classes

## Tech stack

- React 18
- Vite 5
- Tailwind CSS 3

## Local development

### Prerequisites

- Node.js 18+ recommended
- npm

### Install dependencies

```bash
npm install
```

### Start the dev server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Project structure

```text
src/
  components/
    labs/         Shared lab shell plus scenario-specific lab UIs
    ui/           Reusable UI primitives
  core/
    engine/       Scenario evaluation logic for interactive exploit labs
    scenarios/    Scenario definitions and scenario list exports
  pages/          Home screen and active lab screen
```

## Application flow

1. `src/App.jsx` holds the selected scenario in local state.
2. `src/pages/Home.jsx` lists available scenarios grouped by audience.
3. When a user selects a scenario, `src/pages/Lab.jsx` renders the active lab screen.
4. `src/components/labs/ScenarioRenderer.jsx` chooses the matching lab component for that scenario.
5. Labs either:
   - evaluate user choices directly from scenario data, or
   - call `src/core/engine/scenarioEngine.js` for rule-based validation.

## Scenario model

Most scenarios share a content-first shape:

- metadata: `id`, `title`, `audience`, `difficulty`, `category`
- presentation: `description`, `situationTitle`, `situation`
- learning support: `details`, `hints`, `lesson`
- success criteria: `winCondition`

Choice-based scenarios also define a `choices` array. Technical labs define a `rules` object that the engine reads.

See [docs/scenario-authoring.md](docs/scenario-authoring.md) for the full contract and extension guidance.

## Documentation map

- [docs/architecture.md](docs/architecture.md): component and data-flow overview
- [docs/scenario-authoring.md](docs/scenario-authoring.md): how to add or extend scenarios

## Current limitations

- No automated test suite yet
- No client-side router; navigation is intentionally state-based
- Scenario rendering uses explicit `type` and `id` dispatch rather than a plugin registry

## Deployment

The repo includes `netlify.toml` for static deployment. A standard Vite build emits the production bundle into `dist/`.
