// Counts visits to an example page. No names, no locations, no cookies. Open any page with ?me=1 to leave this device out (?me=0 puts it back).
(() => {
  try {
    const q = new URLSearchParams(location.search), L = localStorage, S = sessionStorage;
    if (q.has('me')) { q.get('me') === '0' ? L.removeItem('mine') : L.setItem('mine', '1'); history.replaceState(null, '', location.pathname + location.hash) }
    const shop = location.pathname.match(/^\/ideas\/([a-z0-9-]{1,30})\/(index\.html)?$/)?.[1];
    if (!shop || L.getItem('mine') || top !== self || navigator.webdriver || /headless|bot|crawl|spider|preview|scan/i.test(navigator.userAgent)) return;
    const now = Date.now(), k = 'visit-' + shop, old = JSON.parse(S.getItem(k) || 'null');
    const v = old && now - old.at < 18e5 ? old : { id: [...crypto.getRandomValues(new Uint8Array(8))].map(x => x.toString(16).padStart(2, '0')).join(''), at: now, back: L.getItem(k) ? 1 : 0, secs: 0 };
    let open = v === old, play = 0;
    const keep = () => S.setItem(k, JSON.stringify(v)), send = () => { keep(); navigator.sendBeacon('https://strayhart-owner.jaret-29d.workers.dev/seen', JSON.stringify({ s: shop, id: v.id, back: v.back, play, secs: v.secs })) };
    // a real visit is four seconds on screen; anything shorter is usually a machine checking the link
    setInterval(() => { if (document.hidden) return; v.secs++; if (!open && v.secs >= 4) { open = true; L.setItem(k, '1'); send() } }, 1000);
    const touch = e => { if (!e.isTrusted || play) return; play = 1; if (open) send() };
    for (const n of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(n, touch, { passive: true, capture: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden && open) send() });
  } catch { }
})();
