# Lift & Live | Engineering

**Last updated:** December 28, 2026

[Return to Living Design](living-design.md)

Technical architecture, work tracker and options under investigation. Only selected work is eligible for implementation planning, and plans still require approval. Code and observed verification are authoritative; older findings must be rechecked.

## Topics

- [Current technical state](#current-technical-state)
- [Design system adoption](#design-system-adoption)
- [Design system follow-up](#design-system-follow-up)
- [Testing and quality](#testing-and-quality)
- [Frontend engineering](#frontend-engineering)
- [Backend, persistence and deployment](#backend-persistence-and-deployment)
- [Cloudflare architecture and research](#cloudflare-architecture-and-research)
- [AI and machine learning](#ai-and-machine-learning)
- [Technical debt and open questions](#technical-debt-and-open-questions)

## Current technical state

Source and configuration checked on December 28, 2026. Previous deployment and manual checks are recorded in the [decision log](decision-log.md#completed-milestones-and-verification).

| Area | Current state |
| --- | --- |
| Profile | Editable age range, experience, days per week (2–7), minutes per session (10–90); validation and persisted profile. Former onboarding UI renamed to Profile, including routing. |
| Weekly plan | Deterministic generation using day patterns, session mixes and experience-based intensity. Saving the profile generates and persists a plan. `PlanPage.tsx` loads the stored plan or generates and saves one if a valid profile has no stored plan. Missing and invalid profiles are handled separately. |
| Exercise catalog | Typed exercise IDs, names, categories and equipment; home-friendly strength, core, cardio, mobility and recovery activities. |
| Exercise selection | Deterministic pools and rotation by session type. Text-only exercise chips beneath a separate Exercises label. |
| Persistence | LocalStorage helpers, profile storage, plan storage and plan service; legacy onboarding key migration and empty exercise arrays supplied on load for older sessions lacking them. |
| UI | Reusable SessionCard, PlanHeader and PlanSummary; responsive grid; session/intensity badges; Profile and Plan navigation; purple branding and shared CSS variables; logo at /liftAndLive-logo.png. |
| Repository | Root application README and separate design system README completed and reviewed. The four planning documents and the revised collaboration instructions are present in the working tree. |
| Design system | Foundational tokens and Button, IconButton, Badge, Chip and Card. The app uses the shared buttons, session card components, contextual link styles, focus ring and page heading typography. Storybook v0.2.0 is public and includes new shared style and app component examples. |
| Hosting | The app and Storybook are public on separate Cloudflare Workers Static Assets deployments. `wrangler.app.jsonc` serves `dist/` at `liftandlive.loriresnick.dev` with SPA fallback for React Router. `wrangler.storybook.jsonc` serves `storybook-static/` on the Storybook hostname. |

### Current stack

React 19, TypeScript, Vite, React Router, CSS Modules and CSS custom properties, browser LocalStorage. Storybook 11.0.7 (CSF 4), Lucide React, and Wrangler are configured in the repository. React Hook Form and Zod are exploratory and absent from the manifest. Backend and authentication remain exploratory.

### Architecture

- `src/app/`: application layout, navigation and routing.
- `src/features/profile/`: `ProfileForm.tsx`, `ProfilePage.tsx`, `types.ts`, and `profileStorage.ts`.
- `src/features/plan/`: generation, plan service, persistence, domain types, exercise catalog and UI components.
- `src/design-system/`: domain-independent reusable components, tokens and colocated stories; Introduction overview.
- `src/components/PlaceholderPage.tsx`: application placeholder UI.
- `src/lib/storage.ts`: shared browser storage helpers and profile key migration.
- `public/`: logo and other static assets.

Keep generation independent of rendering; distinguish domain values from presentation labels. The storage layer should remain replaceable. Use CSS Modules for scoped styles and shared tokens for consistent design.

The [design system README](../src/design-system/README.md) is authoritative documentation for current component and token usage. The [decision log](decision-log.md) records earlier token and API design proposals and the released Storybook implementation.

## Design system adoption

M2 is complete. Profile and Plan share contextual link and page heading
styles. Header links, Profile fields, contextual links and the Button base
use the shared keyboard focus ring. Profile control layout, header navigation
styling and exercise chip spacing remain feature-specific.

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| DS-14 | Adopted Card, Badge, Chip and design tokens in SessionCard and reviewed other app consumers | Done | High |
| DS-06 | Adopted small primary Save and secondary Reset Buttons in Profile. Removed unused legacy button CSS. Navigation uses links. | Done | High |
| DS-18 | Reviewed app actions for IconButton. No current action warranted an icon-only control. | Done | TBD |

Use existing primitive, semantic and component-scoped tokens intentionally. For consumer styling, prefer semantic tokens with an appropriate role; avoid coupling unrelated roles. Keep feature-specific UI outside the domain-independent library. Replace old styles only after behavior and appearance are verified. See the [M2 checklist](living-design.md#m2-integration-checklist).

## Design system follow-up

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| DS-07 | Card, Badge and Chip implemented; Input, Select and Checkbox as needed | In progress | TBD |
| DS-08 | Add accessible Dialog, error/empty states and other patterns as real features require them | Idea | TBD |
| DS-09 | Manual accessibility and responsive checks completed for initial release; automated interaction tests and screen reader checks remain | In progress | TBD |
| DS-10 | Component API, token stories and design system README complete; contribution and version strategy remain to evaluate | In progress | TBD |
| DS-11 | Explore dark theme and visual regression checks | Idea | TBD |
| DS-15 | Disable irrelevant kind control in fixed primitive/semantic foundation stories; inspect all foundation stories | Idea | TBD |
| DS-16 | Consider IconButton icon-choice control, Card playground refinements and additional primitives (e.g. Tooltip) driven by app needs | Idea | TBD |
| DS-17 | Updated the Storybook Introduction Overview to say “adults 40+” and verified the wording in the public v0.2.0 build. | Done | Low |
| DS-19 | Published fixed SessionCard examples and wide and narrow PlanHeader examples in the Lift & Live section. Lori verified the new stories on the live site. | Done | TBD |

The existing Storybook has separate Design System and Lift & Live sections.
App stories live alongside their components. The v0.2.0 release also includes
Contextual Link and Keyboard Focus examples and the comparison of the shared
24px app heading with the 32px Storybook title.

Compare custom, library-based and hybrid design systems when a product need warrants it. Evaluate ownership, accessibility, consistency, dependencies, maintenance and implementation effort. MUI or selected library components (dialogs, autocomplete, date pickers, tables) are possible options, not a decision to adopt or replace the current design system.

For DS-08, explore a persistent inline error below Profile's minutes field as
part of future form design work. Try “Enter a whole number from 10 to 90.” Review
an accessible field association and error styling, and preserve the existing
validation rules. The browser's validation popup is acceptable for M2.

### Design and accessibility findings (historical; verify)

Recorded during the initial color-token migration on December 21, 2026. These are follow-up improvements, not confirmed regressions from the migration. Priorities remain TBD.

| ID | Finding | Follow-up | Status |
| --- | --- | --- | --- |
| DA-01 | Active navigation tab hover looks too similar to the regular active state | Review the navigation hover shade independently of button colors | Idea |
| DA-02 | Profile Save and Reset buttons have too little visible differentiation between their regular and hover backgrounds; the primary button hover is also too subtle | Review the primary action palette and verify both Profile buttons, including Reset's actual variant | Idea |
| DA-03 | Edit Profile secondary button has too little visible differentiation between its regular and hover backgrounds | Review secondary action hover styling | Idea |
| DA-04 | Unused muted text token #777777 has approximately 4.48:1 contrast on white | Choose a darker accessible muted text color before use; verify actual text/background combinations | Idea |
| DA-05 | Disabled primary button uses white text on light gray | Improve readability while keeping the disabled state recognizable | Idea |
| DA-06 | Focus indicators currently rely on browser defaults | Implement and verify consistent visible keyboard focus indicators | Idea |
| DA-07 | Profile success color, session type chip colors and intensity badge colors are still hardcoded | Establish appropriate semantic roles and verify readability when tokenizing them | Idea |

For DA-01 through DA-03, the issue is visual differentiation between interaction states, not an established WCAG text-contrast failure. Verify label contrast in each applicable state when changing the palette. Keep intentional visual changes separate from the initial refactoring.

Completed foundation and release records (DS-01–DS-05, DS-13) are in the [decision log](decision-log.md#completed-design-system-work).

## Testing and quality

The repository has no configured automated test suite or test script. Storybook runs automated axe accessibility checks through its Accessibility addon. Unit, component, integration, and end-to-end testing remain exploratory.

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| E-02 | Add unit tests for weekly plan generation, profile validation, exercise selection and storage utilities where appropriate (consider Vitest). Start by checking that a sample profile produces the requested number of sessions. | Idea | TBD |
| E-03 | Add component tests (consider React Testing Library) and end-to-end tests (consider Playwright) for key user journeys. Start with a browser test that saves a profile, follows See your plan and verifies the plan persists after refresh. | Idea | TBD |
| E-12 | Add integration tests for feature boundaries and combined behavior, including error paths. Start by saving a profile, then verifying that the plan service persists a plan that can be loaded again. | Idea | TBD |
| E-09 | Add GitHub Actions for lint, type checks, testing and build | Idea | TBD |

Use the starter tests as guided practice. Begin with the unit test around the
initial app release, then add the integration and browser tests in small
follow-ups. Expand coverage later and agree on tools and dependencies before
implementation.

| Test type | Candidate scope |
| --- | --- |
| Unit | Deterministic generation, exercise selection rules, validation, individual storage utilities, schema migrations. |
| Component | Accessible names, prop variants, disabled/loading behavior, interaction states and error/empty displays. |
| Integration | Profile save, plan generation, persistence and display across feature/service boundaries; missing or invalid data and failure recovery. |
| End-to-end | Complete user journeys: save or edit profile, view a plan, refresh/navigate directly, and verify persistence. |
| Accessibility | Storybook axe checks, keyboard focus and activation, reduced motion, zoom/large text, screen readers and contrast; DS-09 and E-08. |
| Visual regression | Explore focused component snapshots and responsive/interaction-state comparisons; DS-11. |
| Quality gates | Lint, type checking/builds, applicable test suites, CI/CD and reproducible deployment checks. |

Manual accessibility checks and Storybook's automated Accessibility panel are already reported; these do not establish full accessibility compliance or comprehensive automated test coverage. Keep current verification before commits; report unavailable checks rather than claiming they ran.

## Frontend engineering

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| E-01 | Review dependencies, build, lint and current repository state | Idea | TBD |
| E-04 | Explore Zod for runtime validation of profile, persisted plans and eventual API data | Idea | TBD |
| E-05 | Explore React Hook Form where form complexity warrants it | Idea | TBD |
| E-06 | Formalize stored-data schema versions, migrations and invalid-data handling | Idea | TBD |
| E-07 | Review React render purity, state ownership, loading and error handling | Idea | TBD |
| E-08 | Improve mobile responsiveness, typography, contrast, keyboard navigation and focus management | Idea | TBD |
| E-10 | Review performance, bundle size and monitoring needs | Idea | TBD |
| E-11 | Explore Next.js only if a real project need justifies migration; evaluate separately before any adoption | Idea | TBD |
| E-13 | Explore React Native for a future Lift & Live mobile app. Revisit after the responsive web app launches and its core workout features have matured. Start with a small learning prototype to assess what a native app would add. | Idea | TBD |

## Backend, persistence and deployment

### API, persistence and server state

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| B-01 | Design data model and API; evaluate REST vs GraphQL | Idea | TBD |
| B-02 | Add backend to persist profiles, plans and progress | Idea | TBD |
| B-03 | Add authentication, authorization and per-user data isolation | Idea | TBD |
| B-04 | Evaluate TanStack Query (React Query) for API-backed frontend server state, including query/mutation lifecycles, caching, staleness, invalidation, loading/error states and retries | Idea | TBD |
| B-05 | Support cross-device access, synchronization and plan history | Idea | TBD |
| B-10 | Implement paginated exercise/history APIs and UI pagination or infinite loading; explore prefetching and cache reuse | Idea | TBD |
| B-11 | Explore dependent queries, background refetching, mutation invalidation, optimistic updates and rollback where appropriate (e.g., workout completion) | Idea | TBD |
| B-12 | Design a relational or other suitable persistent data model for users, dated plans, exercises, workout logs, feedback, preferences and knowledge provenance | Idea | TBD |
| B-13 | Implement a backend feature when selected, with typed request/response contracts, validation, authorization, pagination, error handling, database access and migrations | Idea | TBD |
| B-14 | Define frontend/server state ownership: server is authoritative for accounts and workout history, TanStack Query manages cached server state, local React state handles UI and unsaved inputs | Idea | TBD |
| B-19 | Prepare frontend service-layer boundaries for backend integration; separate data access from UI and domain logic, preserve LocalStorage compatibility, and make the transition to API-backed persistence incremental | Idea | TBD |

### Hosting, production readiness and privacy

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| B-06 | Decide hosting and deployment pipeline; publish a demo once appropriate | Idea | TBD |
| B-07 | Add error monitoring and logging without exposing sensitive user information | Idea | TBD |
| B-08 | The live Safety & Privacy page includes exercise safety guidance, privacy information, and instructions for clearing the saved profile and plan from the browser. Verify Cloudflare Web Analytics, Workers Logs and any zone-level request-log exports before expanding the privacy wording. | In progress | TBD |
| B-15 | Plan deployment of both frontend and backend, hosted database, HTTPS, environment configuration, secrets, CI/CD, backups and an accessible demo with sample data | Idea | TBD |
| B-16 | Protect sensitive profile/workout data: consent, minimal collection, access controls, account deletion/export, retention policies and appropriate AI data-sharing boundaries | Idea | TBD |
| B-17 | Evaluate Cloudflare as a potential platform for frontend, backend, database, domain, CI/CD and AI infrastructure | Idea | TBD |
| B-18 | First public frontend shipped as app-v1.0.0 independently of backend development and the public Storybook (DS-13). | Done | TBD |

The initial app is live on Cloudflare Workers Static Assets. See the [app deployment instructions](../README.md#cloudflare-deployment) and the [remaining M4 checks](living-design.md#release-checklist). B-06 retains broader hosting and pipeline questions. Storybook has separate [deployment instructions](../src/design-system/README.md#cloudflare-deployment). No credentials belong in source control or logs. Obtain authorization before activating paid services, deploying, or migrating real user data. For condition-aware planning and fitness information see [product safety considerations](product-ideas.md#preferences-constraints-and-eligibility).

## Cloudflare architecture and research

Cloudflare was evaluated for its developer-friendly free tier, deployment tools and domain registration. Cloudflare is selected for Storybook and the intended initial application deployment; backend services remain candidates only. The following is a pricing and capability snapshot reviewed December 19, 2026; verify the limits and terms again before adopting or activating any service.

| Service | Possible use | Free allowance / cost considerations |
| --- | --- | --- |
| [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) | Deploy existing React/Vite SPA or static Storybook | Static asset requests and storage free; requests invoking Worker code count against Workers limits |
| [Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/) | Alternative frontend hosting | 500 builds/month; Cloudflare currently recommends Workers Static Assets for new projects |
| [Workers](https://developers.cloudflare.com/workers/platform/pricing/) | TypeScript serverless API for profiles, plans, workout records and exercise search | 100,000 requests/day, 10 ms CPU per invocation; paid plan starts at $5/month with additional usage limits and charges |
| [D1](https://developers.cloudflare.com/d1/platform/pricing/) | SQLite-based relational database for profiles, exercises, plans and progress | 5 GB total; 10 databases; 500 MB per database on free plan; 5 million row reads/day and 100,000 writes/day. [Database limits](https://developers.cloudflare.com/d1/platform/limits/) |
| [R2](https://developers.cloudflare.com/r2/pricing/) | Images and other files | Standard storage: 10 GB-month, 1 million Class A operations and 10 million Class B operations/month; no egress fee; subscription activation, overage charges possible |
| [Workers KV](https://developers.cloudflare.com/kv/platform/pricing/) | Optional key-value data or caching; not a replacement for authoritative relational workout records | 1 GB, 100,000 reads/day and 1,000 writes/day |
| [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/) | Git-connected automated builds and deployment | 3,000 build minutes/month |
| [Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/) | AI model experiments, retrieval, personalization and explanations | 10,000 neurons/day; usage metric is model-dependent; some models require paid access |
| Vectorize, AI Gateway, Agents SDK | Explore semantic search, model management and controlled tool-calling agents | Investigate each service and its current usage charges separately before adoption |
| [Registrar](https://www.cloudflare.com/products/registrar/) and DNS/SSL | Custom domain and HTTPS | Domain registration and renewals have fees at cost; DNS and Universal SSL available free; standard workers.dev URL can be used without buying a domain |

Possible broader deployment architecture (beyond the approved static Storybook, not yet implemented):

- Existing Vite frontend deployed as static assets; keep React Router SPA routing working on direct navigation and refresh.
- Optional separate hosted Storybook for the design system.
- TypeScript Workers API behind /api, or a separate API subdomain if justified.
- D1 for SQL data; R2 only if assets or file storage require it.
- TanStack Query in React to handle API reads, writes, pagination, caching and loading/error states.
- Separate authentication design; do not assume Cloudflare hosting automatically implements public user accounts or per-user authorization.
- AI experiments later, with a grounded knowledge base, model evaluation, privacy protections and reviewed rules.

Tradeoffs to investigate:

- Workers is a serverless runtime with partial Node.js compatibility, not a conventional always-running Node server. Check library compatibility, CPU budgets and longer-running tasks.
- D1 SQLite semantics, indexing, data modeling, migrations, backups and future portability versus alternatives such as hosted PostgreSQL.
- Authentication, access control, secrets, monitoring and data privacy for user-specific fitness records.
- Vendor lock-in and cost predictability; distinguish hard free-plan limits from services that bill overages. Examine spending controls, quota behavior and applicable limits before publishing.
- Compare with alternative platforms only when choosing infrastructure. Avoid buying a domain or enabling paid services prematurely.

Next deployment experiment: after application design system adoption and core polish, publish the frontend using a separate Cloudflare config (see [React + Vite guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/react/)). Verify navigation, assets, HTTPS and direct story/page links; Git-based CI/CD remains a follow-up.

The registered domain and Storybook deployment are configured as reported. Backend/cloud expansion remains exploratory, and no additional paid services or real user-data migration are authorized by this document. Recheck pricing, service limits, terms and runtime compatibility before making decisions.

### Cloudflare official references

- [Cloudflare Developer Platform](https://developers.cloudflare.com/) — starting point for the developer ecosystem.
- [React + Vite deployment guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/react/) — deploy or adapt the existing Lift & Live frontend.
- [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) — free and paid backend usage and costs.
- [D1 database](https://developers.cloudflare.com/d1/) — managed SQL database overview and development guides.
- [Workers AI](https://developers.cloudflare.com/workers-ai/) — models, integration and AI experimentation.
- [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) — domain registration and renewal.

Product-specific pricing and limits are also linked in the table above.

## AI and machine learning

AI features are distinct from use of AI-assisted development tools. Evaluate concrete user value, simpler alternatives and safety. No model provider or architecture has been selected.

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| AI-02 | Identify concrete AI use cases and compare with simpler baselines: exercise discovery, substitutions, summarizing progress, explaining plans and personalized recommendations | Idea | TBD |
| AI-03 | Explore model APIs, prompting, structured outputs, schema validation, model selection, latency and cost; build an isolated prototype if chosen | Idea | TBD |
| AI-04 | Explore retrieval-augmented generation (RAG) over a curated exercise knowledge base, including embeddings, search, grounding, citations and source licensing | Idea | TBD |
| AI-05 | Explore tool calling and agents: controlled access to profile, workout history, exercise search and plan validation; require user approval for meaningful changes | Idea | TBD |
| AI-06 | Explore classical ML and recommendation/ranking based on performance and preferences once sufficient lawful, representative data exists; assess cold-start and data limitations | Idea | TBD |
| AI-07 | Establish a deterministic baseline and evaluation cases for accuracy, suitability, safety, consistency, hallucinations, bias, latency and cost; compare AI with non-AI approaches | Idea | TBD |
| AI-08 | Design AI guardrails: validate recommendations against trusted rules and known constraints, handle uncertainty, avoid diagnosis, prevent unauthorized access, and provide non-AI fallback | Idea | TBD |
| AI-09 | Explore AI-assisted explanations or a coaching interface that tells users why a plan proposes changes, grounded in actual history and reviewed knowledge | Idea | TBD |
| AI-10 | Document model/provider tradeoffs, data privacy, user consent, logging boundaries, prompt injection risks and monitoring before integrating AI into a public product | Idea | TBD |
| B-09 | Explore AI-assisted personalization only with clear user value and appropriate safety and privacy constraints (see AI entries above) | Idea | TBD |

**Possible architecture to explore (not a decision):** a rules-based training engine establishes valid options using structured fitness knowledge, user restrictions and history. An AI component might retrieve relevant knowledge, rank valid options or explain a proposed plan. Server-side validation remains independent of the model. An agent, if justified, could call narrowly scoped read-only tools and propose changes for approval. A language model does not need to be trained from scratch, and an agent is not required for personalization. ML-driven ranking could be investigated later if useful evidence and data exist.

Do not send sensitive user information to a model by default. Prefer synthetic or de-identified examples during experiments; distinguish AI-generated proposals from established fitness knowledge. No autonomous clinical recommendations or unreviewed progression decisions.

## Technical debt and open questions

Repository observations to carry forward:

- Does the repository run cleanly today? Which dependencies and versions are actually installed? Is the working tree clean?
- `regenerateCurrentPlan` and `doesStoredPlanMatchProfile` remain exported without repository callers. Plan saves still write fingerprint and timestamp metadata. Check stored-data compatibility before any cleanup.
- `PlanPage.tsx` calls the plan service during render. The missing-plan fallback can write a plan, and loading a legacy profile can move data from the old onboarding key. Review render-time persistence, including lazy state initializers.
- Profile validation checks age range and experience for string type without checking allowed values. The plan loader parses JSON, assumes the stored shape, and fills in empty exercise arrays for legacy sessions. Review malformed-data handling and runtime validation (E-04, E-06).

Open questions:
- Does the current generator select activities requiring equipment a user may not own? Earlier metadata listed foam rolling as bodyweight and step-ups without a platform; review those requirements, plus wall/support/anchor needs.
- Are exercise names, session types and equipment consistent across catalog, pools and UI? Review accessibility and suitability across abilities; age alone should not determine capability.
- How will completion history survive plan replacement? Consider stable plan/session identifiers and dated records before implementing history.
- Does the layout stay usable with larger text, zoom, mobile widths and keyboard navigation? Earlier exercise chips were hard to read; richer exercise rows remain an option.
- Are the public README and screenshots accurate? Keep planned technologies clearly marked as planned. Avoid a full file listing that will become stale.

### Architectural questions and tradeoffs

- Why separate plan generation, storage and UI?
- Why move from manual regeneration to profile-driven updates?
- How to handle evolving local schemas and invalid stored data?
- How to design a flexible, accessible component API and migrate consumers?
- When should a team build its own component, customize an existing library, or adopt a hybrid approach?
- How Storybook improves documentation and state coverage, and what it does not replace.
- How to balance deterministic selection, personalization, user control and reproducible testing.
- Why choose TanStack Query for server state rather than using it for every kind of state? How do pagination, caching and mutation invalidation work in the app?
- How to design longitudinal workout data and separate planned from actual performance?
- Where does AI genuinely improve the experience over a rule-based baseline? How are model outputs evaluated and constrained?
- How to securely deliver a hosted, authenticated full-stack product?

Keep decision discussions grounded in actual code and product requirements. Record resolved significant choices in the [decision log](decision-log.md).
