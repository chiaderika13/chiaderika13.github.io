---
section: concepts
title: How I approach content problems
type: Concept
time: 5 min
lead: I started out as a high school math teacher, and the skills and lessons I developed still shape how I approach content development and the user experience. I start with the learner's perspective, and I don't consider it done until people can find it quickly and use it effectively.
description: Five principles I apply to documentation, training, and enablement.
---

<figure class="fig">
<div class="fig-scroll"><img src="/assets/diagrams/approach-cycle.svg" width="800" height="264" loading="lazy" alt="Five principles in sequence: 1, experience it as the user; 2, map process, tools, and people; 3, design for learning; 4, make it findable and accessible; 5, scale it and measure it. Feedback from real users loops back to start the next cycle."></div>
<figcaption><b>Figure 1.</b> Five principles, applied as a cycle. Feedback from real users starts the next pass.</figcaption>
</figure>

## 1. Experience it as the user

Before I change anything, I go through the content like a new user or new hire. I note every point where the path breaks, branches, or goes quiet. That experience becomes data, not a complaint.

**In practice:** During my first week as a new hire, I diagnosed six structural gaps in an onboarding plan. See [Redesigning onboarding](/case-studies/onboarding-redesign/).

## 2. Map process → tools → people

Content works when it connects the process to the systems used at each stage and the people who own them. Most gaps I find are missing connections, not information.

**In practice:** I mapped content to implementation stages so customers, partners, and CS teams knew what to read when. See the [Implementation content pilot](/projects/implementation-content-pilot/).

## 3. Design for learning

People need to know what to learn next and be able to tell when they've learned it. That means phased structure, explicit dependencies, knowledge checks, and visible progress.

**In practice:** Learn → Assess → Answer Key modules, phase gates, and named mentors in the onboarding redesign.

## 4. Make it findable and accessible

Content users can't find or take action on might as well not exist. A correct answer buried three clicks deep, written in internal jargon, or readable only by people with perfect vision and a mouse is still a support ticket waiting to happen. I treat **discoverability** and **accessibility** as part of the design, not a final check.

### Discoverability: help people find the answer

- **Organize by tasks and audiences, not by the org chart.** People look for "how do I set up…," not for the name of the team that owns the feature.
- **Write titles and headings people would search for.** Use their words, front-load the key term, and make each heading describe the section on its own.
- **Use the same structure everywhere.** Consistent templates mean readers, search engines, and AI assistants all know where to look.
- **Add metadata and connections.** Descriptions, content types, and related links help search and give people a next step.
- **Retire what's out of date.** Every outdated page competes with the right one in search results.

### Accessibility: make sure everyone can use it

- **Meet WCAG 2.2 AA.** Text contrast of at least 4.5:1, visible focus, full keyboard access, and no information carried by color alone.
- **Use real structure.** One H1, headings in order, lists and tables marked up as lists and tables, and links that make sense out of context.
- **Describe every image.** Alt text for diagrams and screenshots, and a text alternative wherever a picture carries meaning.
- **Write in plain, inclusive language.** Use short sentences, define terms, and avoid idioms that don't translate.
- **Respect user settings.** Content that scales with zoom, reflows on small screens, and honors reduced-motion preferences.

<div class="takeaway"><p><span class="tk">KEY TAKEAWAY</span>If people can't find it or can't use it, the content isn't finished. <strong>Discoverability and accessibility are part of quality, not a checklist at the end.</strong></p></div>

**In practice:**

- [Archiving 40 of 61 outdated doc sets](/projects/doc-deprecation-hackathon/) so current content wasn't competing with versions nobody should use.
- Tracking **image alt text** as its own focus area in the [AI adoption framework](/case-studies/ai-adoption-framework/), so accessibility work was measured, not assumed.
- Building [13 UX content standards](/case-studies/ux-standards-as-code/) with one template, so every standard can be scanned and searched the same way.
- **This site:** Search, a consistent topic template, color contrast checked against WCAG AA, descriptions for every diagram, and full keyboard navigation.

## 5. Scale it and measure it

A good fix has to keep working after launch. I use single-source frameworks, AI-assisted drafting with human review, and clear metrics so quality holds as volume grows.

**In practice:** A [single-source framework](/projects/single-source-framework/) that cut development time by more than half, and an [AI adoption tracker](/case-studies/ai-adoption-framework/) that measured progress against goals every month.
