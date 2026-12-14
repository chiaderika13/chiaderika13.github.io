---
section: case-studies
title: "UX Content Standards as Code: Closing the Loop"
type: Case study
time: 7 min
lead: Information Development teams made good UX content decisions in consults and code reviews every week, but those decisions rarely became standards. I moved our UX content standards into the repository as Markdown and built an AI workflow that turns finished consults into standards updates you can trace to their source.
description: Turning scattered UX content decisions into versioned, traceable standards with Markdown and a Kiro steering file.
scripts: [ux-standards-demo.js]
result: 13 standards moved into the repository as Markdown, and every new rule traces back to the decision that created it.
---

<p class="glance-title">At a glance</p>
<div class="glance-box">
<div><b>The problem</b><p>Good UX content decisions were made in consults and code reviews, but there was no established process to turn decisions into content  standards, so teams re-debated settled questions.</p></div>
<div><b>What I did</b><p>Moved 13 standards into Markdown files, then built a Kiro steering file that checked approved string consults against the standards and drafted traceable updates.</p></div>
<div><b>The result</b><p>Coverage checks stop needless pages, real gaps become new rules, and every update links back to its source decision.</p></div>
</div>

<dl class="facts">
<div><dt>My role</dt><dd>Designer of the workflow and the steering file</dd></div>
<div><dt>Partners</dt><dd>UX Design and Information Development teams</dd></div>
<div><dt>Scope</dt><dd>13 UX content standards · 3 consult formats</dd></div>
<div><dt>Tools</dt><dd>Kiro, Markdown, GitLab, Google Docs</dd></div>
</dl>

<div class="stats dark">
<div><b>13</b><span>UX content standards moved from documents to Markdown</span></div>
<div><b>3</b><span>Consult formats supported as input</span></div>
<div><b>2 / 2</b><span>Test consults assessed correctly</span></div>
<div><b>100%</b><span>Standards updates traceable to their source decision</span></div>
</div>

<div class="callout note" markdown="1">
<span class="callout-title">Note</span>
Product names, people, strings, and links in the examples are fictional. The workflow, structure, and test outcomes are real.
</div>

## Step 1. Define the problem

UX content decisions happened in two places: **UX consult documents**, where technical writers and UX designers agreed on in-product strings, and **merge request discussions**, where final wording was debated in code review.

Both produced good decisions with clear reasoning. But no established process turned those decisions into standards. The standards themselves lived in separate documents that were hard to search and harder to keep current.

<div class="callout" markdown="1">
<span class="callout-title">The cost</span>
Without a structured process, decisions never made it into the content standards. Team members re-debated questions already settled, and the standards fell out of date.
</div>

## Step 2. Move the standards into the repository

First, I gave the standards a home where they could be versioned, reviewed, and read by AI. I used AI to convert 13 UX content standards from documents into Markdown files in GitLab, then reviewed each conversion. Every standard follows the same template:

<div class="grid2">
<div class="mini"><span class="n">Template</span><b>One structure for every UI element</b>1. Purpose of the element<br>2. Guidelines: general · formatting · capitalization and punctuation<br>3. Patterns, with a bracket-notation key<br>4. Examples, with Do and Don't callouts</div>
<div class="mini"><span class="n">Coverage</span><b>13 element categories</b><br>1. Buttons and Links</br><br>2. Confirmation Messages</br><br>3. Dialogs</br><br>4. Dropdowns</br><br>5. Error Messages</br><br>6. Informational banners</br><br>7. Instructions and Descriptions</br><br>8. Labels</br><br>9. Navigation Menus</br><br>10. Placeholder Text</br><br>11. Section Headings and Tab Names</br><br>12. Tooltips</br><br>13. Wizard Milestone Text</br></div>
</div>

```markdown
## Purpose of <element name>
<1–2 paragraphs: what the UI element is, when it appears, and why it matters to users.>

## Guidelines
### General guidance
### Formatting guidance
### Capitalization and punctuation guidance

## Patterns
<Bracket-notation patterns, with a key that explains each bracket.>

## Examples
<Do and Don't callouts.>
```

A consistent structure did two jobs: it let people scan any standard the same way, and it let AI reliably find where a new rule belonged.

## Step 3. Design the steering file

I wrote a Kiro steering file, `ux-consult-to-standard.md`, that acts as an automated governance assistant. It reads a finalized consult or a merged merge request, extracts each content decision, and checks it against the existing standards.

It accepts the three formats teams actually used, and only processes decisions that were approved:

| Input format | What it extracts | Approval signal |
|---|---|---|
| Product team consult (document) | Contacts, user context (who, what, why), string recommendations, mockups | Status column set to "Approved" |
| Solutions team consult (document) | Consult details, context, string recommendations, final strings | Final strings recorded |
| Merged merge request | Feature description, UI diffs (old vs. new), review discussion for reasoning | Merged status and approval flow |

The workflow runs in six steps. Most consults stop after the first one.

<figure class="fig">
<div class="fig-scroll"><img src="/assets/diagrams/ux-standards-loop.svg" width="800" height="372" loading="lazy" alt="An approved consult or merged merge request goes to the steering file, which runs Step 0, an impact assessment. If every decision is covered by an existing standard, the workflow stops with no new page. If there is a gap, Steps 1 to 5 draft the rule, and the update is committed with a link to its source. The 13 standards receive the update and inform the next check."></div>
<figcaption><b>Figure 1.</b> The closed loop: decisions flow into the standards, and the standards inform the next check.</figcaption>
</figure>

<div class="steps plain">
<div><div><b>Step 0 · Impact assessment</b><span>Map each string to one of the 13 element categories and classify it as Covered or Gap.</span></div><i>Always</i></div>
<div><div><b>Steps 1–2 · Purpose and rules</b><span>Identify the element type and write the general, formatting, and capitalization rules.</span></div><i>Gaps only</i></div>
<div><div><b>Steps 3–4 · Patterns and examples</b><span>Build bracket-notation patterns and Do and Don't callouts.</span></div><i>Gaps only</i></div>
<div><div><b>Step 5 · Traceability</b><span>Generate clean Markdown with front matter and a commit message that links to the source.</span></div><i>Gaps only</i></div>
</div>

<div class="callout tip" markdown="1">
<span class="callout-title">Why Step 0 matters</span>
Most decisions follow existing standards. Checking coverage first keeps the standards from filling up with near-duplicate pages, and only real gaps produce new content.
</div>

<div class="takeaway"><p><span class="tk">KEY TAKEAWAY</span><strong>Standards stay current when they grow from real product decisions</strong>, not from occasional cleanup projects.</p></div>

## Step 4. Test it on real consults

I tested the workflow on two real consults before rolling it out.

**Test 1: A consult with two strings.** One was a confirmation dialog, and the other was a set of dropdown options. Step 0 mapped both to existing standards—Confirmation messages and Dropdown options—and classified them as _Covered_. The workflow **stopped at Step 0 and generated no redundant page**, showing it prevents bloat.

**Test 2: A merged merge request with 22 strings.** Sixteen strings, including buttons, headings, and placeholders, were covered. Six column headers and labels revealed a **Gap**: the reviewers had replaced implementation terms with user-facing terms, but no standard said to do that. The workflow drafted two new rules for the Labels standard, with a link back to the merge request:

> **Use user-facing terminology, not implementation-specific terminology.** If the underlying technology may change, use a generic term that stays accurate.
>
> **Use one term per concept consistently.** Don't alternate between two words for the same thing.

**Try it:** Run the impact assessment on either sample input.

{% include ux-standards-demo.html %}

## Step 5. Roll it out

Running the workflow takes three steps:

1. **Invoke the steering file.** In Kiro chat, type `#ux-consult-to-standard` and give it the consult link, the pasted consult, or the merge request.
2. **Review the assessment.** Kiro runs Step 0 and returns a table that marks every string as Covered, New pattern, or Gap.
3. **Commit the output.** If there are gaps, copy the generated Markdown into the standards repository using the commit message provided, which links to the source.

```text
#ux-consult-to-standard Analyze this merge request for standards impact: <link>
#ux-consult-to-standard Here's the completed consult. Do the existing standards need updates, or is a new standard required? <link>
#ux-consult-to-standard #File:path/to/consult-doc.md Map these decisions to existing standards.
```

## Results

<div class="callout result" markdown="1">
<span class="callout-title">Outcome</span>
UX content decisions now flow into the standards instead of getting lost in documents and code reviews. **13 standards** live in the repository as Markdown, every consult can be checked for impact in minutes, and every new rule **traces back to the decision that created it**.
</div>

- **Fewer re-debates.** Settled decisions become written guidance that people can find and cite.
- **No bloat.** Coverage checks stop the workflow when existing standards already apply.
- **A shared process.** A consult template used by both Information Development and UX Design feeds the workflow.
- **Standards that stay current.** Standards grow from real product decisions, not occasional cleanup projects.

<blockquote class="quote"><p>I trust Derika to always have the user and customer in mind when we are thinking through how best to teach someone about our solution.</p><footer><b>Product Manager</b> · performance review feedback</footer></blockquote>

## What I'd do next

- Run the assessment automatically when a consult is marked Approved or a merge request with UI string changes is merged.
- Add a shared word-choice page for rules, like terminology consistency, that apply to every element type.

## Related

- [How I use AI in content work](/concepts/ai-in-content-work/)
- [AI adoption: from 0% to every goal met](/case-studies/ai-adoption-framework/)
