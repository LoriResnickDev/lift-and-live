# Lift & Live | Decision Log

**Last updated:** December 28, 2026

[Return to Living Design](living-design.md)

Historical decisions and reported verification. Entries describe what was known at the time; they are not current implementation specifications. Recheck actual code, tests and configuration. See [engineering](engineering.md) for open technical work and [product ideas](product-ideas.md) for exploratory features.

## Foundational product and architecture decisions

| Decision | Rationale |
| --- | --- |
| Adults 40+, home-first | Support accessible and sustainable activity without requiring a gym. |
| One categorized exercise catalog | Central lookup by stable ID; categories and equipment metadata support future selection. |
| Separate gentle walk from brisk walk | Distinct recovery and cardio activities. |
| Include strength, core, cardio, mobility and recovery | Core currently categorized as strength; include activities such as chair cardio, dance cardio, gentle yoga and meditation. |
| Profile instead of Onboarding | Settings are editable throughout use, not just a one-time workflow. |
| Auto-generate on profile save | Simplify the user flow; Saved confirmation and See your plan button rather than forced navigation. |
| Remove manual regeneration controls and stale-plan banner | Plan page should focus on the workout. Retain persistence and review obsolete fingerprint code. |
| Responsive CSS Grid | One, two or three columns based on available width; no JavaScript resize hook needed. |
| Original/supplied logo and legitimate assets | Use artwork with permission; avoid copying proprietary images or branding. |
| Small development steps | Understand the code and rationale, verify changes, then commit. |

## Completed design system work

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| DS-01 | Audit current styles, components, inconsistencies and accessibility | Done | TBD |
| DS-02 | Define reusable color, spacing, typography, radius, border and focus tokens; distinguish primitive from semantic tokens | Done | TBD |
| DS-03 | Build a typed Button component with primary/secondary variants, size, disabled and focus states | Done | TBD |
| DS-04 | Integrate Storybook into the existing Vite/React/TS app | Done | TBD |
| DS-05 | Write Button stories covering variants, states, interactions and usage guidance | Done | TBD |
| DS-13 | Publish an interactive, public Storybook design-system portfolio on Cloudflare; link from repository and public portfolio | Done | High |

## Historical design-system decisions (December 21)

| Topic | Decision / current state |
| --- | --- |
| Repository and boundaries | Keep the design system within Lift & Live under src/design-system/. Shared application-independent UI lives under components/; domain-specific UI stays in features/. Do not introduce a foundations/ folder until there is a need. |
| Tokens | Primitive and semantic CSS files centralized under tokens/, with tokens/index.css as shared import entry point for app and future Storybook. Component-specific tokens colocated with the components. Same primitive value can serve independently configurable semantic roles. Navigation and action colors are intentionally separate. |
| Spacing units | Lori chose rem for scalable spacing; use a 4px-equivalent base at the default 16px root, respect browser font-size preferences (no fixed 16px root). Zero may be unitless. |
| Primitive spacing scale | Agreed proposed values: --space-0: 0; --space-1: 0.25rem; --space-2: 0.5rem; --space-3: 0.75rem; --space-4: 1rem; --space-5: 1.25rem; --space-6: 1.5rem; --space-8: 2rem; --space-10: 2.5rem; --space-12: 3rem; --space-16: 4rem. Not implemented yet. |
| Semantic spacing | Lori chose purpose-based spacing. Proposed mappings: --space-page-padding -> space-8; --space-section-gap -> space-6; --space-content-gap -> space-4; --space-inline-gap -> space-2; --space-stack-gap -> space-3. Confirm names/values in implementation plan; do not change existing layout during token introduction. |
| Token reference rule | Semantic references preferred where they express a real shared purpose. Proposed exception: component tokens may reference primitives directly when semantic indirection would couple unrelated roles. Confirm as needed during component design. |
| Control sizing | Lori prefers allowing different kinds of controls to differ in height. Consistency within a button size/variant family is recommended; aligned controls in a row may benefit from a common minimum height. Shared control size tokens are deferred until components are built; favor minimum height over fixed height to allow content growth. |
| Button API | Typed primary/secondary and small/medium/large variants; children for label/content; native button props via React 19 ComponentProps<"button"> including ref; safe default type="button"; merge custom className with internal classes. Parent owns async state; isLoading/disabled prevent interaction, with accessible busy state. Exact loading presentation to decide. |
| Button icons | Optional startIcon/endIcon typed as ReactElement; each slot holds one element, decorative icons hidden from assistive technology. Whether both slots may be used together is not finalized. |
| IconButton | Dedicated component, icon required, accessible aria-label required as a string; omit children and dangerouslySetInnerHTML from inherited native props. Shared BaseButtonProps and common CSS/logic rather than duplicate styles or force one public component to render the other. |
| Accessibility | Native semantics, visible focus indicators (focus-visible), meaningful accessible names, contrast across applicable states. Known deferred visual/accessibility findings are tracked in engineering.md. |
| Storybook / tests | Colocate stories and tests with components. Install Storybook before building shared components so it can be used as a development environment. Document tokens and component states; test behavior and accessibility. |
| AI workflow | AGENTS.md updated by Lori and committed/pushed. Codex reads relevant code, proposes implementation plan, waits for explicit approval, implements only approved scope, runs checks and summarizes. Lori reviews diffs and app before committing; ChatGPT helps design and review. |

**Historical status on December 21:** Color infrastructure was implemented; subsequent foundational tokens and component APIs have since been implemented. See the December 27 release record below; proposals above are historical rather than authoritative current values.

**Historical implementation sequence (December 21, 2026):** initial color tokens (implemented and reviewed; commit/push unconfirmed); expand foundational tokens; install Storybook using tooling appropriate to verified project versions; document tokens in Storybook; build Button; address accessible button states; build IconButton; add component tests; migrate existing application buttons. Work in small reviewable slices; Lori approves plans before implementation.

## Completed milestones and verification

**Documentation decision:** Maintain two READMEs, not a third deployment guide. The root README is application-focused, with current capabilities, local development/preview, live Storybook and design system documentation links; application deployment instructions remain planned. The design system README covers its architecture, tokens, components, accessibility, local preview and Cloudflare deployment. Detailed component APIs belong in Storybook. Preserve the current application screenshots until design system integration, then refresh them. The planning documents complement the two READMEs; do not duplicate deployment guides.

- Profile and initial weekly plan generation implemented.
- Local profile/plan storage and service layer introduced.
- Session cards extracted and styled with responsive CSS.
- Home-oriented exercise catalog introduced; exercise IDs assigned and displayed.
- Older saved plans handled with an initial migration.
- Purple-themed navigation, custom logo, reusable header/summary and button styles introduced.
- Profile save flow simplified (`a3fbba9`). The rename to Profile included a legacy localStorage key migration (`b3067f0`).
- Root and design system READMEs completed, with current capabilities, architecture, local verification and Storybook deployment instructions; future ideas distinguished from committed work.
- Storybook integration and dependency audit remediation were recorded together in `3cc1555`.
- Initial design system and public Storybook release completed, including custom domain, declarative deployment and keyboard guidance (December 27); public documentation and portfolio closeout completed December 28 (M1).

### Storybook initial release (DS-13)

Storybook deployed December 27, 2026; documentation and public portfolio updates completed December 28.

- [x] Foundational token styles and visual token stories.
- [x] Button variants, sizes, loading state, decorative start/end icons, IconButton, Badge, Chip and Card; component stories and API documentation, responsive Introduction.
- [x] Review stories, docs, UI consistency, responsive behavior and accessibility; manual keyboard and automated Accessibility panel checks as reported. Automated interaction coverage and screen reader announcements remain unverified.
- [x] Build with npm run build-storybook and deploy storybook-static through Cloudflare Workers Static Assets as a separate deployment from the app.
- [x] Verify deployed index, story routes/refresh, assets, controls, documentation, keyboard behavior; confirm custom domain, HTTPS and provider URL. Safari settings guidance added, rebuilt and redeployed; Lori confirmed final checks.
- [x] Add two READMEs and link the live Storybook from the professional portfolio.
- [ ] Configure automated build/deploy, quality gates/rollback as follow-up; CLI currently used manually.

Same repository, separate outputs: dist/ for Vite app and storybook-static/ for Storybook. Persistent public URL: https://liftandlive-storybook.loriresnick.dev. Custom domain connected through Cloudflare and recorded as a route in version-controlled Wrangler configuration. Application not yet deployed.

**Historical deployment commands (verified by Lori; use the design system README for current commands):**
- npm run build-storybook
- npx wrangler dev --config wrangler.storybook.jsonc (local production preview)
- npx wrangler deploy --config wrangler.storybook.jsonc --dry-run (validation, no publish)
- npx wrangler deploy --config wrangler.storybook.jsonc (publish)
- Wrangler OAuth login and authorized account access required for deployment; do not record credentials. .wrangler/ ignored, generated Storybook output not committed.

Configuration uses static asset directory ./storybook-static, html_handling: none (no HTML canonicalization redirect stripping iframe selector), not_found_handling: single-page-application, workers_dev: true, preview_urls: true, custom_domain route liftandlive-storybook.loriresnick.dev. Version-controlled deployment confirmed after dry-run and redeploy. Wrangler 4.177.0 used; newer cf CLI informational warning not a blocker; no migration chosen.

Known Vite warning: preview runtime ~2,260 kB minified (~693 kB gzip), dynamically loaded axe engine ~678 kB minified (~194 kB gzip). Codex investigation found Storybook infrastructure rather than oversized custom components; Lucide tree-shaking working. Keep warnings visible and automatic accessibility scan enabled; measure actual deployed transfers/cache/performance before changing chunking or scan settings. Local serve caused No Preview because its clean-URL redirect dropped iframe query; Python HTTP server and Wrangler preview worked.

Official references:
- [Publishing Storybook](https://storybook.js.org/docs/sharing/publish-storybook)
- [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)
- [Static site deployment guide](https://developers.cloudflare.com/workers/static-assets/get-started/)
- [Static assets billing and limitations](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)

## Dated decisions

**December 18, 2026:** Project work resumed with goals to improve the product and showcase the implementation. Design systems and Storybook were identified as areas of interest. Lori retained control of priorities and decisions; no new implementation had been selected at that point.

**December 18, 2026 — expanded product direction:** Lori wants Lift & Live to become a real, hosted, adaptive fitness application with meaningful exercise knowledge, multi-week progression, workout/weight history, richer user information, user accounts and a backend. TanStack Query was identified for potential frontend server-state management, alongside possible future AI/ML features. Added detailed product, fitness knowledge, backend and AI backlog items. Technologies, implementation order and priorities remain open for Lori to decide.

**December 18, 2026 — workflow clarification:** The initial proposed workflow separated brainstorming and review in ChatGPT from approved implementation in Codex, with manual code inspection and editing in VS Code. Lori retained control of decisions and commits. See the December 28 workflow decision for the subsequent consolidation.

**December 19, 2026 — Cloudflare exploration:** Evaluated Cloudflare for free-tier capabilities, frontend and backend deployment, and domains. Documented a dated pricing snapshot, possible architecture and tradeoffs. At that point, no vendor, domain purchase, deployment or billing decision had been made; see the later deployment decision.

**December 21, 2026 — initial design-system implementation:** Lori approved a design system within the existing repository, with centralized primitive and semantic tokens and component-specific tokens colocated with their components. Navigation has its own semantic tokens, independent of action colors. Codex implemented the approved color-token migration in five CSS files and reported passing lint, build and git diff --check. Lori reviewed each of the five files with ChatGPT and visually verified the app; everything else looked good and no browser console errors were reported. Hover-state design improvements were noted separately (DA-01–DA-03). The migration is recorded in local commit `f394a91`. Other token categories, Storybook and shared components were still future work at this point.

**December 24, 2026 — MUI exploration:** Library-based and hybrid design systems were identified as options for future evaluation; the current custom design system remains in place. No MUI adoption decision.

**December 24 — Button loading and Storybook:** The loading feature and interactive activation story were implemented and reviewed. Lori compacted spinner spacing and verified width/label stability, mouse and keyboard activation prevention, focus retention, motion preference behavior and zero automated accessibility violations in the new stories. Lint and both builds passed as reported. Form submission/reset prevention and actual screen reader announcements remain unverified; automated interaction tests are future work. Local commits `01d872a` and `c8542eb` record the loading feature and activation story.

**December 24 — public Storybook milestone:** Lori elevated Storybook deployment to a high-priority near-term portfolio milestone (DS-13). Suggested publication after a small additional component set, with earlier publication possible at Lori's discretion. No deployment or paid-service decision yet.

**December 25–27 — design system release:** Added decorative Button icons, IconButton, Badge, Chip and Card, foundational token stories, responsive Overview and design principles. Shared typography decorator scopes rendered examples, not surrounding Storybook UI; Introduction opts out because it supplies its own style. Read-only Button/IconButton prop docs preserve icon metadata without icon Controls; Card children editor disabled and explicit self-contained code snippets added for WithActions, WithBadgesAndChips, and CardGroup. Sidebar sorts Introduction, Foundations, Components, then future categories, alphabetical within groups. Overview retains Accessibility panel; unused Controls/Actions/Interactions/Code panels disabled. Manual checks and lint/build/Storybook build/diff checks passed as reported; no blanket accessibility compliance claim. Foundation kind controls are a future cleanup; spinner appearance rechecked and accepted, no refinement needed.

**December 27 — production deployment and Safari:** Storybook configured via version-controlled Wrangler static-assets JSONC, custom domain and provider URL; ignored local .wrangler state. Dry-run and live redeployment successful. Lori verified root, direct routes/refresh, story navigation, and accessibility. Safari tabs skipped buttons under default setting; enabling Safari Settings > Advanced > Press Tab to highlight each item on a webpage resolved this. Space shows pressed styling; Return and Space both activated enabled Button in Loading Activation (count increased). Documented keyboard navigation and linked Apple guidance; rebuilt, redeployed, confirmed checks. No custom keyboard handlers added.

**December 27 — new product ideas and release sequencing:** Lori wants the application to become more useful through reusable mobility warm-up/stretching cooldown groups, exercise families and alternatives (standing/seated/lying, equipment or bodyweight), progression and multi-week plans, exercise descriptions/illustrations/videos, explicit exercise/movement exclusions, preference-aware workout composition, upper/lower/core/bodyweight dimensions, and eventually condition-aware planning. Captured details in P-23–P-27, FK-08/09 and related existing items, with health/privacy review safeguards. Lori agreed to finish the public Storybook closeout and then integrate the design system and polish the existing app for deployment rather than waiting for all future functionality. Ideas are welcome continuously; maintain this document as a consolidated design backlog, not a fixed implementation promise.

**December 27–28 — documentation, portfolio and terminology:** Both READMEs completed and reviewed. The app already uses semantic color tokens, while reusable component adoption remains ahead. The public Storybook and repository are represented in the professional portfolio, with the live link verified. M1 is complete. Use “adults 40+” consistently rather than “older adults.” Queue DS-17: change the Overview sentence to “Developed alongside Lift & Live, a fitness planning application for adults 40+, the design system is intentionally domain-independent to support reuse across applications.” No code change or redeployment for DS-17 yet.

**December 28 — consolidated workflow and public planning document:** Selected Codex as the primary product planning, design discussion, documentation and engineering partner, preserving explicit approval, incremental delivery, verification and Lori's product ownership. Prepare the public planning documents for repository inclusion, with the repository copy becoming authoritative after transfer. Preserve substantive exploratory ideas, tracker identifiers, technical decisions and safety considerations. Review the existing `AGENTS.md` and propose a scoped update to the standing instructions before implementing features. No repository changes or publication occurred as part of preparing this document.

**December 28 — planning document organization:** Separate the living design overview, product exploration, engineering tracker and decision history into focused documents. Keep personal development records outside the public repository. Add explicit integration-test coverage (E-12) and IconButton adoption (DS-18), and distinguish implementation from exploratory work. The application source and deployed sites were not changed by this reorganization.

**Handoff repository review:** The four planning documents are in the working tree and the collaboration guidance in `AGENTS.md` was updated with approval. See [Engineering](engineering.md#current-technical-state) for the verified implementation details. M2 remains selected and has not started. This review did not repeat the historical runtime, accessibility, deployment, or dependency audit checks.

**December 30 — M2 design system integration closeout:** Profile adopted shared
Save and Reset Buttons, Plan session cards adopted Card, Badge and Chip, and
header navigation kept its route links. The app now shares contextual link,
keyboard focus and page heading styles. Legacy button CSS was removed.
No app action warranted IconButton. Form controls and navigation layout remain
local. The owner completed the desktop verification checklist except for the
**Saved** screen-reader announcement, reviewed mobile layouts and
interactions, and confirmed the populated Plan grid at 320px. Lint, app build,
Storybook build and diff checks passed for the applicable changes. The save
announcement remains unverified, and the latest Storybook build still needs a
browser review. The new stories and “adults 40+” wording are implemented.
Public Storybook redeployment remains pending as a separate step.

**December 30 — M3 release preparation closeout:** Profile remains the entry
point and introduces the weekly home workout planner. Launch navigation has
two destinations, Profile and Plan. The Dashboard placeholder was removed,
and progress tracking remains in Product Ideas (P-13). The root URL redirects
to Profile, and unknown routes show a recovery page. A shared footer links to
Exercise safety and Privacy on one page and includes the 2026 copyright
notice. The owner reported completing the local browser check. Lint, production
build and diff checks passed for the app changes. The **Saved** screen-reader
announcement remains unverified. M4 covers the first public app deployment
and verification of Cloudflare analytics and logging settings. The owner
chose to review and redeploy Storybook first, then refresh the app README's
Profile and Plan screenshots before deploying the app. Record the results of
each deployment after live verification. Starter tests can proceed separately.

**December 30 — Storybook v0.2.0 release:** Lori deployed the Storybook build
from commit `cc6b02a` and verified the new stories on the public site. The
release includes the Contextual Link and Keyboard Focus stories, the Semantic
Typography heading comparison, SessionCard and PlanHeader stories, and the
“adults 40+” wording in the Introduction. The public story index and
Introduction bundle matched the local build. The annotated tag
[`storybook-v0.2.0`](https://github.com/LoriResnickDev/lift-and-live/tree/storybook-v0.2.0)
was pushed to `origin` and verified against the deployed source commit.

**December 30 — Lift & Live app v1.0.0 release:** Lori deployed commit
`516de20` to [liftandlive.loriresnick.dev](https://liftandlive.loriresnick.dev)
using the separate Cloudflare Workers Static Assets configuration in
`wrangler.app.jsonc`. The release includes Profile and Plan, a shared
Safety & Privacy footer, and a custom page-not-found screen. Lint, the
production build and the Wrangler dry run passed. Lori verified the root
redirect, saved-plan persistence after refresh, the Safety & Privacy footer
links, and the custom page-not-found screen on the live site. The annotated
[`app-v1.0.0`](https://github.com/LoriResnickDev/lift-and-live/tree/app-v1.0.0)
tag was pushed and verified against commit `516de20`. The remaining live
checks and portfolio link update are tracked in the
[release checklist](living-design.md#release-checklist). The **Saved**
screen-reader announcement remains unverified.

## Session entry format

- Date and selected item(s)
- Goal / acceptance criteria
- Changes and verification (including limitations)
- Decisions / tradeoffs
- Remaining questions
- Commit/reference if available
- Next task (owner's choice)

Update current tracker states in their own documents rather than keeping duplicate running checklists here.
