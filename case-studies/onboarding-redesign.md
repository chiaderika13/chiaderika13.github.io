---
section: case-studies
title: Redesigning onboarding from the learner's seat
type: Case study
time: 7 min
lead: A new technical writer's onboarding plan was organized, but it was mostly a checklist. In my first week I went through it as the new hire, diagnosed six structural gaps, and used AI to turn it into a phased learning path.
description: Turning a checklist into a phased learning path with knowledge checks and visible progress.
scripts: [onboarding-demo.js]
---
<dl class="facts">
<div><dt>My role</dt><dd>New-hire writer · learner, analyst, designer</dd></div>
<div><dt>Timeline</dt><dd>Diagnosis in 5 days; draft in one session</dd></div>
<div><dt>Tools</dt><dd>Confluence, Claude, Jira, GitHub</dd></div>
<div><dt>Deliverable</dt><dd>Draft Confluence onboarding hub</dd></div>
</dl>

<div class="callout note" markdown="1">
<span class="callout-title">Note</span>
The original plan and the redesign belong to the employer, so this case study describes structure and approach only. The interactive example uses fictional content.
</div>

## Step 1. Assess the starting point

The plan was well intentioned and covered a lot. Tasks were grouped into Week 1, 30-day, and 90-day milestones, and the plan had three parts:

- **Setup checklist:** GitHub, Jira, Confluence, Claude, Slack, internal systems, and development environments.
- **Learning resources:** links to internal courses and documentation, about 80% of the plan.
- **People:** 1:1 introductions with each teammate to learn their role and areas of ownership.

<div class="callout" markdown="1">
<span class="callout-title">The core problem</span>
By day five I had done a lot of setup and reading, but I still couldn't answer the question that mattered most: *how do the process, the tools, and the environments work together, and where do I create a draft?* When a new hire can't connect activity to understanding, the plan isn't working yet.
</div>

## Step 2. Diagnose the gaps

I turned my experience into data. Each gap is something the plan's structure caused, paired with the design change that fixes it.

<div class="pairs">
<div class="pair"><div class="p"><b>No visible progress</b>A long flat checklist made it hard to see what was done and what was left.</div><div class="f">A status selector on every module, with a progress bar for each phase.</div></div>
<div class="pair"><div class="p"><b>Hidden dependencies</b>Setup tasks depended on one another, but the order wasn't stated, so a new hire gets blocked and loses days.</div><div class="f">Sequenced setup modules, with prerequisites stated before each task.</div></div>
<div class="pair"><div class="p"><b>Tools without a process</b>Nothing linked the end-to-end documentation process to the tools and repositories behind each step.</div><div class="f">A Start Here tab with a process map naming the tools and owner for each step.</div></div>
<div class="pair"><div class="p"><b>No way to check understanding</b>Apart from formal courses, neither the learner nor the manager could tell understanding from completed tasks.</div><div class="f">Learn → Assess → Answer Key built into every module.</div></div>
<div class="pair"><div class="p"><b>Timeline drift</b>Hands-on work could be pulled ahead of the plan, before the foundations were in place.</div><div class="f">Phase gates: drafting starts once the setup and process modules are complete.</div></div>
<div class="pair"><div class="p"><b>No named mentors</b>Questions went to one person, or didn't get asked at all.</div><div class="f">A named go-to person for each process step and tool, built into the process map.</div></div>
</div>

## Step 3. Design with AI, owned by a person

I gave Claude, connected to Confluence, the original plan, my gap analysis, and a requirements brief written from the learner's point of view:

- A phased plan, with each phase on its own tab
- Knowledge checks in each module
- A map connecting the process, the tools, and the people
- A status indicator the learner can update

I designed the structure, the learning model, and the requirements. The AI handled restructuring and first drafts, which turned days of reformatting into a working Confluence draft in a single session.

## Step 4. Build the solution

<div class="grid4">
<div class="mini"><b>Introduction</b>Why the plan exists, how it's organized, and how to track status.</div>
<div class="mini hl"><b>Start Here</b>The end-to-end process, a flow diagram, and the tools and people for each step.</div>
<div class="mini"><b>Phase tabs</b>Week 1 · Days 2–30 · Days 31–90, each a set of ordered modules.</div>
<div class="mini"><b>Modules</b>Title · status · Learn · Assess · Answer Key.</div>
</div>

**Try it:** change a module's status or open a knowledge check.

{% include onboarding-demo.html %}

## Step 5. Measure the impact

- **Faster time to first draft:** a new hire knows which environment to use and who to ask.
- **Fewer blocked days:** ordered setup removes access and dependency loops.
- **Understanding you can see:** knowledge checks give the learner and the manager a shared view of readiness.
- **Less load on the manager:** named mentors spread out the questions.

<div class="callout tip" markdown="1">
<span class="callout-title">How I'd measure it</span>
Days to first merged draft · blocked or re-requested access tickets · knowledge-check scores by phase · new-hire confidence at days 5, 30, and 90 · manager time spent on onboarding questions.
</div>

## Related

I used the same approach when I built the writer ramp at Appian: squad rotations with Engineering, 1:1 mentorship, and project-based assessments. See [How I lead content teams](/concepts/leading-teams/).
