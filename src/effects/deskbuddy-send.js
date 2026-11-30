/* Library → Send to Desk Buddy.
   Renders a Library work as a 180-frame turn-table (2° steps; one 480×480 background JPEG plus a 400×400
   crop around the centred core per step, no poster text) with the
   native Studio renderer and hands it to a Desk Buddy (ESP32-S3 desk toy) on the same Wi-Fi.
   The page is https and the device is plain http on the LAN, so frames travel by window.postMessage to the
   device's own /receive page (opened as a popup), which uploads them to the device from its own origin.
   Native Studio state, stage size, camera turn and timeline are restored in `finally`. */
(() => {
  if (window.__deskBuddySend) return; window.__deskBuddySend = true;
  const SIZE = 480, QUALITY = .8, CROP = { x: 40, y: 40, w: 400, h: 400 }, MIN_DEVICE = 0.4, HOST_KEY = 'cerebra-deskbuddy-host';
  const frameCount = () => Math.max(8, Math.min(180, window.__deskBuddyFrames || 180));   // QA may lower it
  const host = () => { try { return localStorage.getItem(HOST_KEY) || 'deskbuddy.local'; } catch (_) { return 'deskbuddy.local'; } };
  const setHost = h => { try { localStorage.setItem(HOST_KEY, h); } catch (_) {} };
  const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function boot() {
    const s = window.__cerebra?.studio;
    if (!s || typeof s.libOpen !== 'function' || !s.el) { setTimeout(boot, 150); return; }
    const style = document.createElement('style');
    style.textContent = `
    .db-send{white-space:nowrap}
    .db-box{position:fixed;inset:0;z-index:2000;pointer-events:auto;display:grid;place-items:center;background:#05070acc}
    .db-card{width:min(360px,calc(100vw - 32px));background:#151a26;color:#dfe4ea;border:1px solid #ffffff1f;border-radius:14px;padding:20px 20px 18px;font:14px var(--f-sans,system-ui);box-shadow:0 24px 60px #0008}
    .db-card h3{margin:0 0 4px;font:400 26px var(--f-display,sans-serif);letter-spacing:.02em}
    .db-card p{margin:6px 0;color:#a2a9b2;line-height:1.45}
    .db-track{height:2px;background:#ffffff1a;margin:14px 0 6px;overflow:hidden}.db-track i{display:block;height:100%;width:0;background:#ff4655;transition:width .15s}
    .db-row{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
    .db-row input{flex:1 1 140px;min-width:0;background:#252c3b;color:#f0f3fa;border:1px solid #ffffff26;border-radius:8px;padding:8px 10px;font:inherit}
    .db-card .st-btn{min-height:38px}`;
    document.head.append(style);

    const open0 = s.libOpen.bind(s);
    s.libOpen = function (on) {
      const r = open0(on);
      if (on) {
        const works = this.libEntries();
        this.el.querySelectorAll('[data-lib-track] .st-lib-card').forEach(card => {
          const row = card.querySelector('.st-lib-info div');
          if (!row || row.querySelector('[data-db-send]')) return;
          const w = works.find(x => String(x.id) === card.dataset.id); if (!w) return;
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'st-btn db-send'; b.dataset.dbSend = ''; b.textContent = 'Send to Desk Buddy';
          b.title = 'Show this work on your Desk Buddy (same Wi-Fi)';
          b.onclick = e => { e.stopPropagation(); send(s, w); };
          row.append(b);
        });
      }
      return r;
    };
  }

  function dialog(s) {
    const box = document.createElement('div'); box.className = 'db-box'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<div class="db-card"><h3>DESK BUDDY</h3><p data-db-msg></p><div class="db-track"><i data-db-bar></i></div><p data-db-sub></p><div class="db-row" data-db-actions></div></div>';
    (s.el || document.body).append(box);
    const ui = {
      msg: t => { box.querySelector('[data-db-msg]').textContent = t; },
      sub: t => { box.querySelector('[data-db-sub]').textContent = t || ''; },
      bar: p => { box.querySelector('[data-db-bar]').style.width = Math.round(p * 100) + '%'; },
      actions: html => { const a = box.querySelector('[data-db-actions]'); a.innerHTML = html; return a; },
      close: () => box.remove()
    };
    return ui;
  }

  // Render the turn-table frames with the native renderer, then restore everything.
  async function render(s, w, onProgress) {
    const a = s.app, P = a.core.planet;
    const before = { state: s.snapshot(), subject: s.subject, core: { snap: window.CerebraTune?.snapshot(), fx: PLANETS.fx(s) },
      time: s.timelineTime, preview: s.timelinePreview, playing: s.timelinePlaying, stageStyle: s.stage.getAttribute('style'),
      x: s.x, y: s.y, vx: s.vx, vy: s.vy, gravity: s.gravity, frozen: s.frozen, spin: a.core.spin.rotation.y, rotY: P.rotYT, rotYv: P.userRotY, rotX: P.rotXT, rotXv: P.userRotX, zoom: P.zoomT };
    const frames = [], FRAMES = frameCount(), calm = {};
    try {
      s.welcomeViewport = { w: SIZE, h: SIZE }; s.gravity = false;
      // Stop the core's own spin and animation clock while capturing, so the only change between frames is
      // the exact 360/N turn below (otherwise uneven capture times make the turn-table jump on the device).
      s.frozen = true;
      // Slow capture frames would otherwise make the post stack drop bloom (or all post) halfway through the turn.
      const post = a.stage.post; calm.grace = post ? post.grace : undefined; if (post) post.grace = 1e9;
      // Shell meshes turn by performance.now(), and hover/selection glow or the pointer field can light the
      // core up: hold all of it still so consecutive frames differ only by the turn.
      const tFix = performance.now();
      performance.now = () => tFix;
      calm.hover = P.hover; calm.selected = P.selected; calm.ptrMode = P.ptrMode;
      P.hover = P.selected = null; P.ptrMode = 0;
      if (P.uPtrAmt) P.uPtrAmt.value = 0;
      if (P.uPulse) P.uPulse.value = 0;
      [...(P.shells || []), P.bandItem, ...(P.runners || [])].forEach(it => { if (it) it.hi = 0; });
      Object.assign(s.stage.style, { width: SIZE + 'px', height: SIZE + 'px', right: 'auto', bottom: 'auto' });
      a.resize();
      s.setSubject(w.subject ?? -1); s.restore(w.state); if (w.pl) s.showPlanet(w.pl);
      s.setSubjectVisible?.(true, true);
      P.rotXT = P.userRotX = 0;
      await frame(); await wait(400);
      const spin0 = a.core.spin.rotation.y;
      const base = P.userRotY, out = document.createElement('canvas'); out.width = out.height = SIZE;
      const g = out.getContext('2d'); g.imageSmoothingQuality = 'high';
      const crop = document.createElement('canvas'); crop.width = CROP.w; crop.height = CROP.h;
      const gc = crop.getContext('2d');
      const jpeg = c => new Promise(r => c.toBlob(r, 'image/jpeg', QUALITY)).then(b => b.arrayBuffer());
      for (let k = 0; k < FRAMES; k++) {
        P.rotYT = P.userRotY = base + k * 2 * Math.PI / FRAMES;
        s.x = s.y = s.vx = s.vy = 0;
        a.core.spin.rotation.y = spin0;        // belt and braces: same spin for every frame
        // A capture now and then comes back at the stage's own pixel ratio (480 px instead of 960). Its hair-thin
        // lines are then twice as thick and much brighter, which flashed on the device, so take it again.
        let cap = null;
        for (let tries = 0; tries < 6; tries++) {
          await frame();
          cap = await a.capture({ type: 'image/png', scale: 2, transparent: false });
          if (!cap || !cap.blob) throw Error('Capture failed');
          if (cap.width >= SIZE * 2) break;
        }
        if (cap.width < SIZE * 2) throw Error('Capture kept coming back at low resolution');
        const bmp = await createImageBitmap(cap.blob);
        g.drawImage(bmp, 0, 0, SIZE, SIZE); bmp.close?.();
        if (k === 0) frames.bg = await jpeg(out);            // full background, sent once
        gc.drawImage(out, CROP.x, CROP.y, CROP.w, CROP.h, 0, 0, CROP.w, CROP.h);
        frames.push(await jpeg(crop));
        onProgress((k + 1) / FRAMES);
      }
    } finally {
      delete performance.now;            // back to the native Performance.prototype.now
      if (a.stage.post && 'grace' in calm) a.stage.post.grace = calm.grace;
      if ('ptrMode' in calm) { P.hover = calm.hover; P.selected = calm.selected; P.ptrMode = calm.ptrMode; }
      s.welcomeViewport = null;
      if (before.stageStyle === null) s.stage.removeAttribute('style'); else s.stage.setAttribute('style', before.stageStyle);
      s.shift = null; a.resize();
      s.setSubject(before.subject); s.restore(before.state); s.showPlanet(before.core);
      s.timelineTime = before.time; s.timelinePreview = before.preview; s.timelinePlaying = before.playing;
      Object.assign(s, { x: before.x, y: before.y, vx: before.vx, vy: before.vy, gravity: before.gravity, frozen: before.frozen });
      P.rotYT = before.rotY; P.userRotY = before.rotYv; P.rotXT = before.rotX; P.userRotX = before.rotXv; P.zoomT = before.zoom;
    }
    return frames;
  }

  // Wait until the device page in the popup says it is ready.
  function waitReady(win, ms) {
    return new Promise((res, rej) => {
      const t = setTimeout(() => { removeEventListener('message', on); rej(Error('not-found')); }, ms);
      function on(e) { if (e.source === win && e.data?.source === 'deskbuddy' && e.data.type === 'deskbuddy-ready') { clearTimeout(t); removeEventListener('message', on); res(e.data); } }
      addEventListener('message', on);
    });
  }

  function upload(win, payload, transfer, onProgress) {
    return new Promise((res, rej) => {
      function on(e) {
        if (e.source !== win || e.data?.source !== 'deskbuddy') return;
        const d = e.data;
        if (d.type === 'deskbuddy-progress') onProgress(d.done / d.total);
        else if (d.type === 'deskbuddy-done') { removeEventListener('message', on); res(); }
        else if (d.type === 'deskbuddy-error') { removeEventListener('message', on); rej(Error(d.message || 'Upload failed')); }
      }
      addEventListener('message', on);
      win.postMessage(payload, '*', transfer);
    });
  }

  const openDevice = h => window.open(`http://${h}/receive`, 'deskbuddy',
    `popup,width=420,height=320,left=${Math.max(0, (screen.availWidth || 1280) - 440)},top=40`);

  let busy = false;
  async function send(s, w) {
    if (busy || s.app.cap) return; busy = true;
    const ui = dialog(s), h = host();
    // Open the device page now, inside the tap, so browsers allow the popup.
    // A small pop-up window, not a tab: Chrome draws a window that is covered (or a tab that is hidden) only about
    // once a second, which made the 180-angle capture take minutes. The Studio must stay visible while it renders.
    let win = openDevice(h);
    const name = w.name || 'Untitled';
    try {
      await wait(250);
      if (document.hidden) { try { win?.close(); } catch (_) {} win = null; await wait(250); }   // opened as a tab: connect after rendering
      try { window.focus(); } catch (_) {}
      ui.msg(`Rendering “${name}” for Desk Buddy…`); ui.sub('Keep this tab open. The Cerebra turns once while it is captured.');
      const frames = await render(s, w, p => ui.bar(p * .6));
      for (;;) {
        if (!win || win.closed) {
          ui.msg('Open the Desk Buddy page to continue.');
          ui.sub('Your browser blocked the pop-up window.');
          await new Promise(r => { ui.actions('<button type="button" class="st-btn is-primary">Open Desk Buddy</button>').firstChild.onclick = () => { win = openDevice(host()); r(); }; });
          ui.actions('');
        }
        ui.msg(`Looking for Desk Buddy at ${host()}…`); ui.sub('Desk Buddy and this device must be on the same Wi-Fi.');
        try {
          const dev = await waitReady(win, 20000);
          if (!(parseFloat(dev.version) >= MIN_DEVICE)) throw Error('old-device');
          break;
        }
        catch (err) {
          if (err.message === 'old-device') throw Error('This Desk Buddy needs a firmware update before it can show Cerebra works.');
          ui.msg('Desk Buddy was not found.');
          ui.sub('Check it is switched on and on the same Wi-Fi. If deskbuddy.local does not open, type the IP address shown on Desk Buddy.');
          await new Promise(r => {
            const a = ui.actions(`<input type="text" value="${esc(host())}" aria-label="Desk Buddy address" inputmode="url"><button type="button" class="st-btn is-primary">Try again</button><button type="button" class="st-btn">Cancel</button>`);
            a.children[1].onclick = () => { setHost(a.children[0].value.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '') || 'deskbuddy.local'); try { win?.close(); } catch (_) {} win = openDevice(host()); r(); };
            a.children[2].onclick = () => { busy = 'cancel'; r(); };
          });
          ui.actions('');
          if (busy === 'cancel') throw Error('cancel');
        }
      }
      ui.msg(`Sending “${name}”…`); ui.sub(`${frames.length} angles · ${((frames.reduce((n, f) => n + f.byteLength, 0) + frames.bg.byteLength) / 1048576).toFixed(1)} MB`);
      const id = String(w.id).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 24) || String(Date.now());
      await upload(win, { type: 'deskbuddy-cerebra', id, name, frames: [...frames], bg: frames.bg, crop: CROP }, [...frames, frames.bg], p => ui.bar(.6 + p * .4));
      ui.bar(1); ui.msg(`“${name}” is on your Desk Buddy ✓`); ui.sub('It opens there with the loader. Hold the side button and swipe to switch between works.');
      ui.actions('<button type="button" class="st-btn is-primary">Done</button>').firstChild.onclick = ui.close;
    } catch (e) {
      if (e.message === 'cancel') { ui.close(); }
      else {
        console.error('Desk Buddy send failed', e);
        ui.msg('Sending failed.'); ui.sub(e.message);
        ui.actions('<button type="button" class="st-btn">Close</button>').firstChild.onclick = ui.close;
      }
      try { win?.close(); } catch (_) {}
    } finally { busy = false; }
  }

  setTimeout(boot, 0);
})();
