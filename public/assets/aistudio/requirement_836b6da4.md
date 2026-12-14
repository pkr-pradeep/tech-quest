# TechQuest --- Product Requirements

**Document:** `requirement.md`\
**Status:** Initial product requirements baseline\
**Product:** TechQuest (working name)\
**Platform:** Responsive web application --- mobile and desktop

## 1. Product summary

TechQuest is an interactive technology learning platform for beginners,
working developers and advanced engineers.

It teaches software engineering through real-world problems, visual
explanations, interactive experiments, code examples, simulations and
engineering challenges.

It is not intended to be a conventional course catalogue or a collection
of text-heavy tutorials.

## 2. Product vision

Help learners understand how technology works, why engineering decisions
matter and how to apply concepts in real systems.

### Product promise

**Understand before memorising.**

The platform should make difficult concepts approachable without
oversimplifying technical truth.

## 3. Target users

### Persona A --- Beginner / Explorer

Needs:

-   A welcoming entry point.
-   Clear prerequisites and learning paths.
-   Everyday scenarios before technical vocabulary.
-   Guided experiments and feedback.
-   A path from fundamentals to practical coding.

### Persona B --- Working Developer / Builder

Needs:

-   Stronger conceptual foundations.
-   Internal implementation details.
-   Practical debugging and code exercises.
-   Framework and infrastructure understanding.
-   Version-aware, technically accurate explanations.

### Persona C --- Advanced Engineer / Architect

Needs:

-   Deep internals and trade-offs.
-   Distributed systems and architecture simulations.
-   Performance, resilience and scalability scenarios.
-   Open-ended design challenges.
-   Ability to skip known fundamentals while checking prerequisites.

A learner may move between these profiles by technology or subject. Do
not permanently assign a learner to one skill level.

## 4. Product principles

1.  Problem-first, not definition-first.
2.  Visual-first, not paragraph-first.
3.  Interactive, not passive.
4.  Playful but professional, calm and focused.
5.  Less text, more impact.
6.  Accurate and technically defensible.
7.  Reusable features and learning patterns.
8.  Mobile and desktop as first-class experiences.
9.  Local-first for the initial release.
10. Progressive depth from beginner to architect.

## 5. Learning domains

The product should support these domains over time:

1.  Programming --- Java, JVM, language fundamentals and other languages
    later.
2.  Frameworks --- Spring Framework, Spring Boot, Spring Security,
    Hibernate.
3.  Software design --- OOP, SOLID, design patterns, clean code, DDD.
4.  Developer tools --- Git, GitHub, Maven, Gradle, Jenkins, Docker,
    SonarQube.
5.  Distributed systems --- Kafka, messaging, microservices, resilience.
6.  Cloud and DevOps --- AWS, containers, Kubernetes, CI/CD.
7.  Architecture and computer science --- DSA, operating systems,
    networking, databases, system design and performance.

The first MVP focuses on Java. The content model must not prevent future
technologies from being added.

## 6. Curriculum hierarchy

Use the following logical structure:

``` text
Domain
  └── Technology
       └── Learning Path
            └── Module
                 └── Concept
                      └── Learning Session
                           ├── Stage
                           ├── Visual
                           ├── Simulation
                           ├── Code Example
                           └── Assessment
```

Concepts should have prerequisite relationships. Learners should be able
to enter at an appropriate level, while the platform identifies missing
prerequisite knowledge when necessary.

## 7. Core learning session requirements

The learning engine must support configurable stages such as:

-   Scenario or problem introduction.
-   Prediction or hypothesis.
-   Visual explanation.
-   Interactive experiment.
-   Concept explanation.
-   Code or configuration example.
-   Debugging or engineering challenge.
-   Assessment and reflection.
-   Summary and recommended next step.

Requirements:

-   Lessons must not be forced to use every stage.
-   Stage order should be configurable.
-   Learners should be able to replay relevant experiments.
-   The session must preserve progress where practical.
-   Feedback must explain the reasoning, not only mark answers right or
    wrong.
-   Formal definitions may be included after the learner has context.
-   Content must distinguish simplified analogies from actual
    implementation behaviour.

## 8. Functional requirements

### FR-01 --- Technology catalogue

The learner can browse domains, technologies, learning paths and
concepts.

### FR-02 --- Learning session engine

The application can render structured sessions from technology-neutral
content definitions.

### FR-03 --- Visual explorer

The learner can inspect diagrams, select components and follow
relationships or execution flow.

### FR-04 --- Interactive simulations

The learner can change inputs, perform actions, observe state
transitions and reset or replay a simulation.

### FR-05 --- Code learning

The learner can inspect code examples, compare alternatives and complete
code-reading or prediction exercises.

Actual arbitrary code execution is not required for the first MVP.

### FR-06 --- Challenges and assessment

Support multiple-choice questions, prediction, ordering, debugging,
code-reading and scenario-based questions.

### FR-07 --- Progress tracking

Track session completion, stage completion, assessment attempts,
bookmarks and demonstrated mastery.

### FR-08 --- Continue learning

Home should recommend a clear next action, such as continuing a session,
revisiting a prerequisite or attempting a challenge.

### FR-09 --- Responsive experience

Core learning journeys must work on mobile and desktop.

### FR-10 --- Local persistence

The initial release should work without mandatory account creation.
Store learner progress locally using browser storage suitable for
structured data.

### FR-11 --- Content versioning

Learning content must have stable identifiers and versions so updates do
not silently corrupt progress.

### FR-12 --- Reusable feature system

Every new feature must be independently reusable, configurable and
testable. Technology-specific content must not be hardcoded into generic
feature components.

### FR-13 --- Accessibility

Core functionality must be keyboard-accessible and usable with assistive
technologies. Support reduced motion and adequate contrast. Never convey
status by colour alone.

### FR-14 --- Future synchronization readiness

The data model should allow optional accounts and cross-device
synchronization later without requiring a redesign of the learning
domain.

### FR-15 --- Answer feedback states

Assessment and prediction feedback has distinct correct and incorrect
states. Each uses the standard success or error colour plus an icon and
a text label. Feedback always explains the reasoning, and an incorrect
answer shows the correct answer and a path back to the relevant
experiment.

### FR-16 --- Visual system

All screens use the shared design tokens, fonts, outline rules and status
colours in `design.md`. Screen-level layouts and component mapping are
defined in `ui-design.md`.

## 9. Signature feature requirements

The platform should progressively support:

1.  Visual simulations --- memory, execution, request flow and message
    flow.
2.  Code experiments --- code reading, prediction and eventually secure
    execution.
3.  Architecture builder --- add, connect and configure system
    components.
4.  Debugging challenges --- diagnose and repair broken examples.
5.  Engineering scenarios --- choose among designs and reason about
    trade-offs.

Each feature must have an independent specification, public interface,
data contract and test strategy.

## 10. MVP scope

### Included

-   Responsive application shell.
-   Home, Explore, Playground, Challenges and Progress navigation.
-   Java technology catalogue.
-   Reusable content-driven session engine.
-   Reusable visual diagram pattern.
-   At least one reusable interactive simulation pattern.
-   Basic assessment patterns.
-   Local progress persistence.
-   Five high-quality Java learning sessions.

### Initial five sessions

1.  What happens when you run a Java program?
2.  Where do Java objects live in memory?
3.  How does HashMap actually work?
4.  How does multithreading work?
5.  How does Spring Dependency Injection work?

The fifth session is a controlled introduction to the Spring ecosystem
after the Java learning foundation.

### Explicitly out of scope for MVP

-   Mandatory registration or login.
-   Cloud synchronization.
-   Social feeds or community features.
-   Subscription and payment processing.
-   AI tutor as a core dependency.
-   Arbitrary Java execution on an application server.
-   Production integrations with AWS or Kafka.
-   Microservices backend.
-   Full coverage of every listed technology.

## 11. Non-functional requirements

### Performance

-   Keep the initial application bundle lean.
-   Load learning content on demand.
-   Avoid heavy animation libraries or assets when CSS/SVG is
    sufficient.
-   Keep interactions responsive on typical mobile devices.
-   Provide useful loading feedback for larger diagrams and simulations.

### Reliability

-   A simulation must produce deterministic results for the same initial
    state and action sequence.
-   Reset must return it to a known initial state.
-   Learner progress should survive normal reloads.
-   Content parsing and schema validation should fail visibly and
    safely.

### Security

-   Do not execute untrusted learner code on the main application
    server.
-   Future execution must use isolated infrastructure with resource
    limits and network restrictions.
-   Never store secrets or privileged credentials in client-side code.
-   Validate imported or remotely supplied content.

### Maintainability

-   Strict TypeScript types for content and feature contracts.
-   Isolated feature modules.
-   Automated tests for state transitions and critical interactions.
-   Shared design tokens and components.
-   Versioned content schemas.

### Accessibility

-   Keyboard navigation.
-   Focus visibility.
-   Contrast and scalable typography.
-   Text equivalents for important visual information.
-   Reduced-motion support.

## 12. Suggested success metrics

Measure learning outcomes rather than only time spent.

-   Session completion rate.
-   Ability to answer transfer questions after a session.
-   Improvement between first attempt and later assessment.
-   Successful completion of practical challenges.
-   Return rate to continue a learning path.
-   Learner-reported clarity and confidence.
-   Frequency of simulation use and replay.

Avoid treating clicks, streaks or screen time as proof of learning.

## 13. Release acceptance criteria

The MVP is ready for validation when:

-   A learner can open the app without creating an account.
-   A learner can find and start a Java session.
-   A session can display multiple stage types from structured content.
-   At least one diagram supports meaningful interaction.
-   At least one simulation supports input, state change and reset.
-   Assessment feedback explains the answer.
-   Correct and incorrect feedback use status colours with icons and labels.
-   Progress survives a page reload on the same device.
-   Core journeys work on mobile and desktop.
-   Features are isolated and reusable.
-   The five initial sessions have been technically reviewed.
-   No critical keyboard, scrolling or layout blockers remain.

## 14. Risks and mitigations

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  Content creation becomes too        Start with five excellent sessions
  expensive                           and reusable authoring patterns

  Visuals become decorative rather    Require a clear learning outcome
  than educational                    for every visual

  Simulations misrepresent real       Document assumptions and validate
  systems                             transitions against technical
                                      references

  Feature duplication                 Review existing feature catalogue
                                      before building

  Mobile diagrams become cramped      Provide focused views, zoom and
                                      alternative step-by-step modes

  Scope grows too quickly             Enforce MVP boundaries and validate
                                      before expansion

  AI-generated inaccuracies           Require technical review and
                                      authoritative references

  Code execution creates security     Defer it and introduce isolated
  risk                                execution only when justified
  -----------------------------------------------------------------------

## 15. Open decisions

The following are intentionally not locked yet:

-   Final product name and branding.
-   Dark mode. Launch is light only. Fonts and palette are decided
    provisionally in `design.md`.
-   Detailed Java syllabus and content ownership.
-   Whether code execution will use a hosted sandbox or another secure
    model.
-   Future account and synchronization provider.
-   Monetization model.

These decisions should be made through prototypes or validation rather
than assumptions.
