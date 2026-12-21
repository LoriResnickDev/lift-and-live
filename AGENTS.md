# AGENTS.md

## Purpose
This file helps coding agents contribute safely and consistently to Lift & Live.

Lift & Live is a frontend-only React + TypeScript app that generates weekly fitness plans from a user profile and stores data in `localStorage`.

## Project Snapshot
- App type: SPA (Vite + React + TypeScript)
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

## Agent Workflow
1. Read relevant feature files before editing.
2. Keep changes scoped to the feature unless a shared contract is intentionally updated.
3. If changing data shape, implement migration or compatibility handling.
4. Run lint + build.
5. Summarize changed files and note any follow-up work.

## High-Value Next Steps (If Asked)
- Add tests for plan generation and profile validation.
- Introduce schema validation (planned: Zod).
- Add progress tracking domain + UI under `dashboard`.
- Prepare service layer boundaries for backend integration.
