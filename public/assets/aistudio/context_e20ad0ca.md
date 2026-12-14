# TechQuest --- Project Context & Working Agreement

**Document:** `context.md`\
**Status:** Initial project context\
**Purpose:** Preserve product intent, constraints, decisions and
collaboration rules across future development sessions.

## 1. Project identity

-   Working name: TechQuest.
-   Product category: Interactive technology learning platform.
-   Product positioning: Interactive Technology Laboratory.
-   Initial platform: Responsive web application for mobile and desktop.
-   Initial learning technology: Java.
-   Target audience: Beginners, working developers and advanced
    engineers.

The name is provisional and must not be treated as final branding.

## 2. Why this product exists

Traditional technology learning often starts with definitions and long
explanations. This product should start with a problem learners can
recognise and then help them discover the underlying technology.

The product should teach people how technology works, why it exists, how
to experiment with it and how to apply it in real engineering
situations.

It should not become another text-heavy tutorial or course listing
website.

## 3. Product philosophy

The core learning cycle is:

**Experience → Visualise → Experiment → Understand → Apply**

Core principles:

-   Problem before definition.
-   Visual understanding before memorisation.
-   Interaction before passive reading.
-   Technical depth without unnecessary complexity.
-   Playful and engaging, but professional.
-   Less text, more impact.
-   Beginner-friendly entry with a path to architect-level mastery.
-   Calm focus: study screens must not distract, and colour carries meaning.

Analogies are entry points, not substitutes for technical truth. The
product must clearly explain where an analogy stops matching the real
system.

## 4. Reuse is a mandatory architectural rule

Every new feature produced for the application must remain isolated and
reusable elsewhere.

This is a product-wide rule, not an optional coding preference.

### What this means

-   Build features as independent modules.
-   Keep their state and behaviour encapsulated.
-   Use typed configuration and content data.
-   Expose documented interfaces.
-   Avoid coupling a reusable feature to one technology, lesson or
    route.
-   Reuse existing features instead of creating near-duplicates.
-   Test features independently before integrating them into screens.
-   Keep integration layers thin and compositional.

Example:

A generic message-flow simulator should be reusable for Kafka, a simple
event bus and other messaging lessons. Kafka-specific terminology and
scenario data belong in the lesson configuration, not in the generic
simulator.

Before creating a new feature, check whether an existing feature can be
extended through configuration.

## 5. Visual and writing personality

The desired visual personality is **funny, lively and professional**.

Lively comes from typography, layout and microcopy, not from many colours.
The product must stay calm and focused for study. Screens use a neutral
base, near-black actions, one muted blue for position and standard green
and red for status.

Typography should be friendly and distinctive, but never childish or
difficult to read.

-   Use expressive display typography for short headings.
-   Use clean, readable typography for body text.
-   Use monospace typography for code.
-   Keep explanations short and concrete.
-   Prefer diagrams, interactions and examples to paragraphs.
-   Use humour in microcopy and scenarios, not in place of technical
    explanation.
-   Avoid excessive gamification, visual noise and decorative animation.

The guiding phrase is:

**Less text. More impact.**

## 6. Audience model

The application serves three progressive learner profiles:

-   Explorer: beginner learning fundamentals.
-   Builder: working developer strengthening implementation and
    internals.
-   Architect: advanced engineer learning trade-offs, architecture and
    system behaviour.

These are learning modes, not permanent user labels. A senior developer
may be a beginner in AWS; a beginner programmer may already understand
Git.

Allow learners to enter at an appropriate level while identifying
important prerequisites.

## 7. Technology roadmap

Long-term domains include:

-   Java and JVM.
-   Spring Framework and Spring Boot.
-   Software design, SOLID and design patterns.
-   Maven, Gradle, Git and GitHub.
-   Jenkins, Docker and SonarQube.
-   Kafka and distributed systems.
-   Microservices and messaging.
-   AWS, Kubernetes and DevOps.
-   DSA, operating systems, networking and databases.
-   System design, performance and software architecture.

Java is the initial MVP focus. Do not attempt to launch all domains
together.

## 8. Initial MVP direction

The first release should validate the learning experience, not the
breadth of the catalogue.

Initial scope:

-   Responsive application shell.
-   Home, Explore, Playground, Challenges and Progress.
-   Content-driven learning session engine.
-   Reusable diagram and simulation patterns.
-   Assessment and feedback.
-   Local progress persistence.
-   Five initial learning sessions:
    1.  What happens when you run a Java program?
    2.  Where do Java objects live in memory?
    3.  How does HashMap actually work?
    4.  How does multithreading work?
    5.  How does Spring Dependency Injection work?

Keep the first release frontend-first and low-cost. Mandatory login,
cloud synchronization, AI tutoring, payments, microservices and
arbitrary code execution are not MVP requirements.

## 9. Technical direction

Initial recommended stack:

-   React.
-   TypeScript.
-   Vite.
-   Tailwind CSS or an equivalent token-driven styling system.
-   SVG for custom diagrams.
-   React Flow for node-based editors where appropriate.
-   Framer Motion or CSS for purposeful animation.
-   Monaco Editor when a full code editor is justified.
-   IndexedDB for structured local progress and cached content.

Future backend direction, only when justified:

-   Spring Boot.
-   PostgreSQL.
-   Spring Security.
-   Secure isolated code execution service.

Do not add backend infrastructure simply because the application teaches
backend technologies.

## 10. Content and technical accuracy

-   Every session must have an explicit learning objective.
-   Technical explanations should be checked against authoritative
    documentation.
-   Version-sensitive behaviour must identify the relevant version or
    range.
-   Distinguish simplified simulation from real implementation.
-   Record assumptions in simulations.
-   Avoid fabricated outputs or misleading diagrams.
-   AI may assist content creation but must not be the final technical
    authority.

## 11. Local-first and cost constraints

The initial product should be affordable for an independent developer to
build and operate.

-   No mandatory account.
-   Store progress locally.
-   Prefer static hosting and CDN delivery.
-   Avoid paid infrastructure unless a validated requirement justifies
    it.
-   Defer expensive execution and AI services.
-   Design the data model so optional synchronization can be added
    later.

Local progress is device-specific until synchronization is implemented.
Do not imply that progress automatically follows the learner across
devices.

## 12. Working agreement for future implementation

When planning or implementing a new capability:

1.  State the learner problem it solves.
2.  Check whether an existing reusable feature already solves it.
3.  Define the feature's independent responsibility and public contract.
4.  Define the data/configuration schema.
5.  Design mobile and desktop behaviour.
6.  Implement the feature independently.
7.  Test its core behaviour and accessibility.
8.  Integrate it into the learning experience through composition.
9.  Update `design.md`, `ui-design.md`, `requirement.md` or `context.md`
    when a lasting rule or product decision changes.

Do not silently change a locked product principle. If a new requirement
conflicts with an existing decision, explain the trade-off and propose
an update.

## 13. Scope discipline

-   Build the learning engine before a large content catalogue.
-   Build a small number of excellent sessions before expanding.
-   Prefer reusable primitives over one-off screen implementations.
-   Avoid premature microservices and complex infrastructure.
-   Do not add features solely because they are common in other learning
    apps.
-   Every feature must improve comprehension, practice, feedback or
    learner orientation.

## 14. Current decisions and unresolved items

### Agreed direction

-   Audience: beginners through advanced engineers.
-   Platform: responsive mobile and desktop web.
-   Teaching: problem-first and visual-first.
-   Style: funny/playful but professional.
-   Content: concise, high-impact, technically accurate.
-   Architecture: isolated and reusable features.
-   Initial focus: Java.
-   Initial persistence: local-first.
-   Visual direction (provisional): calm focus. Neutral greige base,
    near-black primary actions, muted blue for position only, standard
    green and red for status, 1.5px outlines, no shadows.
-   Fonts (provisional): Bricolage Grotesque, Plus Jakarta Sans and
    JetBrains Mono.
-   Launch theme: light only.

### Not yet decided

-   Final name and brand identity.
-   Dark theme.
-   Detailed Java curriculum.
-   Final hosting provider.
-   Secure code execution approach.
-   Authentication and synchronization approach.
-   Monetization.

Do not invent decisions for these items. Prototype, evaluate and record
the decision when it is made.

### Design decisions log

-   2026-12-14: Rejected multi-colour session tiles with heavy outlines
    and offset shadows. They were colourful but distracting for study.
-   2026-12-14: Rejected blue as the main action colour. It looked like a
    government site. Primary actions are near-black and blue is reserved
    for position and selection.
-   2026-12-14: Adopted standard green and red for status, always paired
    with an icon and a label, and 1.5px outlines on all surfaces.
