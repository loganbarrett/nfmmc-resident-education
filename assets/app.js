/* Resident Education: a static site. Pages are Markdown files listed in
 * site.json; quizzes are JSON. Routes live in the URL hash:
 *   #/                      home
 *   #/<section>             section overview
 *   #/<section>/<page>      a lesson page
 *   #/<section>/quiz        practice questions
 *   #/search?q=...          search
 * Nothing is sent anywhere: read pages, checklists and quiz answers are kept
 * in this browser's localStorage.
 */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = Markdown.esc;
  const main = $('#main');
  const nav = $('#nav');
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('re:' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('re:' + k, JSON.stringify(v)); } catch { /* private mode */ } }
  };
  let site = null;
  const cache = {};

  async function fetchText(url) {
    if (cache[url] !== undefined) return cache[url];
    const r = await fetch(url, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`Could not load ${url} (${r.status})`);
    return (cache[url] = await r.text());
  }
  async function fetchJSON(url) { return JSON.parse(await fetchText(url)); }

  // ── Portal link: site.json's portal_url, or the address the portal passed
  // when it opened this site (?portal=https://...), remembered in this browser.
  function setupPortalLink() {
    const params = new URLSearchParams(location.search);
    const passed = params.get('portal');
    if (passed && /^https?:\/\/[^\s"'<>]+$/i.test(passed)) {
      store.set('portal', passed.replace(/\/+$/, ''));
      params.delete('portal');
      const qs = params.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    }
    const url = site.portal_url || store.get('portal', '');
    const a = $('#portal-link');
    if (url) { a.href = url; a.hidden = false; } else a.hidden = true;
    return url;
  }

  function progress(section) {
    const read = store.get('read', {});
    const n = section.pages.filter(p => read[`${section.id}/${p.id}`]).length;
    return { n, of: section.pages.length };
  }

  // ── PGY tracks: a series slot may have `versions` {"1":{...},"2":{...},"3":{...}},
  // one per residency year; the reader's year (saved in this browser) picks which
  // version the schedule, nav and home page show. Shared slots have no versions.
  const YEARS = ['1', '2', '3'];
  const myYear = () => store.get('pgy', '');
  function applyYear() {
    const y = myYear() || '1';
    site.sections.forEach(s => {
      if (!s.slots) s.slots = s.pages;
      if (!s.slots.some(sl => sl.versions)) return;
      s.pages = s.slots.map(sl => sl.versions ? { ...sl, ...sl.versions[y], year: y } : sl);
    });
  }
  // Any version of any slot, by its id (for links to another year's session).
  function findVersion(s, id) {
    for (const sl of (s.slots || [])) for (const y of Object.keys(sl.versions || {}))
      if (sl.versions[y].id === id) return { ...sl, ...sl.versions[y], year: y };
    return null;
  }
  function yearPicker() {
    const y = myYear();
    return `<div class="year-pick" role="group" aria-label="Your residency year"><span>Your year:</span>${YEARS.map(k =>
      `<button type="button" class="yr${y === k ? ' on' : ''}" data-year="${k}" aria-pressed="${y === k}">PGY-${k}</button>`).join('')}
      ${y ? '' : '<small class="muted">Choose yours to see your sessions. LECOM students: PGY-1.</small>'}</div>`;
  }
  function wireYearPicker() {
    main.querySelectorAll('.year-pick .yr').forEach(b => b.onclick = () => { store.set('pgy', b.dataset.year); applyYear(); route(); });
  }

  // ── Dated sessions (the biweekly series)
  const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const shortDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const longDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  // A session opens on its date and is due the day before the next one (the last: 13 days later).
  const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  function dueDate(s, pg) {
    const dated = s.pages.filter(p => p.date), i = dated.findIndex(p => p.date === pg.date);
    return dated[i + 1] ? addDays(dated[i + 1].date, -1) : addDays(pg.date, 13);
  }
  function openSession(s) { const t = todayISO(); return s.pages.find(p => p.date && p.date <= t && t <= dueDate(s, p)) || null; }
  function nextSession(s) { const t = todayISO(); return s.pages.find(p => p.date && p.date > t) || null; }
  function sessionStatus(s, pg) {
    if (!pg.date) return '';
    const t = todayISO();
    if (pg.date > t) return 'upcoming';
    return t <= dueDate(s, pg) ? 'open' : 'closed';
  }
  const STATUS_LABEL = { open: 'Open now', closed: 'Closed', upcoming: 'Upcoming' };
  function ics(s) {
    const esc2 = t => String(t).replace(/[\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
    const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    const base = location.href.split('#')[0];
    const ev = s.pages.filter(p => p.date).map(p => {
      const d = p.date.replace(/-/g, '');
      const next = new Date(p.date + 'T12:00:00'); next.setDate(next.getDate() + 1);
      const d2 = `${next.getFullYear()}${String(next.getMonth() + 1).padStart(2, '0')}${String(next.getDate()).padStart(2, '0')}`;
      return ['BEGIN:VEVENT', `UID:${s.id}-${p.id}-${d}@resident-education`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${d2}`,
        `SUMMARY:${esc2(`${s.title} ${p.n ? '#' + p.n : ''} opens: ${p.title}`)}`, `DESCRIPTION:${esc2('Online session, about ' + (p.minutes || 60) + ' minutes. Complete by ' + longDate(dueDate(s, p)) + '. ' + base + '#/' + s.id + '/' + p.id)}`, 'END:VEVENT'].join('\r\n');
    });
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Resident Education//EN', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR'].join('\r\n') + '\r\n';
  }
  function downloadIcs(s) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics(s)], { type: 'text/calendar' }));
    a.download = `${s.id}-sessions.ics`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function renderNav(route) {
    const [sec, page] = route;
    nav.innerHTML = `<a class="nav-home${!sec ? ' active' : ''}" href="#/">Home</a>` + site.sections.map(s => {
      const open = s.id === sec;
      const p = progress(s);
      const read = store.get('read', {});
      return `<div class="nav-sec${open ? ' open' : ''}">
        <a class="nav-sec-title${open && !page ? ' active' : ''}" href="#/${s.id}">${esc(s.title)} <span class="pill">${p.n}/${p.of}</span></a>
        <ul>${s.pages.map(pg => `<li><a class="${open && page === pg.id ? 'active' : ''}" href="#/${s.id}/${pg.id}">${read[`${s.id}/${pg.id}`] ? '<span class="done" aria-label="read">✓</span>' : ''}${pg.date ? `<span class="nav-date${sessionStatus(s, pg) === 'open' ? ' is-next' : ''}">${shortDate(pg.date)}</span>` : ''}${esc(pg.title)}</a></li>`).join('')}
        ${s.quiz ? `<li><a class="quiz-link${open && page === 'quiz' ? ' active' : ''}" href="#/${s.id}/quiz">Practice questions</a></li>` : ''}</ul>
      </div>`;
    }).join('');
  }

  function home() {
    document.title = 'Resident Education · NFMMC Family Medicine';
    main.innerHTML = `
      <section class="hero">
        <h1>Resident Education</h1>
        <p>Everything a family medicine resident or rotating student needs to learn here, in one place: the Research &amp; Career Series, research, conference, boards and the program itself. Faculty add to it as the year goes on.</p>
        <div class="hero-actions">
          <a class="btn" href="#/program/welcome">New here? Start with week one</a>
          <a class="btn ghost" href="#/research/start">Plan your scholarly project</a>
        </div>
      </section>
      ${site.sections.some(s => (s.slots || []).some(sl => sl.versions)) ? yearPicker() : ''}
      ${site.sections.filter(s => s.pages.some(p => p.date)).map(s => {
        const op = openSession(s), nx = nextSession(s);
        return (op ? `<a class="next-up" href="#/${s.id}/${op.id}">
          <span class="next-label">Open now · ${esc(s.title)}${op.year ? ` · PGY-${op.year}` : ''}</span>
          <strong>${op.n ? `${op.n}. ` : ''}${esc(op.title)}</strong>
          <span>Complete by ${longDate(dueDate(s, op))}${op.minutes ? ` · about ${op.minutes} minutes` : ''}</span>
          <span class="next-cta">Start this session →</span></a>` : '') +
          (nx ? `<p class="next-small">Next session opens ${longDate(nx.date)}: <a href="#/${s.id}/${nx.id}">${nx.n ? `${nx.n}. ` : ''}${esc(nx.title)}</a></p>` : '');
      }).join('')}
      <div class="cards">${site.sections.map(s => {
        const p = progress(s);
        const pct = p.of ? Math.round(100 * p.n / p.of) : 0;
        return `<a class="card sec-${s.id}" href="#/${s.id}">
          <h2>${esc(s.title)}</h2>
          <p>${esc(s.blurb)}</p>
          <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${p.n} of ${p.of} pages read"><span style="width:${pct}%"></span></div>
          <small>${p.n} of ${p.of} pages read${s.quiz ? ' · practice questions' : ''}</small>
        </a>`;
      }).join('')}</div>
      <section class="upcoming" id="upcoming"></section>`;
    upcoming($('#upcoming'), 3);
    wireYearPicker();
  }

  async function section(s) {
    document.title = `${s.title} · Resident Education`;
    const read = store.get('read', {});
    if (s.pages.some(p => p.date)) {
      const intro = s.intro ? Markdown.render(await fetchText(s.intro)) : `<h1>${esc(s.title)}</h1><p class="lede">${esc(s.blurb)}</p>`;
      const tracked = (s.slots || []).some(sl => sl.versions);
      main.innerHTML = `<p class="crumbs"><a href="#/">Home</a></p><div class="prose">${intro}</div>
        ${tracked ? yearPicker() : ''}
        <div class="series-tools"><button class="btn ghost" id="ics">Add all sessions to my calendar</button>
          <span class="muted">${esc(s.day ? s.day + 's' : '')}${s.time ? ', ' + esc(s.time) : ''}${s.day || s.time ? ', every other week' : ''}</span></div>
        <div class="table-wrap"><table class="sessions"><thead><tr><th>#</th><th>Opens</th><th>Due</th><th>Session</th><th>Track</th><th></th></tr></thead><tbody>
        ${s.pages.map(pg => { const st = sessionStatus(s, pg); return `<tr class="st-${st}"><td>${pg.n || ''}</td><td>${pg.date ? shortDate(pg.date) : ''}</td><td>${pg.date ? shortDate(dueDate(s, pg)) : ''}</td>
          <td><a href="#/${s.id}/${pg.id}">${esc(pg.title)}</a>${tracked && !pg.versions ? ' <small class="muted">(all years)</small>' : ''}</td><td><small>${esc(pg.track || '')}</small></td>
          <td>${st ? `<span class="badge b-${st}">${STATUS_LABEL[st]}</span>` : ''}${read[`${s.id}/${pg.id}`] ? ' <span class="done">✓</span>' : ''}</td></tr>`; }).join('')}
        </tbody></table></div>`;
      $('#ics').onclick = () => downloadIcs(s);
      wireYearPicker();
      return;
    }
    main.innerHTML = `<p class="crumbs"><a href="#/">Home</a></p>
      <h1>${esc(s.title)}</h1><p class="lede">${esc(s.blurb)}</p>
      <ol class="toc">${s.pages.map(pg => `<li><a href="#/${s.id}/${pg.id}">${esc(pg.title)}</a>${read[`${s.id}/${pg.id}`] ? ' <span class="done">✓ read</span>' : ''}</li>`).join('')}</ol>
      ${s.quiz ? `<a class="btn" href="#/${s.id}/quiz">Practice questions</a>` : ''}`;
  }

  function submitCard(s, pg) {
    const due = pg.date ? longDate(dueDate(s, pg)) : '';
    const body = pg.form
      ? `<p>Sign in with your <strong>NFMMC Microsoft account</strong>. Your answers and your task go to the series lead, and count as your attendance for this session.</p>
         <p><a class="btn" href="${esc(pg.form)}" target="_blank" rel="noopener">Open the check-in form ↗</a></p>`
      : `<p>The check-in form for this session will be linked here. It's a Microsoft Form: you sign in with your NFMMC account, and it counts as your attendance.</p>`;
    return `<section class="submit-card"><h3 id="check-in">Your check-in form${due ? ` · due ${due}` : ''}</h3>${body}</section>`;
  }

  async function page(s, pg) {
    document.title = `${pg.title} · Resident Education`;
    main.innerHTML = '<p class="loading">Loading…</p>';
    let md = await fetchText(pg.file);
    if (pg.lesson && md.includes('{{lesson}}')) {
      const lesson = (await fetchText(pg.lesson))
        .replace(/^# .*\n/, '')                      // its own title
        .replace(/\n## Go deeper[\s\S]*$/, '\n')     // its links out
        .replace(/^(#{2,3}) /gm, '#$1 ');             // one level down inside the session
      md = md.replace('{{lesson}}', lesson);
    }
    const list = pg.year && pg.year !== (myYear() || '1') ? s.slots.map(sl => sl.versions ? { ...sl, ...sl.versions[pg.year] } : sl) : s.pages;
    const i = list.findIndex(p => p.id === pg.id);
    const prev = list[i - 1], next = list[i + 1];
    const key = `${s.id}/${pg.id}`;
    const read = store.get('read', {});
    main.innerHTML = `<p class="crumbs"><a href="#/">Home</a> › <a href="#/${s.id}">${esc(s.title)}</a></p>
      <article class="prose">${Markdown.render(md).replace('<p>{{submit}}</p>', submitCard(s, pg))}</article>
      <div id="sched"></div>
      <div class="page-foot">
        <label class="mark"><input type="checkbox" id="mark-read"${read[key] ? ' checked' : ''}> ${pg.date ? "I've finished this session" : "I've read this page"}</label>
        <div class="pager">
          ${prev ? `<a href="#/${s.id}/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
          ${next ? `<a href="#/${s.id}/${next.id}">${esc(next.title)} →</a>` : (s.quiz ? `<a href="#/${s.id}/quiz">Practice questions →</a>` : '<span></span>')}
        </div>
      </div>`;
    if (pg.date) {
      const st = sessionStatus(s, pg);
      const meta = document.createElement('p');
      meta.className = 'session-meta';
      meta.innerHTML = `${pg.n ? `Session ${pg.n} · ` : ''}Opens ${longDate(pg.date)} · complete by ${longDate(dueDate(s, pg))}${pg.minutes ? ` · about ${pg.minutes} minutes` : ''} <span class="badge b-${st}">${STATUS_LABEL[st]}</span>`;
      if (pg.versions) {
        meta.innerHTML += `<span class="yr-tabs">${YEARS.filter(k => pg.versions[k]).map(k => k === pg.year
          ? `<strong class="yr on">PGY-${k}</strong>` : `<a class="yr" href="#/${s.id}/${pg.versions[k].id}">PGY-${k}</a>`).join('')}</span>`;
      } else if ((s.slots || []).some(sl => sl.versions)) meta.innerHTML += ' <small class="muted">· for all years</small>';
      const h1 = main.querySelector('.prose h1');
      if (h1) h1.after(meta);
    }
    $('#mark-read').addEventListener('change', e => {
      const r = store.get('read', {}); if (e.target.checked) r[key] = new Date().toISOString(); else delete r[key];
      store.set('read', r); renderNav([s.id, pg.id]);
    });
    const checks = store.get('checks', {});
    main.querySelectorAll('input[data-check]').forEach(cb => {
      const k = `${key}:${cb.dataset.check}`;
      if (k in checks) cb.checked = checks[k];
      cb.addEventListener('change', () => { const c = store.get('checks', {}); c[k] = cb.checked; store.set('checks', c); });
    });
    if (pg.schedule) await schedule($('#sched'), pg.schedule);
    const portal = site.portal_url || store.get('portal', '');
    main.querySelectorAll('a[href^="portal:"]').forEach(a => {
      if (portal) { a.href = portal + a.getAttribute('href').slice(7); a.target = '_blank'; a.rel = 'noopener'; }
      else { a.removeAttribute('href'); a.classList.add('portal-off'); a.title = 'Open this site from the portal to make portal links work'; }
    });
  }

  // ── Conference schedule (content/didactics/schedule.json)
  async function loadSchedule(file) {
    const d = await fetchJSON(file);
    return (d.sessions || []).slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
  }
  function fmtDate(s) {
    const d = new Date(String(s).slice(0, 10) + 'T12:00:00');
    return isNaN(d) ? esc(String(s)) : d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  }
  function sessionRows(list) {
    return list.map(x => `<tr><td>${fmtDate(x.date)}${x.time ? `<br><small>${esc(x.time)}</small>` : ''}</td>
      <td><strong>${esc(x.topic || '')}</strong>${x.series ? `<br><small>${esc(x.series)}</small>` : ''}</td>
      <td>${esc(x.presenter || '')}</td>
      <td>${x.link ? `<a href="${esc(x.link)}" target="_blank" rel="noopener">Slides / reading</a>` : ''}</td></tr>`).join('');
  }
  async function schedule(el, file) {
    const all = await loadSchedule(file);
    const today = new Date().toISOString().slice(0, 10);
    const up = all.filter(x => String(x.date) >= today), past = all.filter(x => String(x.date) < today).reverse();
    const table = list => `<div class="table-wrap"><table><thead><tr><th>Date</th><th>Topic</th><th>Presenter</th><th></th></tr></thead><tbody>${sessionRows(list)}</tbody></table></div>`;
    el.innerHTML = `<h2>Upcoming</h2>${up.length ? table(up) : '<p class="muted">No sessions have been posted yet.</p>'}
      ${past.length ? `<details><summary>Past sessions (${past.length})</summary>${table(past)}</details>` : ''}`;
  }
  async function upcoming(el, n) {
    const pg = site.sections.flatMap(s => s.pages).find(p => p.schedule);
    if (!pg) return;
    try {
      const today = new Date().toISOString().slice(0, 10);
      const up = (await loadSchedule(pg.schedule)).filter(x => String(x.date) >= today).slice(0, n);
      if (!up.length) { el.innerHTML = ''; return; }   // nothing posted yet: no box
      el.innerHTML = `<h2>Coming up at conference</h2><div class="table-wrap"><table><tbody>${sessionRows(up)}</tbody></table></div>
        <p><a href="#/didactics/schedule">Full schedule →</a></p>`;
    } catch { el.innerHTML = ''; }
  }

  // ── Practice questions
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  async function quiz(s) {
    document.title = `Practice questions · ${s.title}`;
    main.innerHTML = '<p class="loading">Loading…</p>';
    const q = await fetchJSON(s.quiz);
    const key = 'quiz:' + s.id;
    const topics = [...new Set(q.questions.map(x => x.topic).filter(Boolean))].sort();
    let state = { topic: '', order: [], i: 0, picked: null, score: 0, answered: 0 };
    const hist = () => store.get(key, {});

    function start(topic, missedOnly) {
      const h = hist();
      let list = q.questions.filter(x => !topic || x.topic === topic);
      if (missedOnly) list = list.filter(x => h[x.id] === false);
      state = { topic, order: shuffle(list).map(x => x.id), i: 0, picked: null, score: 0, answered: 0 };
      draw();
    }
    function summary() {
      const h = hist();
      const done = q.questions.filter(x => x.id in h).length;
      const right = q.questions.filter(x => h[x.id] === true).length;
      const missed = q.questions.length - right - (q.questions.length - done);
      return { done, right, missed };
    }
    function intro() {
      const sm = summary();
      main.innerHTML = `<p class="crumbs"><a href="#/">Home</a> › <a href="#/${s.id}">${esc(s.title)}</a></p>
        <h1>${esc(q.title)}</h1>
        ${q.intro ? `<div class="prose">${Markdown.render(q.intro)}</div>` : ''}
        <p class="muted">${q.questions.length} questions. You've answered ${sm.done}; ${sm.right} right on your last try.</p>
        <div class="quiz-start">
          <label>Topic <select id="topic"><option value="">All topics</option>${topics.map(t => `<option>${esc(t)}</option>`).join('')}</select></label>
          <button class="btn" id="go">Start</button>
          ${sm.missed ? `<button class="btn ghost" id="missed">Retry the ${sm.missed} I missed</button>` : ''}
          ${sm.done ? '<button class="btn link" id="reset">Clear my answers</button>' : ''}
        </div>`;
      $('#go').onclick = () => start($('#topic').value, false);
      $('#missed') && ($('#missed').onclick = () => start('', true));
      $('#reset') && ($('#reset').onclick = () => { if (confirm('Clear your saved answers for these questions?')) { store.set(key, {}); intro(); } });
    }
    function draw() {
      if (state.i >= state.order.length) {
        main.innerHTML = `<p class="crumbs"><a href="#/">Home</a> › <a href="#/${s.id}">${esc(s.title)}</a></p>
          <h1>Done</h1><p class="big">${state.score} of ${state.answered} right.</p>
          <button class="btn" id="again">Back to the question list</button>`;
        $('#again').onclick = intro; return;
      }
      const item = q.questions.find(x => x.id === state.order[state.i]);
      const answered = state.picked !== null;
      main.innerHTML = `<p class="crumbs"><a href="#/">Home</a> › <a href="#/${s.id}">${esc(s.title)}</a> › <a href="#/${s.id}/quiz" id="quit">Practice questions</a></p>
        <p class="muted">Question ${state.i + 1} of ${state.order.length}${item.topic ? ' · ' + esc(item.topic) : ''}</p>
        <div class="q-stem prose">${Markdown.render(item.stem)}</div>
        <ol class="choices" type="A">${item.choices.map((c, k) => {
          let cls = '';
          if (answered) cls = k === item.answer ? 'right' : (k === state.picked ? 'wrong' : 'dim');
          return `<li><button class="choice ${cls}" data-k="${k}"${answered ? ' disabled' : ''}>${Markdown.render(c).replace(/^<p>|<\/p>$/g, '')}</button></li>`;
        }).join('')}</ol>
        ${answered ? `<div class="explain ${state.picked === item.answer ? 'ok' : 'no'}" role="status">
            <strong>${state.picked === item.answer ? 'Correct.' : `Not quite. The answer is ${String.fromCharCode(65 + item.answer)}.`}</strong>
            ${Markdown.render(item.explanation)}
            ${item.source ? `<p class="source">Source: ${Markdown.render(item.source).replace(/^<p>|<\/p>$/g, '')}</p>` : ''}
          </div>
          <button class="btn" id="next">${state.i + 1 < state.order.length ? 'Next question' : 'See my score'}</button>` : ''}`;
      $('#quit').onclick = e => { e.preventDefault(); intro(); };
      main.querySelectorAll('.choice').forEach(b => b.onclick = () => {
        state.picked = +b.dataset.k; state.answered++;
        const ok = state.picked === item.answer; if (ok) state.score++;
        const h = hist(); h[item.id] = ok; store.set(key, h);
        draw();
        $('.explain')?.focus?.();
      });
      $('#next') && ($('#next').onclick = () => { state.i++; state.picked = null; draw(); window.scrollTo(0, 0); });
    }
    intro();
  }

  // ── Search over every page and question
  let index = null;
  async function buildIndex() {
    if (index) return index;
    const items = [];
    for (const s of site.sections) {
      const all = (s.slots || s.pages).flatMap(sl => sl.versions ? Object.values(sl.versions).map(v => ({ ...sl, ...v })) : [sl]);
      for (const pg of all) {
        try { items.push({ href: `#/${s.id}/${pg.id}`, title: pg.title, where: s.title, text: (await fetchText(pg.file)).replace(/[#>*`|_\[\]()-]/g, ' ') }); } catch { /* skip */ }
      }
      if (s.quiz) {
        try { (await fetchJSON(s.quiz)).questions.forEach(x => items.push({ href: `#/${s.id}/quiz`, title: x.stem.split('\n')[0].slice(0, 110), where: `${s.title} · practice question`, text: [x.stem, ...x.choices, x.explanation, x.topic || ''].join(' ') })); } catch { /* skip */ }
      }
    }
    return (index = items);
  }
  async function search(q) {
    document.title = 'Search · Resident Education';
    $('#q').value = q;
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) { main.innerHTML = '<h1>Search</h1><p class="muted">Type in the search box above.</p>'; return; }
    main.innerHTML = '<p class="loading">Searching…</p>';
    const hits = (await buildIndex()).map(it => {
      const t = (it.title + ' ' + it.text).toLowerCase();
      if (!words.every(w => t.includes(w))) return null;
      const score = words.reduce((n, w) => n + (it.title.toLowerCase().includes(w) ? 5 : 0) + t.split(w).length - 1, 0);
      const at = it.text.toLowerCase().indexOf(words[0]);
      const snip = it.text.slice(Math.max(0, at - 70), at + 130).replace(/\s+/g, ' ').trim();
      return { ...it, score, snip };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 40);
    main.innerHTML = `<h1>Search: ${esc(q)}</h1>${hits.length ? `<ul class="hits">${hits.map(h => `<li><a href="${h.href}">${esc(h.title)}</a><small>${esc(h.where)}</small><p>…${esc(h.snip)}…</p></li>`).join('')}</ul>` : '<p class="muted">Nothing found.</p>'}`;
  }

  // ── Router
  async function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const [path, qs] = h.split('?');
    const parts = path.split('/').filter(Boolean);
    document.body.classList.remove('nav-open');
    $('.menu-btn').setAttribute('aria-expanded', 'false');
    try {
      if (parts[0] === 'search') { renderNav([]); await search(new URLSearchParams(qs).get('q') || ''); }
      else {
        $('#q').value = '';
        const s = site.sections.find(x => x.id === parts[0]);
        renderNav(s ? [s.id, parts[1]] : []);
        if (!s) home();
        else if (!parts[1]) await section(s);
        else if (parts[1] === 'quiz' && s.quiz) await quiz(s);
        else {
          const pg = s.pages.find(p => p.id === parts[1]) || findVersion(s, parts[1]);
          if (pg) await page(s, pg); else section(s);
        }
      }
    } catch (e) {
      main.innerHTML = `<h1>Something went wrong</h1><p>${esc(e.message)}</p><p><a href="#/">Back to the start</a></p>`;
    }
    const anchor = qs && new URLSearchParams(qs).get('at');
    if (anchor && document.getElementById(anchor)) document.getElementById(anchor).scrollIntoView();
    else window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  async function boot() {
    try { site = await fetchJSON('site.json'); }
    catch (e) { main.innerHTML = `<h1>The site could not load</h1><p>${esc(e.message)}. If you opened index.html straight from disk, serve the folder instead (see README).</p>`; return; }
    applyYear();
    setupPortalLink();
    let t;
    $('#q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { location.hash = '#/search?q=' + encodeURIComponent(e.target.value); }, 250); });
    $('.menu-btn').addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      $('.menu-btn').setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => {
      if (document.body.classList.contains('nav-open') && !e.target.closest('#nav, .menu-btn')) {
        document.body.classList.remove('nav-open'); $('.menu-btn').setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('nav-open'); });
    window.addEventListener('hashchange', route);
    route();
  }
  boot();
})();
