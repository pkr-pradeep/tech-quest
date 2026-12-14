# TechQuest --- Master Build Prompt

Paste this into your coding assistant. Attach `context.md`, `requirement.md`,
`design.md` and `ui-design.md` first.

```text
You are building the first release of TechQuest, an interactive technology
learning platform (responsive web, Java first).

Read these four files completely before writing code. They are the source of
truth, in this order of authority for conflicts: context.md, requirement.md,
design.md, ui-design.md.

If a request conflicts with them, do not silently change a locked decision.
Explain the trade-off and propose an update to the relevant file.

Stack: React, TypeScript (strict), Vite, Tailwind driven by design tokens,
SVG for diagrams, IndexedDB for local progress. No backend, no login, no
code execution, no AI tutor.

Build in these phases. Finish and verify each before the next.

Phase 1: Foundation
- Project setup, strict TypeScript, lint, test runner.
- Design tokens from design.md section 5.1 as CSS variables and Tailwind
  theme. Fonts from design.md section 4. No hardcoded colours or spacing in
  components.
- Shared design-system components listed in ui-design.md section 3.
- App shell with the five-destination navigation.
- A storage interface backed by IndexedDB with a versioned schema, so sync can
  be added later.

Phase 2: Reusable feature modules (build and test each in isolation)
- Each module lives in src/features/<name>/ with components, model, content,
  tests and an index.ts exporting a small documented public API.
- Modules must not mention Java, HashMap, a lesson title or a route.
  Technology content arrives only as typed, schema-validated data.
- Build: continue-card, path-list, prediction-stage, answer-feedback,
  step-simulator, diagram-stage, stat-strip, bar-chart, skill-bars.
- step-simulator must be deterministic: the same initial state and actions
  give the same result, and reset returns to the initial state.
- For every module document inputs, outputs, events, loading, empty and error
  states, plus keyboard and screen-reader behaviour.

Phase 3: Screens by composition
- Home, Session (predict and feedback), Playground, Progress, exactly as
  specified in ui-design.md. Screens only compose modules.
- Provide the two demo content packs: the Java aliasing scenario and a
  HashMap collision visual. Validate content with a schema and fail visibly.
- Persist stage completion, attempts and bookmarks locally. Progress must
  survive a reload and must say it is saved on this device.

Phase 4: Quality
- Unit tests for state transitions and scoring. Component tests for keyboard
  use and announcements.
- Check at 390px and at 1280px. No horizontal scroll, no nested scrolling,
  touch targets at least 44px.
- Contrast at least 4.5:1, visible focus, reduced-motion support, status shown
  with icon and label as well as colour.
- Run the Definition of Done in design.md section 12 against every module.

Visual rules that must not drift:
- Neutral base, near-black primary actions, muted blue only for position and
  selection, green and red only for status, sand only for what just changed.
- 1.5px outlines on every card, banner and control. No shadows.
- Less text, more impact. One primary action per screen.

Rules for how you work:
- Before creating a feature, check whether an existing one can be extended by
  configuration. Do not create near-duplicates.
- Do not invent decisions listed as open in context.md or requirement.md.
- Keep simulations honest: record assumptions and show where each analogy
  stops. Never fabricate outputs.
- When a lasting rule or decision changes, update the relevant markdown file.
- After each phase, summarise what was built, what was verified and what is
  still open. Keep summaries short.
```
