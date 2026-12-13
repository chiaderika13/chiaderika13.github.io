---
section: concepts
title: How I Use AI to Build Content
type: Concept
time: 4 min
lead: People own the design and the quality bar, and AI speeds up production. Every AI workflow I build includes human review.
description: People own the design and the quality bar; AI speeds up production.
---
## Measure maturity, not tool usage

"Are you using AI?" isn't a useful question. Someone who asks a chatbot to fix one sentence and someone whose release notes are drafted automatically are both "using AI." I define maturity levels for each content type and track progress toward a goal for each.

<div class="scale">
<div style="--w:4%"><em>0.0</em><b>Manual</b>A person creates everything from scratch.</div>
<div style="--w:20%"><em>0.2</em><b>Traditional automation</b>Scripts handle builds, formatting, and link checks.</div>
<div style="--w:50%"><em>0.5</em><b>AI-assisted</b>A person drafts; AI helps edit and fill gaps.</div>
<div style="--w:80%"><em>0.8</em><b>AI-generated, human review</b>AI drafts; a writer reviews, edits, and approves.</div>
<div style="--w:100%"><em>1.0</em><b>Autonomous</b>AI runs low-risk, high-volume tasks end to end.</div>
<div style="--w:0%"><em>excluded</em><b>Not required</b>No release this month; left out of the score.</div>
</div>

## Encode the standards, then generate

AI drafts are only as good as the context they're given. I encode structure, terminology, style, and product context in reusable steering files, so each draft starts out following the standards. Standards themselves belong in the repository as Markdown files, where people can review them, and AI can read them. See [UX content standards as code](/case-studies/ux-standards-as-code/).

## Keep humans accountable for accuracy

The "AI-generated, human review" level is the goal for most content. AI produces the first draft, and a writer reviews it for technical accuracy, consistency, style, and tone. The writer always owns what ships.

## Start where volume meets repetition

Release notes, overviews, and install guides follow predictable structures and ship every release. That's where AI saves the most time with the least risk, so I start there.

## Make progress visible

Teams adopt what they can see. A monthly view of adoption against goals turns AI from a vague mandate into a shared target.

<div class="callout result" markdown="1">
<span class="callout-title">See it applied</span>
[AI adoption: from 0% to every goal met](/case-studies/ai-adoption-framework/) shows this approach across a 15-solution portfolio, with an interactive tracker you can try.
</div>
