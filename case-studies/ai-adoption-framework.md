---
section: case-studies
title: "AI adoption: from 0% to every goal met"
type: Case study
time: 8 min
lead: Leadership wanted AI in everyday content work, but nobody could say how far along we were. I defined what "using AI" meant for each content type, measured it every month across 15 solutions, and gave writers the tools to get there.
description: How I defined, measured, and drove AI-assisted workflows across a 15-solution portfolio.
scripts: [adoption-demo.js]
---
<dl class="facts">
<div><dt>My role</dt><dd>Manager · designer and owner of the framework</dd></div>
<div><dt>Timeline</dt><dd>January to August 2026, tracked monthly</dd></div>
<div><dt>Scope</dt><dd>15 active solutions · 13 content focus areas</dd></div>
<div><dt>Tools</dt><dd>Kiro steering files, GitLab, a shared tracker</dd></div>
</dl>

<div class="stats">
<div><b>4 → 0</b><span>solutions at 0% adoption, January to August</span></div>
<div><b>15 / 15</b><span>active solutions met or beat their goals by August</span></div>
<div><b>20+</b><span>content types covered by steering files</span></div>
<div><b>Monthly</b><span>progress reviewed against goals</span></div>
</div>

<div class="callout note" markdown="1">
<span class="callout-title">Note</span>
Product names, people, and data in the examples below are fictional. The structure, scoring model, and results are real.
</div>

## Step 1. Define the problem

My team had AI tools, but adoption was uneven and invisible. Some writers used AI every day; others hadn't started. When leadership asked how far along we were, the honest answer was "it depends who you ask."

The real problem wasn't adoption. It was that we had **no shared definition of progress**. "Using AI" meant something different to every writer and for every content type, so we couldn't measure it, set goals for it, or help anyone move forward.

<div class="callout" markdown="1">
<span class="callout-title">The goal I set</span>
Not just tool usage, but efficiency maturity: every content type moving toward AI-drafted, human-reviewed content wherever it was safe and useful.
</div>

## Step 2. Define a maturity scale

I defined five levels of AI maturity, each with a point value that reflects its efficiency gain. "Not required" is tracked but excluded from scoring, so a solution isn't penalized for a month with no release.

<div class="scale">
<div style="--w:4%"><em>0.0</em><b>Manual</b>A person creates everything from scratch.</div>
<div style="--w:20%"><em>0.2</em><b>Traditional automation</b>Scripts handle layout, builds, publishing, and link checks.</div>
<div style="--w:50%"><em>0.5</em><b>AI-assisted</b>A person drafts; AI helps with grammar, snippets, and merge conflicts.</div>
<div style="--w:80%"><em>0.8</em><b>AI-generated, human review</b>AI drafts; a writer reviews for accuracy, consistency, and tone.</div>
<div style="--w:100%"><em>1.0</em><b>Autonomous</b>AI runs and corrects itself in low-risk, high-volume areas only.</div>
<div style="--w:0%"><em>excluded</em><b>Not required</b>No scheduled doc release this month.</div>
</div>

## Step 3. Map the work into focus areas

Each solution produced the same kinds of content, so I listed them as focus areas that every writer would rate monthly:

<div class="grid3">
<div class="mini"><span class="n">Release content</span><b>Planning and release notes</b>Content plans · Release notes</div>
<div class="mini"><span class="n">Core docs</span><b>Overviews and guides</b>Solution and module overviews · Solution and module install guides · Feature matrix</div>
<div class="mini"><span class="n">Quality and maintenance</span><b>Upkeep</b>Image alt text · UX strings · File and image naming updates · Broken links · Merge conflicts</div>
</div>

Each focus area got its own goal, set with team leads. Release notes could realistically reach AI-generated with human review; a feature matrix might only reach AI-assisted. Different goals made the targets fair.

## Step 4. Build the tracker

I built a shared tracker with one tab per month. Each writer updated their solutions by the last Friday of the month, choosing a maturity level for each focus area from a dropdown. A separate scoring table converted selections into points, so the data entry stayed clean.

Each solution's **adoption score** is its total points divided by the total of its goals, for the focus areas that applied that month. 100% means the solution met its goals; above 100% means it beat them.

**Try it:** change a dropdown, or load January and August to compare.

{% include adoption-tracker.html %}

## Step 5. Make the target level achievable

Measurement alone doesn't change behavior. To make "AI-generated, human review" practical, I designed a **Kiro steering-file framework** covering more than 20 content types. Steering files gave the AI the structure, required sections, terminology, and voice for each content type, so first drafts already followed our standards. Shared helper files kept terminology consistent across solutions.

Writers stayed accountable for accuracy. AI did the drafting; people did the reviewing, editing, and approving.

## Step 6. Review progress monthly

A month-over-month view turned the tracker into a shared target. Each month I reviewed which solutions had moved and which were stuck, and focused support where it was needed.

**Try it:** drag the slider or press play to watch the portfolio move from January to August.

{% include adoption-heatmap.html %}

## Results

<div class="callout result" markdown="1">
<span class="callout-title">Outcome</span>
In January, **4 solutions were at 0%**. By August, **all 15 active solutions met or exceeded their adoption goals**. Release notes, solution overviews, and install guides moved to AI-drafted, human-reviewed content as the standard way of working.
</div>

- **A shared definition of progress.** "How far along are we?" now had a number, for every solution and content type.
- **Fair, specific goals.** Goals for each focus area kept the targets realistic and meaningful.
- **Quality held.** Human review stayed in every workflow, so speed didn't cost accuracy.

## What I'd do next

- Track time saved for each focus area to put a cost value on adoption.
- Add an accuracy check, such as review edits per draft, to measure AI draft quality over time.
- Expand the autonomous level for safe, repetitive tasks like broken links and naming updates.

## Related

- [How I use AI in content work](/concepts/ai-in-content-work/)
- [Results reference](/reference/results/)
