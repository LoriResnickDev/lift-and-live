# Lift & Live | Product Ideas

**Last updated:** December 28, 2026

[Return to Living Design](living-design.md)

This is an exploration backlog, not a committed roadmap. All ideas below remain **Idea / TBD** until Lori selects or prioritizes work. Suggested sequencing after the initial application release: useful structured workouts and instructions; alternatives, equipment and preferences; workout history and progression; richer media and adaptive personalization. See [current priorities](living-design.md#milestones).

## Topics

- [Structured workouts and plan generation](#structured-workouts-and-plan-generation)
- [Exercise presentation and education](#exercise-presentation-and-education)
- [Profile, preferences and exercise alternatives](#profile-preferences-and-exercise-alternatives)
- [Workout logging, history and progression](#workout-logging-history-and-progression)
- [Fitness knowledge and adaptive training](#fitness-knowledge-and-adaptive-training)

## Structured workouts and plan generation

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| P-01 | Model planned exercises with structured sets, reps, duration, hold time or weight instead of IDs alone | Idea | TBD |
| P-06 | Improve generator variety, balanced movement patterns, experience scaling, session duration and recovery | Idea | TBD |
| P-07 | Add controlled randomization, with reproducibility and meaningful variation; avoid unconstrained random plans | Idea | TBD |
| P-23 | Model reusable exercise groups and structured workout blocks: preparation/mobility warm-up, main workout, optional supporting/core work, and stretching cooldown | Idea | TBD |

- Move beyond a flat list of exercise identifiers when the product is ready. Consider reusable named groups with ordered exercises, such as a mobility preparation block or stretching cooldown, alongside the main exercise block. Groups can recur across sessions when appropriate; do not duplicate definitions.
- Support full-body, upper-body, lower-body, core, balance, bodyweight-focused and equipment-based workouts as appropriate. These labels represent different dimensions, not mutually exclusive categories.
- The generator should choose intentional combinations of movement patterns and muscle groups, with relevant preparation/cooldown, recovery spacing, variety, feasible exercise duration, equipment and experience constraints. Avoid unconstrained random selections; ensure the rules can be explained and tested.
- Open questions: how much of the session time belongs to each block; whether groups have a stable ID and reusable prescription; how to represent order, sets/reps/duration and substitutions without breaking existing saved plans. These are not finalized schemas.

## Exercise presentation and education

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| P-02 | Replace small exercise chips with readable rows and eventual exercise details | Idea | TBD |
| P-03 | Add exercise descriptions, instructions, icons and optional licensed/original images | Idea | TBD |
| P-27 | Add richer exercise education, including text instructions, setup, equipment, cues, original/licensed stick figures, images or videos and accessible alternatives (extends the initial guidance in P-03) | Idea | TBD |

Provide clear, accessible descriptions and instructions, setup, equipment, modifications and technique cues first. Explore illustrations such as original stick figures, licensed photographs or videos later. Include appropriate text alternatives/captions and source/rights metadata; do not copy proprietary exercise assets. Content and progression guidance require review. The exact display and media choices remain open.

## Profile, preferences and exercise alternatives

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| P-04 | Add equipment preferences to Profile: bodyweight, dumbbells, bands, chair, treadmill, bike; audit other equipment requirements | Idea | TBD |
| P-05 | Filter exercise selection by available equipment; ensure equipment-free alternatives | Idea | TBD |
| P-08 | Allow exercise substitutions | Idea | TBD |
| P-09 | Explore injury/limitation and body-part filtering; use cautious, reviewed guidance rather than medical claims | Idea | TBD |
| P-10 | Support training goals and optional accessibility preferences | Idea | TBD |
| P-16 | Expand the user profile with optional goals, preferred activities, equipment, schedule, exercise limitations, ability and accessibility preferences | Idea | TBD |
| P-24 | Model exercise families, variants, substitutions and progression relationships as distinct concepts (FK-02/03/04) | Idea | TBD |
| P-25 | Add opt-in user-selected exclusions of individual exercises, groups and movement patterns; distinguish hard exclusions from preferences and permit review/editing | Idea | TBD |
| P-26 | Explore user-entered clinician-provided restrictions first; separately investigate evidence-based condition-aware fitness planning with professional review and privacy safeguards (see P-09 for broader limitation and body-part filtering, and FK-05/06 and B-16 for safeguards) | Idea | TBD |

### Variants, alternatives and progression

- Examples Lori raised: standing wall angel versus seated or lying-down variations; exercises performed with or without weights; alternative body positions; bodyweight to resistance, heavier loads or a different exercise variation when appropriate.
- Model exercise families with explicit relationships between valid alternatives. Distinguish a substitution for preference, equipment or accessibility from a progression in difficulty; a seated exercise is not inherently a temporary or inferior option.
- More advanced progression could vary load, reps, sets, range, assistance, complexity or other relevant parameters, based on logged performance and user feedback. Do not assume each succeeding week must be harder or that every user should progress to weights.
- Keep planned and actual exercises distinct; preserve choices, skipped exercises and historical records. Let the user review or override proposals within appropriate safety boundaries.

### Preferences, constraints and eligibility

- Optional profile inputs: equipment and environment (home/gym/outdoors), preferred activities, goals, available time, preferred exercise positions, ability/accessibility needs, movement limitations and individual exercises or movement types the person chooses not to do.
- Concrete examples from Lori: exclude squats, lunges or other disliked/unavailable movements; support people who prefer seated exercises, cannot easily get to the floor or kneel, or want to avoid particular exercise types. Do not infer a person's capability from age or body size alone.
- Separate hard constraints (must not be included) from soft preferences (rank lower, user choice); make controls understandable, editable and optional. Respect an explicit exclusion in every relevant generation path, including alternatives and reusable groups. If constraints conflict or no appropriate choices remain, explain the limitation rather than silently violating constraints.
- Start with explicit user exclusions and clinician-provided restrictions, before considering inference from health conditions. The product idea includes self-reported high blood pressure, obesity, high/low blood sugar, and potentially other conditions such as arthritis, osteoporosis, cardiovascular conditions, joint replacements and balance limitations. These are research topics, not a list of automatically safe or unsafe exercises or a medical recommendation.
- Condition-specific recommendations require evidence from reputable sources, clinical/qualified professional review, context and uncertainty handling, validation, consent and privacy/security design. A condition label alone is insufficient to determine individual exercise suitability. Avoid diagnoses, clinical prescriptions, blanket prohibitions or automatic progression. If uncertain, defer to appropriate professional guidance and user-provided restrictions. Do not implement sensitive data collection merely to prototype this concept; prefer synthetic profiles, minimize data and avoid transmitting it to external AI services by default.

## Workout logging, history and progression

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| P-11 | Mark individual exercises and sessions complete; persist completions | Idea | TBD |
| P-12 | Track actual sets, reps, weights and time | Idea | TBD |
| P-13 | Develop the progress-tracking domain model and UI under the Dashboard feature, with weekly progress, completion history and accessible charts | Idea | TBD |
| P-14 | Introduce safe, adaptable progression over time based on recorded performance | Idea | TBD |
| P-15 | Support weekly plan history and clear rules for replacing plans when Profile changes | Idea | TBD |
| P-17 | Capture workout feedback: perceived effort, fatigue, skipped exercises, substitutions and optional discomfort/recovery feedback; allow users to edit or omit sensitive details | Idea | TBD |
| P-18 | Separate prescribed workouts from performed workouts; record per-exercise actual sets/reps/load, units, duration and dates, with stable identifiers | Idea | TBD |
| P-19 | Develop a multi-week planner that uses previous plans, recent performance and feedback instead of independently generating each week | Idea | TBD |
| P-20 | Design user-visible progression decisions, including maintaining, advancing, reducing or substituting workouts; permit manual corrections and overrides | Idea | TBD |
| P-21 | Build meaningful longitudinal views of adherence, weights, volume, duration and training trends; distinguish missing data from zero performance | Idea | TBD |
| P-22 | Add a user review flow for changed goals or constraints and explain why the next plan changes | Idea | TBD |

Move toward a longitudinal loop: profile and goals → starting plan → record completion, actual sets/reps/load/time and optional feedback → review progress and constraints → propose maintaining, progressing, reducing or substituting activities → generate/review the next week. Preserve plan and workout history; avoid replacing the user's evidence of progress when a new plan is generated. Longitudinal data, exercise knowledge and reviewed rules are foundations for later adaptive or AI-assisted features, not initial-release blockers.

## Fitness knowledge and adaptive training

The existing catalog and selection pools are a useful starting point, but the long-term goal is richer knowledge, not more arbitrary hardcoding. A structured catalog may remain essential even if AI is introduced.

| ID | Work item | Status | Priority |
| --- | --- | --- | --- |
| FK-01 | Research reputable fitness guidance and age-inclusive training resources; record citations, licenses, scope and review dates | Idea | TBD |
| FK-02 | Enrich exercise knowledge: movement patterns, primary/secondary muscles, equipment, technique cues, difficulty, setup, adaptations and alternative exercises | Idea | TBD |
| FK-03 | Model links between exercises, goals, training constraints and substitution candidates | Idea | TBD |
| FK-04 | Design evidence-informed, reviewable programming and progression rules, including recovery and situations where not to progress | Idea | TBD |
| FK-05 | Separate general fitness knowledge from individual health advice; review limitations, safety boundaries, uncertainty and when professional input is needed | Idea | TBD |
| FK-06 | Define provenance, review process and versioning for exercise knowledge and programming rules; consider qualified fitness professional review before public recommendations | Idea | TBD |
| FK-07 | Evaluate plan quality using representative profiles, equipment constraints, previous workouts and edge cases; test both rules and future AI outputs | Idea | TBD |
| FK-08 | Design orthogonal exercise classification and reusable relationships (see below), with stable IDs, provenance and migrations | Idea | TBD |
| FK-09 | Explore explainable workout-composition rules and eligibility filtering: hard constraints, preferences, session groups, movement balance and recovery; deterministic baseline and test cases before AI | Idea | TBD |

#### Catalog and generator design directions (not final schema)

| Classification dimension | Examples (illustrative, not prescriptions) |
| --- | --- |
| Activity category | Strength, cardio, mobility, recovery, balance |
| Body region | Upper, lower, core, full body |
| Muscle groups | Primary and secondary muscle groups |
| Movement pattern | Push, pull, hinge, squat, rotation |
| Equipment/resistance | Bodyweight, dumbbell, resistance band, chair/support |
| Body position/setup | Standing, seated, supine, prone, supported |
| Difficulty and impact | Multiple levels, define criteria before relying on them |
| Relationships | Exercise family, variation, alternative/substitution, reviewed progression/regression |
| Instruction and provenance | Description, setup, cue, duration/reps where applicable, source, review date, optional licensed media |

Bodyweight is a resistance/equipment dimension; upper/lower/core are body-region dimensions. A given exercise can have several classifications. Evaluate current catalog fields first; keep stable exercise IDs and migration compatibility. Separate catalog facts from prescription, session grouping, user constraints, planning rules and actual workout records.

Possible deterministic planning pipeline: validate profile and constraints → find eligible exercises/groups → rank by preference and goals → compose appropriate session blocks and weekly schedule → check rules, duration, recovery and exclusions → explain choices and offer alternatives. Prefer reviewable, testable rules; an AI system could later retrieve or explain valid options rather than being the sole arbiter. Use synthetic edge cases including no equipment, conflicting exclusions, repeated regeneration and missing history. No concrete medical rules approved.

Open design questions: What is the best representation for movement patterns and variations? Which user attributes truly affect programming? What evidence supports each progression rule? How can users understand and correct recommendations? Do not assume age or a reported condition alone determines capability; the app should not diagnose injuries or prescribe medical treatment.

See the [engineering AI investigation](engineering.md#ai-and-machine-learning) for technical options and evaluation. The product should have a transparent, safe baseline before AI is introduced. See [privacy and deployment](engineering.md#backend-persistence-and-deployment) for data handling and release safeguards.
