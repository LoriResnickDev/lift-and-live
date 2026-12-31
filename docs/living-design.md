# Lift & Live | Living Design

**Last updated:** December 30, 2026

**Owner and decision-maker:** Lori Resnick

**Project status:** The design system is public. The application has completed release preparation and awaits its first public deployment.

[Live Storybook](https://liftandlive-storybook.loriresnick.dev) · [Application README](../README.md) · [Design system README](../src/design-system/README.md)

## Start here

**Next step: Refresh the app README screenshots.** M3 release preparation is complete and Storybook `storybook-v0.2.0` is live. Capture the Profile page and a populated Plan page using sample data, then proceed to M4 for the first public app deployment. See the [release checklist](#release-checklist).

## Milestones

| Milestone | Scope and exit criteria | Status |
| --- | --- | --- |
| M1 — Close out public Storybook | Live custom domain, verified stories and keyboard guidance; two READMEs; update living document; public portfolio links | Done: deployment, verification, documentation and portfolio updates complete |
| M2 — Adopt design system in Lift & Live | Review existing UI; migrate SessionCard using Card, Badge, Chip; adopt Button/IconButton where appropriate; use tokens; verify responsive layouts and accessibility | Done |
| M3 — Prepare application release | Polish the first visit and navigation, describe release scope, and provide exercise safety and privacy information | Done |
| M4 — Deploy initial application | Separate Cloudflare config at liftandlive.loriresnick.dev. Verify direct routes, refresh, HTTPS, persistence, mobile, keyboard, and live analytics and logging settings. Document deployment and add portfolio links. | Selected — next development milestone |
| M5 — Evolve functionality and engineering | Structured sessions, richer exercise knowledge and preferences, longitudinal tracking and progression, additional components, automated testing, performance, CI/CD, backend and AI exploration as justified | Idea; incremental follow-up releases |

**Release scope:** Do not delay initial application deployment for every exploratory feature, database, authentication, AI, multi-week planning or exercise media. Defer the coming-soon page in favor of the working app.

### M2: Integration checklist

- [x] Review existing components, CSS and token usage.
- [x] Integrate Card, Badge and Chip into SessionCard and review other consumers (DS-14).
- [x] Use shared Buttons for Profile Save and Reset, with primary and secondary emphasis respectively. Remove the unused legacy button CSS (DS-06).
- [x] Review IconButton adoption. No current action warranted an icon-only control (DS-18).
- [x] Adopt shared typography and spacing tokens where appropriate. Extract contextual link, focus ring and page heading styles for reuse.
- [x] Complete the manual verification pass for M2. Lori completed the desktop checklist except for the save announcement and reviewed mobile layouts and interactions. The screen-reader announcement for **Saved** remains unverified.

See [Engineering](engineering.md#design-system-adoption) for tracker details and the [Decision Log](decision-log.md#dated-decisions) for verification history.

#### Profile, Plan and header outcomes

- [x] Use contextual links for **See your plan**, **Edit profile**, and the Plan recovery actions. Group the save confirmation and plan link and reveal them when they fall below the viewport.
- [x] Style header route links for current-page, hover and keyboard focus states. Allow wrapping at narrow widths.
- [x] Apply design system typography to Profile, align and size the native fields, and keep Save and Reset at the 36px small size.
- [x] Bring the missing and invalid profile views into line with the populated Plan page.

Profile form styling and header navigation layout stay local. Shared form controls and inline validation remain future work.

### M3: Release preparation outcomes

- [x] Keep Profile as the starting page and introduce the weekly home workout planner above the form.
- [x] Limit launch navigation to Profile and Plan, redirect the root URL to Profile, and provide a branded recovery page for unknown routes.
- [x] Add a shared footer with a copyright notice and links to the Exercise safety and Privacy sections on one page. Explain how to remove both the saved profile and plan from browser storage. See [Engineering item B-08](engineering.md#hosting-production-readiness-and-privacy).
- [x] Complete the local browser review for the release changes. The screen-reader announcement for **Saved** remains unverified.

The first release lets visitors create, view and update a weekly home workout plan. The profile and plan are saved in the current browser. Accounts, cross-device syncing, workout logging and progress tracking remain future work. Confirm Cloudflare analytics and logging settings during M4 before expanding the privacy wording.

### Release checklist

1. [x] Review, redeploy and verify [Storybook v0.2.0](https://github.com/LoriResnickDev/lift-and-live/tree/storybook-v0.2.0). The release includes Contextual Link, Keyboard Focus, the Semantic Typography heading comparison, the SessionCard and PlanHeader stories, and the “adults 40+” wording. See [DS-17 and DS-19](engineering.md#design-system-follow-up).
2. [ ] Replace the app README screenshots with current captures of Profile and a populated Plan page using sample data.
3. [ ] Deploy the app as a separate Cloudflare Worker at `liftandlive.loriresnick.dev` with explicit authorization. Verify HTTPS, direct routes and refresh, plan persistence, mobile layout, keyboard behavior, and live Cloudflare analytics and logging settings.
4. [ ] After app verification, create an annotated Git tag on the exact deployed commit and push the tag with explicit authorization. Use a separate `app-v` prefix for app releases and confirm the version before tagging.
5. [ ] Add the live app link and deployment notes to the app README, record the release tag and verification results in the Decision Log, and update the portfolio links.

The screen-reader announcement for **Saved** is still open. Starter automated tests can begin shortly before or after the app deployment as guided learning. Start with a unit test, then add an integration test and a browser test in small follow-ups. See [E-02, E-12 and E-03](engineering.md#testing-and-quality).

## Product vision

Lift & Live is a home-focused fitness planning web application for adults 40+, with an emphasis on sustainable fitness, healthy aging, and strength, cardio, mobility and recovery. The project also demonstrates accessible, maintainable React and TypeScript engineering.

Evolve Lift & Live from a single-week exercise planner into an adaptive, personalized fitness application that people can actually use. The application should learn about each user's preferences, abilities, constraints and workout history, then use that information to support subsequent training plans. This is a product direction, not a claim of current capabilities or a fixed delivery schedule.

A possible long-term training loop:

1. Establish a profile, goals, equipment, availability, experience and optional limitations.
2. Generate a plan using a structured, evidence-informed exercise knowledge base and the user's circumstances.
3. Record what the user actually did: exercises, sets, reps, weights, time, effort, completion and optional feedback.
4. Review trends and decide whether to maintain, progress, reduce or substitute activities, or ask for more information.
5. Build subsequent weeks from that history, with clear explanations and user control.
6. Repeat; preserve historical records even when a new plan replaces the current plan.

Aim for a real hosted frontend and backend, authenticated accounts, persistent per-user records and an accessible public demo. Explore AI and machine learning where they demonstrably improve the product; use deterministic logic where it is more transparent and reliable. Learning and portfolio value remain important, but technologies should have a product purpose.

## Current product capabilities

See Engineering for source paths and implementation details.

- Editable profile and deterministic weekly workout plans; Profile saves generate and persist a plan.
- Structured home-oriented exercise catalog; strength, cardio, mobility and recovery sessions; exercise labels in responsive session cards.
- Browser localStorage persistence; no backend or accounts implemented as reported.
- The launch navigation includes Profile and Plan. A future Dashboard for progress tracking remains exploratory under [P-13](product-ideas.md#workout-logging-history-and-progression), as does multi-week planning.
- Five documented design system components and foundational tokens; public Storybook deployed separately.

See [engineering](engineering.md#current-technical-state) for the detailed technical snapshot.

## Where to find everything

| Document | Use it when you want to… |
| --- | --- |
| [Product ideas](product-ideas.md) | Capture or explore potential features, fitness knowledge, preferences, structured workouts, progression and richer exercise guidance. |
| [Engineering](engineering.md) | Review architecture, component adoption, technical debt, tests, deployment, backend or AI technology options. |
| [Decision log](decision-log.md) | Understand completed work, dated design choices, rationale, tradeoffs and verification history. |
| [AGENTS.md](../AGENTS.md) | Understand standing development and verification instructions. |

## How planning works

These are living project documents, intended to make the project's evolution and decision-making transparent. Exploratory ideas do not represent committed features, technology selections or delivery timelines. Lori chooses priorities, scope and technologies.

- Capture ideas continuously, group related work, preserve stable tracker IDs, and distinguish distinct new work from refinements of existing ideas. Identify dependencies, safety/privacy questions and research needs.
- Tracker statuses: **Idea**, **Selected**, **In progress**, **Blocked**, **Done**, **Deferred**. Priorities: **TBD**, **High**, **Medium**, **Low**. Do not assign a priority or select work without Lori's agreement. IDs need not be consecutive; never renumber existing items.
- Use the applicable AGENTS.md for the working agreement: discuss rather than automatically implement, inspect actual code, propose the plan, wait for approval, implement one small slice, verify, and report limitations. Only Lori authorizes commits, pushes, merges, deployments and paid services. Learning, guided review and independent implementation remain valid working modes.
- At the close of an approved increment, update the relevant tracker rows, this current-state/next-task section and significant decisions. Keep the READMEs accurate. Do not assume planning documents override observed code.
- Do not include credentials, personal data, private employment information, or confidential third-party material in public docs.

Use these files as the authoritative planning record. Keep each document's purpose distinct; Git preserves history.
