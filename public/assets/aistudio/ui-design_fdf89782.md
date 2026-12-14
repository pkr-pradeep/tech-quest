# TechQuest --- UI Design Specification

**Document:** `ui-design.md`\
**Status:** v1 (provisional, validated as a mobile prototype only)\
**Product:** TechQuest (working name)\
**Related:** `design.md` holds principles, tokens and rules. This file holds
screen layouts and the component map.

## 1. How to use this document

-   Tokens, fonts, colour rules and outline rules are defined in
    `design.md` sections 4 and 5. Do not redefine them here.
-   Each screen below states the learner problem it solves, its layout,
    the reusable modules it composes, and its states.
-   Screens compose modules. They never contain logic that belongs in a
    module. Technology-specific content arrives as typed data.
-   The mobile layouts were prototyped on a 390px canvas. Desktop
    layouts in section 8 are proposals and have not been prototyped.

## 2. Visual summary

-   Calm focus. Neutral greige base, white cards, 1.5px outlines, no
    shadows.
-   Primary actions are near-black. Muted blue marks position and
    selection only. Green and red mark status. Sand marks what changed.
-   Character comes from type (Bricolage Grotesque headings, mono labels),
    dot-grid diagram surfaces and short, light microcopy.
-   One primary action per screen.

## 3. Module map

Shared design-system components (`shared/design-system`):

| Component | Purpose |
|---|---|
| Button (primary, secondary, icon) | Primary is near-black. Secondary is outlined. |
| Card | White surface with outline-card |
| Banner (neutral, success, error) | Status message with icon and label |
| SegmentedControl | Mode, scenario and data-source switches |
| StageProgress | Segmented bar. Done = blue, current = dark, upcoming = grey |
| CodeBlock | Dark mono block with line numbers and optional highlighted line |
| BottomNav | Five destinations. Active item has blue top marker and dark label |
| StatusIcon | Check, cross, lock and number nodes |

Feature modules (`features/`), all technology-neutral:

| Module | Used by | Data it receives |
|---|---|---|
| continue-card | Home | session summary, stage progress, hook line, visual slot |
| path-list | Home | ordered sessions with status, level, minutes |
| prediction-stage | Session | prompt, code, options, correct option, explanation |
| answer-feedback | Session result | selected option, correct option, explanation, replay link |
| step-simulator | Playground | scenario config: nodes, edges, steps, captions, assumptions |
| diagram-stage | Playground, Home | typed nodes and edges, text alternative |
| stat-strip | Progress | label and value pairs |
| bar-chart | Progress | labelled values and a text summary |
| skill-bars | Progress | skills with percentage from assessed mastery |

## 4. Navigation

Bottom navigation on mobile with five destinations: Home, Explore, Lab,
Challenges, Progress. The active item uses the dark label colour and a
3px blue marker at the top edge. Inactive items use text-secondary.
Touch targets are at least 44px. The nav sits above content without
covering controls.

## 5. Screens

### S1. Home

**Learner problem:** "What should I do next?"

Layout, top to bottom:

1.  Top bar: logo mark (blue square, mono "TQ"), wordmark, and a 44px mode
    switcher (Explorer, Builder, Architect).
2.  Continue card (the only primary action on screen): mono kicker with
    stage position, H1 session title, one-line problem hook, a dot-grid
    strip showing the key visual, a thin progress bar with time left, and
    a full-width near-black "Continue" button.
3.  Path card: heading and "n of N done", then a bordered list. Each row
    shows a status node (done = green with check, current = blue ring,
    upcoming = grey number, locked = muted with reason), title, meta line
    (level, minutes, status) and a chevron.

States: no progress yet (Continue card becomes "Start" with the first
session), path complete (card suggests a challenge), loading, error
reading local storage (red banner with retry).

### S2. Session: predict stage

**Learner problem:** "Commit to a hypothesis before seeing the answer."

1.  Close button and StageProgress.
2.  Mono kicker "PREDICT · 3 OF 7".
3.  H1 with variable names as mono chips on position-tint.
4.  CodeBlock with the key line highlighted.
5.  Question heading and single-select options (56px rows, radio,
    selected = 2px blue outline and tint).
6.  Footer: near-black "Check my guess" and a reassurance line.

States: nothing selected (button disabled with a reason), selected,
submitting, error.

### S2b. Session: answer feedback

**Learner problem:** "Why was I right or wrong?"

1.  Banner at top. Wrong = error banner "Not quite." plus the actual
    result. Right = success banner "Right." plus the reason.
2.  Option rows in result state: the learner's wrong pick in red with a
    cross and "Your guess", the correct option in green with a check and
    "Correct", others neutral.
3.  "Why" card with a short explanation. Name the misconception, not just
    the answer.
4.  Secondary button "Replay it in the Lab". Primary button "Continue".

Never use bare praise. The banner must carry specific information.

### S3. Playground: simulator

**Learner problem:** "What happens if I change something?"

1.  Header: mono kicker (technology and area), H1 scenario name, Save.
2.  SegmentedControl for scenarios.
3.  Diagram card on a dot grid. Chips for variables, blue arrows, an
    object card with a blue outline and tinted header. The field that just
    changed is highlighted in sand. Green "reachable" label.
4.  Controls: reset, previous, play (near-black, largest), next, and
    "step / total". StageProgress shows the step.
5.  Caption card on surface-muted: mono step label and one sentence.
6.  Footer note stating where the analogy stops and what the simulation
    omits.

Rules: deterministic steps, reset returns to the known initial state,
keyboard arrows step, an aria-live region announces each step, and
reduced motion jumps with no animation.

### S4. Progress

**Learner problem:** "Am I actually getting better?"

1.  Header: mono kicker "SAVED ON THIS DEVICE" and H1.
2.  SegmentedControl: Your device, Sample data. Sample data is always
    labelled.
3.  Stat strip: three numbers separated by dividers.
4.  Week chart: seven bars in charcoal, the busiest day in blue, zero
    days as a thin grey line, a count above each bar and a text summary.
5.  Skills card: label, mono percentage and a thin bar. Percentages come
    from assessed mastery, not time spent. A bar may turn green when a
    skill reaches mastery.

States: empty ("Run your first lab to see progress here") and storage
unavailable (error banner).

## 6. Microcopy

-   Short sentences and concrete verbs.
-   Humour is light and never replaces the explanation. Example:
    "No penalty. Guessing first helps it stick."
-   Hooks pose a problem: "Two keys land in one bucket. Which one do you
    get back?"
-   Feedback explains why. Avoid "Amazing!" and "Correct!" on their own.
-   Always say progress is saved on this device.

## 7. Accessibility specifics

-   All controls are real buttons, links or inputs with visible focus.
-   Option groups use radio semantics or aria-pressed.
-   Banners for results use `role="alert"`.
-   Diagrams have a text alternative and the simulator announces steps.
-   Status is never colour only. Pair colour with icon and label.
-   Minimum text size 12px. Touch targets at least 44px.
-   Respect `prefers-reduced-motion`.

## 8. Desktop adaptations (not yet prototyped)

-   Width 1024px and above: replace the bottom nav with a left rail.
-   Home: Continue card on the left, path list on the right.
-   Session: code on the left, question and options on the right.
-   Playground: diagram and code side by side, controls and caption
    below.
-   Progress: stats on top, chart and skills in two columns.
-   Keep the same sequence and hierarchy as mobile. Do not stretch cards.

## 9. Not yet designed

Explore, Challenges, the Session stages after Predict (Explore,
Experiment, Explain, Apply, Check), onboarding, empty catalogue states
and any dark theme.

## 10. Prototype reference

The canvas "TechQuest focus redesign" contains Home, Predict, Playground,
Progress and the wrong-guess result at 390px. Treat the canvas as a
reference, and these documents as the source of truth.
