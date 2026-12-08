/* ═══════════════════════════════════════════════════════════════════════════
   Gestion D-SLS — GARDIEN (auto-réparation de l'affichage)
   Objectif : l'utilisateur ne voit jamais un écran bloqué, vide ou « écrasé ». Le gardien détecte et répare seul :
   1. Erreur d'affichage d'une page  → nouvel essai automatique, puis retour au tableau de bord (sans message technique).
   2. Écran vide après navigation     → ré-affichage.
   3. Voile / sablier / fenêtre vide restés bloqués au-dessus de l'écran → retirés.
   4. Défilement verrouillé, zoom iOS resté après la saisie, hauteur fausse après rotation ou clavier → recalés.
   5. Retour après veille (téléphone en poche, PC en veille) → données rafraîchies, écran redessiné, nouvelle version appliquée en douceur.
   6. Gel complet de la page (boucle, mémoire) → la page qui contient la Gestion (site) la relance toute seule (battement de cœur).
   7. Démarrage raté (fichiers en cache incohérents) → caches vidés et redémarrage, une seule fois.
   Un journal local (30 derniers incidents) aide au diagnostic : localStorage « dsls_guard_log ».
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.__dslsGuard) return; window.__dslsGuard = 1;
  var G = { errs: 0, lastFix: {}, born: Date.now() };
  function log(kind, msg) {
    try { var L = JSON.parse(localStorage.getItem('dsls_guard_log') || '[]'); L.unshift({ t: new Date().toISOString(), k: kind, m: String(msg || '').slice(0, 300), p: (typeof currentPage !== 'undefined' ? currentPage : '') }); localStorage.setItem('dsls_guard_log', JSON.stringify(L.slice(0, 30))); } catch (e) {}
  }
  function once(key, ms) { var n = Date.now(); if (G.lastFix[key] && n - G.lastFix[key] < ms) return false; G.lastFix[key] = n; return true; }
  function soft(msg) { try { if (typeof toast === 'function') toast(msg, 'info'); } catch (e) {} }
  function appReady() { return typeof renderPage === 'function' && document.getElementById('content-area') && (document.getElementById('app') || {}).classList && document.getElementById('app').classList.contains('active'); }
  function modalOpen() { return !!document.querySelector('#modal-overlay .modal-content, #dslsConfirmOverlay, #companySwitcherOverlay, .lm-fsguide'); }
  function typing() { var a = document.activeElement; return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName); }
  window.dslsGuardLog = function () { try { return JSON.parse(localStorage.getItem('dsls_guard_log') || '[]'); } catch (e) { return []; } };

  /* ── 0. erreurs globales : notées, jamais affichées au client ── */
  var BENIGN = /ResizeObserver loop|scope|Script error\.?$|Load failed|NetworkError|Failed to fetch|AbortError|The operation was aborted|webkit-masked-url/i;
  window.addEventListener('error', function (e) { var m = (e && (e.message || (e.error && e.error.message))) || ''; if (BENIGN.test(m)) return; G.errs++; log('error', m + ' @' + (e.filename || '').split('/').pop() + ':' + (e.lineno || '')); if (e.target && e.target !== window && (e.target.src || e.target.href)) onAssetFail(e.target.src || e.target.href); setTimeout(checkScreen, 400); }, true);
  window.addEventListener('unhandledrejection', function (e) { var m = (e && e.reason && (e.reason.message || e.reason)) || ''; if (BENIGN.test(String(m))) return; log('promise', m); setTimeout(checkScreen, 400); });

  /* ── 1 + 2. affichage des pages : nouvel essai, puis tableau de bord ── */
  function isBroken(el) { if (!el) return false; var t = (el.textContent || '').trim(); return /Erreur d'affichage/.test(t.slice(0, 200)) || (t.length < 2 && !el.querySelector('iframe,canvas,img,svg,input')); }
  function wrapRender() {
    if (typeof window.renderPage !== 'function' || window.renderPage._g) return;
    var orig = window.renderPage, depth = 0;
    var w = function () {
      if (depth > 2) return; depth++;
      try { orig.apply(this, arguments); } catch (e) { log('render', e && e.message); }
      finally { depth--; }
      var el = document.getElementById('content-area');
      if (isBroken(el) && appReady()) {
        var pg = (typeof currentPage !== 'undefined') ? currentPage : '';
        log('render-broken', pg);
        if (once('retry:' + pg, 4000)) { setTimeout(function () { try { orig(); } catch (e) {} if (isBroken(document.getElementById('content-area')) && pg !== 'dashboard') { log('fallback', pg); try { currentPage = 'dashboard'; orig(); } catch (e) {} soft('Cette page se recharge — vous êtes revenu au tableau de bord.'); } }, 250); }
      }
    };
    w._g = 1; window.renderPage = w;
  }
  function checkScreen() { if (!appReady()) return; var el = document.getElementById('content-area'); if (isBroken(el) && once('check', 3000)) { log('empty-screen', ''); try { window.renderPage(); } catch (e) {} } }

  /* ── 3. voiles bloqués ── */
  var seen = new WeakMap();
  function sweepOverlays() {
    var now = Date.now();
    /* fenêtres modales sans contenu */
    var mo = document.getElementById('modal-overlay'); if (mo && !mo.querySelector('.modal-content') && getComputedStyle(mo).display !== 'none' && mo.children.length === 0) { mo.remove(); log('overlay', 'modal vide'); }
    /* voiles plein écran transparents ou sabliers restés > 25 s, sans bouton */
    document.querySelectorAll('body > div').forEach(function (d) {
      if (/^(app|login-screen|mobileOverlay|langOverlay|modal-overlay|dslsConfirmOverlay|companySwitcherOverlay)$/.test(d.id) || d.closest('#app')) return;
      var cs = getComputedStyle(d); if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0 || cs.pointerEvents === 'none') return;
      var r = d.getBoundingClientRect(); if (r.width < innerWidth * 0.9 || r.height < innerHeight * 0.9) return;
      var hasUi = d.querySelector('button, input, select, textarea, a, iframe, video, canvas'); if (hasUi) return;
      if (!seen.has(d)) { seen.set(d, now); return; }
      if (now - seen.get(d) > 25000) { log('overlay', (d.id || d.className || 'div') + ''); d.remove(); }
    });
    /* défilement bloqué sans fenêtre ouverte */
    if (!modalOpen() && !document.querySelector('.mobile-overlay.active, #mobileOverlay.active, .sidebar.open, .menu.open')) {
      var b = document.body.style; if (b.overflow === 'hidden' || b.position === 'fixed') { if (!seen.has(document.body)) seen.set(document.body, now); else if (now - seen.get(document.body) > 4000) { b.overflow = ''; b.position = ''; b.top = ''; b.width = ''; seen.delete(document.body); log('scroll-unlock', ''); } } else seen.delete(document.body);
      if (document.documentElement.style.overflow === 'hidden') document.documentElement.style.overflow = '';
      if (document.body.style.pointerEvents === 'none') { document.body.style.pointerEvents = ''; log('pointer', 'réactivé'); }
    }
  }

  /* ── 4. affichage « écrasé » : hauteur, zoom, défilement ── */
  function fitViewport() {
    var vv = window.visualViewport, h = vv ? vv.height : innerHeight;
    document.documentElement.style.setProperty('--app-h', Math.round(innerHeight) + 'px');
    document.documentElement.style.setProperty('--vv-h', Math.round(h) + 'px');
    /* après fermeture du clavier iOS : la page reste décalée → on la recale */
    unshift();
  }
  /* L'application tient dans l'écran : la page elle-même ne doit jamais défiler. Si un élément reçoit le focus ou
     appelle scrollIntoView, le navigateur peut décaler toute la page vers le haut (même avec overflow:hidden) :
     le haut du menu et l'en-tête de la page disparaissent et on ne peut plus remonter. On remet la page en place. */
  function unshift() {
    if (typing() && /iPhone|iPad|Android/i.test(navigator.userAgent)) return; /* sur mobile, le clavier peut décaler volontairement */
    var se = document.scrollingElement || document.documentElement, fixed = false;
    if (window.scrollY || window.scrollX || se.scrollTop || se.scrollLeft) { window.scrollTo(0, 0); se.scrollTop = 0; se.scrollLeft = 0; fixed = true; }
    if (document.body && (document.body.scrollTop || document.body.scrollLeft)) { document.body.scrollTop = 0; document.body.scrollLeft = 0; fixed = true; }
    if (fixed && once('unshift', 10000)) log('unshift', 'page recalée');
  }
  window.addEventListener('scroll', function () { if (appReady() || document.getElementById('login-screen')) requestAnimationFrame(unshift); }, { passive: true });
  if (document.body) document.body.addEventListener('scroll', function () { requestAnimationFrame(unshift); }, { passive: true });
  document.addEventListener('DOMContentLoaded', function () { document.body.addEventListener('scroll', function () { requestAnimationFrame(unshift); }, { passive: true }); });
  var css = document.createElement('style'); css.id = 'dsls-guard-css';
  /* iOS zoome la page sur un champ < 16 px et ne dé-zoome pas toujours : écran « écrasé ». 16 px empêche ce zoom. */
  css.textContent = '@supports (-webkit-touch-callout: none){input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea{font-size:max(16px,1em)!important}}'
    + 'html,body{overscroll-behavior-y:none}';
  (document.head || document.documentElement).appendChild(css);
  var fitT = 0; function fitSoon() { clearTimeout(fitT); fitT = setTimeout(fitViewport, 120); }
  window.addEventListener('resize', fitSoon); window.addEventListener('orientationchange', function () { setTimeout(fitViewport, 350); setTimeout(redraw, 600); });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fitSoon);
  document.addEventListener('focusout', function () { setTimeout(fitViewport, 250); });
  function redraw() { if (appReady() && !modalOpen() && !typing()) { try { window.renderPage(); } catch (e) {} } }

  /* ── 5. retour après veille / onglet en arrière-plan ── */
  var hiddenAt = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    var away = hiddenAt ? Date.now() - hiddenAt : 0; hiddenAt = 0; fitViewport(); sweepOverlays();
    if (away > 60000) { try { if (typeof CloudData !== 'undefined' && CloudData.pull && typeof STORAGE_MODE !== 'undefined' && STORAGE_MODE === 'cloud') CloudData.pull(); } catch (e) {} setTimeout(redraw, 600); }
    if (away > 10 * 60000) checkUpdate();
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { fitViewport(); setTimeout(redraw, 300); } });
  window.addEventListener('online', function () { try { if (typeof scheduleSave === 'function') scheduleSave(); } catch (e) {} });
  /* nouvelle version : appliquée seulement si rien n'est en cours (pas de fenêtre ouverte, pas de saisie) */
  function newer(a, b) { var x = String(a).split('.'), y = String(b).split('.'); for (var i = 0; i < Math.max(x.length, y.length); i++) { var p = parseInt(x[i], 10) || 0, q = parseInt(y[i], 10) || 0; if (p !== q) return p > q; } return false; }
  function checkUpdate() {
    if (!once('upd', 5 * 60000)) return;
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) {
      var cur = (typeof APP_VERSION !== 'undefined') ? APP_VERSION : ''; if (!v || !v.version || !cur || !newer(v.version, cur)) return; /* seulement si la version du serveur est plus récente */
      var tries = 0; (function tryApply() { if (++tries > 40) return; if (modalOpen() || typing()) { setTimeout(tryApply, 15000); return; }
        try { if (typeof scheduleSave === 'function') scheduleSave(); } catch (e) {}
        log('update', cur + ' → ' + v.version); setTimeout(function () { try { sessionStorage.setItem('dsls_guard_upd', v.version); } catch (e) {} location.reload(); }, 2500); })();
    }).catch(function () {});
  }

  /* ── 6. battement de cœur : la page du site relance la Gestion si elle gèle ── */
  var inFrame = false; try { inFrame = window.top !== window.self; } catch (e) { inFrame = true; }
  var last = Date.now();
  setInterval(function () {
    var n = Date.now(), gap = n - last; last = n;
    if (gap > 9000 && !document.hidden) { log('freeze', Math.round(gap / 1000) + ' s'); setTimeout(function () { sweepOverlays(); redraw(); }, 200); }
    if (inFrame) { try { parent.postMessage({ dslsHeartbeat: 1, t: n, app: 'gestion' }, location.origin); } catch (e) {} }
  }, 2000);
  setInterval(function () { if (!document.hidden) { sweepOverlays(); checkScreen(); unshift(); } }, 3000);

  /* ── 7. démarrage raté ── */
  function onAssetFail(url) { if (!/\.(js|css)(\?|$)/.test(url || '')) return; log('asset', url);
    /* 2026-12 : un fichier externe lent ou bloqué (graphiques, PDF…) ne relance plus toute la Gestion */
    try { if (new URL(url, location.href).origin !== location.origin) return; } catch (e) { return; }
    bootRescue('fichier manquant'); }
  function bootRescue(why) {
    var k = 'dsls_guard_boot'; try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, String(Date.now())); } catch (e) { return; }
    log('boot-rescue', why);
    var done = function () { location.reload(); };
    try { if (window.caches) caches.keys().then(function (ks) { return Promise.all(ks.filter(function (x) { return /gestion|dslsg|dsls-g/i.test(x); }).map(function (x) { return caches.delete(x); })); }).then(done, done); else done(); } catch (e) { done(); }
  }
  setTimeout(function () {
    var app = document.getElementById('app'), login = document.getElementById('login-screen');
    var appOn = app && app.classList.contains('active'), loginOn = login && !login.classList.contains('hidden') && login.offsetParent !== null;
    if (typeof renderPage !== 'function') bootRescue('app.js non chargé');
    else if (!appOn && !loginOn && !document.getElementById('saasLogin')) bootRescue('écran de démarrage vide');
    else { try { sessionStorage.removeItem('dsls_guard_boot'); } catch (e) {} }
  }, 15000);

  function init() { wrapRender(); fitViewport(); try { var u = sessionStorage.getItem('dsls_guard_upd'); if (u) { sessionStorage.removeItem('dsls_guard_upd'); log('update', 'appliquée v' + u); } } catch (e) {} quiet(); steady(); }
  /* colonne du menu (#sidebar) : immobile de gauche à droite au doigt, seul le défilement haut / bas reste */
  function steady() { if (document.getElementById('dsGuardSb')) return; try { var st = document.createElement('style'); st.id = 'dsGuardSb'; st.textContent = 'html body #sidebar{overflow-x:hidden!important;overscroll-behavior:contain!important;touch-action:pan-y!important}'; (document.head || document.documentElement).appendChild(st); } catch (e) {} }
  /* à l'ouverture : pas d'alerte pour un document validé que le serveur a protégé (sa version est remise en place sans rien demander) */
  function quiet() { if (typeof window.toast !== 'function' || window.toast.__q) return; var t0 = window.toast; var w = function (msg, type) { var m = String(msg || ''); if (/^⛔\s*Document validé/.test(m)) { log('verrou', m); return; } return t0.apply(this, arguments); }; w.__q = 1; window.toast = w; }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', function () { setTimeout(init, 0); });
})();
