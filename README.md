# Lift & Live

**[Open Lift & Live](https://liftandlive.loriresnick.dev)**

Lift & Live helps adults 40+ create a weekly home workout plan. Plans can include strength, cardio, mobility, and recovery sessions.

This project serves both as a real product in development and a portfolio project demonstrating modern React architecture, type-safe domain modeling, and scalable frontend design.

## Status

The first public release is [app-v1.0.0](https://github.com/LoriResnickDev/lift-and-live/tree/app-v1.0.0). You can create, view, and update a weekly workout plan. The profile and current plan are saved in the browser you use. Accounts, cross-device syncing, workout logging, and progress tracking are future work.

## Design System

Lift & Live includes a reusable, domain-independent design system built with React, TypeScript, and CSS Modules. Its foundations, components, and interactive documentation are publicly available in Storybook.

The app uses shared design tokens, Button, Card, Badge, and Chip, plus shared styles for contextual links, keyboard focus, and page headings.

- **[Live Storybook](https://liftandlive-storybook.loriresnick.dev)**
- **[Design system documentation](src/design-system/README.md)**

## Screenshots

### Profile Page

![Profile Page](docs/profile-page.png)

### Plan Page

![Plan Page](docs/plan-page.png)

## Features

- Save a training profile with age range, experience, training days per week, and session duration.
- Generate a deterministic weekly plan with strength, cardio, mobility, and recovery sessions according to the selected schedule.
- The plan generator selects exercises from a structured catalog. The profile and current plan remain available in browser storage.
- The shared footer links to exercise safety guidance and privacy information, including how to clear saved data.

## Tech Stack

- React 19, TypeScript 5.9, Vite 7, and React Router 7
- Feature-level CSS for the application and CSS Modules for design system components
- Browser `localStorage` for persistence
- Storybook 11 for design system development and documentation

## Architecture Overview

Lift & Live uses a feature-based architecture designed for scalability, maintainability, and separation of concerns.

Key architectural principles

- Feature-based organization (`profile`, `plan`)
- Clear separation between UI, business logic, and persistence layers
- Domain-driven TypeScript models for strong type safety
- Deterministic, testable plan generation independent of UI
- Storage abstraction layer to support future backend integration
- Domain-independent design tokens and reusable components maintained in isolation

```text
src/
  app/             Application shell and routing
  features/        Profile and plan
  design-system/   Shared tokens, reusable components, and colocated stories
  lib/             Shared utilities and storage helpers
```

## Local development and preview

Use Node.js 22.19 or later and npm 10 or later for the repository toolchain. Run these commands from the repository root.

| Command           | Purpose                                                            |
| ----------------- | ------------------------------------------------------------------ |
| `npm ci`          | Install the dependencies recorded in the lockfile.                 |
| `npm run dev`     | Start the Vite application development server.                     |
| `npm run lint`    | Run ESLint.                                                        |
| `npm run build`   | Type-check and build the application into `dist/`.                 |
| `npm run preview` | Serve the built application locally after running `npm run build`. |

## Cloudflare deployment

The app uses Cloudflare Workers Static Assets. [`wrangler.app.jsonc`](wrangler.app.jsonc) serves the Vite build from `dist/` at `liftandlive.loriresnick.dev`. Cloudflare serves the app shell for direct navigation to routes handled by React Router.

Run these commands from the repository root using the installed Wrangler version. Authenticate with the Cloudflare account that manages the app domain before publishing.

| Command | Purpose |
| --- | --- |
| `npm run build` | Build the app into `dist/`. |
| `npx --no-install wrangler dev --config wrangler.app.jsonc` | Preview the built app locally using the Worker configuration. |
| `npx --no-install wrangler deploy --config wrangler.app.jsonc --dry-run` | Validate the deployment without publishing. |
| `npx --no-install wrangler deploy --config wrangler.app.jsonc` | Publish the app build. |

After publishing, check the root redirect, direct routes and refresh, saved-plan persistence, and the Safety & Privacy and page-not-found links on the live site. See the [Living Design release checklist](docs/living-design.md#release-checklist) for the remaining launch checks. Storybook has its own [deployment instructions](src/design-system/README.md#cloudflare-deployment).

## Future Areas of Exploration

Potential directions include richer exercise guidance, workout personalization, longer-term fitness planning, progress tracking, and backend integration. Engineering exploration may include automated testing, schema validation, form tooling, and API design.

These areas are under exploration. They do not represent committed features, implementation decisions, technology selections, or delivery plans.
