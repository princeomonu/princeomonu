// princeomonu.com/off: takes one person off the waitlist. The key in their mail says who; this page never shows a name or an address.
{
  const el = id => document.getElementById(id);
  // The key stays after the # sign, so it is never sent with a page address. It leaves the address bar at once.
  const t = new URLSearchParams(location.hash.slice(1)).get('t') || '';
  if (location.hash) history.replaceState(null, '', location.pathname);
  addEventListener('hashchange', () => location.reload());
  if (!t) { el('off').hidden = true; el('say').textContent = 'Open this page from the link in my email, and I’ll take you off the list.'; }
  el('off').onclick = async () => {
    el('off').disabled = true;
    let r = {};
    try { r = await (await fetch('/api/off', { method: 'POST', body: JSON.stringify({ t }), cache: 'no-store' })).json(); } catch {}
    if (r.ok) {
      el('title').textContent = 'You’re off the list.';
      el('say').textContent = 'Your details are gone from my waitlist, and I won’t write to you again.';
      el('off').hidden = true;
    } else {
      el('say').textContent = r.error || 'That didn’t work. Check your connection and press it again.';
      el('off').disabled = false;
    }
  };
}
