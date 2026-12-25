// Console Home – live update for the other Steam windows (menus, sign-in window):
// uses the downloaded global.css / vars.js when a newer version is installed
// from the theme settings (see the top of console.js).
(() => {
    if (window.__chVarsOta) return;
    const VERSION = /*@VER*/'1.18.0';
    const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
    const cmp = (a, b) => {
        const pa = String(a).split('.').map(n => parseInt(n, 10) || 0), pb = String(b).split('.').map(n => parseInt(n, 10) || 0);
        for (let i = 0; i < Math.max(pa.length, pb.length); i++) { const d = (pa[i] || 0) - (pb[i] || 0); if (d) return d > 0 ? 1 : -1; }
        return 0;
    };
    let st = null;
    try { st = JSON.parse(get('consoleHome.ota') || 'null'); } catch (e) { st = null; }
    if (!st || st.bad || cmp(st.version, VERSION) <= 0) return;
    window.__chVarsOta = st.version;
    const css = get('consoleHome.ota.f.global.css');
    if (css && !document.getElementById('ch-ota-global.css')) {
        const style = document.createElement('style');
        style.id = 'ch-ota-global.css';
        style.textContent = css;
        const put = () => (document.head || document.documentElement).appendChild(style);
        const isOld = n => n && n.tagName === 'LINK' && /\/v1\/themes\/.*\/global\.css([?#]|$)/.test(n.href || '');
        const off = l => { l.disabled = true; l.media = 'not all'; };
        put();
        document.querySelectorAll('link').forEach(l => { if (isOld(l)) off(l); });
        new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => { if (isOld(n)) { off(n); put(); } })))
            .observe(document.documentElement, { childList: true, subtree: true });
    }
    const js = get('consoleHome.ota.f.vars.js');
    if (js) { try { (0, eval)(js); window.__chVarsDone = true; } catch (e) { /* the installed copy below still runs */ } }
})();
// Console Home – applies the colours chosen in the theme settings to every Steam
// window (menus, sign-in window, ...). The main window's console.js does the same
// and also updates them live; here they are applied once when a window opens.
(() => {
    if (window.__chVarsDone) return;   // the downloaded copy already did this
    try {
        const s = JSON.parse(localStorage.getItem('consoleHome.settings') || '{}') || {};
        const hexToRgb = h => {
            const m = /^#?([0-9a-f]{6})$/i.exec(h || '');
            if (!m) return null;
            const n = parseInt(m[1], 16);
            return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
        };
        const shade = (c, k) => c.map(v => Math.max(0, Math.min(255, Math.round(v * k))));
        const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
        const str = c => c.join(', ');
        const bg = hexToRgb(s.colorBg) || [104, 111, 120];      // default: grey #686f78
        let glow = hexToRgb(s.colorGlow) || [195, 201, 209];     // default: light grey #c3c9d1
        if (s.colorGlow === '#78aaff' && s.colorBg !== '#0b1d4d') glow = [195, 201, 209];
        const top = Math.max(1, ...bg);
        const vars = {
            '--ch-accent': hexToRgb(s.colorAccent) ? s.colorAccent : '#ffffff',
            '--ch-glow': str(glow),
            '--chx-star': str(mix(glow, [255, 255, 255], 0.55)),
            '--chx-base': str(shade(bg, 0.25)),
            '--chx-deep': str(shade(bg, 0.45)),
            '--chx-mid': str(bg),
            '--chx-soft': str(shade(bg, Math.max(1, Math.min(1.3, 150 / top)))),
            '--chx-light': str(shade(bg, Math.max(1, Math.min(2.2, 175 / top)))),
        };
        const root = document.documentElement;
        Object.keys(vars).forEach(k => root.style.setProperty(k, vars[k]));
    } catch (e) { /* storage not available in this window: CSS defaults apply */ }
})();
// Console Home – the chosen languages, in these windows too. With Steam in Arabic, the sign-in window (which
// opens before the main one) puts Steam's own Arabic texts in place: console.js keeps that code ready.
(() => {
    if (window.__chVarsDone) return;
    let set = {};
    try { set = JSON.parse(localStorage.getItem('consoleHome.settings') || '{}') || {}; } catch (e) { /* first start */ }
    const lang = set.lang || '';
    const h = document.documentElement;
    h.setAttribute('data-ch-lang', lang === 'en' ? 'en' : 'ar');
    h.style.setProperty('--ch-dir', lang === 'en' ? 'ltr' : 'rtl');
    if ((set.steamLang || lang) !== 'ar') return;      // Steam's own language is a choice of its own since 1.18
    try {
        const O = window.opener, code = localStorage.getItem('consoleHome.arCode');
        if (O && O.SteamClient && code && !O.__chAr) {
            new O.Function(code)();
            if (O.__chAr && !/(Menu|Supernav)$/.test(document.title)) O.__chAr.early = 1;      // the main window goes over it again
        }
    } catch (e) { /* the main window does it when it opens */ }
})();
