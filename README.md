# derikachia.com

The portfolio of **Derika Chia**, a technical education and content enablement leader, built as a documentation site.

**Live site:** https://derikachia.com

The site is maintained as docs-as-code. Every page is a Markdown topic file, navigation is defined as data, and GitHub Pages builds and publishes the site with Jekyll on every commit.

## Repository structure

```
.
├── index.html                  # Home page
├── start/                      # Get started
│   ├── index.md                #   Section landing page (content browser)
│   ├── quick-start.md          #   Quick start for hiring managers
│   └── about.md
├── concepts/                   # How I think: approach, AI, leadership
├── case-studies/               # In-depth, step-by-step case studies
│   ├── ai-adoption-framework.md
│   ├── ux-standards-as-code.md
│   └── onboarding-redesign.md
├── projects/                   # Short project briefs
├── reference/                  # Results, release notes, recognition, skills
├── contact/
├── _data/
│   └── nav.yml                 # Single source for navigation, cards, and prev/next
├── _layouts/                   # default, doc (topic), section (content browser)
├── _includes/                  # Header, sidebar, footer, interactive examples
├── assets/
│   ├── css/site.css            # Design tokens and components
│   ├── js/                     # Search, table of contents, interactive demos
│   ├── diagrams/               # SVG diagrams, each with a title and description for screen readers
│   ├── img/                    # Headshot, social preview image, icons
│   └── files/                  # Résumé (PDF)
├── search.json                 # Search index, generated at build time
├── _config.yml                 # Site settings
└── CNAME                       # Custom domain
```

## How it works

| Need | Where it lives |
|---|---|
| Add or reorder a page in the navigation | `_data/nav.yml` |
| Write or edit a topic | The Markdown file in its section folder |
| Change the page template | `_layouts/doc.html` or `_layouts/section.html` |
| Change colors, type, or components | `assets/css/site.css` |

Each topic starts with front matter that sets its section, type, reading time, and lead paragraph:

```yaml
---
section: case-studies
title: Redesigning onboarding from the learner's seat
type: Case study
time: 7 min
lead: One-sentence summary shown under the title.
---
```

Section landing pages build their content browsers from `_data/nav.yml`, so a new topic appears in the header, the sidebar, its section, search, and the previous/next links when it's added to the navigation file.

## Accessibility

The site targets WCAG 2.2 AA: text contrast of at least 4.5:1, visible keyboard focus, keyboard access to every control and scrolling region, alt text for every diagram, and no information carried by color alone. Every page is checked with axe-core at desktop and mobile widths before release.

## Content notice

Case studies are generalized and contain no proprietary employer content. Interactive examples use fictional products, people, and data.

© 2026 Derika Chia
