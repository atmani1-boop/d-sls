/* ═══════════════════════════════════════════════════════════════════════════
   FIX-MOBILE — corrections Gestion sur téléphone (2026-11-03)
   1) Menu latéral ouvert : les boutons flottants du site (HOME, IA) se cachent
      (HOME recouvrait « Déconnexion »).
   2) Sauvegarde (export JSON) : sur iPhone/iPad, ouvre le partage de l'appareil
      (Enregistrer dans Fichiers, AirDrop…) au lieu d'un écran d'aperçu plein écran.
   3) Paramètres → « Tester » : avec le Cloud D-SLS (/api/saas), teste la vraie
      adresse du compte au lieu de /health (qui renvoyait 404 à tort).
   4) Paramètres : la barre « Enregistrer les paramètres » a un fond plein sur
      téléphone et ne se superpose plus aux champs.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var MQ = window.matchMedia ? matchMedia('(max-width:820px)') : { matches: false };
  var touch = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || /Android/i.test(navigator.userAgent);

  /* ---------- 1) boutons flottants du site cachés quand le menu est ouvert ---------- */
  function topDoc() { try { return window.top !== window ? window.top.document : null; } catch (e) { return null; } }
  function side(on) {
    var d = topDoc(); if (!d) return;
    try {
      if (!d.getElementById('gsSiteCss')) { var s = d.createElement('style'); s.id = 'gsSiteCss'; s.textContent = 'html.ds-gside .ub-homef,html.ds-gside #dai-fab,html.ds-gside #dai{display:none!important}'; d.head.appendChild(s); }
      d.documentElement.classList.toggle('ds-gside', !!on);
    } catch (e) {}
  }
  function watchSide() {
    var sb = document.getElementById('sidebar'); if (!sb || sb.__fm) return !!sb; sb.__fm = 1;
    var f = function () { var on = MQ.matches && sb.classList.contains('open'); side(on); document.documentElement.classList.toggle('gs-side', on); };
    new MutationObserver(f).observe(sb, { attributes: true, attributeFilter: ['class'] }); f();
    return true;
  }

  /* ---------- 4) barre Enregistrer des Paramètres ---------- */
  var st = document.createElement('style'); st.id = 'fixMobileCss';
  st.textContent = '#mobileOverlay,.mobile-overlay.show{background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}#sidebar.open{box-shadow:8px 0 22px rgba(0,0,0,.28)}html.gs-side #dsBack{display:none!important}' + '@media (max-width:820px){.params-savebar{background:var(--surface-1,#2E343B)!important;box-shadow:0 -6px 14px rgba(0,0,0,.25);padding:10px 12px!important;padding-right:92px!important}.params-savebar>span{display:none!important}body.light-mode .params-savebar{background:#EEF1F4!important}}';
  /* Paramètres sur téléphone : champs rangés en 2 colonnes, libellés lisibles (plus de textes superposés) — 2026-11-03 */
  st.textContent += '@media (max-width:820px){'
    + '.param-row{display:grid!important;grid-template-columns:1fr 1fr!important;gap:12px 10px!important;align-items:end}'
    + '.param-row>.field-group{min-width:0!important;width:auto!important;flex:none!important;margin:0!important}'
    + '.param-row>.field-group[style*="flex:2"],.param-row>.field-group[style*="flex: 2"],.param-row>.field-group:only-child{grid-column:1/-1}'
    + '.param-row .field-label{display:block;white-space:normal!important;overflow:visible!important;line-height:1.25!important;letter-spacing:.3px!important;font-size:12px!important;margin-bottom:5px!important;overflow-wrap:anywhere}'
    + '.param-row .field-input{width:100%!important;min-width:0!important;box-sizing:border-box;font-size:16px!important}'
    + '}';
  (document.head || document.documentElement).appendChild(st);

  /* ---------- 2) export de sauvegarde ---------- */
  function wrapExport() {
    if (typeof window.exportData !== 'function' || window.exportData.__fm) return;
    var orig = window.exportData;
    var f = async function () {
      if (!touch || !navigator.share || typeof File === 'undefined') return orig.apply(this, arguments);
      try {
        var x = Object.assign({}, DB); delete x.company; delete x.user;
        var data = JSON.stringify(x, null, 2);
        var name = String(DB.company || 'Gestion').replace(/\s/g, '-') + '-backup-' + (typeof today === 'function' ? today() : new Date().toISOString().slice(0, 10)) + '.json';
        var file = new File([data], name, { type: 'application/json' });
        if (navigator.canShare && !navigator.canShare({ files: [file] })) return orig.apply(this, arguments);
        await navigator.share({ files: [file], title: name });
        try { toast('Sauvegarde prête (' + Math.round(data.length / 1024) + ' KB)'); } catch (e) {}
      } catch (e) {
        if (e && e.name === 'AbortError') return;      /* l'utilisateur a fermé le partage */
        return orig.apply(this, arguments);
      }
    };
    f.__fm = 1; window.exportData = f;
  }

  /* ---------- 3) bouton Tester ---------- */
  function wrapTest() {
    if (typeof window.testServerConnection !== 'function' || window.testServerConnection.__fm) return;
    var orig = window.testServerConnection;
    var f = async function () {
      var urlEl = document.getElementById('prServerUrl'), out = document.getElementById('serverTestResult');
      var url = ((urlEl && urlEl.value) || '').trim().replace(/\/$/, '');
      if (!out || !/\/api\/saas$/.test(url)) return orig.apply(this, arguments);
      out.innerHTML = '<span style="color:var(--text-muted)">🔄 Test en cours...</span>';
      var t0 = Date.now();
      try {
        var ca = (typeof CloudAuth !== 'undefined' && CloudAuth.authedFetch) ? CloudAuth : null;
        var r = ca ? await ca.authedFetch(url + '/api/auth/me', { method: 'GET' }) : await fetch(url + '/api/auth/me/', { credentials: 'include', cache: 'no-store' }), ms = Date.now() - t0;
        if (r.ok) out.innerHTML = '<span style="color:#1C9460;font-weight:700">✅ Cloud D-SLS accessible et connecté — ' + ms + ' ms</span>';
        else if (r.status === 401 || r.status === 403) out.innerHTML = '<span style="color:#E8890A;font-weight:700">✅ Cloud D-SLS accessible (' + ms + ' ms) — reconnectez-vous à votre compte pour synchroniser</span>';
        else out.innerHTML = '<span style="color:#F59E0B">⚠️ Le serveur répond avec une erreur (HTTP ' + r.status + '). Réessayez dans un instant.</span>';
      } catch (e) {
        out.innerHTML = '<span style="color:#EF4444">❌ Pas de connexion au Cloud D-SLS — vérifiez Internet</span>';
      }
    };
    f.__fm = 1; window.testServerConnection = f;
  }

  /* ---------- 5) enregistrement devis/facture sur téléphone (2026-11-03) ----------
     Avant : après « Enregistrer », la Gestion téléchargeait une copie .json ; sur iPhone ce
     téléchargement ouvrait un écran plein et quittait la page AVANT l'envoi au Cloud (1,5 s),
     puis au retour la Gestion rechargeait le Cloud sans le nouveau document.
     Maintenant sur téléphone/tablette : pas de téléchargement, envoi au Cloud immédiat,
     message « Enregistré ». (Sur PC : inchangé.) */
  function cloudOn() { try { return STORAGE_MODE === 'cloud' && typeof CloudAuth !== 'undefined' && CloudAuth.isAuthenticated() && typeof CloudData !== 'undefined'; } catch (e) { return false; } }
  var pending = false;
  function pushNow() { try { if (cloudOn() && pending) { pending = false; CloudData.saveAll(DB).catch(function () {}); } } catch (e) {} }
  function wrapCloud() {
    try {
      if (typeof CloudData === 'undefined' || CloudData.__fm) return; CloudData.__fm = 1;
      var ss = CloudData.scheduleSync, sa = CloudData.saveAll;
      CloudData.scheduleSync = function () { pending = true; return ss.apply(this, arguments); };
      CloudData.saveAll = function () { pending = false; return sa.apply(this, arguments); };
    } catch (e) {}
  }
  function wrapBackup() {
    if (typeof window._autoBackup !== 'function' || window._autoBackup.__fm) return;
    var orig = window._autoBackup;
    var f = function (docRef) {
      if (!touch) return orig.apply(this, arguments);
      pending = true; pushNow();
      try {
        var old = document.getElementById('saveBanner'); if (old) old.remove();
        var d = document.createElement('div'); d.id = 'saveBanner';
        d.style.cssText = 'position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:99999;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 32px);padding:12px 16px;border-radius:14px;background:linear-gradient(180deg,#34C27F,#1C9460);border:1px solid #12663F;box-shadow:0 4px 0 #12663F;color:#fff;font:800 15px system-ui';
        d.textContent = '✔ ' + (docRef ? docRef + ' — ' : '') + (cloudOn() ? 'enregistré sur la plateforme (Cloud)' : 'enregistré sur cet appareil');
        document.body.appendChild(d); setTimeout(function () { if (d.parentNode) d.remove(); }, 3200);
      } catch (e) {}
    };
    f.__fm = 1; window._autoBackup = f;
  }
  /* l'appli passe en arrière-plan (autre appli, téléchargement…) : envoyer tout de suite au Cloud */
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') pushNow(); });
  window.addEventListener('pagehide', pushNow);

  /* ---------- 6) téléchargements sur téléphone (PDF, Excel…) — 2026-11-03 ----------
     Sur iPhone, un téléchargement ouvrait un écran plein qui faisait quitter la page
     (le devis en cours était perdu). Maintenant : petite fenêtre en bas avec
     « Enregistrer / Envoyer » (partage de l'iPhone : Fichiers, WhatsApp, Mail…) ;
     on reste sur la page. */
  var blobs = new Map();
  try {
    var cou = URL.createObjectURL;
    URL.createObjectURL = function (o) { var u = cou.apply(URL, arguments); try { if (o instanceof Blob) { blobs.set(u, o); if (blobs.size > 30) blobs.delete(blobs.keys().next().value); } } catch (e) {} return u; };
  } catch (e) {}
  function dataBlob(h) { try { var i = h.indexOf(','), meta = h.slice(5, i), b64 = /;base64/.test(meta), raw = b64 ? atob(h.slice(i + 1)) : decodeURIComponent(h.slice(i + 1)), u = new Uint8Array(raw.length); for (var k = 0; k < raw.length; k++) u[k] = raw.charCodeAt(k); return new Blob([u], { type: meta.split(';')[0] || 'application/octet-stream' }); } catch (e) { return null; } }
  var bypass = false, oclick = HTMLAnchorElement.prototype.click, odisp = EventTarget.prototype.dispatchEvent;
  function kb(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' Mo' : Math.max(1, Math.round(n / 1024)) + ' ko'; }
  function sheet(blob, name) {
    var old = document.getElementById('dlSheet'); if (old) old.remove();
    var ext = (name.split('.').pop() || '').toUpperCase(), col = /PDF/.test(ext) ? '#C62828' : /XLS|CSV/.test(ext) ? '#1C7F4B' : '#5F6873';
    var d = document.createElement('div'); d.id = 'dlSheet';
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.35)';
    d.innerHTML = '<div style="width:100%;max-width:560px;background:#3A4047;color:#fff;border-radius:18px 18px 0 0;padding:10px 16px calc(16px + env(safe-area-inset-bottom,0px));box-shadow:0 -6px 20px rgba(0,0,0,.35);font:15px/1.35 system-ui,-apple-system,sans-serif">'
      + '<div style="width:44px;height:5px;border-radius:3px;background:rgba(200,205,212,.6);margin:0 auto 12px"></div>'
      + '<div style="display:flex;align-items:center;gap:12px"><div style="flex:none;width:44px;height:52px;border-radius:6px;background:' + col + ';display:grid;place-items:center;font:900 11px Arial;color:#fff;box-shadow:0 3px 0 rgba(0,0,0,.35)">' + ext + '</div>'
      + '<div style="flex:1;min-width:0"><div style="font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + name.replace(/[<>&]/g, '') + '</div><div style="opacity:.75;font-size:13px">' + kb(blob.size) + ' · prêt</div></div></div>'
      + '<button type="button" data-s style="margin-top:14px;width:100%;min-height:48px;border-radius:13px;border:1px solid #12663F;background:linear-gradient(180deg,#34C27F,#1C9460);box-shadow:0 4px 0 #12663F;color:#fff;font:800 16px system-ui">📤 Enregistrer / Envoyer</button>'
      + '<button type="button" data-x style="margin-top:10px;width:100%;min-height:44px;border-radius:13px;border:1px solid #7A828C;background:linear-gradient(180deg,#646B74,#575E67);box-shadow:0 3px 0 #353A40;color:#fff;font:800 15px system-ui">Fermer</button></div>';
    document.body.appendChild(d);
    d.addEventListener('click', async function (e) {
      if (e.target === d || e.target.closest('[data-x]')) { d.remove(); return; }
      if (!e.target.closest('[data-s]')) return;
      var file; try { file = new File([blob], name, { type: blob.type || 'application/octet-stream' }); } catch (x) { file = null; }
      try {
        if (file && navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) { await navigator.share({ files: [file], title: name }); d.remove(); return; }
      } catch (x) { if (x && x.name === 'AbortError') return; }
      /* partage impossible : téléchargement classique */
      d.remove(); var a = document.createElement('a'); a.href = cou.call(URL, blob); a.download = name; document.body.appendChild(a); bypass = true; try { oclick.call(a); } finally { bypass = false; a.remove(); }
    });
  }
  function intercept(a) {
    if (!touch || bypass || !a || !a.hasAttribute || !a.hasAttribute('download')) return false;
    var h = a.href || '', b = blobs.get(h) || (/^data:/.test(h) ? dataBlob(h) : null); if (!b) return false;
    var n = a.getAttribute('download') || ('document.' + ((b.type || '').split('/')[1] || 'bin'));
    sheet(b, n); return true;
  }
  HTMLAnchorElement.prototype.click = function () { if (intercept(this)) return; return oclick.apply(this, arguments); };
  EventTarget.prototype.dispatchEvent = function (e) { try { if (e && e.type === 'click' && this instanceof HTMLAnchorElement && intercept(this)) return false; } catch (x) {} return odisp.apply(this, arguments); };

  /* ---------- 7) « Voir / Exporter » un document de la liste (generateDocFromView) — 2026-11-03 ----------
     Le document s'ouvrait dans un nouvel onglet dont les boutons « Imprimer » et « Fermer » ne
     fonctionnaient pas (sur iPhone : impossible de revenir à l'application).
     Téléphone/tablette : le document s'affiche DANS la Gestion, avec « ← Retour » et « Imprimer ».
     PC : nouvel onglet comme avant, mais « Imprimer » et « Fermer » fonctionnent. */
  function viewer(html, title) {
    var old = document.getElementById('docViewer'); if (old) old.remove();
    var d = document.createElement('div'); d.id = 'docViewer';
    d.style.cssText = 'position:fixed;inset:0;z-index:2147482000;display:flex;flex-direction:column;background:#E9ECEF';
    var bt = 'all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:auto!important;margin:0!important;white-space:nowrap;display:inline-flex!important;align-items:center;gap:6px;min-height:42px;padding:0 14px;border-radius:12px;font:800 15px system-ui;';
    d.innerHTML = '<div style="flex:none;display:grid!important;grid-template-columns:auto minmax(0,1fr) auto!important;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 8px;background:#3A4047;box-shadow:0 2px 8px rgba(0,0,0,.3)">'
      + '<button type="button" data-x style="' + bt + 'color:#1E252C;background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF">← Retour</button>'
      + '<span style="flex:1;min-width:0;color:#fff;font:800 15px system-ui;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center">' + String(title || '').replace(/[<>&]/g, '') + '</span>'
      + '<button type="button" data-p style="' + bt + 'color:#fff;background:linear-gradient(180deg,#FFB14A,#F68A00);border:1px solid #B86200;box-shadow:0 3px 0 #B86200">🖨 Imprimer</button></div>'
      + '<iframe title="document" style="flex:1;width:100%;border:0;background:#fff"></iframe>';
    document.body.appendChild(d);
    var fr = d.querySelector('iframe');
    fr.srcdoc = html.replace(/>undefined</g, '><').replace('</head>', '<style>.actions,.nop{display:none!important}body{-webkit-text-size-adjust:100%}</style></head>');
    fr.onload = function () { try { var dc = fr.contentDocument, w = fr.clientWidth, sw = dc.documentElement.scrollWidth; if (sw > w + 2) dc.body.style.zoom = (w / sw).toFixed(3); } catch (e) {} };
    d.querySelector('[data-x]').onclick = function () { d.remove(); };
    var pb = d.querySelector('[data-p]'), busy = false;
    /* iPhone : l'impression directe d'une page intégrée ne s'ouvre pas → on fabrique le PDF du document,
       puis la feuille « Enregistrer / Envoyer » propose Imprimer, Fichiers, WhatsApp, Mail… */
    pb.onclick = async function () {
      if (busy) return; busy = true; var lab = pb.innerHTML; pb.innerHTML = '⏳ PDF…';
      try { var blob = await pdfOf(fr.srcdoc); sheet(blob, (String(title || 'document').replace(/[\\/:*?"<>|]+/g, '-').trim() || 'document') + '.pdf'); }
      catch (e) { try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (x) {} }
      finally { busy = false; pb.innerHTML = lab; }
    };
  }
  function lib(url, glob) {
    return new Promise(function (ok, ko) {
      if (glob()) return ok();
      var s = document.createElement('script'); s.src = url; s.onload = function () { ok(); }; s.onerror = ko; document.head.appendChild(s);
    });
  }
  async function pdfOf(html) {
    await lib('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', function () { return window.jspdf && window.jspdf.jsPDF; });
    await lib('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', function () { return window.html2canvas; });
    var f = document.createElement('iframe');
    f.style.cssText = 'position:fixed;left:-12000px;top:0;width:794px;height:1123px;border:0;background:#fff';
    document.body.appendChild(f);
    try {
      await new Promise(function (r) { f.onload = r; f.srcdoc = html; setTimeout(r, 4000); });
      var dc = f.contentDocument; try { if (dc.fonts && dc.fonts.ready) await dc.fonts.ready; } catch (e) {}
      await new Promise(function (r) { setTimeout(r, 250); });
      var pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' }), first = true;
      var secs = Array.prototype.slice.call(dc.querySelectorAll('body > section')); if (secs.length < 2) secs = [dc.body];
      if (secs[0] === dc.body) {
        Array.prototype.forEach.call(dc.querySelectorAll('.mode-bar,.actions,.no-print'), function (e) { e.style.display = 'none'; });
        var a4 = dc.getElementById('dsA4'), el = a4 || dc.body; if (a4) a4.style.zoom = '1';
        dc.body.style.margin = '0'; await new Promise(function (r) { setTimeout(r, 80); });
        var c1 = await window.html2canvas(el, { scale: 2, backgroundColor: '#ffffff', windowWidth: 794, useCORS: true, logging: false });
        var w1 = 210, h1 = c1.height * w1 / c1.width;
        if (a4 || h1 <= 297 * 1.25) {
          if (h1 > 297) { w1 = 210 * 297 / h1; h1 = 297; }
          pdf.addImage(c1.toDataURL('image/jpeg', 0.92), 'JPEG', (210 - w1) / 2, 0, w1, h1);
          return pdf.output('blob');
        }
      }
      for (var i = 0; i < secs.length; i++) {
        var cv = await window.html2canvas(secs[i], { scale: 2, backgroundColor: '#ffffff', windowWidth: 794, useCORS: true, logging: false });
        var one = secs[0] === dc.body, M = one ? 0 : 12, W = 210 - 2 * M, pxPage = Math.floor(cv.width * (297 - 2 * M) / W);
        for (var y = 0; y < cv.height; y += pxPage) {
          var h = Math.min(pxPage, cv.height - y); if (h < 8) break;
          var c2 = document.createElement('canvas'); c2.width = cv.width; c2.height = h;
          var g = c2.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c2.width, h); g.drawImage(cv, 0, y, cv.width, h, 0, 0, cv.width, h);
          if (!first) pdf.addPage(); first = false;
          pdf.addImage(c2.toDataURL('image/jpeg', 0.92), 'JPEG', M, M, W, h * W / cv.width);
        }
      }
      return pdf.output('blob');
    } finally { f.remove(); }
  }
  function wrapView() {
    if (typeof window.generateDocFromView !== 'function' || window.generateDocFromView.__fm) return;
    var orig = window.generateDocFromView;
    var f = async function () {
      /* 2026-12-02 : aperçu de la fenêtre « Envoyer / Imprimer » (cadre #sv2Frame) : on la laisse dessiner son aperçu elle-même,
         sinon la visionneuse téléphone s'ouvrait par-dessus et on ne voyait plus le choix WhatsApp / e-mail / imprimer */
      try { if (document.getElementById('sv2Frame') && /contentWindow/.test(String(window.open))) return await orig.apply(this, arguments); } catch (e) {}
      var wo = window.open, buf = '', title = '', made = null;
      window.open = function (u, n, o) {
        if (u) return wo.apply(window, arguments);
        if (touch) {
          made = { closed: false, focus: function () {}, print: function () {}, close: function () {},
            document: { write: function (x) { buf += x; var m = /<title>([^<]*)<\/title>/.exec(x); if (m) title = m[1]; }, writeln: function (x) { buf += x + '\n'; }, close: function () {} } };
          return made;
        }
        made = wo.apply(window, arguments); return made;
      };
      try { return await orig.apply(this, arguments); }
      finally {
        window.open = wo;
        try {
          if (touch && buf) viewer(buf, title);
          else if (made && made.document) {
            made.document.querySelectorAll('[data-h-click="h320b883d1e"]').forEach(function (b) { b.onclick = function () { made.focus(); made.print(); }; });
            made.document.querySelectorAll('[data-h-click="h8eac6dbc39"]').forEach(function (b) { b.onclick = function () { made.close(); }; });
          }
        } catch (e) {}
      }
    };
    f.__fm = 1; window.generateDocFromView = f;
  }


  /* ---------- 8) téléphone : la page ouverte passe devant, le menu latéral se referme ----------
     (changement de société, connexion, sélecteur de sociétés, fenêtre ouverte depuis le menu) */
  function closeSide() {
    if (!MQ.matches) return;
    var sb = document.getElementById('sidebar'), ov = document.getElementById('mobileOverlay');
    if (sb) sb.classList.remove('open'); if (ov) ov.classList.remove('show');
  }
  function wrapSide() {
    ['switchToCompany', 'grpSwitch', '_cloudEnter', 'doLogin', 'openCompanySwitcher', 'openCloudCompanySwitcher', 'grpOpen', 'grpPanel'].forEach(function (nm) {
      var f = window[nm]; if (typeof f !== 'function' || f.__fs) return;
      var w = function () {
        closeSide(); var r = f.apply(this, arguments);
        try { if (r && typeof r.then === 'function') r.then(closeSide, closeSide); else setTimeout(closeSide, 0); } catch (e) {}
        return r;
      };
      w.__fs = 1; window[nm] = w;
    });
  }
  var sm = 0;
  new MutationObserver(function () {
    if (sm || !MQ.matches) return; sm = setTimeout(function () {
      sm = 0; var sb = document.getElementById('sidebar'); if (!sb || !sb.classList.contains('open')) return;
      var mo = document.getElementById('modal-overlay');
      if ((mo && mo.classList.contains('show') && mo.style.display !== 'none') || document.getElementById('companySwitcherOverlay') || document.getElementById('grpOv')) closeSide();
    }, 60);
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  closeSide();


  /* ---------- 9) toute page générée dans une nouvelle fenêtre (pièces du marché, rapports, étiquettes…) — 2026-11-03 ----------
     Sur iPhone, window.open('') ouvrait une page plein écran sans retour possible vers l'application.
     Téléphone/tablette : la page s'affiche DANS la Gestion (← Retour, 🖨 Imprimer). PC : inchangé. */
  if (touch && !window.open.__fm9) {
    var wo9 = window.open;
    var w9 = function (u) {
      if (u !== undefined && u !== null && u !== '') return wo9.apply(window, arguments);
      var buf = '', title = '', shown = false, t = 0, fake;
      function show() { if (shown || !buf) return; shown = true; clearTimeout(t); var m = /<title>([^<]*)<\/title>/i.exec(buf); title = m ? m[1] : ''; viewer(buf, title); }
      function later() { clearTimeout(t); t = setTimeout(show, 120); }
      fake = { closed: false, opener: window, name: '', focus: function () {}, blur: function () {},
        close: function () { var d = document.getElementById('docViewer'); if (d) d.remove(); fake.closed = true; },
        print: function () { show(); setTimeout(function () { try { var fr = document.querySelector('#docViewer iframe'); fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) {} }, 400); },
        document: { open: function () { buf = ''; }, write: function () { buf += Array.prototype.join.call(arguments, ''); later(); }, writeln: function () { buf += Array.prototype.join.call(arguments, '') + '\n'; later(); }, close: function () { show(); }, title: '' } };
      return fake;
    };
    w9.__fm9 = 1; window.open = w9;
  }
  function init() { wrapSide(); wrapExport(); wrapTest(); watchSide(); wrapBackup(); wrapCloud(); wrapView(); }
  init();
  var n = 0, t = setInterval(function () { init(); if (++n > 40) clearInterval(t); }, 250);
  if (MQ.addEventListener) MQ.addEventListener('change', function () { var sb = document.getElementById('sidebar'); side(MQ.matches && sb && sb.classList.contains('open')); });
})();

/* 2026-12-02 : Gestion dans la page du site (bandeau D-SLS au-dessus) — menu ouvert = colonne stable, accrochée sous le bandeau.
   Le geste du doigt sur le menu fait défiler le menu seulement (il ne fait plus monter le bandeau),
   et le menu s'arrête au bas de l'écran (Déconnexion visible). */
(function () {
  if (window.__fmSb) return; window.__fmSb = 1;
  var P = null; try { if (window.parent === window) return; P = window.parent; void P.document; } catch (e) { return; }
  function sb() { return document.getElementById('sidebar'); }
  function isOpen() { var s = sb(); return !!(s && s.classList.contains('open') && innerWidth <= 900); }
  function fit() {
    var s = sb(); if (!s) return;
    if (!isOpen()) { if (s.__fmB) { s.style.removeProperty('height'); s.style.removeProperty('max-height'); s.style.removeProperty('bottom'); s.__fmB = 0; } return; }
    var fe = window.frameElement; if (!fe) return;
    var r = fe.getBoundingClientRect(), hid = Math.max(0, Math.round(r.bottom - P.innerHeight)), vis = Math.max(220, innerHeight - hid);
    s.style.setProperty('height', vis + 'px', 'important'); s.style.setProperty('max-height', vis + 'px', 'important'); s.style.setProperty('bottom', 'auto', 'important'); s.__fmB = 1;
  }
  function stop(e) { if (!isOpen()) return; var t = e.target; if (t && t.closest && (t.closest('#sidebar') || t.closest('.mobile-overlay'))) e.stopPropagation(); }
  window.addEventListener('touchmove', stop, { capture: true, passive: true });
  window.addEventListener('wheel', stop, { capture: true, passive: true });
  function hook() {
    var s = sb(); if (!s) { setTimeout(hook, 500); return; }
    new MutationObserver(function () { fit(); setTimeout(fit, 120); }).observe(s, { attributes: true, attributeFilter: ['class'] });
    try { P.addEventListener('resize', fit); var sc = P.document.getElementById('dsSc'); if (sc) sc.addEventListener('scroll', fit, { passive: true }); } catch (e) {}
    addEventListener('resize', fit); fit();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hook); else hook();
})();

/* 2026-12-02 : « zoom élastique » sur téléphone — deux doigts pour agrandir ; tant qu'un doigt touche l'écran, la page agrandie suit
   les doigts (gauche, droite, haut, bas) ; elle revient à sa place quand on relâche tout.
   v13 : dans la page du site, c'est TOUTE la page qui grossit (bandeau du site + Gestion, collés, comme une seule page),
   que le geste commence sur la Gestion ou sur le bandeau. */
(function () {
  if (window.__fmPz4) return; window.__fmPz4 = 1;
  /* 2026-12-03 : les cases de saisie ne bloquent plus le zoom (pincer sur un champ laissait le zoom de l'iPhone bloqué) */
  var OFF = '.leaflet-container,.maplibregl-map,.mapboxgl-map,.gm-style,[data-dspz-off]';
  function offT(e) { var a = e.touches || []; for (var i = 0; i < a.length; i++) { var x = a[i].target; if (x && x.closest && x.closest(OFF)) return true; } return false; }
  var P = null; try { if (window.parent !== window) { P = window.parent; void P.document; } } catch (e) { P = null; }
  /* 2026-12-03 : dans la page du site, c'est le zoom du site qui gère tout l'écran (il compte les doigts du bandeau et de la Gestion ensemble) */
  try { if (P && P.__dsM15) return; } catch (e) {}
  var H = P || window, S = H.__fmZ || (H.__fmZ = { t: null, k: 1, k0: 1, s0: 1, ref: null, bx: 0, by: 0, tx: 0, ty: 0, n: 0, lt: 0 });
  /* filet de sécurité : si le relâché n'arrive jamais (geste coupé par le téléphone), la page revient seule */
  setInterval(function () { if (!S.t || Date.now() - (S.lt || 0) < 4000) return; var x = S.t; S.t = null; x.style.transition = 'transform .3s cubic-bezier(.2,.8,.2,1)'; x.style.transform = ''; setTimeout(function () { x.style.transition = ''; x.style.willChange = ''; x.style.transformOrigin = ''; }, 340); }, 500);
  function own() { return document.getElementById('page') || document.getElementById('app') || document.getElementById('root') || document.querySelector('main') || document.body; }
  function target() { if (P) { try { var b = P.document.getElementById('dsSc'); if (b && P.document.documentElement.classList.contains('ds-sc')) return b; } catch (e) {} } return own(); }
  function pts(e, w, T) {
    var a = e.touches, f = 1, ox = 0, oy = 0;
    if (T.ownerDocument !== w.document && w === window && window.frameElement) { var fe = window.frameElement, r = fe.getBoundingClientRect(); f = r.width / (fe.offsetWidth || r.width || 1); ox = r.left; oy = r.top; }
    var q = [].slice.call(a, 0, 2).map(function (t) { return { x: ox + t.clientX * f, y: oy + t.clientY * f }; });
    if (q.length >= 2) return { x: (q[0].x + q[1].x) / 2, y: (q[0].y + q[1].y) / 2, d: Math.hypot(q[0].x - q[1].x, q[0].y - q[1].y) };
    return q.length ? { x: q[0].x, y: q[0].y, d: 0 } : null;
  }
  function rebase(e, w) { var p = pts(e, w, S.t); if (!p) return; S.ref = p; S.bx = S.tx; S.by = S.ty; S.n = e.touches.length; if (S.n >= 2) { S.s0 = p.d || 1; S.k0 = S.k; } }
  function hook(w) {
    if (!w || w.__fmZh) return; w.__fmZh = 1; var d = w.document;
    d.addEventListener('gesturestart', function (e) { var x = e.target; if (!(x && x.closest && x.closest(OFF))) e.preventDefault(); }, { passive: false });
    w.addEventListener('touchstart', function (e) {
      S.lt = Date.now(); if (w.innerWidth > 1024 && (H.innerWidth || 0) > 1024) return;
      if (S.t) { e.stopImmediatePropagation(); e.preventDefault(); rebase(e, w); return; }
      if (e.touches.length !== 2) return; if (offT(e)) return;
      var T = target(); if (!T) return; S.t = T; var p = pts(e, w, T); if (!p) { S.t = null; return; } var r = T.getBoundingClientRect();
      T.style.transition = 'none'; T.style.transformOrigin = (p.x - r.left) + 'px ' + (p.y - r.top) + 'px'; T.style.willChange = 'transform';
      S.k = 1; S.tx = 0; S.ty = 0; rebase(e, w); e.stopImmediatePropagation(); e.preventDefault();
    }, { capture: true, passive: false });
    w.addEventListener('touchmove', function (e) {
      S.lt = Date.now(); if (!S.t) return; e.stopImmediatePropagation(); e.preventDefault(); if (!e.touches.length) return;
      if (e.touches.length !== S.n) rebase(e, w);
      var p = pts(e, w, S.t); if (!p) return; if (S.n >= 2) S.k = Math.max(1, Math.min(4, S.k0 * p.d / S.s0));
      S.tx = S.bx + (p.x - S.ref.x); S.ty = S.by + (p.y - S.ref.y);
      S.t.style.transform = 'translate(' + S.tx.toFixed(1) + 'px,' + S.ty.toFixed(1) + 'px) scale(' + S.k.toFixed(3) + ')';
    }, { capture: true, passive: false });
    var end = function (e) {
      if (!S.t) return; e.stopImmediatePropagation();
      if (e.touches && e.touches.length) { rebase(e, w); return; }
      var x = S.t; S.t = null; x.style.transition = 'transform .3s cubic-bezier(.2,.8,.2,1)'; x.style.transform = '';
      setTimeout(function () { if (S.t !== x) { x.style.transition = ''; x.style.willChange = ''; x.style.transformOrigin = ''; } }, 340);
    };
    w.addEventListener('touchend', end, true); w.addEventListener('touchcancel', end, true);
  }
  hook(window); if (P) hook(P);
  /* au cas où une ancienne version aurait laissé la Gestion agrandie */
  try { var a0 = own(); if (a0 && /scale/.test(a0.style.transform || '')) a0.style.transform = ''; } catch (e) {}
})();

/* 2026-12-02 : « verrou de défilement » (téléphone) — quand on fait défiler, toucher une option n'ouvre rien.
   Un toucher n'agit que si le doigt est resté immobile (moins de 10 px) et que la page ne défilait pas juste avant
   (le toucher qui arrête un défilement lancé ne compte pas). Les cases de saisie restent utilisables. */
(function () {
  if (window.__dsTapLock) return; window.__dsTapLock = 1;
  var lastScroll = 0, st = null, lastEnd = 0, block = false, MOVE = 10;
  function noteScroll() { lastScroll = Date.now(); }
  function watch(d) { try { if (d && !d.__dsTapLockS) { d.__dsTapLockS = 1; d.addEventListener('scroll', noteScroll, { capture: true, passive: true }); } } catch (e) {} }
  watch(document); try { if (window.parent !== window) watch(window.parent.document); } catch (e) {}
  setInterval(function () { [].forEach.call(document.querySelectorAll('iframe'), function (f) { try { watch(f.contentDocument); } catch (e) {} }); }, 1500);
  function isField(t) { return t && t.closest && t.closest('input,textarea,select,[contenteditable="true"],label'); }
  addEventListener('touchstart', function (e) {
    if (e.touches.length > 1) { block = true; st = null; return; }
    var t = e.touches[0]; st = { x: t.clientX, y: t.clientY, moved: false, stopper: Date.now() - lastScroll < 220 };
  }, { capture: true, passive: true });
  addEventListener('touchmove', function (e) {
    if (!st || !e.touches.length) return; var t = e.touches[0];
    if (Math.abs(t.clientX - st.x) > MOVE || Math.abs(t.clientY - st.y) > MOVE) st.moved = true;
  }, { capture: true, passive: true });
  addEventListener('touchend', function (e) {
    if (e.touches && e.touches.length) return;
    block = block || !!(st && (st.moved || st.stopper || Date.now() - lastScroll < 120)); lastEnd = Date.now(); st = null;
    if (block) setTimeout(function () { block = false; }, 650);
  }, { capture: true, passive: true });
  addEventListener('click', function (e) {
    if (!block || Date.now() - lastEnd > 700 || isField(e.target)) return;
    e.preventDefault(); e.stopImmediatePropagation(); block = false;
  }, true);
})();

/* 2026-12-03 : si le zoom de l'iPhone lui-même s'est déclenché (double-touche, pincement commencé sur une zone à part),
   la page revient seule à sa taille quand on relâche — comme le « zoom élastique ». La double-touche ne zoome plus. */
(function () {
  var T = null; try { T = window.top; void T.document; } catch (e) { return; }
  if (T.__dsNatZ) return; T.__dsNatZ = 1;
  var D = T.document, down = 0, tm = 0;
  try { var st = D.createElement('style'); st.textContent = 'html{touch-action:manipulation}'; (D.head || D.documentElement).appendChild(st); } catch (e) {}
  function reset() {
    var vv = T.visualViewport; if (down || !vv || vv.scale < 1.02) return;
    var m = D.querySelector('meta[name=viewport]'); if (!m) return; var c = m.getAttribute('content') || 'width=device-width, initial-scale=1';
    /* contenu différent à coup sûr (même si la page a déjà « maximum-scale=1 ») : l'iPhone recalcule et ramène le zoom à 1 */
    m.setAttribute('content', 'width=device-width, initial-scale=1.0001, maximum-scale=1.0001, viewport-fit=' + (/viewport-fit=cover/.test(c) ? 'cover' : 'auto'));
    setTimeout(function () { m.setAttribute('content', c); }, 450);
  }
  function later(ms) { clearTimeout(tm); tm = setTimeout(reset, ms); }
  function watch(w) {
    if (!w || w.__dsNatZw) return; w.__dsNatZw = 1;
    w.addEventListener('touchstart', function (e) { down = e.touches.length; clearTimeout(tm); }, { capture: true, passive: true });
    var up = function (e) { down = e.touches ? e.touches.length : 0; if (!down) later(150); };
    w.addEventListener('touchend', up, { capture: true, passive: true }); w.addEventListener('touchcancel', up, { capture: true, passive: true });
  }
  watch(T); watch(window);
  setInterval(function () { [].forEach.call(D.querySelectorAll('iframe'), function (f) { try { watch(f.contentWindow); } catch (e) {} }); }, 1500);
  if (T.visualViewport) T.visualViewport.addEventListener('resize', function () { if (!down) later(400); });
})();
