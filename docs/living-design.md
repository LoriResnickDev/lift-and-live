# Lift & Live | Living Design

**Last updated:** December 28, 2026

**Owner and decision-maker:** Lori Resnick

**Project status:** Design system publicly deployed; application in development and not yet publicly deployed.

[Live Storybook](https://liftandlive-storybook.loriresnick.dev) · [Application README](../README.md) · [Design system README](../src/design-system/README.md)

## Start here

**Codex handoff:** The four planning documents are in the working tree, `AGENTS.md` has been updated with approval, and the current-state notes have been checked against the repository. The documents are ready for owner review. The handoff does not authorize feature implementation.

**Current development milestone: M2, design system integration.** Session cards now use Card, Badge and Chip. The populated Plan header and summary use shared typography and spacing, and Profile Save and Reset use small secondary Buttons. Use the follow-ups below to choose the next slice.

The public Storybook is complete for its initial scope. DS-17 (replace “older adults” with “adults 40+”) remains queued for the next suitable Storybook update.

## Milestones

| Milestone | Scope and exit criteria | Status |
| --- | --- | --- |
| M1 — Close out public Storybook | Live custom domain, verified stories and keyboard guidance; two READMEs; update living document; public portfolio links | Done: deployment, verification, documentation and portfolio updates complete |
| M2 — Adopt design system in Lift & Live | Review existing UI; migrate SessionCard using Card, Badge, Chip; adopt Button/IconButton where appropriate; use tokens; verify responsive layouts and accessibility | Selected — next development milestone |
| M3 — Prepare application release | Polish existing Profile and plan generation, persistence, exercise presentation, branding/navigation and responsive/accessibility behavior; resolve or label unfinished Dashboard; describe scope and limitations, review appropriate safety/privacy information | Selected, after M2 |
| M4 — Deploy initial application | Separate Cloudflare config at liftandlive.loriresnick.dev; verify direct routes, refresh, HTTPS, persistence, mobile and keyboard; document deployment and add portfolio links | Selected, after M3 |
| M5 — Evolve functionality and engineering | Structured sessions, richer exercise knowledge and preferences, longitudinal tracking and progression, additional components, automated testing, performance, CI/CD, backend and AI exploration as justified | Idea; incremental follow-up releases |

**Release scope:** Do not delay initial application deployment for every exploratory feature, database, authentication, AI, multi-week planning or exercise media. Defer the coming-soon page in favor of the working app.

### M2: Integration checklist

- [ ] Review existing components, CSS and token usage.
- [ ] Integrate Card, Badge and Chip into SessionCard, then other appropriate consumers (DS-14).
- [ ] Replace existing app buttons with Button as appropriate (DS-06).
- [ ] Identify appropriate icon-only actions and integrate IconButton where it improves usability (DS-18).
- [ ] Adopt suitable semantic typography, spacing, radii and sizing tokens; remove redundant CSS only after migration.
- [ ] Verify existing functionality, responsive layouts, keyboard behavior, accessible names, focus and contrast. Run relevant checks and record verification limitations.

This is a selected milestone, not approval to implement every checkbox at once. Review each slice with Lori. See [engineering](engineering.md#design-system-adoption) for tracker details.

#### Profile, Plan and header follow-ups

- [ ] Change **See your plan** after saving Profile to a link to Plan. Try an underlined purple link directly below the save confirmation and remove the redundant **Next step** label in that layout. Bring the confirmation and link closer to the Save and Reset row. Check that following the link does not submit the form again.
- [ ] Change **Edit profile** on Plan to a link to Profile and decide on its styling alongside the plan summary.
- [ ] Keep the header's **Profile**, **Plan** and **Dashboard** as route navigation links. Review styling for the current page, hover and keyboard focus, and check the layout at narrow widths.
- [ ] Apply design system typography to Profile, including the page heading, introductory text, field labels and save feedback.
- [ ] Explore shared form elements or styles for Profile's selects and number input. The native controls look short next to the 36px Buttons. Review field heights and alignment alongside labels, focus and validation.
- [ ] Keep the 36px small size as the baseline for **Save** and **Reset**. Try a quieter visual treatment for Reset so Save reads as the main form action. Compare on desktop and mobile before deciding whether a smaller shared size is useful.
- [ ] Review the Plan page's missing and invalid profile states for consistent typography and links.

#### Design system review after app integration

- [ ] Once app integration and styling consistency work are complete, review the patterns used in the app. Decide which, if any, belong in the shared design system, including link, navigation and form styles.
- [ ] In the next design system pass, make the queued Storybook wording change from “older adults” to “adults 40+” (DS-17) alongside any approved additions or refinements. Build and verify Storybook, then redeploy it with separate authorization.

### M3: Release preparation ideas

- [ ] Decide how to introduce Lift & Live to first-time visitors. Options include keeping Profile as the starting page and adding a short paragraph about what the app does, or starting on a dedicated About page.
- [ ] Explore a shared footer for every app page. Consider a copyright notice, links to safety and privacy information, and a brief exercise safety disclaimer. One candidate is a reminder to consult a doctor or other qualified healthcare professional before beginning a workout plan. Review the wording and placement before release. See [Engineering item B-08](engineering.md#hosting-production-readiness-and-privacy).

### Around the initial app release

- [ ] Write a first Storybook story for a Lift & Live app component. Start with SessionCard and review it in a separate Lift & Live section of the existing Storybook. See [Engineering item DS-19](engineering.md#design-system-follow-up).
- [ ] Add simple automated tests as guided learning. Start with a unit test around release, then add one integration test and one browser test in small follow-ups. Save broader coverage for later. See [Engineering items E-02, E-12 and E-03](engineering.md#testing-and-quality).

These learning tasks can begin shortly before or after the first app deployment. The app launch can proceed while this work continues.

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

Checked against the repository on December 28, 2026. See Engineering for source paths and implementation details.

- Editable profile and deterministic weekly workout plans; Profile saves generate and persist a plan.
- Structured home-oriented exercise catalog; strength, cardio, mobility and recovery sessions; exercise labels in responsive session cards.
- Browser localStorage persistence; no backend or accounts implemented as reported.
- Dashboard placeholder; progress tracking and multi-week planning remain exploratory.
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
