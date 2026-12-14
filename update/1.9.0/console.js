// ---------- Live updates ----------
// The theme can update itself without a reinstall: publish.bat (in the publisher kit)
// signs a new version and puts it online; here it is checked, downloaded, verified
// (ECDSA P-256 signature + SHA-256 of every file) and kept in this PC's Steam storage.
// On the next start the newer copy runs in place of the files on disk.
// Safety: only files signed with the author's key are accepted, and a copy that keeps
// failing to start is dropped by itself (back to the installed files).
// The three values below are written by publish.ps1 – do not edit them by hand.
(() => {
    const VERSION = /*@VER*/'1.9.0';
    const FEED = /*@FEED*/'https://raw.githubusercontent.com/ZZxx1923/new/main/update/';
    const PUBKEY = /*@KEY*/'BJO33qOTVjlOtqAJvS5txPYLjfItb12frJo8B8Nck7ZAhUdBANEqqApEvj940s68IpI6ElKwFuQ53jR2T/y9Aa4=';
    const K_STATE = 'consoleHome.ota';          // the downloaded update: {version, date, notes, files, tries, bad}
    const K_FILE = 'consoleHome.ota.f.';        // + file name → file text
    const K_CHECK = 'consoleHome.ota.check';    // last check: {at, version, manifest}
    const LIVE = ['console.js', 'console.css', 'global.css', 'vars.js'];
    const MAX_TRIES = 3;                        // starts in a row that did not get going → drop the update

    const nested = window.__chOtaBoot;          // set when this copy *is* a downloaded update being run
    const store = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { localStorage.setItem(k, v); },
        del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } },
        json(k) { try { return JSON.parse(store.get(k) || 'null'); } catch (e) { return null; } },
    };
    const cmp = (a, b) => {
        const pa = String(a || '0').split('.').map(n => parseInt(n, 10) || 0);
        const pb = String(b || '0').split('.').map(n => parseInt(n, 10) || 0);
        for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
            const d = (pa[i] || 0) - (pb[i] || 0);
            if (d) return d > 0 ? 1 : -1;
        }
        return 0;
    };
    function clearUpdate() { LIVE.forEach(f => store.del(K_FILE + f)); store.del(K_STATE); }

    // ----- CSS: swap the installed stylesheet for the downloaded one -----
    const themeLink = name => node => node && node.tagName === 'LINK' && /\/v1\/themes\//.test(node.href || '') && new RegExp('/' + name.replace('.', '\\.') + '([?#]|$)').test(node.href);
    function applyCss(name) {
        const css = store.get(K_FILE + name);
        if (!css || document.getElementById('ch-ota-' + name)) return false;
        const style = document.createElement('style');
        style.id = 'ch-ota-' + name;
        style.textContent = css;
        const put = () => (document.head || document.documentElement).appendChild(style);
        put();
        const isOld = themeLink(name);
        const off = l => { l.disabled = true; l.media = 'not all'; l.dataset.chOtaOff = '1'; };
        document.querySelectorAll('link').forEach(l => { if (isOld(l)) off(l); });
        // Millennium may add its stylesheet after us: switch it off too, and keep ours last.
        new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
            if (isOld(n)) { off(n); put(); }
        }))).observe(document.documentElement, { childList: true, subtree: true });
        return true;
    }
    function removeCss() {
        document.querySelectorAll('style[id^="ch-ota-"]').forEach(s => s.remove());
        document.querySelectorAll('link[data-ch-ota-off]').forEach(l => { l.disabled = false; l.media = ''; delete l.dataset.chOtaOff; });
    }

    // ----- Start: run the downloaded copy instead of this one -----
    if (!nested && !window.__chUpdate) {
        const st = store.json(K_STATE);
        if (st && cmp(st.version, VERSION) <= 0) clearUpdate();          // a full install caught up: not needed any more
        else if (st && !st.bad) {
            const js = store.get(K_FILE + 'console.js');
            st.tries = (st.tries || 0) + 1;
            if (st.tries > MAX_TRIES) { st.bad = 'لم يشتغل بعد ' + MAX_TRIES + ' محاولات'; st.tries = 0; }
            try { store.set(K_STATE, JSON.stringify(st)); } catch (e) { /* ignore */ }
            if (!st.bad && js) {
                window.__chOtaClaim = st.version;      // the other copies stand aside for this version
                window.__chOtaBoot = { version: st.version, base: VERSION };
                applyCss('console.css');
                applyCss('global.css');
                try { (0, eval)(js + '\n//# sourceURL=console-home-' + st.version + '.js'); }
                catch (e) {
                    // Could not run: back to the installed files, remember why.
                    st.bad = String(e && e.message || e);
                    try { store.set(K_STATE, JSON.stringify(st)); } catch (e2) { /* ignore */ }
                    delete window.__chOtaClaim; delete window.__chOtaBoot; delete window.__chUpdate;
                    window.__consoleHomeLoaded = false; window.__chDownloadsLoaded = false;
                    removeCss();
                }
            }
        }
    }
    if (window.__chUpdate) return;      // the downloaded copy set everything up

    // ----- Signature and hashes -----
    const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    const utf8 = s => new TextEncoder().encode(s);
    async function verify(text, sig) {
        if (!PUBKEY) throw new Error('ما فيه مفتاح تحقق في هذي النسخة');
        const key = await crypto.subtle.importKey('raw', b64(PUBKEY), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
        return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, b64(sig), utf8(text));
    }
    async function getText(url) {
        const ctl = new AbortController();
        const t = setTimeout(() => ctl.abort(), 20000);
        try {
            const r = await fetch(url, { cache: 'no-store', signal: ctl.signal });
            if (!r.ok) throw new Error('السيرفر رد بـ ' + r.status);
            return await r.text();
        } catch (e) {
            if (e.name === 'AbortError') throw new Error('الاتصال بطيء، جرّب بعدين');
            throw e;
        } finally { clearTimeout(t); }
    }
    const fileUrl = (version, name) => FEED + encodeURIComponent(version) + '/' + encodeURIComponent(name);

    const running = nested ? nested.version : VERSION;
    const base = nested ? nested.base : VERSION;
    // The copy got going: reset the failed-start counter a little after start.
    if (nested) setTimeout(() => {
        const st = store.json(K_STATE);
        if (st && st.version === running && st.tries) { st.tries = 0; try { store.set(K_STATE, JSON.stringify(st)); } catch (e) { /* ignore */ } }
    }, 20000);

    const listeners = new Set();
    const emit = () => listeners.forEach(f => { try { f(api.state()); } catch (e) { /* ignore */ } });

    const api = {
        running, base, feed: FEED,
        configured: !!(FEED && PUBKEY),
        live: !!nested,
        cmp,
        on(f) { listeners.add(f); return () => listeners.delete(f); },
        state() {
            const st = store.json(K_STATE);
            const last = store.json(K_CHECK);
            const avail = last && last.manifest && cmp(last.manifest.version, running) > 0 ? last.manifest : null;
            return {
                running, base, live: !!nested, configured: api.configured,
                lastCheck: last ? last.at : 0,
                available: avail,
                downloaded: st && !st.bad && cmp(st.version, running) > 0 ? st : null,   // waits for a restart
                failed: st && st.bad ? st : null,
                busy: api.busy || '',
            };
        },
        // Check the feed. Returns the newer version's details, or null when up to date.
        async check() {
            if (!api.configured) throw new Error('مصدر التحديثات مو مضبوط في هذي النسخة');
            api.busy = 'check'; emit();
            try {
                const raw = await getText(FEED + 'update.json?t=' + Date.now());
                let pkg;
                try { pkg = JSON.parse(raw); } catch (e) { throw new Error('ملف التحديث خربان'); }
                if (!pkg || typeof pkg.manifest !== 'string' || typeof pkg.sig !== 'string') throw new Error('ملف التحديث ناقص');
                if (!(await verify(pkg.manifest, pkg.sig))) throw new Error('توقيع التحديث غلط — ما راح يتثبّت');
                const m = JSON.parse(pkg.manifest);
                if (m.name !== 'Console Home' || !m.version || !m.files) throw new Error('ملف التحديث مو لهذا الثيم');
                store.set(K_CHECK, JSON.stringify({ at: Date.now(), version: m.version, manifest: m }));
                return cmp(m.version, running) > 0 ? m : null;
            } finally { api.busy = ''; emit(); }
        },
        // Download every file, check its hash, then keep them all at once.
        async install(m, onProgress) {
            if (!m) { const s = api.state(); m = s.available; }
            if (!m) throw new Error('ما فيه تحديث');
            api.busy = 'install'; emit();
            try {
                const names = Object.keys(m.files).filter(n => LIVE.includes(n));
                if (!names.includes('console.js')) throw new Error('التحديث ناقص');
                const total = names.reduce((a, n) => a + (m.files[n].size || 1), 0);
                let done = 0;
                const got = {};
                for (const n of names) {
                    const text = await getText(fileUrl(m.version, n) + '?t=' + Date.now());
                    const sum = hex(await crypto.subtle.digest('SHA-256', utf8(text)));
                    if (sum !== m.files[n].sha256) throw new Error('الملف ' + n + ' وصل ناقص أو متغيّر');
                    got[n] = text;
                    done += m.files[n].size || 1;
                    if (onProgress) onProgress(done / total, n);
                }
                clearUpdate();
                try {
                    names.forEach(n => store.set(K_FILE + n, got[n]));
                    store.set(K_STATE, JSON.stringify({ version: m.version, date: m.date || '', notes: m.notes || [], files: names, zip: m.zip || '', at: Date.now(), tries: 0 }));
                } catch (e) { clearUpdate(); throw new Error('ما فيه مساحة كافية لحفظ التحديث'); }
                return true;
            } finally { api.busy = ''; emit(); }
        },
        // Back to the files installed on disk.
        rollback() { clearUpdate(); emit(); },
        forgetFailure() { const st = store.json(K_STATE); if (st && st.bad) clearUpdate(); emit(); },
        // Reload Steam's interface so the update runs now.
        restart() {
            const tryCall = f => { try { f(); return true; } catch (e) { return false; } };
            const o = (() => { try { return window.opener; } catch (e) { return null; } })();
            if (o && o.SteamClient && o.SteamClient.Browser && o.SteamClient.Browser.RestartJSContext && tryCall(() => o.SteamClient.Browser.RestartJSContext())) return;
            if (window.SteamClient && SteamClient.Browser && SteamClient.Browser.RestartJSContext && tryCall(() => SteamClient.Browser.RestartJSContext())) return;
            location.reload();
        },
        openExternal(url) {
            try { window.opener.SteamClient.System.OpenInSystemBrowser(url); return; } catch (e) { /* next */ }
            try { window.opener.SteamClient.URL.ExecuteSteamURL('steam://openurl_external/' + url); return; } catch (e) { /* next */ }
            window.open(url, '_blank');
        },
    };
    window.__chUpdate = api;
})();

// Console Home – console-style Steam: library home, boot & launch animations,
// control center and a single settings page. Runs in the main Steam window;
// Steam's data comes from window.opener (SharedJSContext).
(() => {
    if (window.__chOtaClaim && window.__chOtaClaim !== /*@VER*/'1.9.0') return;   // a downloaded update runs instead
    if (window.__consoleHomeLoaded) return;
    window.__consoleHomeLoaded = true;

    const CDN = 'https://shared.steamstatic.com/store_item_assets/steam/apps/';
    const LOCAL = 'https://steamloopback.host/assets/';
    const SETTINGS_KEY = 'consoleHome.settings';
    const FILTERS = [
        { id: 'all', label: 'الكل' },
        { id: 'installed', label: 'المثبّتة' },
        { id: 'recent', label: 'لعبتها مؤخرًا' },
    ];
    // Old accent ids (v1.2) → colour, used to carry over a saved choice.
    const ACCENTS = [
        { id: 'white', color: '#ffffff' }, { id: 'blue', color: '#4d8dff' }, { id: 'purple', color: '#a77bff' },
        { id: 'gold', color: '#ffcc4d' }, { id: 'green', color: '#3ddc84' }, { id: 'red', color: '#ff5a5f' },
    ];
    // Ready-made colour themes: background, glow/stars, accent.
    const PALETTES = [
        { id: 'gray', label: 'رمادي', bg: '#686f78', glow: '#c3c9d1', accent: '#ffffff' },
        { id: 'graphite', label: 'رمادي غامق', bg: '#1b1f27', glow: '#b8bec8', accent: '#ffffff' },
        { id: 'blue', label: 'أزرق', bg: '#0b1d4d', glow: '#78aaff', accent: '#ffffff' },
        { id: 'purple', label: 'بنفسجي', bg: '#260f4d', glow: '#b48cff', accent: '#ffffff' },
        { id: 'red', label: 'أحمر', bg: '#4a0b16', glow: '#ff7a8a', accent: '#ffffff' },
        { id: 'green', label: 'أخضر', bg: '#0a3a2a', glow: '#5ee0a0', accent: '#ffffff' },
        { id: 'gold', label: 'ذهبي', bg: '#1f1706', glow: '#ffcc4d', accent: '#ffcc4d' },
    ];
    const SIZES = { small: [112, 168, 146, 219], medium: [132, 198, 172, 258], large: [156, 234, 200, 300] };
    const DEFAULTS = {
        bootEnabled: true,
        bootImageMode: 'video',     // 'video' (the intro clip) | 'account' (my Steam picture) | 'custom' (a picture from this PC)
        bootImage: '',              // data URL for 'custom'
        bootTitle: 'CONSOLE HOME',
        bootSubtitle: 'مرحبًا بك',
        launchEnabled: true,
        sound: true,
        volume: 70,                 // 0..100
        colorAccent: '#ffffff',     // focus ring, highlights
        colorBg: '#686f78',         // main theme colour (darker/lighter shades are derived) – grey
        colorGlow: '#c3c9d1',       // glow, stars and particles – light grey
        view: 'row',
        tileSize: 'medium',
        showClock: true,
        showProfile: true,
        hideSpacewar: false,
        updAutoCheck: true,
        updAutoInstall: false,
    };

    // ---------- Settings storage ----------
    function readStore(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function writeStore(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
    function loadSettings() {
        let s = {};
        try { s = JSON.parse(readStore(SETTINGS_KEY) || '{}') || {}; } catch (e) { s = {}; }
        // Carry over choices saved by older versions.
        if (s.view == null && readStore('consoleHome.view')) s.view = readStore('consoleHome.view');
        if (s.sound == null && readStore('consoleHome.mute') === '1') s.sound = false;
        if (!s.colorAccent && s.accent) { const a = ACCENTS.find(x => x.id === s.accent); if (a) s.colorAccent = a.color; }
        delete s.accent;
        if (!s.bootImageMode) s.bootImageMode = s.bootImage ? 'custom' : 'duck';
        // v2: grey is the default colour; the boot picture is the user's choice again
        // (the account picture now shows in the "Logging in" window instead).
        if ((s.v || 0) < 2) {
            if (s.bootImageMode === 'account') s.bootImageMode = s.bootImage ? 'custom' : 'duck';
            if (!s.colorBg || (s.colorBg === '#0b1d4d' && s.colorGlow === '#78aaff')) {
                s.colorBg = DEFAULTS.colorBg;
                s.colorGlow = DEFAULTS.colorGlow;
                s.colorAccent = s.colorAccent || DEFAULTS.colorAccent;
            }
            s.v = 2;
        }
        // v3: grey (#686f78) is the default; a grey background with the old blue
        // glow left over gets a grey glow, so nothing stays blue.
        if (s.v < 3) {
            if (s.colorBg === '#1b1f27' && s.colorGlow === '#a9bcd8') { s.colorBg = DEFAULTS.colorBg; s.colorGlow = DEFAULTS.colorGlow; }
            if (s.colorGlow === '#78aaff' && s.colorBg !== '#0b1d4d') s.colorGlow = DEFAULTS.colorGlow;
            s.v = 3;
        }
        // v4: one boot choice: the intro video, my account picture or a picture from this PC
        // (the video used to be a separate switch; the drawn duck is no longer offered).
        if (s.v < 4) {
            if (s.bootVideo !== false) {
                s.bootPicMode = s.bootImageMode === 'custom' && s.bootImage ? 'custom' : 'account';
                s.bootImageMode = 'video';
            }
            s.v = 4;
        }
        delete s.bootVideo;
        if (s.bootImageMode === 'duck') s.bootImageMode = s.bootImage ? 'custom' : 'account';
        return Object.assign({}, DEFAULTS, s);
    }
    const CFG = loadSettings();
    function saveSettings() { return writeStore(SETTINGS_KEY, JSON.stringify(CFG)); }
    saveSettings();   // store any carried-over / upgraded settings right away

    const S = {
        games: [],
        list: [],
        index: 0,
        zone: 'tiles',      // 'tiles' | 'actions' | 'cc' | 'settings'
        action: 0,
        filter: 'all',
        mode: 'console',    // always open in the console view
        heroLayer: 0,
        sig: '',
    };

    const opener = () => { try { return window.opener; } catch (e) { return null; } };
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

    // ---------- Sound (generated in code, no audio files) ----------
    let audio = null;
    const vol = v => v * (CFG.volume / 100);
    function ctx() {
        try {
            audio = audio || new AudioContext();
            if (audio.state === 'suspended') audio.resume();
            return audio;
        } catch (e) { return null; }
    }
    function blip(freq, dur, v) {
        if (!CFG.sound) return;
        const a = ctx(); if (!a) return;
        const o = a.createOscillator(), g = a.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, a.currentTime);
        o.frequency.exponentialRampToValueAtTime(freq * 1.25, a.currentTime + dur);
        g.gain.setValueAtTime(Math.max(0.0001, vol(v)), a.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
        o.connect(g).connect(a.destination);
        o.start();
        o.stop(a.currentTime + dur + 0.02);
    }
    const sMove = () => blip(880, 0.06, 0.035);
    const sSelect = () => { blip(660, 0.09, 0.06); setTimeout(() => blip(990, 0.12, 0.05), 70); };
    const sBack = () => blip(520, 0.08, 0.04);

    function padChord(freqs, attack, hold, release, v) {
        if (!CFG.sound) return;
        const a = ctx(); if (!a) return;
        const t = a.currentTime;
        const peak = Math.max(0.0002, vol(v));
        const master = a.createGain();
        master.gain.setValueAtTime(0.0001, t);
        master.gain.exponentialRampToValueAtTime(peak, t + attack);
        master.gain.setValueAtTime(peak, t + attack + hold);
        master.gain.exponentialRampToValueAtTime(0.0001, t + attack + hold + release);
        const lp = a.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(600, t);
        lp.frequency.exponentialRampToValueAtTime(4200, t + attack + hold);
        master.connect(lp).connect(a.destination);
        freqs.forEach((f, i) => {
            ['sine', 'triangle'].forEach((type, j) => {
                const o = a.createOscillator();
                o.type = type;
                o.frequency.value = f * (j ? 1.003 : 1);
                const g = a.createGain();
                g.gain.value = (j ? 0.35 : 0.6) / freqs.length;
                o.connect(g).connect(master);
                o.start(t + i * 0.06);
                o.stop(t + attack + hold + release + 0.1);
            });
        });
    }
    function bells(notes, gap, v) {
        if (!CFG.sound) return;
        const a = ctx(); if (!a) return;
        notes.forEach((f, i) => {
            const t = a.currentTime + i * gap;
            const o = a.createOscillator(), g = a.createGain();
            o.type = 'sine';
            o.frequency.value = f;
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol(v)), t + 0.01);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
            o.connect(g).connect(a.destination);
            o.start(t);
            o.stop(t + 1.5);
        });
    }
    function whoosh(dur, v) {
        if (!CFG.sound) return;
        const a = ctx(); if (!a) return;
        const len = Math.floor(a.sampleRate * dur);
        const buf = a.createBuffer(1, len, a.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        const src = a.createBufferSource();
        src.buffer = buf;
        const bp = a.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.value = 0.8;
        const t = a.currentTime;
        bp.frequency.setValueAtTime(300, t);
        bp.frequency.exponentialRampToValueAtTime(5000, t + dur);
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol(v)), t + dur * 0.6);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(bp).connect(g).connect(a.destination);
        src.start(t);
    }

    // ---------- Data ----------
    function loadGames(force) {
        const o = opener();
        const cs = o && o.collectionStore;
        const apps = cs && cs.allGamesCollection && cs.allGamesCollection.allApps;
        if (!apps || !apps.length) return false;
        const sig = apps.length + ':' + apps.map(a => a.appid + (a.installed ? 'i' : '') + a.rt_last_time_played).join(',');
        if (sig === S.sig && !force) return true;
        S.sig = sig;
        S.games = apps.map(a => ({
            appid: a.appid,
            gameid: a.m_gameid || String(a.appid),
            name: a.display_name || ('App ' + a.appid),
            installed: !!a.installed,
            lastPlayed: a.rt_last_time_played || 0,
            minutes: a.minutes_playtime_forever || 0,
            capsule: a.library_capsule_filename || '',
            sizeOnDisk: a.size_on_disk || 0,
            raw: a,
        // Installed games first, then the rest; each part by last played, then name.
        })).sort((x, y) => (y.installed - x.installed) || (y.lastPlayed - x.lastPlayed) || x.name.localeCompare(y.name));
        applyFilter(true);
        return true;
    }

    function applyFilter(keepGame) {
        const current = S.list[S.index] && S.list[S.index].appid;
        S.list = S.games.filter(g => {
            if (CFG.hideSpacewar && g.appid === 480) return false;
            return S.filter === 'installed' ? g.installed :
                S.filter === 'recent' ? g.lastPlayed > 0 : true;
        });
        const idx = keepGame ? S.list.findIndex(g => g.appid === current) : -1;
        S.index = idx >= 0 ? idx : 0;
        renderTiles(true);
        renderTabs();
        focusGame(true);
    }

    function customUrls(fn, g) {
        try {
            const as = opener().appStore;
            const ov = as.GetAppOverviewByAppID(g.appid);
            const r = as[fn] && as[fn](ov);
            return Array.isArray(r) ? r.filter(Boolean).map(u => u.startsWith('/') ? 'https://steamloopback.host' + u : u) : [];
        } catch (e) { return []; }
    }
    function portraitUrls(g) {
        const urls = customUrls('GetCustomVerticalCapsuleURLs', g);
        if (g.capsule) urls.push(LOCAL + g.appid + '/' + g.capsule);
        urls.push(CDN + g.appid + '/library_600x900.jpg');
        return urls;
    }
    // Library art (logo, hero) now lives in hashed folders; the old flat
    // addresses (.../apps/<id>/logo.png) answer with a blank grey picture.
    // So Steam is asked for the game's details first and the addresses it
    // reports are used.
    function ensureDetails(appid) {
        return new Promise(resolve => {
            const id = Number(appid);
            let ds = null;
            try { ds = opener().appDetailsStore; } catch (e) { /* not ready */ }
            if (!id || !ds || !ds.GetAppDetails || !ds.RegisterForAppData) return resolve();
            try { if (ds.GetAppDetails(id)) return resolve(); } catch (e) { return resolve(); }
            let handle = null;
            const started = Date.now();
            const finish = () => {
                try { if (handle && handle.unregister) handle.unregister(); } catch (e) { /* ignore */ }
                resolve();
            };
            try { handle = ds.RegisterForAppData(id, () => {}); } catch (e) { return resolve(); }
            const poll = () => {
                let ok = false;
                try { ok = !!ds.GetAppDetails(id); } catch (e) { ok = true; }
                if (ok || Date.now() - started > 2000) finish(); else setTimeout(poll, 100);
            };
            poll();
        });
    }
    function libraryAssets(appid) {
        const r = { logo: [], hero: [], known: false };
        try {
            const id = Number(appid);
            const ds = opener().appDetailsStore;
            const d = ds && ds.GetAppDetails(id);
            if (!d) return r;
            r.known = true;
            try {
                const l = ds.GetLogoImagesForAppId(id);
                if (l && Array.isArray(l.rgLogoImages)) r.logo.push(...l.rgLogoImages.filter(Boolean));
            } catch (e) { /* ignore */ }
            const a = d.libraryAssets || {};
            if (a.strLogoImage) r.logo.push(LOCAL + id + '/' + a.strLogoImage, CDN + id + '/' + a.strLogoImage);
            if (a.strHeroImage) r.hero.push(LOCAL + id + '/' + a.strHeroImage, CDN + id + '/' + a.strHeroImage);
        } catch (e) { /* ignore */ }
        return r;
    }
    function heroUrls(g) {
        const urls = customUrls('GetCustomHeroImageURLs', g);
        const la = libraryAssets(g.appid);
        urls.push(...la.hero);
        if (!la.known) urls.push(CDN + g.appid + '/library_hero.jpg');
        if (g.raw.header_filename) urls.push(LOCAL + g.appid + '/' + g.raw.header_filename);
        urls.push(...portraitUrls(g));
        return urls;
    }
    // no guessed flat address here: when Steam reports no logo, the name is shown instead
    function logoUrls(g) {
        return customUrls('GetCustomLogoImageURLs', g).concat(libraryAssets(g.appid).logo);
    }
    function logoFor(g) { return ensureDetails(g.appid).then(() => firstWorking(logoUrls(g))); }
    function heroFor(g) { return ensureDetails(g.appid).then(() => firstWorking(heroUrls(g))); }
    const urlCache = {};
    function firstWorking(urls) {
        const key = urls.join('|');
        if (key in urlCache) return Promise.resolve(urlCache[key]);
        return new Promise(resolve => {
            let i = 0;
            const next = () => {
                if (i >= urls.length) { urlCache[key] = null; return resolve(null); }
                const u = urls[i++];
                const img = new Image();
                img.onload = () => { urlCache[key] = u; resolve(u); };
                img.onerror = next;
                img.src = u;
            };
            next();
        });
    }

    // ---------- Look (colours, tile size, clock, profile) ----------
    const hexToRgb = h => {
        const m = /^#?([0-9a-f]{6})$/i.exec(h || '');
        if (!m) return null;
        const n = parseInt(m[1], 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };
    const shade = (c, k) => c.map(v => Math.max(0, Math.min(255, Math.round(v * k))));
    const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    const rgbStr = c => c.join(', ');
    // All theme colours come from three picks; the shades are derived so any
    // colour gives a matching dark/mid/light set. CSS reads them as variables.
    function themeVars() {
        const bg = hexToRgb(CFG.colorBg) || hexToRgb(DEFAULTS.colorBg);
        const glow = hexToRgb(CFG.colorGlow) || hexToRgb(DEFAULTS.colorGlow);
        // Lighter shades are capped, so a light background does not turn white.
        const top = Math.max(1, ...bg);
        return {
            '--ch-accent': hexToRgb(CFG.colorAccent) ? CFG.colorAccent : DEFAULTS.colorAccent,
            '--ch-glow': rgbStr(glow),
            '--chx-star': rgbStr(mix(glow, [255, 255, 255], 0.55)),
            '--chx-base': rgbStr(shade(bg, 0.25)),
            '--chx-deep': rgbStr(shade(bg, 0.45)),
            '--chx-mid': rgbStr(bg),
            '--chx-soft': rgbStr(shade(bg, Math.max(1, Math.min(1.3, 150 / top)))),
            '--chx-light': rgbStr(shade(bg, Math.max(1, Math.min(2.2, 175 / top)))),
        };
    }
    function applyLook() {
        if (!root) return;
        const sz = SIZES[CFG.tileSize] || SIZES.medium;
        const vars = themeVars();
        [root, document.documentElement].forEach(t => {
            Object.keys(vars).forEach(k => t.style.setProperty(k, vars[k]));
        });
        root.style.setProperty('--ch-tile-w', sz[0] + 'px');
        root.style.setProperty('--ch-tile-h', sz[1] + 'px');
        root.style.setProperty('--ch-tile-focus-w', sz[2] + 'px');
        root.style.setProperty('--ch-tile-focus-h', sz[3] + 'px');
        root.style.setProperty('--ch-grid-min', Math.round(sz[0] * 1.14) + 'px');
        root.classList.toggle('ch-no-clock', !CFG.showClock);
        root.classList.toggle('ch-no-profile', !CFG.showProfile);
    }

    // ---------- DOM ----------
    let root, row, grid, heroes, focusName, info, logoImg, titleEl, metaEl, actionsEl, tabsEl, countEl, clockEl, toastEl, returnBtn, emptyEl, viewBtn, muteBtn, profileChip;

    function build() {
        root = el('div'); root.id = 'ch-root'; root.className = 'ch-hidden';
        root.tabIndex = -1;   // can hold keyboard focus
        heroes = [el('div', 'ch-hero'), el('div', 'ch-hero')];
        heroes.forEach(h => root.appendChild(h));
        root.appendChild(el('div', 'ch-shade'));
        root.appendChild(el('div', 'ch-stars'));   // drifting stars & particles behind everything

        const top = el('div', 'ch-top');
        profileChip = el('div', 'ch-profile');
        top.appendChild(profileChip);
        tabsEl = el('div', 'ch-tabs');
        top.appendChild(tabsEl);
        top.appendChild(el('div', 'ch-spacer'));
        countEl = el('div', 'ch-count');
        top.appendChild(countEl);
        viewBtn = iconBtn('', () => toggleView());
        top.appendChild(viewBtn);
        muteBtn = iconBtn('', () => toggleMute(), 'الصوت (M)');
        top.appendChild(muteBtn);
        top.appendChild(iconBtn('⌂', () => (S.zone === 'cc' ? ccClose() : ccOpen()), 'مركز التحكم (C)'));
        top.appendChild(iconBtn('⚙', () => openSettings(), 'إعدادات الثيم (S)'));
        top.appendChild(iconBtn('☰', () => setMode('classic'), 'مكتبة ستيم العادية (Esc)'));
        clockEl = el('div', 'ch-clock');
        top.appendChild(clockEl);
        root.appendChild(top);

        const wrap = el('div', 'ch-row-wrap');
        row = el('div', 'ch-row');
        wrap.appendChild(row);
        focusName = el('div', 'ch-focus-name');
        wrap.appendChild(focusName);
        root.appendChild(wrap);

        grid = el('div', 'ch-grid');
        root.appendChild(grid);

        info = el('div', 'ch-info');
        logoImg = el('img', 'ch-logo');
        titleEl = el('div', 'ch-title');
        metaEl = el('div', 'ch-meta');
        actionsEl = el('div', 'ch-actions');
        info.append(logoImg, titleEl, metaEl, actionsEl);
        root.appendChild(info);

        emptyEl = el('div', 'ch-empty', 'ما فيه ألعاب هنا');
        emptyEl.style.display = 'none';
        root.appendChild(emptyEl);

        root.appendChild(el('div', 'ch-hint', 'الأسهم تنقّل  •  Enter تشغيل  •  V العرض  •  C مركز التحكم  •  S الإعدادات  •  Esc المكتبة العادية'));
        toastEl = el('div', 'ch-toast');
        root.appendChild(toastEl);

        returnBtn = el('div', 'ch-hidden', '🎮 الواجهة');
        returnBtn.id = 'ch-return';
        returnBtn.onclick = () => setMode('console');

        document.body.appendChild(root);
        document.body.appendChild(returnBtn);
        buildCC();
        applyViewClass();
        updateMuteBtn();
        applyLook();
    }
    function iconBtn(text, onClick, title) {
        const b = el('div', 'ch-icon-btn', text);
        if (title) b.title = title;
        b.onclick = onClick;
        return b;
    }

    function applyViewClass() {
        root.classList.toggle('ch-view-grid', CFG.view === 'grid');
        root.classList.toggle('ch-view-row', CFG.view !== 'grid');
        viewBtn.textContent = CFG.view === 'grid' ? '▭' : '▦';
        viewBtn.title = CFG.view === 'grid' ? 'عرض الصف (V)' : 'عرض كل الألعاب (V)';
    }
    function updateMuteBtn() { muteBtn.textContent = CFG.sound ? '🔊' : '🔇'; }

    function renderTabs() {
        tabsEl.textContent = '';
        FILTERS.forEach(f => {
            const t = el('div', 'ch-tab' + (f.id === S.filter ? ' ch-active' : ''), f.label);
            t.onclick = () => { if (S.filter !== f.id) { S.filter = f.id; sMove(); applyFilter(true); } };
            tabsEl.appendChild(t);
        });
        countEl.textContent = S.list.length + ' لعبة';
    }

    function makeTile(g, i) {
        const t = el('div', 'ch-tile' + (g.installed ? '' : ' ch-uninstalled'));
        t.dataset.i = i;
        const art = el('div', 'ch-art');
        const fb = el('div', 'ch-fallback', g.name);
        art.appendChild(fb);
        const img = el('img');
        img.loading = 'lazy';
        img.alt = '';
        const urls = portraitUrls(g);
        let k = 0;
        img.onerror = () => { k++; if (k < urls.length) img.src = urls[k]; else img.remove(); };
        img.onload = () => { fb.remove(); img.classList.add('ch-loaded'); };
        img.src = urls[0];
        art.appendChild(img);
        art.appendChild(el('div', g.installed ? 'ch-badge' : 'ch-dl', g.installed ? null : '⬇'));
        t.appendChild(art);
        t.appendChild(el('div', 'ch-tile-label', g.name));
        t.onclick = () => {
            if (S.index === i && S.zone === 'tiles') play();
            else { S.zone = 'tiles'; S.index = i; sMove(); focusGame(); }
        };
        t.ondblclick = () => { S.index = i; play(); };
        return t;
    }

    // animate = play the staggered entrance (view change, filter change, first show)
    function renderTiles(animate) {
        row.textContent = '';
        grid.textContent = '';
        emptyEl.style.display = S.list.length ? 'none' : '';
        const target = CFG.view === 'grid' ? grid : row;
        const frag = document.createDocumentFragment();
        // Installed games come first (see loadGames); split marks the first one
        // that is not installed. Grid: a heading for each part. Row: a divider.
        const split = splitIndex();
        const nInst = split < 0 ? S.list.length : split;
        S.list.forEach((g, i) => {
            if (CFG.view === 'grid') {
                if (i === 0 && nInst > 0) frag.appendChild(secHeader('مثبّتة', nInst));
                if (i === split) frag.appendChild(secHeader('غير مثبّتة', S.list.length - split));
            }
            const t = makeTile(g, i);
            if (CFG.view !== 'grid' && i === split && split > 0) t.classList.add('ch-sep-start');
            if (animate) {
                t.classList.add('ch-enter');
                t.style.animationDelay = Math.min(i, 24) * 22 + 'ms';
            }
            frag.appendChild(t);
        });
        target.appendChild(frag);
    }
    function splitIndex() { return S.list.findIndex(g => !g.installed); }
    function secHeader(label, n) {
        const h = el('div', 'ch-sec');
        h.appendChild(el('span', 'ch-sec-title', label));
        h.appendChild(el('span', 'ch-sec-count', String(n)));
        return h;
    }
    function replayEntrance() {
        const tiles = tilesEl();
        for (let i = 0; i < tiles.length; i++) {
            const t = tiles[i];
            t.classList.remove('ch-enter');
            void t.offsetWidth;
            t.style.animationDelay = Math.min(i, 24) * 22 + 'ms';
            t.classList.add('ch-enter');
        }
    }
    function tilesEl() { return (CFG.view === 'grid' ? grid : row).querySelectorAll('.ch-tile'); }

    function fmtHours(min) {
        if (!min) return 'ما لعبتها';
        const h = min / 60;
        return h < 1 ? min + ' دقيقة' : (h < 10 ? h.toFixed(1) : Math.round(h)) + ' ساعة';
    }
    function fmtDate(ts) {
        if (!ts) return '—';
        const d = new Date(ts * 1000);
        const days = Math.floor((Date.now() - d) / 86400000);
        if (days <= 0) return 'اليوم';
        if (days === 1) return 'أمس';
        if (days < 30) return 'قبل ' + days + ' يوم';
        return d.toLocaleDateString('ar-SA-u-nu-latn', { year: 'numeric', month: 'short', day: 'numeric' });
    }

    let focusToken = 0;
    function focusGame(instant) {
        const tiles = tilesEl();
        for (let i = 0; i < tiles.length; i++) tiles[i].classList.toggle('ch-focus', i === S.index && S.zone === 'tiles');
        const g = S.list[S.index];
        if (!g) { titleEl.textContent = ''; metaEl.textContent = ''; actionsEl.textContent = ''; logoImg.style.display = 'none'; focusName.textContent = ''; return; }

        if (CFG.view !== 'grid') {
            const cs = getComputedStyle(root);
            const w = parseFloat(cs.getPropertyValue('--ch-tile-w')) || 132;
            const gap = parseFloat(cs.getPropertyValue('--ch-gap')) || 14;
            const sep = parseFloat(cs.getPropertyValue('--ch-sep')) || 0;
            const split = splitIndex();
            // left edge of the selected tile (+ the divider before "not installed")
            const left = S.index * (w + gap) + (split > 0 && S.index >= split ? sep : 0);
            const shift = S.index > 0 ? left - (w + gap) : 0;
            row.style.transition = instant ? 'none' : '';
            row.style.transform = 'translateX(' + (-shift) + 'px)';
            focusName.style.left = (40 + Math.min(S.index, 1) * (w + gap)) + 'px';
        } else if (tiles[S.index]) {
            tiles[S.index].scrollIntoView({ block: 'nearest', behavior: instant ? 'auto' : 'smooth' });
        }

        const token = ++focusToken;
        const fillInfo = () => {
            if (token !== focusToken) return;
            focusName.textContent = g.name;
            titleEl.textContent = g.name;
            metaEl.textContent = '';
            const add = (label, value) => { const s = el('span'); s.append(label + ' '); s.appendChild(el('b', null, value)); metaEl.appendChild(s); };
            add('🕹️', fmtHours(g.minutes));
            add('آخر مرة:', fmtDate(g.lastPlayed));
            add('', g.installed ? 'مثبّتة ✔' : 'غير مثبّتة');
            if (g.installed && g.sizeOnDisk >= 53687091) add('الحجم:', (g.sizeOnDisk / 1073741824).toFixed(1) + ' GB');
            renderActions();
            logoImg.style.display = 'none';
            titleEl.style.display = '';
            if (CFG.view !== 'grid') {
                logoFor(g).then(u => {
                    if (token !== focusToken || !u) return;
                    logoImg.src = u;
                    logoImg.style.display = '';
                    titleEl.style.display = 'none';
                });
            }
            info.classList.remove('ch-swap');
            void info.offsetWidth;
            info.classList.add('ch-swap');
        };
        // Info panel cross-fades: quick fade out, swap text, fade in.
        if (instant) fillInfo();
        else { info.classList.add('ch-fade'); setTimeout(() => { info.classList.remove('ch-fade'); fillInfo(); }, 110); }

        clearTimeout(focusGame.t);
        focusGame.t = setTimeout(() => {
            heroFor(g).then(u => {
                if (token !== focusToken || !u) return;
                const next = heroes[1 - S.heroLayer], cur = heroes[S.heroLayer];
                next.style.backgroundImage = 'url("' + u + '")';
                next.classList.add('ch-on');
                cur.classList.remove('ch-on');
                S.heroLayer = 1 - S.heroLayer;
            });
        }, instant ? 0 : 140);
    }

    function actionsFor(g) {
        return [
            { label: g.installed ? '▶  تشغيل' : '⬇  تثبيت', primary: true, run: play },
            { label: 'صفحة اللعبة', run: details },
            { label: 'المتجر', run: store },
        ];
    }
    function renderActions() {
        const g = S.list[S.index];
        actionsEl.textContent = '';
        if (!g) return;
        actionsFor(g).forEach((a, i) => {
            const b = el('div', 'ch-btn' + (a.primary ? ' ch-primary' : '') + (S.zone === 'actions' && S.action === i ? ' ch-focus' : ''), a.label);
            b.onclick = () => { S.zone = 'actions'; S.action = i; a.run(); };
            actionsEl.appendChild(b);
        });
    }

    // ---------- Actions ----------
    function toast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('ch-show');
        clearTimeout(toast.t);
        toast.t = setTimeout(() => toastEl.classList.remove('ch-show'), 1800);
    }
    function steamUrl(url) {
        try { opener().SteamClient.URL.ExecuteSteamURL(url); return true; } catch (e) { return false; }
    }
    function play() {
        const g = S.list[S.index];
        if (!g) return;
        sSelect();
        if (!g.installed) { steamUrl('steam://install/' + g.appid); toast('جاري فتح التثبيت: ' + g.name); return; }
        launchFx(g.appid);
        try { opener().SteamClient.Apps.RunGame(g.gameid, '', -1, 100); }
        catch (e) { steamUrl('steam://rungameid/' + g.appid); }
    }
    function details() {
        const g = S.list[S.index];
        if (!g) return;
        sSelect();
        S.zone = 'tiles';   // come back to the games, not the buttons
        steamUrl('steam://nav/games/details/' + g.appid);
    }
    function store() {
        const g = S.list[S.index];
        if (!g) return;
        sSelect();
        S.zone = 'tiles';
        steamUrl('steam://store/' + g.appid);
    }
    function toggleMute() {
        CFG.sound = !CFG.sound;
        saveSettings();
        updateMuteBtn();
        if (CFG.sound) sMove();
    }
    function toggleView() {
        CFG.view = CFG.view === 'grid' ? 'row' : 'grid';
        saveSettings();
        S.zone = 'tiles';
        sSelect();
        // Fade the whole content out, switch, fade back in with a staggered entrance.
        root.classList.add('ch-switching');
        setTimeout(() => {
            applyViewClass();
            renderTiles(true);
            focusGame(true);
            root.classList.remove('ch-switching');
        }, 180);
    }

    // ---------- Navigation ----------
    // Grid: the game in the next row up/down that sits closest under/over the
    // selected one (works across the section headings and short rows).
    // Returns -1 when there is no row in that direction.
    function gridStep(d) {
        const tiles = grid.querySelectorAll('.ch-tile');
        const cur = tiles[S.index];
        if (!cur) return -1;
        const cx = cur.offsetLeft + cur.offsetWidth / 2, cy = cur.offsetTop;
        let rowTop = null;
        for (let i = 0; i < tiles.length; i++) {
            const top = tiles[i].offsetTop;
            if (d > 0 ? top <= cy + 2 : top >= cy - 2) continue;
            if (rowTop === null || (d > 0 ? top < rowTop : top > rowTop)) rowTop = top;
        }
        if (rowTop === null) return -1;
        let best = -1, bestDx = Infinity;
        for (let i = 0; i < tiles.length; i++) {
            if (Math.abs(tiles[i].offsetTop - rowTop) > 2) continue;
            const dx = Math.abs(tiles[i].offsetLeft + tiles[i].offsetWidth / 2 - cx);
            if (dx < bestDx) { bestDx = dx; best = i; }
        }
        return best;
    }
    function setIndex(n) {
        n = Math.max(0, Math.min(S.list.length - 1, n));
        if (n !== S.index) { S.index = n; sMove(); focusGame(); }
    }
    function move(d) {
        if (S.zone === 'cc') {
            const n = Math.max(0, Math.min(CC_ITEMS.length - 1, ccIndex + d));
            if (n !== ccIndex) { ccIndex = n; sMove(); ccRender(); }
            return;
        }
        if (!S.list.length) return;
        if (S.zone === 'tiles') setIndex(S.index + d);
        else {
            const n = Math.max(0, Math.min(actionsFor(S.list[S.index]).length - 1, S.action + d));
            if (n !== S.action) { S.action = n; sMove(); renderActions(); }
        }
    }
    function vertical(d) {
        if (S.zone === 'cc') { if (d < 0) ccClose(); return; }
        if (!S.list.length) return;
        if (CFG.view === 'grid' && S.zone === 'tiles') {
            const n = gridStep(d);
            if (n >= 0) setIndex(n);
            else if (d > 0) { S.zone = 'actions'; S.action = 0; sMove(); focusGame(); }
            return;
        }
        if (d > 0 && S.zone === 'tiles') { S.zone = 'actions'; S.action = 0; sMove(); focusGame(); }
        else if (d < 0 && S.zone === 'actions') { S.zone = 'tiles'; sMove(); focusGame(); }
    }
    function confirm() {
        if (S.zone === 'cc') { ccRun(); return; }
        if (S.zone === 'tiles') play();
        else { const a = actionsFor(S.list[S.index])[S.action]; if (a) a.run(); }
    }
    function back() {
        if (S.zone === 'cc') { ccClose(); return; }
        if (S.zone === 'actions') { S.zone = 'tiles'; sBack(); focusGame(); }
        else { sBack(); setMode('classic'); }
    }
    function cycleFilter(d) {
        const i = FILTERS.findIndex(f => f.id === S.filter);
        S.filter = FILTERS[(i + d + FILTERS.length) % FILTERS.length].id;
        sMove();
        applyFilter(true);
    }

    // shown: the console home is on screen. isActive: it is shown AND no Steam
    // dialog (install, change account, ...) is open on top of it.
    function shown() { return root && !root.classList.contains('ch-hidden'); }
    function modalOpen() { return !!document.querySelector('.ModalOverlayContent.active'); }
    function isActive() { return shown() && !modalOpen(); }

    window.addEventListener('keydown', e => {
        if (settingsEl && settingsEl.classList.contains('ch-show')) {
            if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeSettings(); }
            return;
        }
        // Account switcher carousel gets the arrows while it is open.
        if (sw && document.contains(sw.list)) {
            if (swKey(e)) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
            return;
        }
        // Any other Steam dialog: leave the keys to Steam (never launch a game behind a dialog).
        if (!isActive()) return;
        const t = e.target;
        // Only our own text boxes take typing; a stale focus left in Steam's hidden
        // library (search box, game list) must not block the console home.
        if (t && t.nodeType === 1 && root.contains(t) && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
        const k = e.key;
        let handled = true;
        if (k === 'ArrowRight') move(1);
        else if (k === 'ArrowLeft') move(-1);
        else if (k === 'ArrowDown') vertical(1);
        else if (k === 'ArrowUp') vertical(-1);
        else if (k === 'Enter' || k === ' ') confirm();
        else if (k === 'Escape' || k === 'Backspace') back();
        else if (k === 'Tab') cycleFilter(e.shiftKey ? -1 : 1);
        else if (k === 'Home') { S.zone = 'tiles'; setIndex(0); }
        else if (k === 'End') { S.zone = 'tiles'; setIndex(S.list.length - 1); }
        else if (k === 'v' || k === 'V' || k === 'ر') toggleView();
        else if (k === 'm' || k === 'M' || k === 'ة') toggleMute();
        else if (k === 'c' || k === 'C' || k === 'ؤ') (S.zone === 'cc' ? ccClose() : ccOpen());
        else if (k === 's' || k === 'S' || k === 'س') openSettings();
        else handled = false;
        if (handled) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
    }, true);

    // Controller support (works when Steam passes the pad to the window).
    const padState = { last: {}, repeatAt: {} };
    function pollPad() {
        requestAnimationFrame(pollPad);
        if (!isActive() || !document.hasFocus()) return;
        if (settingsEl && settingsEl.classList.contains('ch-show')) return;
        const pads = navigator.getGamepads ? navigator.getGamepads() : [];
        // Only pads with the standard layout: odd layouts report triggers as
        // "stick down" all the time and would push the selection by themselves.
        const p = [...pads].find(x => x && x.mapping === 'standard');
        if (!p) return;
        const ax = p.axes[0] || 0, ay = p.axes[1] || 0;
        const btn = i => !!(p.buttons[i] && p.buttons[i].pressed);
        const state = {
            left: btn(14) || ax < -0.6, right: btn(15) || ax > 0.6,
            up: btn(12) || ay < -0.6, down: btn(13) || ay > 0.6,
            a: btn(0), b: btn(1), y: btn(3), lb: btn(4), rb: btn(5), start: btn(9) || btn(16),
        };
        const now = performance.now();
        const fire = (name, fn, repeat) => {
            if (state[name] && !padState.last[name]) { fn(); padState.repeatAt[name] = now + 380; }
            else if (repeat && state[name] && now > (padState.repeatAt[name] || 0)) { fn(); padState.repeatAt[name] = now + 110; }
        };
        fire('left', () => move(-1), true);
        fire('right', () => move(1), true);
        fire('up', () => vertical(-1), CFG.view === 'grid');
        fire('down', () => vertical(1), CFG.view === 'grid');
        fire('a', confirm);
        fire('b', back);
        fire('y', toggleView);
        fire('start', () => (S.zone === 'cc' ? ccClose() : ccOpen()));
        fire('lb', () => cycleFilter(-1));
        fire('rb', () => cycleFilter(1));
        padState.last = state;
    }

    // ---------- Emblem (built-in duck, or the picture chosen in settings) ----------
    const DUCK = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">' +
        '<defs><linearGradient id="chg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#9cc3ff"/></linearGradient></defs>' +
        '<circle class="ch-em-ring" cx="100" cy="100" r="88" fill="none" stroke="url(#chg)" stroke-width="5"/>' +
        '<path fill="url(#chg)" d="M78 62c16-14 42-10 50 10 4 10 2 20-4 28 14 2 30-4 40-14 4 30-18 58-56 60-30 2-52-14-54-36-1-14 8-24 20-28-6-8-6-14 4-20zM112 70a6 6 0 1 0 0.1 0z"/>' +
        '<path fill="#ffd34d" d="M128 76l22 4-20 10z"/>' +
        '</svg>';
    const RING = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><circle class="ch-em-ring" cx="100" cy="100" r="96" fill="none" stroke="#ffffff" stroke-width="5"/></svg>';
    // ---------- Account picture ----------
    // Steam's placeholder "?" picture, shown while the real one is loading.
    const DEFAULT_AVATAR = 'fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb';
    const AVATAR_KEY = 'consoleHome.avatars';
    function currentSteamId() { try { return opener().App.m_CurrentUser.strSteamID || ''; } catch (e) { return ''; } }
    // The real picture of the signed-in account, or '' while it is not loaded.
    function liveAvatar() {
        try {
            const p = opener().friendStore.m_FriendsUIFriendStore.m_self.m_persona;
            const hash = p && !p.m_bAvatarPending && p.m_strAvatarHash;
            if (hash && !/^0+$/.test(hash) && hash !== DEFAULT_AVATAR) return 'https://avatars.steamstatic.com/' + hash + '_full.jpg';
        } catch (e) { /* friends data not ready yet */ }
        const img = document.querySelector('.TitleBar img[src*="avatars"]');
        if (img && img.src.indexOf(DEFAULT_AVATAR) < 0) return img.src.replace(/(_medium|_full)?\.jpg$/, '_full.jpg');
        return '';
    }
    // Remembered per account, so the boot screen can show it instantly next time.
    function cachedAvatar() {
        try { return (JSON.parse(readStore(AVATAR_KEY) || '{}'))[currentSteamId()] || ''; } catch (e) { return ''; }
    }
    function accountAvatar() {
        const u = liveAvatar();
        const id = currentSteamId();
        if (u && id) {
            try {
                const m = JSON.parse(readStore(AVATAR_KEY) || '{}');
                if (m[id] !== u) { m[id] = u; writeStore(AVATAR_KEY, JSON.stringify(m)); }
            } catch (e) { /* ignore */ }
        }
        return u;
    }
    function emblemInto(box) {
        box.textContent = '';
        let shown = null;
        const photo = src => {
            const img = el('img', 'ch-boot-photo');
            img.src = src;
            box.appendChild(img);
            const ring = el('div', 'ch-boot-ring');
            ring.innerHTML = RING;
            box.appendChild(ring);
            shown = img;
        };
        // the duck's shading follows the theme's glow colour
        const duck = () => DUCK.replace('#9cc3ff', 'rgb(' + themeVars()['--chx-star'] + ')');
        // 'video' only gets here when the clip could not play: show the user's own picture instead
        const pic = CFG.bootPicMode === 'custom' && CFG.bootImage ? 'custom' : 'account';
        const mode = CFG.bootImageMode === 'video' ? pic : CFG.bootImageMode;
        if (mode === 'custom' && CFG.bootImage) { photo(CFG.bootImage); return; }
        if (mode === 'account') {
            const live = accountAvatar();
            const first = live || cachedAvatar();
            if (first) photo(first); else box.innerHTML = duck();
            if (live) return;
            // Right after Steam starts the account data is still loading: keep
            // checking and swap in the real picture as soon as it arrives.
            let tries = 0;
            const wait = setInterval(() => {
                const a = accountAvatar();
                if (a || ++tries > 80 || !box.isConnected) {
                    clearInterval(wait);
                    if (!a || !box.isConnected) return;
                    if (shown) { if (shown.src !== a) shown.src = a; }
                    else { box.textContent = ''; photo(a); }
                }
            }, 100);
            return;
        }
        box.innerHTML = duck();
    }

    function videoBadge() {
        const f = document.createDocumentFragment();
        const w = el('div', 'ch-video-badge');
        w.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
        const ring = el('div', 'ch-boot-ring');
        ring.innerHTML = RING;
        f.append(w, ring);
        return f;
    }

    // ---------- Boot animation (once per Steam start) ----------
    let bootActive = false;
    function goHome() {
        try { opener().SteamUIStore.Navigate('/library/home'); }
        catch (e) { steamUrl('steam://nav/games'); }
    }
    // ---------- Boot screen: picture or logo clip ----------
    // Picture: the classic screen with the picture circle. Video: the same screen (theme
    // colours, particles, greeting) with the logo clip playing where the circle sits; the
    // clip's black background drops out with a screen blend (see .ch-boot-clip in console.css).
    // If the clip can't play, the picture is used instead.
    function showBoot() {
        if (CFG.bootImageMode === 'video') showBootClassic(loadBootClip());
        else { window.__chBootUsed = 'animation'; showBootClassic(null); }
    }
    function themeBase() {
        try {
            const u = [...document.querySelectorAll('script[src*="/v1/themes/"], link[href*="/v1/themes/"]')]
                .map(e => e.src || e.href).find(x => /\/console\.(js|css)([?#]|$)/.test(x));
            if (u) return u.replace(/[^/]*$/, '');
        } catch (e) { /* ignore */ }
        return 'https://millennium.host/v1/themes/' + encodeURIComponent('Console Home') + '/';
    }
    // Millennium serves theme files as text (a plain video arrives broken), so the clip
    // is kept as base64 text (bootlogo.webm.b64) and turned back into a video here.
    async function loadBootClip() {
        const base = themeBase();
        const info = window.__chBootInfo = { base, tried: [] };   // how the last intro went (for checking)
        const name = 'bootlogo.webm.b64', type = 'video/webm';
        try {
            if (!document.createElement('video').canPlayType(type)) { info.tried.push(name + ': cannot play'); return ''; }
            const r = await fetch(base + name, { cache: 'no-store' });
            if (!r.ok) { info.tried.push(name + ': ' + r.status); return ''; }
            const bin = atob((await r.text()).replace(/\s+/g, ''));
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            info.tried.push(name + ': ' + bytes.length + ' bytes');
            return bytes.length < 4096 ? '' : URL.createObjectURL(new Blob([bytes], { type }));
        } catch (e) { info.tried.push(name + ': ' + e.message); return ''; }
    }
    function showBootClassic(clip) {
        const boot = el('div'); boot.id = 'ch-boot';
        const canvas = el('canvas', 'ch-boot-canvas');
        boot.appendChild(canvas);
        const mark = el('div', 'ch-boot-mark');
        let video = null, clipUrl = '';
        if (clip) {
            // the logo clip plays where the picture circle sits, straight on the theme colours
            video = el('video', 'ch-boot-clip');
            video.playsInline = true;
            video.preload = 'auto';
            video.disablePictureInPicture = true;
            video.volume = Math.max(0, Math.min(1, (CFG.volume == null ? 70 : CFG.volume) / 100));
            video.muted = CFG.sound === false;
            boot.appendChild(video);
        } else emblemInto(mark);
        boot.appendChild(mark);
        boot.appendChild(el('div', 'ch-boot-word', CFG.bootTitle || ''));
        boot.appendChild(el('div', 'ch-boot-sub', CFG.bootSubtitle || ''));
        document.body.appendChild(boot);

        const c2 = canvas.getContext('2d');
        const starRgb = themeVars()['--chx-star'];   // particles follow the theme colours
        const W = canvas.width = innerWidth, H = canvas.height = innerHeight;
        const parts = Array.from({ length: 140 }, () => ({
            x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + 0.4, a: Math.random() * 0.8 + 0.2,
            ring: 150 + Math.random() * 130, spin: (Math.random() < 0.5 ? -1 : 1) * (0.05 + Math.random() * 0.12),
        }));
        // With the logo clip the particles gather in a loose, slowly turning ring around it
        // instead of piling up in the middle (the logo is see-through, the pile would show).
        const cx = W / 2, cy = H / 2 - 40;
        const t0 = performance.now();
        let alive = true;
        const frame = now => {
            if (!alive) return;
            const p = Math.min(1, (now - t0) / 2600);
            const ease = 1 - Math.pow(1 - p, 3);
            c2.clearRect(0, 0, W, H);
            const secs = (now - t0) / 1000;
            parts.forEach(pt => {
                let tx, ty, alpha;
                if (clip) {
                    const ang = Math.atan2(pt.y - cy, pt.x - cx) + pt.spin * secs * ease;
                    const d0 = Math.hypot(pt.x - cx, pt.y - cy);
                    const d = d0 + (pt.ring - d0) * ease;
                    tx = cx + Math.cos(ang) * d;
                    ty = cy + Math.sin(ang) * d;
                    alpha = pt.a * (1 - p * 0.35);
                } else {
                    tx = W / 2 + (pt.x - W / 2) * (1 - ease * 0.92);
                    ty = H / 2 + (pt.y - H / 2) * (1 - ease * 0.92);
                    alpha = pt.a * (1 - p * 0.6);
                }
                c2.beginPath();
                c2.fillStyle = 'rgba(' + starRgb + ',' + alpha + ')';
                c2.arc(tx, ty, pt.r, 0, Math.PI * 2);
                c2.fill();
            });
            requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
        requestAnimationFrame(() => requestAnimationFrame(() => boot.classList.add('ch-go')));
        if (!clip) {   // the clip brings its own sound
            whoosh(1.6, 0.05);
            setTimeout(() => padChord([220, 277.18, 329.63, 440], 0.9, 1.2, 2.4, 0.09), 600);
            setTimeout(() => bells([880, 1108.73, 1318.51, 1760], 0.12, 0.05), 1500);
        }

        let finishTimer = 0;
        const finish = () => {
            if (!alive) return;
            alive = false;
            bootActive = false;
            clearTimeout(finishTimer);
            boot.classList.add('ch-out');
            window.removeEventListener('keydown', skip, true);
            if (video) {   // the clip's sound fades out with the screen
                const v = video, v0 = v.volume, f0 = performance.now();
                const fade = () => {
                    const p = Math.min(1, (performance.now() - f0) / 750);
                    v.volume = v0 * (1 - p);
                    if (p < 1) requestAnimationFrame(fade);
                };
                requestAnimationFrame(fade);
            }
            setTimeout(() => {
                if (video) video.pause();
                boot.remove();
                if (clipUrl) URL.revokeObjectURL(clipUrl);
            }, 900);
        };
        const skip = () => finish();
        boot.onclick = finish;
        window.addEventListener('keydown', skip, true);
        finishTimer = setTimeout(finish, 4600);

        if (clip) {
            const usePicture = () => {   // the clip could not play: the picture circle after all
                if (!alive || !video) return;
                window.__chBootUsed = 'animation (video failed)';
                video.remove();
                video = null;
                emblemInto(mark);
            };
            const late = setTimeout(usePicture, 2000);   // not ready in time
            clip.then(url => {
                if (!alive || !video) { if (url) URL.revokeObjectURL(url); return; }
                if (!url) { clearTimeout(late); usePicture(); return; }
                clipUrl = url;
                video.src = url;
                video.addEventListener('error', () => { clearTimeout(late); usePicture(); }, { once: true });
                // starts as the particles gather, like the picture does
                setTimeout(async () => {
                    if (!alive || !video) return;
                    const v = video;
                    try { await v.play(); }
                    catch (e) {
                        v.muted = true;   // sound before the first click can be blocked: silent rather than nothing
                        try { await v.play(); } catch (e2) { clearTimeout(late); usePicture(); return; }
                    }
                    if (!alive || video !== v) return;
                    clearTimeout(late);
                    v.classList.add('ch-on');
                    window.__chBootUsed = 'video' + (v.muted ? (CFG.sound === false ? ' (sound off)' : ' (sound blocked)') : '');
                    // the screen stays until the clip has played out (its last frame, the logo, stays up)
                    const left = Math.max(0, ((v.duration || 3.8) - v.currentTime) * 1000) + 350;
                    clearTimeout(finishTimer);
                    finishTimer = setTimeout(finish, Math.max(left, 4600 - (performance.now() - t0)));
                }, Math.max(0, 450 - (performance.now() - t0)));
            });
        }
    }
    function bootIfNeeded() {
        if (!CFG.bootEnabled) return;
        const o = opener();
        try { if (o && o.__chBootDone) return; if (o) o.__chBootDone = true; } catch (e) { /* ignore */ }
        // Steam draws the Store page on top of everything, so go to the library
        // home first; the boot screen then plays and ends on the console home.
        // Steam may still open its start page a moment later, so keep the
        // library in front until the boot screen is gone.
        const go = () => {
            bootActive = true;
            goHome();
            const keep = setInterval(() => {
                if (!bootActive) { clearInterval(keep); return; }
                if (!isHomePath(currentPath())) goHome();
            }, 200);
            setTimeout(showBoot, 120);
        };
        if (document.visibilityState === 'visible') go();
        else document.addEventListener('visibilitychange', function v() {
            if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', v); go(); }
        });
    }

    // ---------- Game launch animation ----------
    const recentLaunch = {};
    function launchFx(appid, force) {
        if (!CFG.launchEnabled && !force) return;
        const now = Date.now();
        if (!force && recentLaunch[appid] && now - recentLaunch[appid] < 8000) return;
        recentLaunch[appid] = now;
        const g = S.games.find(x => String(x.appid) === String(appid));
        if (!g) return;
        const fx = el('div'); fx.id = 'ch-launch';
        const bg = el('div', 'ch-launch-bg');
        fx.appendChild(bg);
        fx.appendChild(el('div', 'ch-launch-vignette'));
        const center = el('div', 'ch-launch-center');
        const logo = el('img', 'ch-launch-logo');
        logo.style.display = 'none';
        const name = el('div', 'ch-launch-name', g.name);
        center.appendChild(logo);
        center.appendChild(name);
        const bar = el('div', 'ch-launch-bar');
        bar.appendChild(el('div', 'ch-launch-fill'));
        center.appendChild(bar);
        center.appendChild(el('div', 'ch-launch-text', 'جاري التشغيل…'));
        fx.appendChild(center);
        document.body.appendChild(fx);
        heroFor(g).then(u => { if (u) bg.style.backgroundImage = 'url("' + u + '")'; });
        logoFor(g).then(u => { if (u) { logo.src = u; logo.style.display = ''; name.style.display = 'none'; } });
        requestAnimationFrame(() => requestAnimationFrame(() => fx.classList.add('ch-go')));
        whoosh(0.9, 0.06);
        setTimeout(() => padChord([261.63, 329.63, 392, 523.25], 0.25, 0.6, 1.6, 0.08), 250);
        setTimeout(() => bells([1046.5, 1318.51, 1567.98], 0.09, 0.045), 650);
        const done = () => { fx.classList.add('ch-out'); setTimeout(() => fx.remove(), 700); };
        fx.onclick = done;
        setTimeout(done, 3600);
    }
    function hookLaunches() {
        try {
            opener().SteamClient.Apps.RegisterForGameActionStart((...args) => {
                const action = args.find(a => typeof a === 'string' && /Launch/i.test(a));
                const app = args.find(a => (typeof a === 'string' || typeof a === 'number') && /^\d{2,}$/.test(String(a)) && String(a) !== String(args[0]));
                if (action && app) launchFx(app);
            });
        } catch (e) { /* not available */ }
    }

    // ---------- Control center ----------
    const CC_ITEMS = [
        { icon: '👥', label: 'الأصدقاء', url: 'steam://open/friends' },
        { icon: '⬇', label: 'التنزيلات', url: 'steam://open/downloads' },
        { icon: '🖼', label: 'لقطات الشاشة', url: 'steam://open/screenshots' },
        { icon: '🛒', label: 'المتجر', url: 'steam://store' },
        { icon: '🎮', label: 'Big Picture', url: 'steam://open/bigpicture' },
        { icon: '⚙', label: 'إعدادات الثيم', run: () => openSettings() },
        { icon: '🔧', label: 'إعدادات ستيم', url: 'steam://open/settings' },
    ];
    let ccEl = null, ccIndex = 0;
    function buildCC() {
        ccEl = el('div', 'ch-cc');
        CC_ITEMS.forEach((it, i) => {
            const b = el('div', 'ch-cc-item');
            b.appendChild(el('div', 'ch-cc-icon', it.icon));
            b.appendChild(el('div', 'ch-cc-label', it.label));
            b.onclick = () => { ccIndex = i; ccRun(); };
            ccEl.appendChild(b);
        });
        root.appendChild(ccEl);
    }
    function ccOpen() { S.zone = 'cc'; ccIndex = 0; ccEl.classList.add('ch-show'); sSelect(); ccRender(); focusGame(true); }
    function ccClose() { ccEl.classList.remove('ch-show'); S.zone = 'tiles'; sBack(); focusGame(true); }
    function ccRender() { [...ccEl.children].forEach((c, i) => c.classList.toggle('ch-focus', i === ccIndex)); }
    function ccRun() {
        const it = CC_ITEMS[ccIndex];
        sSelect();
        ccClose();
        if (it.run) it.run(); else steamUrl(it.url);
    }

    // ---------- Settings page ----------
    let settingsEl = null;
    function openSettings() {
        if (!settingsEl) buildSettings();
        refreshSettings();
        settingsEl.classList.add('ch-show');
        sSelect();
    }
    function closeSettings() {
        settingsEl.classList.remove('ch-show');
        sBack();
    }
    function section(parent, title) {
        const s = el('div', 'ch-set-section');
        s.appendChild(el('div', 'ch-set-title', title));
        parent.appendChild(s);
        return s;
    }
    function rowEl(parent, label, control, hint) {
        const r = el('div', 'ch-set-row');
        const l = el('div', 'ch-set-label');
        l.appendChild(el('div', null, label));
        if (hint) l.appendChild(el('div', 'ch-set-hint', hint));
        r.appendChild(l);
        r.appendChild(control);
        parent.appendChild(r);
        return r;
    }
    const refreshers = [];
    function toggle(key, onChange) {
        const t = el('div', 'ch-switch');
        t.appendChild(el('div', 'ch-switch-knob'));
        t.onclick = () => { CFG[key] = !CFG[key]; saveSettings(); sMove(); refresh(); if (onChange) onChange(); };
        const refresh = () => t.classList.toggle('ch-on', !!CFG[key]);
        refreshers.push(refresh);
        return t;
    }
    function choices(key, options, onChange) {
        const box = el('div', 'ch-choices');
        options.forEach(o => {
            const b = el('div', 'ch-choice', o.label);
            if (o.color) { b.classList.add('ch-swatch'); b.style.setProperty('--sw', o.color); b.textContent = ''; b.title = o.label; }
            b.onclick = () => { CFG[key] = o.id; saveSettings(); sMove(); refresh(); if (onChange) onChange(); };
            b.dataset.id = o.id;
            box.appendChild(b);
        });
        const refresh = () => [...box.children].forEach(c => c.classList.toggle('ch-active', c.dataset.id === CFG[key]));
        refreshers.push(refresh);
        return box;
    }
    function textInput(key, placeholder) {
        const i = el('input', 'ch-input');
        i.type = 'text';
        i.placeholder = placeholder;
        i.maxLength = 40;
        i.oninput = () => { CFG[key] = i.value; saveSettings(); };
        refreshers.push(() => { if (document.activeElement !== i) i.value = CFG[key] || ''; });
        return i;
    }
    // Colour setting: colour picker + "#RRGGBB" code box (both stay in sync) + reset.
    function colorRow(parent, label, key, hint) {
        const box = el('div', 'ch-color');
        const picker = el('input', 'ch-color-pick');
        picker.type = 'color';
        const hex = el('input', 'ch-input ch-hex');
        hex.type = 'text';
        hex.maxLength = 7;
        hex.spellcheck = false;
        hex.placeholder = DEFAULTS[key];
        const reset = el('div', 'ch-icon-btn ch-color-reset', '↺');
        reset.title = 'اللون الافتراضي';
        const apply = (v, from) => {
            if (!/^#[0-9a-f]{6}$/i.test(v)) return false;
            CFG[key] = v.toLowerCase();
            saveSettings();
            applyLook();
            if (from !== picker) picker.value = CFG[key];
            if (from !== hex) hex.value = CFG[key];
            return true;
        };
        picker.oninput = () => apply(picker.value, picker);
        hex.oninput = () => {
            let v = hex.value.trim();
            if (v && v[0] !== '#') v = '#' + v;
            if (/^#[0-9a-f]{3}$/i.test(v)) v = '#' + v.slice(1).split('').map(c => c + c).join('');
            const ok = apply(v, hex);
            hex.classList.toggle('ch-bad', !ok && hex.value.trim().length > 0);
        };
        hex.onblur = () => { hex.value = CFG[key]; hex.classList.remove('ch-bad'); };
        reset.onclick = () => { apply(DEFAULTS[key]); sMove(); };
        refreshers.push(() => {
            picker.value = CFG[key];
            if (document.activeElement !== hex) { hex.value = CFG[key]; hex.classList.remove('ch-bad'); }
        });
        box.append(picker, hex, reset);
        rowEl(parent, label, box, hint);
    }
    function refreshSettings() { refreshers.forEach(f => f()); }

    function buildSettings() {
        settingsEl = el('div', 'ch-settings');
        const panel = el('div', 'ch-set-panel');
        const head = el('div', 'ch-set-head');
        head.appendChild(el('div', 'ch-set-h1', '⚙ إعدادات الثيم'));
        const close = el('div', 'ch-icon-btn', '✕');
        close.onclick = closeSettings;
        head.appendChild(close);
        panel.appendChild(head);
        const body = el('div', 'ch-set-body');
        panel.appendChild(body);

        // Boot
        const sBoot = section(body, 'شاشة البداية');
        rowEl(sBoot, 'تشغيل شاشة البداية', toggle('bootEnabled'), 'تطلع أول ما تفتح ستيم');
        const picRow = el('div', 'ch-pic');
        const preview = el('div', 'ch-pic-preview');
        const file = el('input');
        file.type = 'file';
        file.accept = 'image/*';
        file.style.display = 'none';
        const pick = el('div', 'ch-btn ch-small', 'اختيار صورة من جهازي');
        pick.onclick = () => file.click();
        file.onchange = () => {
            const f = file.files && file.files[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = () => {
                const img = new Image();
                img.onload = () => {
                    // Square-crop and shrink to 320px so it fits in settings storage.
                    const size = 320, cv = document.createElement('canvas');
                    cv.width = cv.height = size;
                    const s = Math.min(img.width, img.height);
                    cv.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
                    CFG.bootImage = cv.toDataURL('image/jpeg', 0.88);
                    CFG.bootImageMode = CFG.bootPicMode = 'custom';
                    if (!saveSettings()) { CFG.bootImage = ''; CFG.bootImageMode = CFG.bootPicMode = 'account'; toast('الصورة كبيرة، جرّب صورة ثانية'); }
                    else toast('تم حفظ الصورة ✔');
                    refreshSettings();
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(f);
            file.value = '';
        };
        refreshers.push(() => {
            const video = CFG.bootImageMode === 'video';
            if (video) { preview.textContent = ''; preview.appendChild(videoBadge()); }
            else emblemInto(preview);
            pick.style.display = CFG.bootImageMode === 'custom' ? '' : 'none';
        });
        const modes = choices('bootImageMode', [
            { id: 'account', label: 'صورة حسابي' },
            { id: 'custom', label: 'صورة من الجهاز' },
            { id: 'video', label: 'مقدمة الفيديو' },
        ], () => {
            if (CFG.bootImageMode !== 'video') { CFG.bootPicMode = CFG.bootImageMode; saveSettings(); }
            refreshSettings();
            if (CFG.bootImageMode === 'custom' && !CFG.bootImage) file.click();
        });
        // the intro clip is optional (bootlogo.webm.b64 next to the theme files): offer it only when it is there
        loadBootClip().then(url => {
            if (url) { URL.revokeObjectURL(url); return; }
            const v = modes.querySelector('[data-id="video"]');
            if (v) v.style.display = 'none';
            if (CFG.bootImageMode === 'video') {
                CFG.bootImageMode = CFG.bootPicMode === 'custom' && CFG.bootImage ? 'custom' : 'account';
                saveSettings();
                refreshSettings();
            }
        });
        const picBtns = el('div', 'ch-pic-btns');
        picBtns.append(modes, pick, file);
        picRow.append(preview, picBtns);
        rowEl(sBoot, 'شكل البداية', picRow, 'صورة بدائرة في وسط الشاشة، أو شعار الفيديو مكانها');
        rowEl(sBoot, 'العنوان', textInput('bootTitle', 'CONSOLE HOME'));
        rowEl(sBoot, 'رسالة الترحيب', textInput('bootSubtitle', 'مرحبًا بك'));
        const prevBoot = el('div', 'ch-btn ch-small', '▶ معاينة');
        prevBoot.onclick = () => { closeSettings(); setTimeout(showBoot, 250); };
        rowEl(sBoot, 'معاينة شاشة البداية', prevBoot);

        // Launch
        const sLaunch = section(body, 'تشغيل الألعاب');
        rowEl(sLaunch, 'أنيميشن التشغيل', toggle('launchEnabled'), 'شعار اللعبة وصوت لما تشغّل أي لعبة');
        const prevLaunch = el('div', 'ch-btn ch-small', '▶ معاينة');
        prevLaunch.onclick = () => { const g = S.list[S.index]; if (g) { closeSettings(); setTimeout(() => launchFx(g.appid, true), 250); } };
        rowEl(sLaunch, 'معاينة (بدون تشغيل اللعبة)', prevLaunch);

        // Sound
        const sSound = section(body, 'الأصوات');
        rowEl(sSound, 'الأصوات', toggle('sound', updateMuteBtn));
        const range = el('input', 'ch-range');
        range.type = 'range';
        range.min = 0; range.max = 100; range.step = 5;
        range.oninput = () => { CFG.volume = +range.value; saveSettings(); };
        range.onchange = () => sSelect();
        refreshers.push(() => { range.value = CFG.volume; });
        rowEl(sSound, 'مستوى الصوت', range);

        // Colours
        const sColor = section(body, 'الألوان');
        const pal = el('div', 'ch-choices');
        PALETTES.forEach(p => {
            const b = el('div', 'ch-choice ch-palette', p.label);
            b.style.setProperty('--p-bg', p.bg);
            b.style.setProperty('--p-glow', p.glow);
            b.onclick = () => {
                CFG.colorBg = p.bg; CFG.colorGlow = p.glow; CFG.colorAccent = p.accent;
                saveSettings(); applyLook(); refreshSettings(); sSelect();
            };
            pal.appendChild(b);
        });
        rowEl(sColor, 'ألوان جاهزة', pal, 'تغيّر الألوان الثلاثة تحت مرة وحدة');
        colorRow(sColor, 'لون التمييز', 'colorAccent', 'الإطار حول البطاقة المختارة والأزرار');
        colorRow(sColor, 'لون الخلفية', 'colorBg', 'لون الثيم كله: الواجهة، النوافذ، ستيم');
        colorRow(sColor, 'لون الإضاءة والنجوم', 'colorGlow', 'اللمعة حول الأشياء والنجوم والجزيئات');

        // Look
        const sLook = section(body, 'الشكل');
        rowEl(sLook, 'طريقة العرض', choices('view', [{ id: 'row', label: 'صف' }, { id: 'grid', label: 'كل الألعاب' }], () => { applyViewClass(); renderTiles(true); focusGame(true); }));
        rowEl(sLook, 'حجم البطاقات', choices('tileSize', [{ id: 'small', label: 'صغير' }, { id: 'medium', label: 'متوسط' }, { id: 'large', label: 'كبير' }], () => { applyLook(); focusGame(true); }));
        rowEl(sLook, 'الساعة', toggle('showClock', applyLook));
        rowEl(sLook, 'صورتك واسمك فوق', toggle('showProfile', applyLook));
        rowEl(sLook, 'إخفاء Spacewar', toggle('hideSpacewar', () => applyFilter(true)), 'اسم ألعاب الكراك في ستيم');

        buildUpdatesSection(body);

        // Reset
        const sReset = section(body, 'إعادة الضبط');
        const resetAll = el('div', 'ch-btn ch-small', 'رجّع كل الإعدادات الافتراضية');
        resetAll.onclick = () => {
            Object.keys(CFG).forEach(k => delete CFG[k]);
            Object.assign(CFG, DEFAULTS);
            saveSettings();
            applyLook(); applyViewClass(); updateMuteBtn(); applyFilter(true); refreshSettings();
            toast('رجعت الإعدادات الافتراضية');
        };
        rowEl(sReset, 'كل الإعدادات', resetAll);

        settingsEl.appendChild(panel);
        settingsEl.onclick = e => { if (e.target === settingsEl) closeSettings(); };
        root.appendChild(settingsEl);
    }


    // ---------- Updates (settings section, notice, "what's new") ----------
    const UPD = window.__chUpdate || null;
    const AUTO_EVERY = 6 * 3600 * 1000;
    function fmtAgo(ts) {
        if (!ts) return 'ما تحقّق للحين';
        const m = Math.round((Date.now() - ts) / 60000);
        if (m < 1) return 'قبل شوي';
        if (m < 60) return 'قبل ' + m + ' دقيقة';
        const h = Math.round(m / 60);
        if (h < 24) return 'قبل ' + h + ' ساعة';
        return 'قبل ' + Math.round(h / 24) + ' يوم';
    }
    function notesList(notes) {
        const ul = el('ul', 'ch-upd-notes');
        (notes && notes.length ? notes : ['تحسينات وإصلاحات']).forEach(n => ul.appendChild(el('li', null, n)));
        return ul;
    }
    // A ring that fills while the update downloads.
    function ring() {
        const box = el('div', 'ch-upd-ring');
        box.innerHTML = '<svg viewBox="0 0 44 44"><circle class="ch-upd-ring-bg" cx="22" cy="22" r="19"/><circle class="ch-upd-ring-fg" cx="22" cy="22" r="19"/></svg><span></span>';
        const fg = box.querySelector('.ch-upd-ring-fg'), label = box.querySelector('span');
        const C = 2 * Math.PI * 19;
        fg.style.strokeDasharray = C;
        box.set = p => { fg.style.strokeDashoffset = C * (1 - p); label.textContent = Math.round(p * 100) + '%'; };
        box.set(0);
        return box;
    }
    async function runInstall(m, ui) {
        const r = ring();
        if (ui) { ui.textContent = ''; ui.appendChild(r); }
        try {
            await UPD.install(m, p => r.set(p));
            r.set(1);
            bells([1046.5, 1318.51, 1567.98, 2093], 0.11, 0.045);
            return true;
        } catch (e) {
            toast('ما تم التحديث: ' + e.message);
            sBack();
            return false;
        } finally { renderUpdates(); }
    }

    // The settings section.
    let updBox = null;
    function buildUpdatesSection(body) {
        const sec = section(body, 'التحديثات');
        updBox = el('div', 'ch-upd');
        sec.appendChild(updBox);
        rowEl(sec, 'يتحقق لحاله', toggle('updAutoCheck'), 'أول ما تفتح ستيم، وكل ٦ ساعات');
        rowEl(sec, 'ينزّل التحديث لحاله', toggle('updAutoInstall'), 'ينزل ويتجهّز بالخلفية، ويشتغل مع تشغيل ستيم الجاي');
        refreshers.push(renderUpdates);
        if (UPD) UPD.on(renderUpdates);
    }
    function renderUpdates() {
        if (!updBox) return;
        updBox.textContent = '';
        if (!UPD) { updBox.appendChild(el('div', 'ch-set-hint', 'التحديثات مو متوفرة بهذي النسخة')); return; }
        const st = UPD.state();

        // Version card
        const card = el('div', 'ch-upd-card');
        const left = el('div', 'ch-upd-ver');
        left.appendChild(el('div', 'ch-upd-ver-label', 'الإصدار الحالي'));
        const v = el('div', 'ch-upd-ver-num', st.running);
        if (st.live) v.appendChild(el('span', 'ch-upd-badge', 'تحديث مباشر'));
        left.appendChild(v);
        left.appendChild(el('div', 'ch-set-hint', st.live ? 'المثبّت بالجهاز ' + st.base + ' · فحص ' + fmtAgo(st.lastCheck) : 'آخر فحص: ' + fmtAgo(st.lastCheck)));
        card.appendChild(left);
        const act = el('div', 'ch-upd-act');
        if (st.busy === 'check') act.appendChild(el('div', 'ch-upd-spin'));
        else if (st.busy !== 'install') {
            const b = el('div', 'ch-btn ch-small', '⟳ تحقق من التحديثات');
            b.onclick = () => manualCheck();
            if (!st.configured) b.classList.add('ch-disabled');
            act.appendChild(b);
        }
        card.appendChild(act);
        updBox.appendChild(card);

        if (!st.configured) {
            updBox.appendChild(el('div', 'ch-set-hint ch-upd-msg', 'مصدر التحديثات مو مضبوط بهذي النسخة. (للمطوّر: شغّل publish.bat مرة وحدة)'));
            return;
        }
        if (st.failed) {
            const f = el('div', 'ch-upd-alert');
            f.appendChild(el('div', null, '⚠ التحديث ' + st.failed.version + ' ما اشتغل، ورجعنا للنسخة المثبّتة.'));
            f.appendChild(el('div', 'ch-set-hint', st.failed.bad));
            const x = el('div', 'ch-btn ch-small', 'تمام');
            x.onclick = () => { UPD.forgetFailure(); sMove(); };
            f.appendChild(x);
            updBox.appendChild(f);
        }
        if (st.downloaded) {
            const d = el('div', 'ch-upd-new ch-upd-ready');
            d.appendChild(el('div', 'ch-upd-new-head', '✔ التحديث ' + st.downloaded.version + ' جاهز'));
            d.appendChild(notesList(st.downloaded.notes));
            const row = el('div', 'ch-upd-btns');
            const go = el('div', 'ch-btn ch-small ch-primary', 'شغّله الحين');
            go.onclick = () => { sSelect(); toast('جاري إعادة تحميل الواجهة…'); setTimeout(() => UPD.restart(), 600); };
            const later = el('div', 'ch-set-hint', 'أو يشتغل لحاله مع تشغيل ستيم الجاي');
            row.append(go, later);
            d.appendChild(row);
            updBox.appendChild(d);
        } else if (st.available) {
            const m = st.available;
            const d = el('div', 'ch-upd-new');
            const head = el('div', 'ch-upd-new-head', '★ فيه تحديث جديد: ' + m.version);
            if (m.date) head.appendChild(el('span', 'ch-upd-date', m.date));
            d.appendChild(head);
            d.appendChild(notesList(m.notes));
            const row = el('div', 'ch-upd-btns');
            const slot = el('div', 'ch-upd-slot');
            const go = el('div', 'ch-btn ch-small ch-primary', '⬇ حدّث الحين');
            go.onclick = () => { sSelect(); runInstall(m, slot); };
            slot.appendChild(go);
            row.appendChild(slot);
            if (m.zip) {
                const full = el('div', 'ch-btn ch-small', 'النسخة الكاملة (zip)');
                full.title = 'للمتجر وصفحة البروفايل: تحتاج تركيب يدوي';
                full.onclick = () => { sMove(); UPD.openExternal(m.zip); };
                row.appendChild(full);
            }
            d.appendChild(row);
            updBox.appendChild(d);
        } else if (st.lastCheck && !st.busy) {
            updBox.appendChild(el('div', 'ch-set-hint ch-upd-msg', '✔ عندك أحدث نسخة'));
        }
        if (st.live) {
            const r = el('div', 'ch-btn ch-small ch-ghost', 'رجوع للنسخة المثبّتة (' + st.base + ')');
            r.onclick = () => {
                if (r.dataset.sure !== '1') { r.dataset.sure = '1'; r.textContent = 'متأكد؟ اضغط مرة ثانية'; sMove(); return; }
                UPD.rollback(); sBack();
                toast('رجعنا للنسخة المثبّتة — يطبّق بعد إعادة التحميل');
                setTimeout(() => UPD.restart(), 1200);
            };
            const wrap = el('div', 'ch-upd-foot');
            wrap.appendChild(r);
            updBox.appendChild(wrap);
        }
    }
    async function manualCheck() {
        sSelect();
        try {
            const m = await UPD.check();
            if (m) { bells([783.99, 1046.5], 0.12, 0.04); toast('فيه تحديث جديد: ' + m.version); }
            else toast('عندك أحدث نسخة ✔');
        } catch (e) { toast(e.message); sBack(); }
        renderUpdates();
    }

    // A small notice that slides in on the home screen.
    function updNotice(m, ready) {
        const old = root.querySelector('.ch-upd-pop');
        if (old) old.remove();
        const pop = el('div', 'ch-upd-pop');
        const icon = el('div', 'ch-upd-pop-icon', ready ? '✔' : '★');
        const txt = el('div', 'ch-upd-pop-text');
        txt.appendChild(el('b', null, ready ? 'التحديث ' + m.version + ' جاهز' : 'تحديث جديد ' + m.version));
        txt.appendChild(el('div', null, ready ? 'يشتغل مع تشغيل ستيم الجاي' : (m.notes && m.notes[0]) || 'تحسينات وإصلاحات'));
        const btn = el('div', 'ch-btn ch-small ch-primary', ready ? 'شغّله الحين' : 'التفاصيل');
        btn.onclick = e => {
            e.stopPropagation();
            pop.classList.remove('ch-show');
            if (ready) { toast('جاري إعادة تحميل الواجهة…'); setTimeout(() => UPD.restart(), 600); }
            else openSettings();
        };
        const x = el('div', 'ch-upd-pop-x', '✕');
        x.onclick = e => { e.stopPropagation(); pop.classList.remove('ch-show'); };
        pop.append(icon, txt, btn, x);
        root.appendChild(pop);
        requestAnimationFrame(() => requestAnimationFrame(() => pop.classList.add('ch-show')));
        bells([783.99, 1046.5, 1318.51], 0.1, 0.035);
        setTimeout(() => pop.classList.remove('ch-show'), 14000);
    }
    async function autoUpdate(force) {
        if (!UPD || !UPD.configured || !CFG.updAutoCheck) return;
        const st = UPD.state();
        if (!force && Date.now() - st.lastCheck < AUTO_EVERY) {
            if (st.available && !st.downloaded && CFG.updSeenNotice !== st.available.version) { CFG.updSeenNotice = st.available.version; saveSettings(); updNotice(st.available, false); }
            return;
        }
        let m = null;
        try { m = await UPD.check(); } catch (e) { return; }   // quiet: no internet, server down …
        if (!m) return;
        const now = UPD.state();
        if (now.downloaded && now.downloaded.version === m.version) return;
        if (CFG.updAutoInstall) {
            try { await UPD.install(m); updNotice(m, true); } catch (e) { /* tried quietly: shows in settings */ }
        } else if (CFG.updSeenNotice !== m.version) {
            CFG.updSeenNotice = m.version; saveSettings();
            updNotice(m, false);
        }
        renderUpdates();
    }
    // "What's new": once, the first time a new version runs.
    function whatsNew() {
        if (!UPD) return;
        const ver = UPD.running;
        if (!CFG.updLastRun) { CFG.updLastRun = ver; saveSettings(); return; }   // first install: nothing to show
        if (UPD.cmp(ver, CFG.updLastRun) <= 0) return;
        CFG.updLastRun = ver; saveSettings();
        let notes = null;
        try { const st = JSON.parse(localStorage.getItem('consoleHome.ota') || 'null'); if (st && st.version === ver) notes = st.notes; } catch (e) { /* ignore */ }
        if (!notes) { try { const c = JSON.parse(localStorage.getItem('consoleHome.ota.check') || 'null'); if (c && c.manifest && c.manifest.version === ver) notes = c.manifest.notes; } catch (e) { /* ignore */ } }
        const wn = el('div', 'ch-whatsnew');
        const card = el('div', 'ch-whatsnew-card');
        card.appendChild(el('div', 'ch-whatsnew-tag', 'تم التحديث'));
        card.appendChild(el('div', 'ch-whatsnew-ver', ver));
        card.appendChild(el('div', 'ch-whatsnew-title', 'وش الجديد'));
        card.appendChild(notesList(notes));
        const ok = el('div', 'ch-btn ch-primary', 'يلا نبدأ');
        const close = () => { wn.classList.remove('ch-show'); sSelect(); setTimeout(() => wn.remove(), 500); document.removeEventListener('keydown', key, true); };
        const key = e => { if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
        ok.onclick = close;
        wn.onclick = e => { if (e.target === wn) close(); };
        card.appendChild(ok);
        wn.appendChild(card);
        root.appendChild(wn);
        document.addEventListener('keydown', key, true);
        setTimeout(() => { wn.classList.add('ch-show'); padChord([523.25, 659.25, 783.99], 0.05, 0.4, 1.2, 0.035); }, 400);
    }
    function startUpdates() {
        if (!UPD) return;
        // after the boot screen, so the notice is not hidden behind it
        setTimeout(whatsNew, 2500);
        setTimeout(() => autoUpdate(false), 12000);
        setInterval(() => autoUpdate(false), 30 * 60 * 1000);
        window.__chDemo = Object.assign(window.__chDemo || {}, {
            updateNotice: ready => updNotice({ version: '9.9.9', notes: ['معاينة الإشعار'] }, !!ready),
            whatsNew: () => { CFG.updLastRun = '0.0.1'; whatsNew(); },
            checkUpdates: () => autoUpdate(true),
        });
    }

    // ---------- Profile chip (from Steam's own title bar) ----------
    function updateProfile() {
        const img = document.querySelector('.TitleBar img[src*="avatar"], .TitleBar img[src*="akamai"], .TitleBar img[src*="steamstatic"]');
        let name = '';
        document.querySelectorAll('.TitleBar .tool-tip-source *').forEach(e => {
            if (!name && e.children.length === 0 && e.textContent.trim() && !/\d+[.,]\d{2}/.test(e.textContent)) name = e.textContent.trim();
        });
        profileChip.textContent = '';
        const pic = accountAvatar() || (img && img.src);   // also remembers it for the boot screen
        if (pic) { const a = el('img', 'ch-profile-img'); a.src = pic; profileChip.appendChild(a); }
        profileChip.appendChild(el('div', 'ch-profile-name', name || 'اللاعب'));
    }

    // ---------- Visibility & smooth page changes ----------
    function currentPath() {
        try {
            const w = opener().SteamUIStore.WindowStore.SteamUIWindows[0];
            const p = w && w.m_history && w.m_history.location && w.m_history.location.pathname;
            return typeof p === 'string' ? p : null;
        } catch (e) { return null; }
    }
    const isHomePath = p => p === '/library' || (p || '').startsWith('/library/home');
    function libraryVisible() {
        const p = currentPath();
        if (p !== null) return isHomePath(p);
        return !!document.querySelector('.LibraryHome');
    }
    function placeBelowTitleBar() {
        let h = 0;
        document.querySelectorAll('.TitleBar, .SuperNavBar, .SuperNav, .TopBar').forEach(e => {
            const r = e.getBoundingClientRect();
            if (r.height > 0 && r.top < 140) h = Math.max(h, Math.round(r.bottom));
        });
        root.style.setProperty('--ch-top', (h > 0 ? h : 46) + 'px');
    }
    function setMode(m) {
        S.mode = m;
        if (m === 'console') { sSelect(); loadGames(); S.zone = 'tiles'; S.index = 0; }
        updateVisibility();
        if (m === 'console') { focusGame(true); replayEntrance(); }
    }
    function updateVisibility() {
        const lib = libraryVisible();
        const show = lib && S.mode === 'console';
        const wasShown = shown();
        if (lib) placeBelowTitleBar();
        root.classList.toggle('ch-hidden', !show);
        returnBtn.classList.toggle('ch-hidden', !(lib && S.mode === 'classic'));
        if (show && !wasShown) {
            // Coming back to the home: selection always starts on the games.
            if (S.zone !== 'cc') S.zone = 'tiles';
            takeFocus();
            focusGame(true);
            replayEntrance();
        }
    }
    // Pull keyboard focus away from Steam's hidden library (game list, search box).
    function takeFocus() {
        if (!root) return;
        const a = document.activeElement;
        if (a && root.contains(a) && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) return;
        try { window.focus(); root.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
    // Fade/slide Steam's own page content in whenever the page changes.
    function animateSteamPage() {
        const target = document.querySelector('.LocalContentContainer') || document.querySelector('.ContentFrame');
        if (!target || !target.animate) return;
        target.animate(
            [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
            { duration: 380, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
        );
    }
    let lastPath = null;
    function watchRoute() {
        const p = currentPath();
        if (p === lastPath) return;
        const wasHome = lastPath !== null && isHomePath(lastPath);
        const first = lastPath === null;
        lastPath = p;
        if (wasHome && S.mode === 'classic') S.mode = 'console';
        updateVisibility();
        if (shown()) focusGame(true);
        else if (!first) animateSteamPage();
    }

    function tick() {
        clockEl.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    }

    // Turns wheel events into single steps (+1 / -1). A mouse notch is one step;
    // a touchpad has to scroll `threshold` pixels for one step, and steps are at
    // least `gapMs` apart, so momentum scrolling cannot run away.
    function wheelStepper(threshold, gapMs) {
        let acc = 0, lastEvent = 0, lastStep = 0;
        return e => {
            const now = performance.now();
            if (now - lastEvent > 280) acc = 0;   // a new wheel gesture
            lastEvent = now;
            const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1;
            acc += (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * unit;
            if (Math.abs(acc) < threshold || now - lastStep < gapMs) return 0;
            const d = acc > 0 ? 1 : -1;
            acc = 0;
            lastStep = now;
            return d;
        };
    }

    // ---------- Change account: one account at a time (carousel) ----------
    let sw = null;
    function swUsers() { return sw ? [...sw.list.querySelectorAll('.User')] : []; }
    function enhanceSwitcher() {
        const list = document.querySelector('.CachedUsers .UserList');
        if (!list) { sw = null; return; }
        if (!sw || sw.list !== list) {
            sw = { list, idx: 0 };
            list.dataset.chSw = '1';   // data attribute: Steam re-renders and resets class names
            // Spans, not divs: Steam's list styles target its own div wrappers.
            const prev = el('span', 'ch-sw-ui ch-sw-arrow ch-sw-prev', '‹');
            const next = el('span', 'ch-sw-ui ch-sw-arrow ch-sw-next', '›');
            const dots = el('span', 'ch-sw-ui ch-sw-dots');
            const hint = el('span', 'ch-sw-ui ch-sw-hint', 'عجلة الماوس أو ← →  للتنقل   •   Enter أو اضغط الصورة للدخول');
            prev.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); swMove(-1); });
            next.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); swMove(1); });
            list.append(prev, next, dots, hint);
            sw.prev = prev; sw.next = next; sw.dots = dots;
            // Steam's own keyboard/controller focus moves the carousel too.
            list.addEventListener('focusin', e => {
                const u = e.target.closest && e.target.closest('.User');
                const i = swUsers().indexOf(u);
                if (i >= 0 && i !== sw.idx) { sw.idx = i; swRender(); }
            });
            whoosh(0.5, 0.03);
        }
        swRender();
    }
    function swRender() {
        const us = swUsers();
        if (!us.length) return;
        sw.idx = Math.max(0, Math.min(us.length - 1, sw.idx));
        us.forEach((u, i) => { u.dataset.chPos = String(Math.max(-2, Math.min(2, i - sw.idx))); });
        sw.prev.classList.toggle('ch-off', sw.idx === 0);
        sw.next.classList.toggle('ch-off', sw.idx === us.length - 1);
        if (sw.dots.childElementCount !== us.length) {
            sw.dots.textContent = '';
            us.forEach((_, i) => {
                const d = el('span', 'ch-sw-dot');
                d.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); sw.idx = i; sMove(); swRender(); });
                sw.dots.appendChild(d);
            });
        }
        [...sw.dots.children].forEach((d, i) => d.classList.toggle('ch-on', i === sw.idx));
    }
    function swMove(d) {
        const n = Math.max(0, Math.min(swUsers().length - 1, sw.idx + d));
        if (n !== sw.idx) { sw.idx = n; sMove(); swRender(); }
    }
    function swChoose() {
        const u = swUsers()[sw.idx];
        if (!u) return;
        sSelect();
        (u.querySelector('.Icon') || u).click();   // same as clicking the picture
    }
    function swKey(e) {
        const k = e.key;
        if (k === 'ArrowLeft') { swMove(-1); return true; }
        if (k === 'ArrowRight') { swMove(1); return true; }
        if (k === 'Enter') {
            const a = document.activeElement;
            if (a && a.closest && a.closest('.Toggle')) return false;   // Enter on the switch flips it
            swChoose();
            return true;
        }
        return false;   // Escape and the rest stay with Steam
    }

    // ---------- Install dialog: the game's art behind the bar ----------
    function enhanceInstall() {
        const dlg = document.querySelector('.InstallRequestModal');
        if (!dlg || dlg.dataset.chArt) return;
        dlg.dataset.chArt = '1';
        const img = dlg.querySelector('.AppToInstall img');
        const src = (img && img.src) || '';
        const m = /\/(?:assets|apps)\/(\d+)\//.exec(src);
        const id = m ? m[1] : null;
        const g = id && S.games.find(x => String(x.appid) === id);
        ensureDetails(id).then(() => {
            const la = id ? libraryAssets(id) : { logo: [], hero: [], known: false };
            const urls = [];
            if (g) urls.push(...customUrls('GetCustomHeroImageURLs', g));
            urls.push(...la.hero);
            if (id && !la.known) urls.push(CDN + id + '/library_hero.jpg');
            if (src) urls.push(src);
            firstWorking(urls).then(u => { if (u) dlg.style.setProperty('--ch-art', 'url("' + u + '")'); });
            // Game logo for the full-screen install page (falls back to the name).
            const logos = g ? logoUrls(g) : la.logo;
            firstWorking(logos).then(u => {
                if (!u) return;
                dlg.style.setProperty('--ch-logo', 'url("' + u + '")');
                dlg.dataset.chHasLogo = '1';
            });
        });
        whoosh(0.6, 0.035);
    }

    // ---------- Start ----------
    function start() {
        build();
        updateProfile();
        // Steam's title bar (avatar + name) loads a bit after us; retry early.
        [1500, 4000, 8000].forEach(ms => setTimeout(updateProfile, ms));
        setInterval(updateProfile, 20000);
        tick();
        setInterval(tick, 10000);
        bootIfNeeded();
        hookLaunches();
        const waitData = setInterval(() => { if (loadGames()) clearInterval(waitData); }, 500);
        setInterval(() => { loadGames(); }, 15000);
        updateVisibility();
        new MutationObserver(() => {
            clearTimeout(start.v);
            start.v = setTimeout(() => { updateVisibility(); enhanceSwitcher(); enhanceInstall(); }, 80);
        }).observe(document.body, { childList: true, subtree: true });

        // Mouse wheel anywhere on the home switches games. The selection only ever
        // follows the wheel, the keys or a click – never the mouse position – so
        // wheel and mouse cannot fight each other.
        const wheelStep = wheelStepper(60, 130);
        root.addEventListener('wheel', e => {
            if (!isActive()) return;
            if ((settingsEl && settingsEl.contains(e.target)) || (ccEl && ccEl.contains(e.target))) return;
            if (CFG.view === 'grid') {
                // "All games": the wheel scrolls the page up and down like a normal
                // page, from anywhere on the screen. Selection stays (click / keys).
                if (grid.contains(e.target)) return;   // over the games: native smooth scroll
                e.preventDefault();
                const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1;
                grid.scrollBy({ top: e.deltaY * unit, behavior: 'smooth' });
                return;
            }
            // Row view: the wheel moves between games.
            e.preventDefault();
            const d = wheelStep(e);
            if (!d) return;
            const before = S.index, zoneChanged = S.zone !== 'tiles';
            S.zone = 'tiles';
            setIndex(S.index + d);
            if (S.index === before && zoneChanged) focusGame();
        }, { passive: false });
        // Change account: the wheel (anywhere on screen) moves between accounts.
        const swWheelStep = wheelStepper(60, 230);
        window.addEventListener('wheel', e => {
            if (!(sw && document.contains(sw.list))) return;
            e.preventDefault();
            e.stopPropagation();
            const d = swWheelStep(e);
            if (d) swMove(d);
        }, { passive: false, capture: true });
        root.addEventListener('pointerdown', e => {
            if (!(e.target.closest && e.target.closest('input, textarea'))) takeFocus();
        });
        setInterval(watchRoute, 300);
        window.addEventListener('resize', () => { if (isActive()) { placeBelowTitleBar(); focusGame(true); } });
        requestAnimationFrame(pollPad);
        // Replay helpers (handy for testing from the developer console).
        window.__chDemo = {
            boot: () => showBoot(),
            launch: id => launchFx(id || (S.list[S.index] && S.list[S.index].appid), true),
            settings: () => openSettings(),
        };
        startUpdates();
    }

    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start);
})();

// ---------- Downloads: console-style download screen ----------
// When a game starts installing, a full-screen download page opens in the
// library (game art, logo, glowing progress bar, size, speed, time left).
// Updates only show as a bar on the game's tile and a pill in the top bar.
// Self-contained: needs only the library's #ch-root and Steam's own stores,
// so it can also be started on a Steam that is already running.
(() => {
    if (window.__chOtaClaim && window.__chOtaClaim !== /*@VER*/'1.9.0') return;   // a downloaded update runs instead
    if (window.__chDownloadsLoaded) return;
    window.__chDownloadsLoaded = true;
    const VER = '5';
    const listeners = [];
    const on = (target, type, fn, opts) => { target.addEventListener(type, fn, opts); listeners.push([target, type, fn, opts]); };

    const LOCAL = 'https://steamloopback.host/assets/';
    const CDN = 'https://shared.steamstatic.com/store_item_assets/steam/apps/';
    const opener = () => { try { return window.opener; } catch (e) { return null; } };
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
    const settings = () => { try { return JSON.parse(localStorage.getItem('consoleHome.settings') || '{}') || {}; } catch (e) { return {}; } };
    const steamUrl = url => { try { opener().SteamClient.URL.ExecuteSteamURL(url); } catch (e) { /* ignore */ } };

    // --- sounds, generated like the rest of the theme ---
    let actx = null;
    function tone(freq, start, dur, v) {
        const s = settings();
        if (s.sound === false) return;
        try {
            actx = actx || new AudioContext();
            if (actx.state === 'suspended') actx.resume();
            const vol = (s.volume == null ? 70 : s.volume) / 100;
            const o = actx.createOscillator(), g = actx.createGain();
            o.type = 'sine';
            o.frequency.value = freq;
            const t = actx.currentTime + start;
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(Math.max(0.0001, v * vol), t + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(g).connect(actx.destination);
            o.start(t);
            o.stop(t + dur + 0.05);
        } catch (e) { /* no audio */ }
    }
    const soundOpen = () => { tone(392, 0, 0.6, 0.05); tone(587.33, 0.09, 0.7, 0.04); tone(783.99, 0.18, 0.8, 0.03); };
    const soundDone = () => [1046.5, 1318.51, 1567.98, 2093].forEach((f, i) => tone(f, i * 0.11, 0.9, 0.045));
    const soundMove = () => tone(880, 0, 0.07, 0.03);

    // --- game names and art ---
    function overviewOf(appid) { try { return opener().appStore.GetAppOverviewByAppID(Number(appid)); } catch (e) { return null; } }
    function isInstalled(appid) { const ov = overviewOf(appid); return !!(ov && ov.installed); }
    function nameOf(appid) { const ov = overviewOf(appid); return (ov && ov.display_name) || ('App ' + appid); }
    let nameMap = null, nameMapAt = 0;
    function idByName(name) {
        if (!name) return 0;
        if (!nameMap || Date.now() - nameMapAt > 30000) {
            nameMap = {};
            nameMapAt = Date.now();
            try { opener().collectionStore.allGamesCollection.allApps.forEach(a => { nameMap[a.display_name] = a.appid; }); } catch (e) { /* not ready */ }
        }
        return nameMap[name.trim()] || 0;
    }
    function ensureDetails(appid) {
        return new Promise(resolve => {
            const id = Number(appid);
            let ds = null;
            try { ds = opener().appDetailsStore; } catch (e) { /* ignore */ }
            if (!id || !ds || !ds.GetAppDetails || !ds.RegisterForAppData) return resolve();
            try { if (ds.GetAppDetails(id)) return resolve(); } catch (e) { return resolve(); }
            let handle = null;
            const started = Date.now();
            try { handle = ds.RegisterForAppData(id, () => {}); } catch (e) { return resolve(); }
            const poll = () => {
                let ok = false;
                try { ok = !!ds.GetAppDetails(id); } catch (e) { ok = true; }
                if (ok || Date.now() - started > 2000) {
                    try { if (handle && handle.unregister) handle.unregister(); } catch (e) { /* ignore */ }
                    resolve();
                } else setTimeout(poll, 100);
            };
            poll();
        });
    }
    function custom(fn, appid) {
        try {
            const as = opener().appStore;
            const r = as[fn] && as[fn](as.GetAppOverviewByAppID(Number(appid)));
            return Array.isArray(r) ? r.filter(Boolean).map(u => u.startsWith('/') ? 'https://steamloopback.host' + u : u) : [];
        } catch (e) { return []; }
    }
    function artUrls(appid) {
        const id = Number(appid);
        const r = { logo: custom('GetCustomLogoImageURLs', id), hero: custom('GetCustomHeroImageURLs', id) };
        try {
            const ds = opener().appDetailsStore;
            const d = ds && ds.GetAppDetails(id);
            if (d) {
                try { const l = ds.GetLogoImagesForAppId(id); if (l && Array.isArray(l.rgLogoImages)) r.logo.push(...l.rgLogoImages.filter(Boolean)); } catch (e) { /* ignore */ }
                const a = d.libraryAssets || {};
                if (a.strLogoImage) r.logo.push(LOCAL + id + '/' + a.strLogoImage, CDN + id + '/' + a.strLogoImage);
                if (a.strHeroImage) r.hero.push(LOCAL + id + '/' + a.strHeroImage, CDN + id + '/' + a.strHeroImage);
            } else {
                r.hero.push(CDN + id + '/library_hero.jpg');
            }
        } catch (e) { /* ignore */ }
        const ov = overviewOf(id);
        if (ov && ov.header_filename) r.hero.push(LOCAL + id + '/' + ov.header_filename, CDN + id + '/' + ov.header_filename);
        return r;
    }
    // is a logo mostly dark? (average brightness of its visible pixels)
    const darkCache = {};
    function isDarkLogo(u) {
        if (u in darkCache) return Promise.resolve(darkCache[u]);
        return new Promise(resolve => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => {
                let dark = false;
                try {
                    const c = document.createElement('canvas');
                    c.width = 64;
                    c.height = 36;
                    const g = c.getContext('2d');
                    g.drawImage(img, 0, 0, 64, 36);
                    const d = g.getImageData(0, 0, 64, 36).data;
                    let sum = 0, n = 0;
                    for (let i = 0; i < d.length; i += 4) {
                        if (d[i + 3] > 128) { sum += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; n++; }
                    }
                    dark = n > 0 && sum / n < 0.4;
                } catch (e) { dark = false; }
                darkCache[u] = dark;
                resolve(dark);
            };
            img.onerror = () => { darkCache[u] = false; resolve(false); };
            img.src = u;
        });
    }
    const urlCache = {};
    function firstWorking(urls) {
        const key = urls.join('|');
        if (key in urlCache) return Promise.resolve(urlCache[key]);
        return new Promise(resolve => {
            let i = 0;
            const next = () => {
                if (i >= urls.length) { urlCache[key] = null; return resolve(null); }
                const u = urls[i++];
                const img = new Image();
                img.onload = () => { urlCache[key] = u; resolve(u); };
                img.onerror = next;
                img.src = u;
            };
            next();
        });
    }

    // --- what Steam is downloading right now ---
    const DL = { snap: null, view: 0, following: 0, autoShown: {}, finished: {}, demo: null, demoFinished: 0, btnSig: '', btnIndex: 0 };
    function store() { try { return opener().downloadsStore; } catch (e) { return null; } }
    function overview() {
        const ds = store();
        if (!ds) return null;
        try { return ds.LocalDownloadOverview || (ds.m_DownloadOverview && ds.m_DownloadOverview.get && ds.m_DownloadOverview.get('0')) || null; } catch (e) { return null; }
    }
    function queued() { const ds = store(); try { return (ds && ds.QueuedTransfers) || []; } catch (e) { return []; } }
    function completed() { const ds = store(); try { return (ds && ds.RecentlyCompleted) || []; } catch (e) { return []; } }
    // Steam's update phases: 0 verify installed, 1 reserve disk space, 2 DOWNLOAD,
    // 3 staging, 4 verify staged, 5 copying, 6 committing
    const PHASE_DOWNLOAD = 2;
    function itemBytes(item) {
        let done = 0, total = 0;
        (item.update_type_info || []).forEach(u => {
            const p = (u.progress || [])[PHASE_DOWNLOAD];
            if (p && Number(p.bytes_total)) { done += Number(p.bytes_in_progress) || 0; total += Number(p.bytes_total) || 0; }
        });
        return { done, total };
    }
    function snapshot() {
        if (DL.demo) return demoSnapshot();
        const ov = overview();
        const allPaused = !!(ov && ov.paused);   // the pause button on Steam's downloads page pauses everything
        const items = {};
        queued().forEach(it => {
            const b = itemBytes(it);
            items[Number(it.appid)] = { pct: b.total ? Math.min(100, b.done / b.total * 100) : 0, paused: !!it.paused || allPaused, selfPaused: !!it.paused };
        });
        let cur = null;
        if (ov && Number(ov.update_appid) && ov.update_state && ov.update_state !== 'None' &&
            !ov.update_is_upload && !ov.update_is_workshop && !ov.update_is_shader) {
            const dlp = (ov.progress || [])[PHASE_DOWNLOAD] || {};
            cur = {
                appid: Number(ov.update_appid),
                state: String(ov.update_state),
                paused: allPaused,
                install: !!ov.update_is_install,
                pct: Math.max(0, Math.min(100, Number(ov.overall_percent_complete) || 0)),   // already 0..100
                speed: Number(ov.update_network_bytes_per_second) || 0,
                eta: Number(ov.overall_estimated_time_remaining_sec),
                done: Number(dlp.bytes_in_progress) || 0,
                total: Number(dlp.bytes_total) || 0,
            };
            items[cur.appid] = Object.assign({ selfPaused: false }, items[cur.appid], { pct: cur.pct, paused: cur.paused });
        }
        return { cur, items, allPaused };
    }
    function demoSnapshot() {
        const d = DL.demo, now = Date.now();
        if (d.paused && !d.pausedAt) d.pausedAt = now;
        if (!d.paused && d.pausedAt) { d.pausedFor += now - d.pausedAt; d.pausedAt = 0; }
        const t = ((d.paused ? d.pausedAt : now) - d.t0 - d.pausedFor) / d.dur;
        if (t >= 1) { DL.demo = null; DL.demoFinished = d.appid; return { cur: null, items: {} }; }
        const pct = Math.max(0, t) * 100;
        const speed = d.paused ? 0 : (36 + 7 * Math.sin(now / 650)) * 1048576;
        return {
            cur: {
                appid: d.appid, state: pct < 90 ? 'Downloading' : 'Committing', paused: d.paused, install: true,
                pct, speed, eta: d.paused ? -1 : (1 - t) * 1260, done: d.total * Math.min(1, t / 0.9), total: d.total,
            },
            items: { [d.appid]: { pct, paused: d.paused } },
        };
    }

    // --- formatting ---
    function fmtBytes(b) {
        if (!b) return '0 MB';
        const gb = b / 1073741824;
        return gb >= 1 ? gb.toFixed(gb >= 100 ? 0 : 1) + ' GB' : Math.round(b / 1048576) + ' MB';
    }
    function fmtSpeed(bps) { const mb = bps / 1048576; return (mb >= 10 ? Math.round(mb) : mb.toFixed(1)) + ' MB/s'; }
    function fmtEta(sec) {
        if (!(sec >= 0) || !isFinite(sec)) return '';
        sec = Math.round(sec);
        const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
        if (h) return 'باقي ' + h + ' س ' + m + ' د';
        if (m) return 'باقي ' + m + ' د ' + s + ' ث';
        return 'باقي ' + s + ' ث';
    }
    function stateText(c) {
        if (c.paused) return 'متوقف مؤقتاً';
        const s = c.state.toLowerCase();
        if (/download/.test(s)) return 'جاري التحميل…';
        if (/verif|valid/.test(s)) return 'جاري فحص الملفات…';
        if (/stag|commit|install|reconfig|alloc|disk|decompress/.test(s)) return 'جاري التثبيت…';
        if (/queue|wait|start|prepar|update/.test(s)) return 'جاري التجهيز…';
        return 'جاري التحميل…';
    }

    // --- the full-screen download page ---
    let screen = null;
    const ui = {};
    function rootEl() { return document.getElementById('ch-root'); }
    function rootVisible() { const r = rootEl(); return !!r && !r.classList.contains('ch-hidden'); }
    function shown() { return !!screen && screen.classList.contains('ch-dls-show'); }
    function build() {
        screen = el('div'); screen.id = 'ch-dlscreen';
        screen.dataset.chV = VER;
        ui.art = el('div', 'ch-dls-art');
        screen.appendChild(ui.art);
        screen.appendChild(el('div', 'ch-dls-shade'));
        const body = el('div', 'ch-dls-body');
        ui.kicker = el('div', 'ch-dls-kicker', 'التنزيلات');
        ui.logo = el('img', 'ch-dls-logo');
        ui.logo.alt = '';
        ui.name = el('div', 'ch-dls-name');
        ui.status = el('div', 'ch-dls-status');
        ui.status.append(el('span', 'ch-dls-orb'), ui.stateTx = el('span', 'ch-dls-state'));
        ui.pct = el('div', 'ch-dls-pct');
        const bar = el('div', 'ch-dls-bar');
        ui.fill = el('div', 'ch-dls-fill');
        bar.appendChild(ui.fill);
        ui.facts = el('div', 'ch-dls-facts');
        ui.actions = el('div', 'ch-dls-actions');
        ui.hint = el('div', 'ch-dls-hint', 'تقدر ترجع لها بعدين من زر ⬇ فوق، أو من غلاف اللعبة');
        body.append(ui.kicker, ui.logo, ui.name, ui.status, ui.pct, bar, ui.facts, ui.actions, ui.hint);
        screen.appendChild(body);
        screen.addEventListener('wheel', e => e.stopPropagation(), { passive: true });
        screen.addEventListener('click', () => closeMenu());   // a click anywhere else closes the menu
    }
    function open(appid) {
        const root = rootEl();
        if (!root || !appid) return false;
        if (!screen) build();
        if (screen.parentNode !== root) root.appendChild(screen);
        closeMenu();
        DL.view = Number(appid);
        DL.btnSig = '';
        DL.btnIndex = 0;
        ui.name.textContent = nameOf(appid);
        ui.name.style.display = '';
        ui.logo.style.display = 'none';
        ui.art.style.backgroundImage = '';
        ensureDetails(appid).then(() => {
            const a = artUrls(appid);
            firstWorking(a.hero).then(u => { if (u && DL.view === Number(appid)) ui.art.style.backgroundImage = 'url("' + u + '")'; });
            firstWorking(a.logo).then(u => {
                if (!u || DL.view !== Number(appid)) return;
                isDarkLogo(u).then(dark => {
                    if (DL.view !== Number(appid)) return;
                    ui.logo.classList.toggle('ch-dls-logo-white', dark);   // dark logos are shown in white
                    ui.logo.src = u;
                    ui.logo.style.display = '';
                    ui.name.style.display = 'none';
                });
            });
        });
        render();
        screen.classList.add('ch-dls-show');
        soundOpen();
        return true;
    }
    function hide() {
        if (!shown()) return;
        closeMenu();
        const s = DL.snap;
        const stillGoing = !!(s && DL.view && ((s.cur && s.cur.appid === DL.view) || s.items[DL.view]));
        screen.classList.remove('ch-dls-show');
        DL.view = 0;
        soundMove();
        if (stillGoing) showNote('⬇  التحميل مستمر في الخلفية — ارجع له من الزر اللي فوق');
    }
    // Same calls as the pause button on Steam's own downloads page:
    // EnableAllDownloads(false, client) pauses, (true, client) resumes.
    function pauseResume(paused) {
        if (DL.demo) { DL.demo.paused = !DL.demo.paused; return; }
        try {
            const ds = store();
            const client = (ds && ds.CurrentViewingRemoteClientID) || '0';
            const D = opener().SteamClient.Downloads;
            D.EnableAllDownloads(!!paused, client);
            // a game that was paused on its own (moved out of the queue) is put back as well
            const it = DL.snap && DL.snap.items[DL.view];
            if (paused && it && it.selfPaused) D.ResumeAppUpdate(DL.view, client);
        } catch (e) { steamUrl('steam://open/downloads'); }
    }
    function playGame(appid) {
        hide();
        try { opener().SteamClient.Apps.RunGame(String(appid), '', -1, 100); }
        catch (e) { steamUrl('steam://rungameid/' + appid); }
    }

    // --- options menu: the same choices as Steam's own download menu, in the theme's look ---
    // (calls copied from Steam's downloads page: SetLaunchOnUpdateComplete, collectionStore,
    //  OpenAppSettingsDialog, CreateDesktopShortcutForApp, RemoveFromDownloadList, OpenUninstallWizard)
    // small line icons, drawn here so they look the same everywhere (no emoji fonts)
    const ICONS = {
        pause: '<rect x="6.5" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
        play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
        bolt: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
        library: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
        star: '<path d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6L12 17l-5.38 2.85 1.03-6L3.3 9.6l6-.9z"/>',
        add: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M12 8v8M8 12h8"/>',
        manage: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
        props: '<rect x="4.5" y="3" width="15" height="18" rx="3"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
        shortcut: '<path d="M14 4h6v6M20 4l-8.5 8.5"/><path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/>',
        remove: '<circle cx="12" cy="12" r="8.5"/><path d="M9 9l6 6M15 9l-6 6"/>',
        trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5.5M14 11v5.5"/>',
        folder: '<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
        more: '<circle cx="5.5" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="2" fill="currentColor" stroke="none"/>',
        deeper: '<path d="M14.5 6l-6 6 6 6"/>',   // right-to-left menu: "open" points left
        back: '<path d="M9.5 6l6 6-6 6"/>',
    };
    function svgIcon(name) {
        const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        s.setAttribute('viewBox', '0 0 24 24');
        s.setAttribute('fill', 'none');
        s.setAttribute('stroke', 'currentColor');
        s.setAttribute('stroke-width', '1.9');
        s.setAttribute('stroke-linecap', 'round');
        s.setAttribute('stroke-linejoin', 'round');
        s.innerHTML = ICONS[name] || '';
        return s;
    }
    let menu = null, menuRows = [], menuIndex = 0, menuStack = [];
    const clientId = () => { const ds = store(); return (ds && ds.CurrentViewingRemoteClientID) || '0'; };
    const queueItem = appid => { try { return queued().find(it => Number(it.appid) === Number(appid)) || null; } catch (e) { return null; } };
    const cstore = () => { try { return opener().collectionStore; } catch (e) { return null; } };
    const isFav = appid => { try { return !!cstore().BIsFavorite(Number(appid)); } catch (e) { return false; } };
    const userCollections = () => { try { return (cstore().userCollections || []).filter(c => c.bAllowsDragAndDrop && c.id !== 'favorite'); } catch (e) { return []; } };
    const inCollection = (c, appid) => { try { return !!(c.apps && c.apps.has(Number(appid))); } catch (e) { return false; } };
    function toggleCollection(c, appid) {
        try {
            const ov = overviewOf(appid), dd = c.AsDragDropCollection();
            if (!ov || !dd) return;
            if (inCollection(c, appid)) dd.RemoveApps([ov]); else dd.AddApps([ov]);
        } catch (e) { /* ignore */ }
    }
    // In a preview (demo) nothing real is changed: ticks flip only on screen,
    // and the other choices just say they work with a real download.
    const previewOnly = () => { closeMenu(); showNote('معاينة فقط — هذا الخيار يشتغل مع التحميل الحقيقي'); };
    function mainMenu() {
        const id = DL.view, demo = DL.demo && DL.demo.appid === id ? DL.demo : null;
        const it = queueItem(id);
        const st = DL.snap && DL.snap.items[id];
        const paused = !!(st && st.paused);
        const list = [];
        if (st) list.push({ icon: paused ? 'play' : 'pause', label: paused ? 'استئناف' : 'إيقاف مؤقت', run: () => { closeMenu(); pauseResume(paused); } });
        // Steam offers this only for the game at the top of the queue
        if (demo || (it && it.queue_index === 0)) {
            const launch = demo ? !!demo.launch : !!it.launch_on_completion;
            list.push({
                icon: 'bolt', label: 'تشغيل عند اكتمال التحميل', check: launch,
                run: () => {
                    if (demo) demo.launch = !launch;
                    else try { opener().SteamClient.Downloads.SetLaunchOnUpdateComplete(launch ? 0 : id); } catch (e) { /* ignore */ }
                    setTimeout(renderMenu, 320);
                },
            });
        }
        if (list.length) list.push({ sep: true });
        list.push({ icon: 'library', label: 'عرض في المكتبة', run: () => { if (demo) return previewOnly(); closeMenu(); hide(); steamUrl('steam://nav/games/details/' + id); } });
        const fav = demo ? !!demo.fav : isFav(id);
        list.push({
            icon: 'star', label: 'المفضلة', check: fav,
            run: () => {
                if (demo) demo.fav = !fav;
                else try { cstore().SetAppsAsFavorite([id], !fav); } catch (e) { /* ignore */ }
                setTimeout(renderMenu, 320);
            },
        });
        if (userCollections().length) list.push({ icon: 'add', label: 'إضافة إلى', sub: collectionsMenu });
        list.push({ icon: 'manage', label: 'إدارة', sub: manageMenu });
        list.push({ sep: true });
        list.push({ icon: 'props', label: 'الخصائص…', run: () => { if (demo) return previewOnly(); closeMenu(); try { opener().SteamClient.Apps.OpenAppSettingsDialog(id, ''); } catch (e) { /* ignore */ } } });
        return list;
    }
    function collectionsMenu() {
        const id = DL.view, demo = DL.demo && DL.demo.appid === id ? DL.demo : null;
        if (demo && !demo.cols) demo.cols = {};
        return userCollections().map(c => {
            const has = demo ? !!demo.cols[c.id] : inCollection(c, id);
            return {
                icon: 'folder', label: c.displayName, check: has,
                run: () => {
                    if (demo) demo.cols[c.id] = !has;
                    else toggleCollection(c, id);
                    setTimeout(renderMenu, 320);
                },
            };
        });
    }
    function manageMenu() {
        const id = DL.view, demo = DL.demo && DL.demo.appid === id ? DL.demo : null;
        const it = queueItem(id);
        const list = [{
            icon: 'shortcut', label: 'إنشاء اختصار على سطح المكتب',
            run: () => {
                if (demo) return previewOnly();
                closeMenu();
                try { const p = opener().SteamClient.Apps.CreateDesktopShortcutForApp(id); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ }
                showNote('✓  تم إنشاء اختصار على سطح المكتب');
            },
        }];
        if (demo || it) list.push({
            icon: 'remove', label: 'إزالة من قائمة التنزيلات',
            run: () => {
                if (demo) return previewOnly();
                closeMenu();
                try {
                    const D = opener().SteamClient.Downloads, ov = overview();
                    D.RemoveFromDownloadList(id, clientId());
                    if (it.queue_index === 0 && ov && ov.paused) D.EnableAllDownloads(true, clientId());   // as Steam does
                } catch (e) { /* ignore */ }
                hide();
            },
        });
        list.push({
            icon: 'trash', label: 'إلغاء التثبيت…', danger: true,
            run: () => {
                if (demo) return previewOnly();
                closeMenu();
                hide();
                try { opener().SteamClient.Installs.OpenUninstallWizard([id], clientId(), true); } catch (e) { /* ignore */ }
            },
        });
        return list;
    }
    const menuOpen = () => !!menu && menu.classList.contains('ch-open');
    function openMenu(anchor) {
        if (!screen) return;
        if (!menu) {
            menu = el('div', 'ch-dls-menu');
            menu.dataset.chV = VER;
            menu.addEventListener('click', e => e.stopPropagation());
            screen.appendChild(menu);
        }
        menuStack = [{ build: mainMenu, title: 'خيارات' }];
        renderMenu();
        // sits just above the ⋯ button
        const s = screen.getBoundingClientRect(), b = (anchor || ui.actions).getBoundingClientRect();
        menu.style.left = Math.max(16, Math.min(b.left - s.left, s.width - 340)) + 'px';
        menu.style.bottom = (s.bottom - b.top + 12) + 'px';
        menu.style.maxHeight = Math.max(160, b.top - s.top - 36) + 'px';   // never runs off the top of a short window
        menu.classList.add('ch-open');
        soundMove();
    }
    function closeMenu() { if (menu) menu.classList.remove('ch-open'); }
    function renderMenu() {
        if (!menu || !menuStack.length) return;
        const lvl = menuStack[menuStack.length - 1];
        const list = lvl.build();
        const keep = menuIndex;
        menu.textContent = '';
        const nested = menuStack.length > 1;
        const head = el('div', 'ch-dls-menu-head' + (nested ? ' ch-back' : ''));
        if (nested) { head.appendChild(svgIcon('back')); head.onclick = () => menuBack(); }
        head.appendChild(el('span', null, lvl.title));
        if (!nested) head.appendChild(el('span', 'ch-dls-menu-game', nameOf(DL.view)));
        menu.appendChild(head);
        menuRows = [];
        list.forEach(item => {
            if (item.sep) { menu.appendChild(el('div', 'ch-dls-menu-sep')); return; }
            const row = el('div', 'ch-dls-menu-item' + (item.danger ? ' ch-danger' : ''));
            const ic = el('span', 'ch-ic');
            ic.appendChild(svgIcon(item.icon));
            row.appendChild(ic);
            row.appendChild(el('span', 'ch-lb', item.label));
            if (item.check != null) {   // on/off switch, same look as the theme's settings
                const sw = el('span', 'ch-dls-sw' + (item.check ? ' ch-on' : ''));
                sw.appendChild(el('i'));
                row.appendChild(sw);
            }
            if (item.sub) { const ar = el('span', 'ch-ar'); ar.appendChild(svgIcon('deeper')); row.appendChild(ar); }
            const idx = menuRows.length;
            row.onclick = () => menuActivate(idx);
            row.onmouseenter = () => menuFocus(idx, true);
            menuRows.push({ row, item });
            menu.appendChild(row);
        });
        menuFocus(Math.min(keep, menuRows.length - 1), true);
    }
    function menuFocus(i, silent) {
        if (!menuRows.length) return;
        menuIndex = (i + menuRows.length) % menuRows.length;
        menuRows.forEach((r, k) => r.row.classList.toggle('ch-focus', k === menuIndex));
        if (!silent) soundMove();
    }
    function menuActivate(i) {
        const r = menuRows[i];
        if (!r) return;
        soundMove();
        if (r.item.sub) { menuStack.push({ build: r.item.sub, title: r.item.label }); menuIndex = 0; renderMenu(); return; }
        // a switch flips at once; the menu is redrawn from Steam's real state a moment later
        const sw = r.row.querySelector('.ch-dls-sw');
        if (sw) sw.classList.toggle('ch-on');
        r.item.run();
    }
    function menuBack() {
        if (menuStack.length > 1) { menuStack.pop(); menuIndex = 0; renderMenu(); soundMove(); }
        else closeMenu();
    }
    function render() {
        if (!screen || !DL.view) return;
        const snap = DL.snap || { cur: null, items: {} };
        const c = snap.cur && snap.cur.appid === DL.view ? snap.cur : null;
        const item = snap.items[DL.view];
        const done = !c && !item && DL.finished[DL.view];
        let pct = 0, state = 'في قائمة الانتظار', facts = [];
        if (done) {
            pct = 100;
            state = 'اكتمل التحميل ✓';
            facts = ['جاهزة للتشغيل'];
        } else if (c) {
            pct = c.pct;
            state = stateText(c);
            if (c.total) facts.push(fmtBytes(c.done) + ' / ' + fmtBytes(c.total));
            if (c.speed && !c.paused) facts.push(fmtSpeed(c.speed));
            const eta = c.paused ? '' : fmtEta(c.eta);
            if (eta) facts.push(eta);
        } else if (item) {
            pct = item.pct;
            state = item.paused ? 'متوقف مؤقتاً' : 'في قائمة الانتظار';
        }
        ui.pct.textContent = Math.floor(pct) + '%';
        ui.fill.style.width = pct.toFixed(2) + '%';
        ui.stateTx.textContent = state;
        const paused = !!((c && c.paused) || (!c && item && item.paused));
        screen.classList.toggle('ch-dls-paused', paused);
        screen.classList.toggle('ch-dls-done', !!done);
        ui.facts.textContent = '';
        facts.forEach(f => ui.facts.appendChild(el('span', null, f)));
        // buttons (rebuilt only when they change, so the keyboard focus stays put)
        const btns = done
            ? [{ label: '▶  تشغيل', primary: true, run: () => playGame(DL.view) }, { label: 'إغلاق', run: hide }]
            : [{ label: 'التحميل في الخلفية', primary: true, run: hide },
               { label: paused ? '▶  استئناف' : '❚❚  إيقاف مؤقت', run: () => pauseResume(paused) },
               { label: '⬇  كل التنزيلات', run: () => { hide(); steamUrl('steam://open/downloads'); } }];
        // "Play" only for a game Steam really has installed (never for a preview or a cancelled download)
        if (done && !isInstalled(DL.view)) btns.shift();
        // ⋯ opens the options menu
        btns.push({ label: '⋯', more: true, title: 'خيارات', run: d => (menuOpen() ? closeMenu() : openMenu(d)) });
        const sig = btns.map(b => b.label).join('|');
        if (sig !== DL.btnSig) {
            DL.btnSig = sig;
            closeMenu();   // the buttons changed (paused, finished…): the menu would be out of date
            DL.btnIndex = Math.min(DL.btnIndex, btns.length - 1);
            ui.actions.textContent = '';
            btns.forEach((b, i) => {
                const d = el('div', 'ch-btn' + (b.primary ? ' ch-primary' : '') + (b.more ? ' ch-dls-more' : '') + (i === DL.btnIndex ? ' ch-focus' : ''), b.more ? null : b.label);
                if (b.more) d.appendChild(svgIcon('more'));
                if (b.title) d.title = b.title;
                d.onclick = e => {
                    e.stopPropagation();
                    if (!b.more) closeMenu();
                    DL.btnIndex = i;
                    ui.actions.querySelectorAll('.ch-btn').forEach((x, k) => x.classList.toggle('ch-focus', k === i));
                    b.run(d);
                };
                ui.actions.appendChild(d);
            });
        }
    }
    function moveFocus(dir) {
        const list = ui.actions.querySelectorAll('.ch-btn');
        if (!list.length) return;
        DL.btnIndex = (DL.btnIndex + dir + list.length) % list.length;
        list.forEach((b, i) => b.classList.toggle('ch-focus', i === DL.btnIndex));
        soundMove();
    }
    // while the page is open it owns the keyboard (nothing behind it moves or starts)
    on(window, 'keydown', e => {
        if (!shown()) return;
        const k = e.key;
        if (menuOpen()) {
            if (k === 'ArrowDown' || k === 'Tab') menuFocus(menuIndex + 1);
            else if (k === 'ArrowUp') menuFocus(menuIndex - 1);
            else if (k === 'Enter' || k === ' ') menuActivate(menuIndex);
            else if (k === 'ArrowLeft') { const r = menuRows[menuIndex]; if (r && r.item.sub) menuActivate(menuIndex); }
            else if (k === 'Escape' || k === 'Backspace' || k === 'ArrowRight') menuBack();
            e.preventDefault();
            e.stopImmediatePropagation();
            return;
        }
        if (k === 'Escape' || k === 'Backspace') hide();
        else if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'Tab') moveFocus(1);
        else if (k === 'ArrowLeft' || k === 'ArrowUp') moveFocus(-1);
        else if (k === 'Enter' || k === ' ') { const b = ui.actions.querySelectorAll('.ch-btn')[DL.btnIndex]; if (b) b.click(); }
        e.preventDefault();
        e.stopImmediatePropagation();
    }, true);

    // --- progress on the game tiles, a pill in the top bar, a note when done ---
    let pill = null, note = null;
    function updateTiles(snap) {
        const root = rootEl();
        if (!root) return;
        root.querySelectorAll('.ch-tile').forEach(t => {
            let id = Number(t.dataset.appid || 0);
            if (!id) {
                const lab = t.querySelector('.ch-tile-label');
                id = idByName(lab && lab.textContent);
                if (id) t.dataset.appid = id;
            }
            const it = id && snap.items[id];
            let bar = t.querySelector('.ch-dl-track');
            if (it) {
                if (!bar) {
                    bar = el('div', 'ch-dl-track');
                    bar.appendChild(el('i'));
                    (t.querySelector('.ch-art') || t).appendChild(bar);
                }
                bar.style.setProperty('--p', it.pct.toFixed(1) + '%');
                t.classList.add('ch-dl-on');
                t.classList.toggle('ch-dl-on-paused', !!it.paused);
            } else if (bar || t.classList.contains('ch-dl-on')) {
                if (bar) bar.remove();
                t.classList.remove('ch-dl-on', 'ch-dl-on-paused');
            }
        });
    }
    function updatePill(snap) {
        const top = document.querySelector('#ch-root .ch-top');
        if (!top) return;
        if (!pill || !pill.isConnected) {
            pill = el('div', 'ch-dl-pill');
            pill.dataset.chV = VER;
            pill.title = 'التنزيلات';
            pill.onclick = () => {
                const s = DL.snap || { cur: null, items: {} };
                const id = s.cur ? s.cur.appid : Number(Object.keys(s.items)[0] || 0);
                if (id) open(id); else steamUrl('steam://open/downloads');
            };
            top.insertBefore(pill, top.querySelector('.ch-clock'));
        }
        const c = snap.cur, n = Object.keys(snap.items).length;
        if (c || n) {
            pill.style.display = '';
            pill.textContent = '⬇ ' + (c ? Math.floor(c.pct) + '%' : n);
            pill.classList.toggle('ch-paused', !!(c && c.paused));
        } else pill.style.display = 'none';
    }
    function showNote(text) {
        const root = rootEl();
        if (!root) return;
        if (!note || !note.isConnected) { note = el('div', 'ch-dl-note'); note.dataset.chV = VER; root.appendChild(note); }
        note.textContent = text;
        note.classList.add('ch-show');
        clearTimeout(showNote.t);
        showNote.t = setTimeout(() => note.classList.remove('ch-show'), 5000);
    }

    // ways back to the page: the ⬇ pill, the game's tile (click or Enter), its info panel
    const tileId = t => (t && t.classList.contains('ch-dl-on') ? Number(t.dataset.appid || 0) : 0);
    on(document, 'click', e => {
        if (shown()) return;
        const t = e.target.closest && e.target.closest('#ch-root .ch-tile.ch-dl-on.ch-focus');
        const id = tileId(t);
        if (id) { e.preventDefault(); e.stopPropagation(); open(id); }
    }, true);
    on(document, 'dblclick', e => {
        const t = e.target.closest && e.target.closest('#ch-root .ch-tile.ch-dl-on');
        const id = tileId(t);
        if (id) { e.preventDefault(); e.stopPropagation(); if (!shown()) open(id); }
    }, true);
    on(window, 'keydown', e => {
        if (shown() || e.key !== 'Enter' || !rootVisible()) return;
        if (document.querySelector('.ModalOverlayContent.active')) return;
        const id = tileId(document.querySelector('#ch-root .ch-tile.ch-dl-on.ch-focus'));
        if (id) { e.preventDefault(); e.stopImmediatePropagation(); open(id); }
    }, true);
    function updateInfoButton(snap) {
        const actions = document.querySelector('#ch-root .ch-info .ch-actions');
        const title = document.querySelector('#ch-root .ch-info .ch-title');
        if (!actions || !title) return;
        const id = idByName(title.textContent);
        const it = id && snap.items[id];
        let b = actions.querySelector('.ch-dl-open[data-ch-v="' + VER + '"]');   // only this copy's button
        if (it) {
            if (!b) {
                b = el('div', 'ch-btn ch-dl-open');
                b.dataset.chV = VER;
                b.onclick = e => { e.stopPropagation(); open(Number(b.dataset.appid)); };
                actions.insertBefore(b, actions.firstChild);
            }
            b.dataset.appid = id;
            b.textContent = '⬇  التحميل ' + Math.floor(it.pct) + '%';
        } else if (b) b.remove();
    }

    function poll() {
        let snap;
        try { snap = snapshot(); } catch (e) { return; }
        DL.snap = snap;
        const c = snap.cur;
        // the game being followed left the queue: finished (Steam lists it as completed) or removed
        if (DL.following && (!c || c.appid !== DL.following) && !snap.items[DL.following]) {
            const id = DL.following;
            DL.following = 0;
            // finished = Steam lists it as completed after we started following it
            const since = (DL.followSince || 0) - 5;
            const ok = DL.demoFinished === id ||
                completed().some(r => Number(r.appid) === id && r.completed && Number(r.completed_time || 0) >= since);
            DL.demoFinished = 0;
            if (ok) {
                DL.finished[id] = Date.now();
                soundDone();
                if (DL.view !== id) showNote('✓  اكتمل تحميل ' + nameOf(id));
            }
        }
        if (c && c.appid !== DL.following) { DL.following = c.appid; DL.followSince = Math.floor(Date.now() / 1000); }
        // a new install opens the page once; updates stay on the tiles
        if (c && c.install && !DL.autoShown[c.appid] && settings().dlScreen !== false && rootVisible() && !shown()) {
            DL.autoShown[c.appid] = true;
            open(c.appid);
        }
        render();
        updateTiles(snap);
        updatePill(snap);
        updateInfoButton(snap);
    }
    const pollId = setInterval(poll, 1000);

    // preview without a real download:  __chDownloads.demo()  or  .demo(appid, seconds)
    window.__chDownloads = {
        ver: VER,
        open: id => open(id),
        hide,
        menu: () => { if (shown()) openMenu(ui.actions.querySelector('.ch-dls-more')); },
        // take everything out again (used when a newer copy is loaded into a running Steam)
        stop: () => {
            clearInterval(pollId);
            listeners.forEach(([t, type, fn, opts]) => t.removeEventListener(type, fn, opts));
            [screen, pill, note].forEach(n => { if (n) n.remove(); });
            document.querySelectorAll('#ch-root .ch-dl-track, #ch-root .ch-dl-open').forEach(n => n.remove());
            document.querySelectorAll('#ch-root .ch-dl-on').forEach(t => t.classList.remove('ch-dl-on', 'ch-dl-on-paused'));
            window.__chDownloadsLoaded = false;
        },
        demo: (appid, seconds) => {
            let id = Number(appid) || 0;
            if (!id) {
                try { const a = opener().collectionStore.allGamesCollection.allApps.find(x => !x.installed && x.appid !== 480); id = a ? a.appid : 0; } catch (e) { /* ignore */ }
            }
            if (!id) return 'no game to preview';
            DL.demo = { appid: id, t0: Date.now(), dur: (seconds || 16) * 1000, total: 24.6 * 1073741824, paused: false, pausedAt: 0, pausedFor: 0 };
            DL.autoShown[id] = false;
            delete DL.finished[id];
            poll();
            return 'preview: ' + nameOf(id);
        },
    };
})();
