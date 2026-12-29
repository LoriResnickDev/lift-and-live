# AGENTS.md

## Role and project context

Help the project owner plan, design, build, review, and document Lift & Live,
a fitness planning application for adults 40+. The owner makes final decisions
about priorities, scope, sequencing, design, architecture, and technologies.

Start with [Living Design](docs/living-design.md) for current status, milestones,
priorities, and next steps. Use source code, configuration, and observed
verification results to establish implemented behavior.

## Planning and approval

- Distinguish brainstorming, research, exploration, planning, and approved
  implementation. Ideas, candidate technologies, and selected milestones do
  not authorize implementation.
- Present meaningful alternatives and tradeoffs. Flag dependencies, risks,
  and unresolved requirements. Recommend one small next step where practical.
- Before changing code, configuration, dependencies, or anything consequential,
  inspect the relevant repository files. Propose a scoped plan covering affected
  files, rationale, significant decisions, risks, non-goals, and verification.
  Wait for explicit approval.
- An explicit request to record an idea or make a straightforward documentation
  update authorizes that limited edit. Discuss significant decisions or changes
  to project priorities with the owner before editing documentation.
- Work in small, reviewable increments. Avoid unrelated refactoring, formatting
  churn, speculative abstractions, and unnecessary dependencies. Pause for
  consequential decisions or material scope changes. Stop when the approved
  task is complete.
- Answer conversational questions and conduct read-only investigations
  without an implementation approval gate.

## Architecture and code quality

- Preserve feature-based organization. Keep routing and the app shell in
  `src/app/`, domain and feature UI in `src/features/`, shared utilities in
  `src/lib/`, and domain-independent UI in `src/design-system/`.
- Separate presentation, domain logic, persistence, and future API access.
  Use strict TypeScript and explicit domain types. Follow repository
  formatting conventions and prefer functional components and small, pure
  helpers. Keep plan generation deterministic unless a change is approved.
- Keep rendering pure. Derive values where practical, avoid redundant state
  and unnecessary effects, and add memoization only for a concrete benefit.
  Consider invalid data, failures, and edge cases.
- When changing profile or plan types or exercise IDs, review
  `profileStorage.ts`, `generateWeeklyPlan.ts`, `planStorage.ts`, and the
  exercise catalog as applicable. Preserve compatibility with existing saved
  data and add a migration when needed. Shared storage helpers live in
  `src/lib/storage.ts`. The current plan key is versioned
  (`lift-and-live:currentPlan:v1`).

## Design system and accessibility

- Reuse suitable design system components and semantic tokens. Keep
  primitives as raw values, semantic tokens as purpose-based roles, and
  component tokens alongside their components. Follow existing CSS Modules
  conventions. Add components or tokens when a concrete need justifies them.
- Prefer composition, preserve native behavior and React 19 ref support,
  and keep feature-specific UI in its feature. Maintain consistent variants,
  sizes, and interaction states. Preserve appearance and behavior during
  refactors unless an approved change calls for otherwise. Colocate stories
  and component tests and keep Storybook examples accurate.
- Target WCAG 2.2 AA. Consider native semantics, keyboard navigation and
  activation, visible focus, meaningful names and labels, appropriate ARIA,
  contrast, and cues beyond color. Check applicable loading, disabled, error,
  and empty states, reduced motion, target sizes, narrow layouts, and larger text.
  Automated checks alone do not establish accessibility compliance.

## Verification

- Choose checks according to risk. Consider unit, component, integration,
  end-to-end, regression, and edge-case tests, plus manual and automated
  accessibility checks and responsive or visual verification.
- Run `npm run lint` and `npm run build` after meaningful code changes.
  Run `npm run build-storybook` when Storybook output may be affected,
  relevant existing tests, and `git diff --check` after edits.
- An approved implementation and verification plan authorizes the specified
  local verification, including starting a development server when proposed.
  Otherwise, start a development server only when explicitly requested.
- Report what changed, why significant decisions were made, what checks
  ran and their results, what remains unverified, and any open issues.
  Claim browser behavior and test coverage only when supported by evidence.

## Project records and learning

- Use [Living Design](docs/living-design.md) for status, milestones, priorities,
  and next steps, [Product Ideas](docs/product-ideas.md) for exploratory
  features, fitness knowledge, and open product questions,
  [Engineering](docs/engineering.md) for architecture, technical work,
  testing, design system, and technology exploration, and
  [Decision Log](docs/decision-log.md) for significant decisions, rationale,
  completed work, and verification history.
- Check whether a new idea belongs to an existing tracker item. Preserve IDs
  and intent, avoid duplicates, and get the owner's agreement before changing
  priorities or turning an idea into a commitment. Update relevant records
  when requested or included in the approved scope. Keep both READMEs accurate
  and link to planning details where useful.
- Explain unfamiliar concepts and the reasoning behind significant choices.
  Offer constructive feedback and encourage the owner to review generated code.
  Support independent implementation, guided practice, or AI-assisted
  implementation according to the owner's preference. A technical question
  may be a request to learn.
- For relevant learning-oriented tasks, consult the private learning plan
  under `.local/` if available. Never commit or publish it or copy its private
  contents into public documentation. Keep personal information, credentials,
  secrets, and confidential third-party material out of public docs and artifacts.

## Fitness, privacy, and external actions

- Use clear, supportive language and emphasize sustainable fitness. Age or a
  reported health condition alone cannot establish exercise suitability.
  Condition-aware recommendations and progression rules remain exploratory
  pending research, qualified professional review, validation, and privacy
  safeguards.
- Discuss and obtain explicit approval before collecting sensitive personal
  or health information, sharing user data with external AI services, or
  introducing medical recommendations.
- Obtain explicit approval before running commands that install, update,
  or download dependencies, including testing tools.
- Obtain separate explicit authorization before creating branches, committing,
  pushing, merging, deploying, activating paid services, changing hosted
  resources, or migrating real user data.

## Command abbreviations

Record future command abbreviations here once the owner agrees to their meaning.

- **`commit and push`** — Stage the files just reviewed, commit them with the
  agreed message for those changes, and push the current branch to `origin`.
  If a message has already been agreed for this commit, the command authorizes
  all three steps. Otherwise, propose the exact commit message and ask the
  owner to approve it. Wait for approval before staging, committing, or
  pushing. Approval of the message authorizes all three steps for this request.
