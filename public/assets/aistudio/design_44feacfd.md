# TechQuest --- Design System & Experience Principles

**Document:** `design.md`\
**Status:** Baseline v1.1 (visual direction decided, provisional)\
**Product:** TechQuest (working name)\
**Platform:** Responsive web application --- mobile and desktop

## 1. Design vision

TechQuest is an interactive technology laboratory, not a conventional
tutorial website.

The interface should make complex engineering concepts feel
approachable, visual and enjoyable without making the product look
childish or unserious.

**Design mantra:** Less text. More impact. Learn by exploring.

Every screen should help the learner answer at least one of these
questions:

-   What is happening?
-   Why is it happening?
-   What happens if I change something?
-   How would I use this in a real system?

## 2. Non-negotiable design principles

1.  **Reusable by default:** Every new feature must be designed as an
    isolated, reusable module before it is integrated into a screen.
2.  **Visual-first:** Prefer diagrams, motion, examples and interaction
    over long paragraphs.
3.  **Problem-first:** Introduce a real situation before formal
    terminology or definitions.
4.  **Playful but professional:** Use lively typography, friendly
    microcopy and subtle delight while retaining technical credibility.
5.  **Low cognitive load:** One primary learning objective and one
    obvious next action per screen.
6.  **Responsive by design:** Mobile and desktop are first-class
    experiences, not desktop with a smaller viewport.
7.  **Accessible and legible:** Playfulness must never compromise
    reading comfort, contrast, keyboard use or motion preferences.
8.  **Consistent interaction:** Similar controls and learning patterns
    must behave consistently across technologies.
9.  **Progressive disclosure:** Reveal advanced detail when the learner
    asks for it or reaches the relevant stage.
10. **No decorative complexity:** Every animation, card, label and
    illustration must support understanding or orientation.

## 3. Visual personality

### Desired character

-   Curious, clever, energetic and welcoming.
-   Professional enough for experienced engineers.
-   Friendly enough for a first-time learner.
-   Modern and focused, with moments of humour.
-   More like a well-designed engineering lab than a school textbook or
    a children's game.

### Avoid

-   Childish cartoon styling.
-   Excessive gradients, glow effects or glassmorphism.
-   Dense dashboards and walls of text.
-   Overuse of badges, confetti, streaks and gamification.
-   Tiny labels inside diagrams.
-   Comic-book fonts for body text.
-   Animations that slow down learning or distract from the concept.
-   Many saturated colours on one screen. They distract from studying.
-   A single saturated blue used everywhere. It reads as a government site.
-   Heavy offset shadows and sticker-style cards.

## 4. Typography

Typography should feel distinctive and slightly playful while remaining
highly readable.

### Typography rules

-   Use a friendly display face for large headings and short expressive
    labels.
-   Use a clean, highly legible sans-serif for paragraphs, controls and
    technical explanations.
-   Use a monospaced font for code, terminal output, identifiers and
    technical values.
-   Do not use a novelty or comic font for long-form content.
-   Keep body copy concise, with comfortable line height.
-   Use a restrained type scale and consistent weights.
-   Test fonts on low-resolution mobile screens and at small sizes
    before adoption.

### Decided font direction (provisional)

-   Display: Bricolage Grotesque, weight 700, for headings and short
    expressive labels.
-   Body/UI: Plus Jakarta Sans, weights 400 to 700.
-   Code, labels and values: JetBrains Mono.
-   Minimum text size is 12px. Check licensing, language coverage and
    rendering on low-resolution mobile screens before launch.

## 5. Colour and visual system

Use a calm, high-contrast neutral foundation. Colour is rare and carries
meaning. It is never decoration. See sections 5.1 to 5.3.

-   Neutral surfaces carry most of the interface.
-   Primary actions are near-black. One muted blue marks position and selection only.
-   Green and red are the standard status colours. One sand tint marks what just changed.
-   Status colours must retain their conventional meaning.
-   Do not rely on colour alone to communicate state.
-   Launch is light theme only. Add a dark theme only when it can be
    maintained consistently.

Define design tokens for:

-   Background and surface levels.
-   Text primary, secondary and muted.
-   Borders and dividers.
-   Brand and accent colours.
-   Success, warning, error and information states.
-   Spacing, radii, elevation and focus rings.
-   Typography sizes, weights and line heights.
-   Motion duration and easing.

Do not hardcode one-off colours or spacing values inside reusable
components when a design token is appropriate.

### 5.1 Decided palette (provisional)

| Token | Value | Use |
|---|---|---|
| bg | #F4F4F1 | Page background |
| surface | #FFFFFF | Cards and panels |
| surface-muted | #ECECE8 | Inline code chips, caption cards |
| outline-card | #B9B9B1 | 1.5px outline on read-only cards and banners |
| outline-control | #8E9096 | 1.5px outline on tappable controls |
| divider | #E1E1DB | 1px lines inside lists and tables |
| text-primary | #12151C | Body and headings; also primary action fill |
| text-secondary | #5C6068 | Supporting text |
| text-muted | #6E727A | Meta text, white surfaces only |
| code-surface | #12151C | Code blocks |
| position | #5878B8 | Current step, selected answer, diagram arrows, active nav marker |
| position-tint | #E6ECF7 | Selected option, variable chips, diagram headers |
| success | #1E7B4B | Done, correct, reachable |
| success-tint / text | #E3F2E9 / #176238 | Success banners and rows |
| error | #C62F2F | Wrong, failed, unexpected |
| error-tint / text | #FBE7E5 / #A12525 | Error banners and rows |
| change | #F0E3C4 | Highlights the value that just changed |

Do not use text-muted on the page background. It only passes contrast on white.

### 5.2 Colour rules

-   Neutrals carry about 90% of every screen.
-   Primary buttons are near-black with white text. They are not blue.
-   Blue means "where you are" or "what you selected". It is never a
    button fill and never used for headings.
-   Green means done, correct or healthy. Red means wrong, failed or
    unexpected. Use them only for status.
-   Every status colour is paired with an icon and a text label.
-   Do not add new hues. A new colour needs a decision recorded in
    `context.md`.

### 5.3 Outlines and surfaces

-   Every card, banner, strip and segmented control has a 1.5px outline.
-   Use outline-control on anything tappable and outline-card on
    read-only surfaces.
-   Do not use drop shadows. Elevation comes from outlines and spacing.
-   Lists inside a card use 1px dividers, not nested outlined boxes.
-   Diagram areas use a faint dot grid (1px dots, 14px spacing).
-   Radii: 12 for controls, 14 for rows, 18 to 22 for cards.

Screen-level specifications live in `ui-design.md`.

## 6. Layout and responsive behaviour

### Mobile

-   One primary task or learning activity at a time.
-   Compact navigation and clear touch targets.
-   Diagrams should fit the viewport or provide a focused pan/zoom mode.
-   Avoid nested scrolling.
-   Keep essential actions reachable without covering content.
-   Use progressive disclosure for supporting explanations.

### Desktop

-   Use available width for side-by-side learning, diagram and code
    views when it improves comprehension.
-   Allow larger diagrams and inspection panels.
-   Keep the primary learning objective visually dominant.
-   Do not simply stretch mobile cards across the screen.

### Shared rules

-   Preserve the same learning sequence across form factors.
-   Adapt layout, not meaning or content hierarchy.
-   Avoid fixed heights for content-heavy panels.
-   Ensure keyboard and touch interactions both work.

## 7. Reusable feature architecture --- mandatory

Every new feature must be isolated so it can be reused in other
technologies, learning paths and future products.

### Feature isolation rules

1.  A feature owns its own UI, state, behaviour and validation.
2.  A feature must not depend on a specific lesson title, technology
    name or screen route.
3.  Technology-specific content must be supplied through configuration
    or typed data.
4.  Keep feature logic separate from presentation wherever practical.
5.  Expose a small, documented public interface.
6.  Define inputs, outputs, events, loading states, empty states and
    error states.
7.  Avoid hidden dependencies on global state.
8.  Do not duplicate a feature because another technology needs the same
    interaction.
9.  A feature must be independently testable and demonstrable.
10. Integration into a page should be composition, not a rewrite of the
    feature.

### Example

A reusable `StepSimulator` should not be called `JavaHashMapSimulator`
at the framework level. The HashMap lesson supplies the scenario,
initial state, actions, transition rules and explanation content.

The same simulator shell could then support:

-   HashMap bucket placement.
-   Kafka message flow.
-   Git branch operations.
-   Thread scheduling.
-   Maven dependency resolution.

### Suggested feature contract

A feature specification should document:

-   Purpose and learner outcome.
-   Public component/API contract.
-   Configuration or content schema.
-   State ownership and state transitions.
-   Events emitted to the host.
-   Accessibility behaviour.
-   Responsive behaviour.
-   Error and empty states.
-   Test cases.
-   Dependencies and explicit non-dependencies.

### Suggested folder shape

``` text
src/
  features/
    visual-explorer/
      components/
      model/
      hooks/
      content/
      tests/
      index.ts
    step-simulator/
      components/
      model/
      content/
      tests/
      index.ts
    code-playground/
      components/
      model/
      tests/
      index.ts
  shared/
    design-system/
    navigation/
    storage/
    utilities/
  app/
    routes/
    composition/
```

This is a suggested structure, not a requirement to create empty folders
before they are needed.

## 8. Learning experience patterns

Build a small library of reusable learning patterns:

-   Scenario opener.
-   Prediction question.
-   Interactive diagram.
-   Step-by-step simulator.
-   Code comparison.
-   Debugging challenge.
-   Architecture builder.
-   Knowledge check.
-   Answer feedback (wrong and correct states).
-   Reflection or explain-it-back prompt.
-   Session summary and next step.

Each pattern should have consistent controls and feedback.

### Session rhythm

A typical session follows:

1.  Hook --- present a recognisable problem.
2.  Predict --- ask the learner what they think will happen.
3.  Explore --- show a visual model.
4.  Experiment --- let the learner change something.
5.  Explain --- introduce the underlying concept.
6.  Apply --- connect the concept to real code or a system.
7.  Check --- assess understanding with a scenario.

Do not force all seven stages into every short lesson.

## 9. Content and microcopy

-   Use short sentences and concrete verbs.
-   Prefer one strong example over several abstract paragraphs.
-   Explain jargon when it first becomes necessary.
-   Keep formal definitions available as supporting material, not as the
    opening experience.
-   Use humour sparingly and intelligently.
-   Never sacrifice technical accuracy for a joke or analogy.
-   Make feedback specific: explain why an answer works or fails.
-   Avoid vague praise such as "Amazing!" without useful feedback.

## 10. Motion and interaction

Motion should explain change, sequence or cause and effect.

Good uses:

-   Highlighting a request as it moves through components.
-   Showing an object reference pointing to heap memory.
-   Animating a message moving from producer to partition to consumer.
-   Revealing a Git commit graph after an operation.

Avoid:

-   Continuous decorative movement.
-   Long transitions between ordinary screens.
-   Motion that blocks input or scrolling.
-   Essential information conveyed only through animation.

Respect reduced-motion preferences and provide pause, replay or step
controls for instructional animation.

## 11. Accessibility baseline

-   Semantic structure and meaningful headings.
-   Keyboard access to all interactive controls.
-   Visible focus indicators.
-   Adequate contrast and scalable text.
-   Touch targets suitable for mobile use.
-   Text alternatives or summaries for important diagrams.
-   Screen-reader announcements for meaningful simulation state changes.
-   No colour-only status communication.
-   Every status colour is paired with an icon and a text label.
-   Reduced-motion support.

## 12. Definition of done for a design feature

A feature is ready to integrate only when:

-   It has a clear learner outcome.
-   It is isolated and reusable.
-   Its public interface and data contract are documented.
-   It works on mobile and desktop.
-   It has loading, empty and error states where relevant.
-   It is keyboard-accessible.
-   Its visual language matches the design system.
-   It uses design tokens only and follows the outline and status-colour rules in sections 5.2 and 5.3.
-   It has tests for core behaviour.
-   It has been checked for unnecessary text and visual clutter.
-   It does not introduce a duplicate implementation of an existing
    capability.
