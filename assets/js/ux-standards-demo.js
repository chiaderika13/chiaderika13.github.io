/* UX standards case study: Step 0 impact assessment on fictional consults */
{
  const INPUTS = {
    a: {
      intro: 'Finalized consult for a fictional approval workflow. Status: Approved.',
      rows: [
        { el: 'Confirmation dialog', before: 'Submit?', after: 'Mark this request as ready?', why: 'Ask a clear question that names the action.', std: 'confirmation-messages.md', res: 'covered', note: 'Dialog prompt pattern already documented.' },
        { el: 'Dropdown options', before: 'Yes / No', after: 'Approve request · Decline request', why: 'Options should be verb phrases.', std: 'dropdown-options.md', res: 'covered', note: 'Verb-phrase pattern already documented.' }
      ]
    },
    b: {
      intro: 'Merged merge request for a fictional reporting feature. Three reviewers approved.',
      rows: [
        { el: 'Dropdown filter', before: 'All Releases', after: 'Any', why: 'Match other filters in the product.', std: 'dropdown-options.md', res: 'covered', note: 'Matches default-value guidance.' },
        { el: 'Section heading', before: 'Latest Release Records', after: 'Latest Records', why: 'Keep headings short.', std: 'section-headings-and-tab-names.md', res: 'covered', note: 'Conciseness principle (3–5 words).' },
        { el: 'Button', before: 'Go', after: 'Run Report', why: 'Describe the action.', std: 'buttons-and-links.md', res: 'covered', note: 'Button labels describe the action.' },
        { el: 'Placeholder', before: 'Text here', after: 'Search reports', why: 'Start with a verb.', std: 'placeholder-text.md', res: 'covered', note: 'Verb-first pattern.' },
        { el: 'Column header', before: 'Bot Response', after: 'Response', why: 'The feature may not always use a bot.', std: 'labels.md', res: 'gap', note: 'No rule on implementation vs. user-facing terms.' },
        { el: 'Label', before: 'Verdict', after: 'Result', why: 'Use the same word as the rest of the screen.', std: 'labels.md', res: 'gap', note: 'No rule on one term per concept.' }
      ]
    }
  };
  let cur = 'a', ran = false;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const table = document.getElementById('uxTable');
  const out = document.getElementById('uxOut');
  const status = document.getElementById('uxStatus');
  const intro = document.getElementById('uxIntro');
  const run = document.getElementById('uxRun');
  const chip = r => r.res === 'covered'
    ? '<span class="ux-chip ok">Covered</span>'
    : '<span class="ux-chip gap">Gap</span>';
  const draw = () => {
    const d = INPUTS[cur];
    intro.textContent = d.intro;
    table.innerHTML = '<thead><tr><th>#</th><th>UI element</th><th>Original → final</th><th>Reasoning</th><th>Standard</th><th>Outcome</th></tr></thead><tbody>' +
      d.rows.map((r, i) => '<tr data-i="' + i + '"><td>' + (i + 1) + '</td><td>' + esc(r.el) + '</td><td><span class="muted">' + esc(r.before) + '</span> → <b>' + esc(r.after) + '</b></td><td>' + esc(r.why) + '</td>' +
        '<td class="ux-std">' + (ran ? '<code>' + esc(r.std) + '</code>' : '<span class="muted">—</span>') + '</td>' +
        '<td class="ux-res">' + (ran ? chip(r) + '<small>' + esc(r.note) + '</small>' : '<span class="muted">Not run</span>') + '</td></tr>').join('') + '</tbody>';
  };
  const result = () => {
    const d = INPUTS[cur];
    const gaps = d.rows.filter(r => r.res === 'gap');
    const covered = d.rows.length - gaps.length;
    if (!gaps.length) {
      status.innerHTML = '<b class="met">' + covered + ' of ' + d.rows.length + ' Covered.</b> Workflow stops at Step 0.';
      out.innerHTML = '<div class="callout result"><span class="callout-title">No new standard needed</span><p>Existing standards fully cover these decisions. No redundant page was generated.</p></div>';
      return;
    }
    status.innerHTML = '<b class="met">' + covered + ' Covered</b> · <b class="under">' + gaps.length + ' Gap</b>. Steps 1–5 run for gaps only.';
    out.innerHTML =
      '<p class="ux-h">Generated update · <code>labels.md</code></p>' +
      '<pre class="ux-code"><span class="c">---</span>\n<span class="k">title</span>: <span class="s">Labels</span>\n<span class="k">source</span>: <span class="s">MR !142 (merged)</span>   <span class="c"># traceability</span>\n<span class="c">---</span>\n\n### General guidance\n\n<span class="v">+ - **Use user-facing terminology, not implementation-specific terminology.**</span>\n<span class="v">+   If the underlying technology may change, use a generic term ("Response").</span>\n<span class="v">+ - **Use one term per concept consistently.** Don\'t alternate between</span>\n<span class="v">+   "Verdict" and "Result" for the same thing.</span></pre>' +
      '<p class="ux-h">Commit message</p>' +
      '<pre class="ux-code">docs(labels): add user-facing terminology rules\n\nSource: MR !142, strings 5–6 (column header, label)</pre>';
  };
  if (table) {
    document.querySelectorAll('#uxdemo [data-input]').forEach(t => t.addEventListener('click', () => {
      document.querySelectorAll('#uxdemo [data-input]').forEach(x => x.setAttribute('aria-selected', 'false'));
      t.setAttribute('aria-selected', 'true');
      cur = t.dataset.input; ran = false; out.innerHTML = ''; status.textContent = ''; run.textContent = 'Run Step 0: impact assessment'; draw();
    }));
    run.addEventListener('click', () => {
      ran = true; run.textContent = 'Run again'; draw(); result(); if (window.markScroll) window.markScroll();
    });
    draw();
  }
}
