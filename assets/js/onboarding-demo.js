/* Onboarding hub example: tabs, status tracking, progress */
{
  /* ----- onboarding demo ----- */
  const phases = {
    p1:{title:"Phase 1 · Week 1 — Access, orientation, and the big picture",mods:[
      {t:"1.1 Request core accounts (in this order)",pre:"Prerequisite: none",learn:"Request SSO first, then Slack and Confluence, then Jira and GitHub. GitHub access is granted through your SSO group, so requesting it early just creates a duplicate ticket.",q:["Which account must be active before you request GitHub?","Where do you check the status of an access request?"],a:["SSO group membership.","The IT service desk queue in Jira."]},
      {t:"1.2 Set up your local docs environment",pre:"Prerequisite: 1.1 complete",learn:"Clone the docs repository, install the site generator, and run a local preview. This is where you'll create every draft.",q:["Where do you create a new draft: the main branch or a feature branch?","What command previews the site locally?"],a:["Always a feature branch named for the Jira ticket.","The preview command in the repo README."]},
      {t:"1.3 Walk the documentation process",pre:"Prerequisite: read the Start Here tab",learn:"Follow one finished ticket from intake to publish and note the tool and owner at each step.",q:["Who approves technical accuracy?","What triggers a publish?"],a:["The product SME assigned to the ticket.","Merging an approved pull request to main runs the CI build."]},
      {t:"1.4 Meet your mentors",pre:"Prerequisite: none",learn:"30-minute 1:1s with your writing mentor, tooling mentor, and product SME. Bring your questions from 1.3.",q:["Who do you ask about a failed build?"],a:["Your tooling mentor (see Start Here)."]}
    ]},
    p2:{title:"Phase 2 · Days 2–30 — Guided practice",mods:[
      {t:"2.1 Style guide and content standards",pre:"Prerequisite: Phase 1 complete",learn:"Read the style guide and terminology list, then compare two published topics against it.",q:["Which term list wins if the style guide and the product UI disagree?"],a:["The product UI; flag the difference to your docs lead."]},
      {t:"2.2 First guided draft",pre:"Prerequisite: 2.1",learn:"Take a small, low-risk ticket. Draft on a branch, preview locally, and open a pull request with your writing mentor as reviewer.",q:["What must a pull request description include?"],a:["The Jira link, a summary of changes, and preview screenshots."]},
      {t:"2.3 Using AI in the docs workflow",pre:"Prerequisite: 2.2",learn:"Use the team's prompts and steering files to generate an outline, then verify every technical claim against the product.",q:["Who is accountable for accuracy in AI-assisted drafts?"],a:["The writer, always."]}
    ]},
    p3:{title:"Phase 3 · Days 31–90 — Independent ownership",mods:[
      {t:"3.1 Own a feature area",pre:"Prerequisite: Phase 2 complete",learn:"Take ownership of one feature area's documentation, including release notes and maintenance.",q:["When do you join the feature team's planning meetings?"],a:["From sprint planning onward, so docs are scoped with the feature."]},
      {t:"3.2 Improve something",pre:"Prerequisite: 3.1",learn:"Pick one gap you noticed during onboarding and propose a fix to the hub.",q:["Where do you submit onboarding improvements?"],a:["As a comment or pull request on this hub, tagged to the docs lead."]}
    ]}
  };
  const state = {};
  const li = xs => xs.map(x => '<li>' + x + '</li>').join('');
  Object.keys(phases).forEach(id => {
    const ph = phases[id];
    document.getElementById(id).innerHTML =
      '<p style="font-size:.93rem;margin-bottom:12px"><b>' + ph.title + '</b></p>' +
      '<div class="progress"><span id="' + id + '-lbl">0 of ' + ph.mods.length + ' complete</span><div class="bar"><i id="' + id + '-bar"></i></div></div>' +
      '<table class="mods"><thead><tr><th style="width:31%">Module</th><th style="width:18%">Status</th><th>Learn · Assess · Answer key</th></tr></thead><tbody>' +
      ph.mods.map((m, i) =>
        '<tr><td><b>' + m.t + '</b><br><span class="pre">' + m.pre + '</span></td>' +
        '<td><select data-k="' + id + '-' + i + '" data-p="' + id + '" aria-label="Status for ' + m.t + '"><option>Not started</option><option>In progress</option><option>Done</option></select></td>' +
        '<td><details><summary>Learn</summary><p>' + m.learn + '</p></details>' +
        '<details><summary>Assess</summary><ol>' + li(m.q) + '</ol></details>' +
        '<details><summary>Answer key</summary><ol>' + li(m.a) + '</ol></details></td></tr>'
      ).join('') + '</tbody></table>';
  });
  document.getElementById('demo').addEventListener('change', e => {
    const s = e.target; if (!s.dataset || !s.dataset.k) return;
    state[s.dataset.k] = s.value;
    s.className = s.value === 'Done' ? 's-done' : (s.value === 'In progress' ? 's-prog' : '');
    const p = s.dataset.p, n = phases[p].mods.length;
    let done = 0; for (let i = 0; i < n; i++) if (state[p + '-' + i] === 'Done') done++;
    document.getElementById(p + '-lbl').textContent = done + ' of ' + n + ' complete';
    document.getElementById(p + '-bar').style.width = (done / n * 100) + '%';
  });
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => { x.setAttribute('aria-selected', 'false'); document.getElementById(x.getAttribute('aria-controls')).hidden = true; });
    t.setAttribute('aria-selected', 'true');
    document.getElementById(t.getAttribute('aria-controls')).hidden = false;
  }));
}
