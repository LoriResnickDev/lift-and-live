# Lift & Live

Lift & Live is a web application that generates personalized strength, cardio, mobility, and recovery plans focused on longevity and sustainable fitness.

The application is designed to help adults 40+ build consistent, joint-friendly exercise routines that improve strength, mobility, and long-term health.

This project serves both as a real product in development and a portfolio project demonstrating modern React architecture, type-safe domain modeling, and scalable frontend design.

## Status

The application is under active development and has not been publicly deployed. Profile management and weekly plan generation run in the browser, with profiles and plans saved in `localStorage`. The dashboard is a placeholder.

## Design System

Lift & Live includes a reusable, domain-independent design system built with React, TypeScript, and CSS Modules. Its foundations, components, and interactive documentation are publicly available in Storybook.

The application already uses shared semantic color tokens. Adoption of reusable components and broader token usage are the next steps.

- **[Live Storybook](https://liftandlive-storybook.loriresnick.dev)**
- **[Design system documentation](src/design-system/README.md)**

## Screenshots

### Profile Page

![Profile Page](docs/profile-page.png)

### Plan Page

![Plan Page](docs/plan-page.png)

These screenshots will be updated after design system integration.

## Features

- Save a training profile with age range, experience, training days per week, and session duration.
- Generate a deterministic weekly plan with strength, cardio, mobility, and recovery sessions according to the selected schedule.
- The plan generator selects exercises from a structured catalog. The profile and current plan remain available in browser storage.

## Tech Stack

- React 19, TypeScript 5.9, Vite 7, and React Router 7
- Feature-level CSS for the application and CSS Modules for design system components
- Browser `localStorage` for persistence
- Storybook 11 for design system development and documentation

## Architecture Overview

Lift & Live uses a feature-based architecture designed for scalability, maintainability, and separation of concerns.

Key architectural principles

- Feature-based organization (`profile`, `plan`, `dashboard`)
- Clear separation between UI, business logic, and persistence layers
- Domain-driven TypeScript models for strong type safety
- Deterministic, testable plan generation independent of UI
- Storage abstraction layer to support future backend integration
- Domain-independent design tokens and reusable components maintained in isolation

```text
src/
  app/             Application shell and routing
  features/        Profile, plan, and dashboard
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

Public deployment of the application to Cloudflare is planned. The existing Workers Static Assets configuration deploys the design system’s Storybook. Its deployment and verification instructions are in the [design system README](src/design-system/README.md#cloudflare-deployment).

## Next Steps

1. Integrate the design system into the application.
2. Polish and verify existing application functionality.
3. Deploy the initial application to Cloudflare.

See [Living Design](docs/living-design.md) for milestones, current priorities, and links to the planning documents.

## Future Areas of Exploration

Potential directions include richer exercise guidance, workout personalization, longer-term fitness planning, progress tracking, and backend integration. Engineering exploration may include automated testing, schema validation, form tooling, and API design.

These areas are under exploration. They do not represent committed features, implementation decisions, technology selections, or delivery plans.
