/* AI adoption case study: scoring tracker and month-over-month heat map (fictional data) */
{
  const LEVELS = [
    { k: 'ns',  name: 'Not started', short: 'Not started', pts: 0 },
    { k: 'man', name: 'Manual', short: 'Manual', pts: 0 },
    { k: 'ta',  name: 'Traditional automation', short: 'Automation', pts: 0.2 },
    { k: 'aa',  name: 'AI-assisted', short: 'AI-assisted', pts: 0.5 },
    { k: 'ag',  name: 'AI-generated (human review)', short: 'AI-generated', pts: 0.8 },
    { k: 'au',  name: 'Autonomous', short: 'Autonomous', pts: 1 },
    { k: 'nr',  name: 'Not required', short: 'Not required', pts: null }
  ];
  const lv = k => LEVELS.find(l => l.k === k);
  const AREAS = [
    { name: 'Release notes', goal: 0.8 },
    { name: 'Solution overview', goal: 0.8 },
    { name: 'Install guide', goal: 0.8 },
    { name: 'Image alt text', goal: 0.5 }
  ];
  const PRESETS = {
    jan: [
      { sol: 'Atlas', owner: 'Amara', v: ['aa', 'man', 'man', 'aa'] },
      { sol: 'Beacon', owner: 'Jonah', v: ['ag', 'aa', 'aa', 'nr'] },
      { sol: 'Cobalt', owner: 'Priya', v: ['man', 'man', 'nr', 'man'] },
      { sol: 'Delta', owner: 'Mateo', v: ['aa', 'nr', 'ta', 'aa'] }
    ],
    aug: [
      { sol: 'Atlas', owner: 'Amara', v: ['ag', 'ag', 'ag', 'ag'] },
      { sol: 'Beacon', owner: 'Jonah', v: ['ag', 'ag', 'ag', 'nr'] },
      { sol: 'Cobalt', owner: 'Priya', v: ['ag', 'ag', 'nr', 'ag'] },
      { sol: 'Delta', owner: 'Mateo', v: ['ag', 'nr', 'ag', 'ag'] }
    ]
  };
  let rows = JSON.parse(JSON.stringify(PRESETS.jan));
  const table = document.getElementById('trkTable');
  const total = document.getElementById('trkTotal');
  const cls = k => ({ ag: 'lv-ai-gen', au: 'lv-ai-gen', aa: 'lv-ai-assist', ta: 'lv-auto', nr: 'lv-na' }[k] || '');
  const score = r => {
    let pts = 0, goal = 0;
    r.v.forEach((k, i) => { const l = lv(k); if (l.pts !== null) { pts += l.pts; goal += AREAS[i].goal; } });
    return { pts, goal, pct: goal ? Math.round(pts / goal * 100) : null };
  };
  const draw = () => {
    if (!table) return;
    const head = '<thead><tr><th>Solution</th><th>Adoption</th>' + AREAS.map(a => '<th>' + a.name + '<br><span class="muted">goal ' + a.goal + '</span></th>').join('') + '</tr></thead>';
    const body = rows.map((r, ri) => {
      const s = score(r);
      const cell = '<td class="score ' + (s.pct >= 100 ? 'met' : 'under') + '">' + (s.pct === null ? 'n/a' : s.pct + '%') + '<small>' + s.pts.toFixed(1) + ' of ' + s.goal.toFixed(1) + ' pts</small></td>';
      return '<tr><td>' + r.sol + '<small>' + r.owner + '</small></td>' + cell +
        r.v.map((k, ci) => '<td><select class="' + cls(k) + '" data-r="' + ri + '" data-c="' + ci + '" aria-label="' + r.sol + ' ' + AREAS[ci].name + '">' +
          LEVELS.map(l => '<option value="' + l.k + '"' + (l.k === k ? ' selected' : '') + '>' + l.short + '</option>').join('') + '</select></td>').join('') + '</tr>';
    }).join('');
    table.innerHTML = head + '<tbody>' + body + '</tbody>';
    const met = rows.filter(r => score(r).pct >= 100).length;
    total.innerHTML = '<b class="' + (met === rows.length ? 'met' : 'under') + '">' + met + ' of ' + rows.length + '</b>&nbsp;solutions at or above goal';
  };
  if (table) {
    table.addEventListener('change', e => {
      const s = e.target; if (!s.dataset.r) return;
      rows[+s.dataset.r].v[+s.dataset.c] = s.value; draw();
    });
    document.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
      rows = JSON.parse(JSON.stringify(PRESETS[b.dataset.preset])); draw(); if (window.markScroll) window.markScroll();
    }));
    draw();
  }

  /* ----- heat map ----- */
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August'];
  const DATA = [
    ['Atlas', [100, 100, 113, 108, 113, 113, 113, 100]],
    ['Beacon', [114, 114, 114, null, null, null, 116, 116]],
    ['Cobalt', [78, 78, 106, 91, 100, 79, 108, 105]],
    ['Delta', [65, 77, 100, 91, 85, 104, 108, 105]],
    ['Ember', [67, 67, 100, 100, 100, 95, 74, 100]],
    ['Falcon', [100, 100, 100, 13, 76, 71, 112, 100]],
    ['Garnet', [69, 41, 59, 94, 100, 100, 100, 106]],
    ['Harbor', [69, 50, 91, 100, 100, 100, null, 100]],
    ['Juniper', [0, 0, 13, 86, 100, 100, 100, 123]],
    ['Kestrel', [0, 0, 0, 100, 100, 94, null, 100]],
    ['Lumen', [87, 91, 91, 114, 90, 100, null, 104]],
    ['Meridian', [96, 66, 133, 103, null, 109, 113, 100]],
    ['Nova', [0, 113, 91, 100, 100, 109, 109, 105]],
    ['Onyx', [0, 0, 0, 0, 123, 160, 119, 123]],
    ['Quartz', [null, 50, 100, 100, 100, 110, 113, 109]]
  ];
  const grid = document.getElementById('heatGrid');
  const range = document.getElementById('month');
  const out = document.getElementById('monthOut');
  const sum = document.getElementById('heatSum');
  const zone = v => v === null ? 'zn' : v === 0 ? 'z0' : v < 70 ? 'z1' : v < 100 ? 'z2' : v < 120 ? 'z3' : 'z4';
  const heat = m => {
    out.textContent = MONTHS[m];
    grid.innerHTML = DATA.map(([n, vals]) => {
      const v = vals[m];
      const sym = v === null ? '–' : v >= 100 ? '✓' : v === 0 ? '✕' : '!';
      const label = v === null ? 'no release' : v >= 100 ? 'at or above goal' : v === 0 ? 'at 0%' : 'below goal';
      return '<div class="cell ' + zone(v) + '" aria-label="' + n + ': ' + (v === null ? 'no release' : v + '%, ' + label) + '"><b>' + n + '</b><span><em aria-hidden="true">' + sym + '</em>' + (v === null ? '—' : v + '%') + '</span></div>';
    }).join('');
    const vals = DATA.map(d => d[1][m]);
    const met = vals.filter(v => v !== null && v >= 100).length;
    const zero = vals.filter(v => v === 0).length;
    const active = vals.filter(v => v !== null).length;
    sum.innerHTML = '<span><b>' + met + '</b>of ' + active + ' active at or above goal</span><span><b>' + zero + '</b>at 0%</span>';
  };
  if (grid && range) {
    range.addEventListener('input', () => heat(+range.value));
    heat(0);
    const play = document.getElementById('play');
    let timer = null;
    play.addEventListener('click', () => {
      if (timer) { clearInterval(timer); timer = null; play.textContent = '▶ Play Jan → Aug'; return; }
      let m = 0; range.value = 0; heat(0); play.textContent = '❚❚ Pause';
      timer = setInterval(() => {
        m++; range.value = m; heat(m);
        if (m >= 7) { clearInterval(timer); timer = null; play.textContent = '▶ Play Jan → Aug'; }
      }, 700);
    });
  }
}
