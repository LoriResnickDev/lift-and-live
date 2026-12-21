# AGENTS.md

## Purpose

This file helps coding agents contribute safely and consistently to Lift & Live.

Lift & Live is a frontend-only React + TypeScript app that generates weekly fitness plans from a user profile and stores data in `localStorage`.

## Project Snapshot

- App type: SPA (Vite + React 19 + TypeScript)
- Routing: React Router (`src/app/router.tsx`)
- Persistence: `localStorage` via shared storage helpers in `src/lib/storage.ts`
- Current features: `profile`, `plan`, placeholder `dashboard`
- No automated tests yet (lint/build are current quality gates)

## Setup And Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Lint: `npm run lint`
- Build/type-check: `npm run build`
- Preview production build: `npm run preview`

Always run `npm run lint` and `npm run build` after meaningful code changes.

## Architecture And Boundaries

- App shell and routes: `src/app/`
- Feature modules: `src/features/`
- Shared utilities: `src/lib/`

Feature modules are organized by concern:

- `src/features/profile/`: profile form, profile validation/load state
- `src/features/plan/`: plan generation, plan storage, plan UI
- `src/features/dashboard/`: currently placeholder page

Keep business logic out of presentational components when possible. Prefer putting reusable domain logic in feature-level service/util files.

## Design System

The design system is being developed within `src/design-system/`.

- Primitive tokens: raw design values, independent of usage.
- Semantic tokens: purpose-based tokens referencing primitive tokens.
- Component tokens: component-specific values maintained alongside their components.
- Reusable UI components: `src/design-system/components/`.
- Storybook stories and component tests should be colocated with their components.
- Feature-specific components should remain within their respective features.

Design system principles:

- Design system components must not depend on application-specific business logic.
- Prefer composition over overly complex component APIs.
- Use design tokens rather than hardcoded design values where appropriate.
- Prefer native HTML semantics and preserve native element functionality.
- Support React 19 ref handling.
- Maintain consistent variants, sizes, and interaction states.
- Introduce abstractions incrementally based on actual needs.
- Preserve existing appearance and behavior during refactoring unless changes are explicitly requested.

## Data Contracts (Important)

- Profile domain model: `src/features/profile/types.ts`
- Plan domain model: `src/features/plan/types.ts`
- Exercise IDs/catalog: `src/features/plan/exercises/catalog.ts`

If you change domain types, also review:

- Validation logic in `src/features/profile/profileStorage.ts`
- Plan generation in `src/features/plan/generateWeeklyPlan.ts`
- Storage migration behavior in `src/features/plan/planStorage.ts`

## Storage Rules

- Shared storage helpers and profile key migration live in `src/lib/storage.ts`.
- Current plan key is versioned: `lift-and-live:currentPlan:v1`.
- Maintain backward compatibility for persisted shapes when possible.
- If storage shape changes, add or update a migration path in `planStorage.ts` (and related profile logic if needed).

## Coding Conventions

Follow existing project style:

- Prettier config (`.prettierrc`): semicolons, double quotes, trailing commas (`es5`), width 100.
- TypeScript-first approach with explicit domain types.
- Functional React components and hooks patterns.
- Prefer small pure helpers for deterministic logic (see `generateWeeklyPlan.ts`).

Avoid introducing new libraries unless needed for the task and justified by project goals.

## UX/Product Guardrails

- Primary audience is adults 40+; keep copy clear and supportive.
- Prefer safe, sustainable fitness framing over aggressive training language.
- Keep plan generation deterministic unless a task explicitly requires randomness.

## Accessibility

- Target WCAG 2.2 AA compliance.
- Prefer semantic HTML over custom interactive elements.
- Ensure interactive components support keyboard navigation.
- Preserve visible keyboard focus indicators.
- Provide accessible names for interactive controls.
- Use ARIA where appropriate, rather than as a substitute for native semantics.
- Verify color contrast across applicable interaction states.
- Do not rely on color alone to communicate important information.
- Consider readable typography and adequate interaction target sizes.

## Agent Workflow

1. Read relevant feature files before editing.
2. Keep changes scoped to the feature unless a shared contract is intentionally updated.
3. If changing data shape, implement migration or compatibility handling.
4. Run lint + build.
5. Summarize changed files and note any follow-up work.

## AI Collaboration Guidelines

The project owner makes architectural, product, and design decisions.

Before implementing any requested code changes:

1. Review the relevant existing code and project architecture.
2. Present a proposed implementation plan, including:
   - Files to create or modify.
   - Proposed changes and their rationale.
   - Significant architectural decisions and trade-offs.
   - Potential risks and dependencies.
   - Verification and testing strategy.
3. Wait for explicit approval from the project owner before
   creating or modifying files.
4. If implementation reveals a need to materially change the
   approved plan, explain why and request approval before proceeding.

Coding agents should:

- Work in small, focused, independently reviewable increments.
- Follow agreed architectural decisions.
- Explain significant trade-offs and architectural recommendations.
- Ask for clarification before making significant decisions that
  have not been explicitly agreed upon.
- Avoid unrelated refactoring, formatting, or feature additions.
- Do not introduce dependencies without approval.
- Do not commit, push, or create branches unless explicitly requested.
- Report known limitations, assumptions, and unresolved issues.
- Stop after completing the requested scope of work.
- Provide enough context for the project owner to understand and
  independently review the implementation.
