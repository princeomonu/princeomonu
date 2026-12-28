// The page for princeomonu.com/admin. It holds nothing about anyone: every name comes from /api/admin/list, which needs a session.
{
  const el = id => document.getElementById(id);
  const KINDS = ['Anime', 'AI drama', 'AI filmmaking', 'Action', 'Sci-fi', 'Fantasy', 'Something else'];
  let people = [], kind = '';

  async function call(path, body) {
    const r = await fetch('/api/admin/' + path, { method: body ? 'POST' : 'GET', body: body && JSON.stringify(body), cache: 'no-store', credentials: 'same-origin' });
    let data = {};
    try { data = await r.json(); } catch {}
    return { status: r.status, ok: r.ok && data.ok, ...data };
  }

  // The key stays after the # sign, so it is never sent with a page address. It leaves the address bar at once.
  const key = new URLSearchParams(location.hash.slice(1)).get('key');
  if (location.hash) history.replaceState(null, '', location.pathname);
  // A link opened in a tab that already shows this page only changes the part after #, so load it afresh.
  addEventListener('hashchange', () => location.reload());

  function door(say, link) {
    people = []; el('list').replaceChildren(); el('kinds').replaceChildren();
    el('room').hidden = true; el('door').hidden = false;
    if (say) el('say').textContent = say;
    el('enter').hidden = !link; el('ask').hidden = !!link;
  }

  el('ask').onclick = async () => {
    el('ask').disabled = true; el('say').textContent = 'Sending your link…';
    const r = await call('link', {}).catch(() => ({}));
    el('say').textContent = r.ok ? 'Your link is on its way. Open it from your email within 15 minutes.' : r.error || 'That didn’t work. Check your connection and try again.';
    el('ask').disabled = false;
  };
  el('enter').onclick = async () => {
    el('enter').disabled = true;
    const r = await call('enter', { key }).catch(() => null);
    el('enter').disabled = false;
    if (!r) { el('say').textContent = 'No connection. Press the button again.'; return; }
    if (r.status === 429 || r.status >= 500) { el('say').textContent = r.error || 'Something went wrong. Press the button again.'; return; }
    r.ok ? load() : door(r.error || 'This link didn’t work. Ask for a new one.');
  };
  el('leave').onclick = async () => {
    const r = await call('leave', {}).catch(() => null);
    r && (r.ok || r.status === 401) ? door('You’re signed out.') : el('note').textContent = 'Signing out didn’t work. Try again.';
  };

  // Nigerian numbers typed as 080… need 234 in front to open in WhatsApp.
  const wa = n => { const d = n.replace(/\D/g, ''); return /^0[789]\d{9}$/.test(d) ? '234' + d.slice(1) : d.replace(/^00/, ''); };
  const day = t => new Date(t).toLocaleString('en-GB', { timeZone: 'Africa/Lagos', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });
  const has = (p, k) => (p.kinds || '').split(', ').includes(k);
  const make = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
  const link = (text, href, cls) => { const a = make('a', text, cls); a.href = href; a.rel = 'noopener noreferrer'; return a; };

  function counts() {
    const n = KINDS.map(k => [k, people.filter(p => has(p, k)).length]).sort((a, b) => b[1] - a[1]);
    const most = Math.max(1, ...n.map(x => x[1]));
    el('want').hidden = !people.length;
    el('kinds').replaceChildren(...n.map(([k, c]) => {
      const b = make('button'), i = make('i');
      b.type = 'button'; b.setAttribute('aria-pressed', kind === k); i.style.width = c / most * 100 + '%';
      b.append(i, make('span', k), make('b', String(c)));
      b.onclick = () => { kind = kind === k ? '' : k; counts(); draw(); };
      return b;
    }));
  }
  function draw() {
    const q = el('find').value.trim().toLowerCase();
    const some = people.filter(p => (!kind || has(p, kind)) && (!q || [p.name, p.email, p.whatsapp, p.idea, p.kinds].join(' ').toLowerCase().includes(q)));
    el('none').hidden = !people.length || some.length > 0;
    el('list').replaceChildren(...some.map(p => {
      const li = make('li'), acts = make('div');
      li.append(make('h3', p.name), make('span', p.email));
      if (p.whatsapp) li.append(make('span', p.whatsapp));
      if (p.kinds) li.append(make('span', 'Wants to make: ' + p.kinds));
      if (p.idea) li.append(make('q', p.idea));
      li.append(make('small', 'Joined ' + day(p.created_at)));
      if (wa(p.whatsapp || '').length > 7) { const a = link('WhatsApp', 'https://wa.me/' + wa(p.whatsapp), 'btn wa'); a.target = '_blank'; acts.append(a); }
      acts.append(link('Email', 'mailto:' + encodeURIComponent(p.email).replace(/%40/g, '@'), 'btn'));
      li.append(acts);
      return li;
    }));
  }

  async function load() {
    el('again').disabled = true;
    const r = await call('list').catch(() => null);
    el('again').disabled = false;
    if (r?.status === 401) return door(key && !el('door').hidden ? '' : null, false);
    if (!r?.ok) {
      const text = r?.error || 'The list didn’t open. Check your connection and refresh.';
      if (el('room').hidden) door(text); else el('note').textContent = text;
      return;
    }
    people = r.people;
    el('door').hidden = true; el('room').hidden = false;
    el('count').textContent = people.length ? `${people.length} ${people.length === 1 ? 'person' : 'people'} joined` : 'Nobody has joined yet';
    el('note').textContent = '';
    el('find').hidden = el('copy').hidden = el('save').hidden = !people.length;
    counts(); draw();
  }

  // A cell that starts like a formula gets a quote mark in front, so a stranger's words can't run in Excel.
  const cell = v => { v = String(v ?? ''); if (/^[=+\-@\t\r]/.test(v) && !/^\+[\d ()-]+$/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
  el('save').onclick = () => {
    const head = ['Joined', 'Name', 'Email', 'WhatsApp', 'Wants to make', 'Idea'];
    const csv = '\ufeff' + [head, ...people.map(p => [p.created_at, p.name, p.email, p.whatsapp, p.kinds, p.idea])].map(r => r.map(cell).join(',')).join('\r\n');
    const a = link('', URL.createObjectURL(new Blob([csv], { type: 'text/csv' })));
    a.download = 'waitlist.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  };
  el('copy').onclick = () => navigator.clipboard.writeText(people.map(p => p.email).join(', ')).then(() => { el('note').textContent = 'All emails copied.'; }, () => { el('note').textContent = 'Copying didn’t work here.'; });
  el('again').onclick = load; el('find').oninput = draw;

  if (key) door('Press the button to finish signing in.', true); else load();
}
