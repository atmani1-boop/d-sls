/* ═══════════════════════════════════════════════════════════════════════════
   CAT-PICKER — Catalogue D-SLS visible dans les devis / factures (2026-11-03)
   - Bouton « 📦 Catalogue D-SLS » dans « Ajouter une ligne » : liste de toutes les
     gammes (cartes 3D) ; sur téléphone en plein écran avec poignée.
   - Choisir un modèle → la référence se met, puis « ⚡ Puissance » avec boutons
     rapides (20, 30, 40… W dans la gamme du modèle). La ligne devient p. ex.
     D-SLS-14-60W « LOTUS — éclairage routier 60 W — … ».
   - Ajoute au catalogue les gammes absentes : D-SLS-19, D-SLS-20, D-SLS-41, D-SLS-42.
   - Prix : ceux saisis une fois dans Produits (prix à la puissance min. et max.).
   S'appuie sur app.js : DSLS_CAT, DSLS_CAT_EXTRA, _catName, _pwFind/_pwUI, importAllDslsCatalog.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var LG = ['fr', 'it', 'en', 'es', 'ar'];
  function li() { var l = 'fr'; try { l = (window.DSLS_I18N && DSLS_I18N.get && DSLS_I18N.get()) || localStorage.getItem('dsls_ui_lang') || 'fr'; } catch (e) {} var i = LG.indexOf(String(l).slice(0, 2)); return i < 0 ? 0 : i; }
  var TX = {
    btn: ['📦 Catalogue D-SLS', '📦 Catalogo D-SLS', '📦 D-SLS catalogue', '📦 Catálogo D-SLS', '📦 كتالوج D-SLS'],
    t: ['Catalogue D-SLS', 'Catalogo D-SLS', 'D-SLS catalogue', 'Catálogo D-SLS', 'كتالوج D-SLS'],
    s: ['Touchez un modèle, puis choisissez la puissance.', 'Tocca un modello, poi scegli la potenza.', 'Tap a model, then choose the power.', 'Toque un modelo y elija la potencia.', 'اختر نموذجًا ثم القدرة.'],
    q: ['Chercher : LOTUS, lanterne, projecteur, 14…', 'Cerca: LOTUS, lanterna, proiettore…', 'Search: LOTUS, lantern, floodlight…', 'Buscar: LOTUS, farol, proyector…', 'بحث: LOTUS، فانوس، كشاف…'],
    pw: ['⚡ Puissance', '⚡ Potenza', '⚡ Power', '⚡ Potencia', '⚡ القدرة'],
    close: ['Fermer', 'Chiudi', 'Close', 'Cerrar', 'إغلاق'],
    price: ['prix à saisir dans Produits', 'prezzo da inserire in Prodotti', 'set price in Products', 'precio en Productos', 'السعر في المنتجات']
  };
  function T(k) { return TX[k][li()]; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* gammes absentes du catalogue du site */
  var MORE = [
    { ref: 'D-SLS-19', n: { fr: 'Lampadaire 3 m + lanterne LED cobra', it: 'Lampione 3 m + lanterna LED', en: '3 m pole + LED cobra lantern', es: 'Farola 3 m + linterna LED', ar: 'عمود 3 م + فانوس LED' }, p: [20, 100], des: 'Lampadaire aluminium cylindro-conique H 3 m + lanterne LED tête cobra 2 bras — IP65, IK08, vasque verre trempé, parafoudre 10 kV, LED D-SLS DALI-2 D4i + DT8', cat: 'Luminaires D-SLS' },
    { ref: 'D-SLS-20', n: { fr: 'Colonne lumineuse 4 m', it: 'Colonna luminosa 4 m', en: '4 m light column', es: 'Columna luminosa 4 m', ar: 'عمود مضيء 4 م' }, p: [20, 260], des: 'Colonne lumineuse aluminium 4 m — LED D-SLS 2700–6500 K, driver D4i + DT8, IP66', cat: 'Luminaires D-SLS' },
    { ref: 'D-SLS-41', n: { fr: 'Colonne lumineuse 4 m', it: 'Colonna luminosa 4 m', en: '4 m light column', es: 'Columna luminosa 4 m', ar: 'عمود مضيء 4 م' }, p: [20, 260], des: 'Colonne lumineuse aluminium 4 m — LED D-SLS 2700–6500 K, driver D4i + DT8, IP66', cat: 'Luminaires D-SLS' },
    { ref: 'D-SLS-42', n: { fr: 'Projecteur LED 600 W', it: 'Proiettore LED 600 W', en: '600 W LED floodlight', es: 'Proyector LED 600 W', ar: 'كشاف LED 600 واط' }, p: [400, 600], des: 'Projecteur LED — ≥ 140 lm/W, 4000 K IRC ≥ 70, IP67 IK09, parafoudre 6/10 kV, driver DALI-2/D4i NFC, étrier 0–180°', cat: 'Luminaires D-SLS' }
  ];
  function addMore() {
    try {
      if (typeof DSLS_CAT_EXTRA !== 'undefined' && !DSLS_CAT_EXTRA.__cp) { DSLS_CAT_EXTRA.__cp = 1; MORE.forEach(function (m) { if (!DSLS_CAT_EXTRA.some(function (x) { return x.ref === m.ref; })) DSLS_CAT_EXTRA.push(m); }); }
      if (typeof DSLS_CAT !== 'undefined') MORE.forEach(function (m) { if (!DSLS_CAT.some(function (x) { return String(x.ref).toUpperCase() === m.ref; })) DSLS_CAT.push(m); });
    } catch (e) {}
  }
  function cat() { addMore(); try { return (DSLS_CAT || []).slice(); } catch (e) { return []; } }
  function nm(m) { try { return typeof _catName === 'function' ? _catName(m) : (m.n && m.n.fr) || m.ref; } catch (e) { return m.ref; } }
  function chips(p) { var std = [10, 20, 30, 40, 50, 60, 80, 100, 120, 150, 180, 200, 250, 300, 400, 500, 600, 800, 1000, 1500, 2000]; if (!p) return []; var a = p[0], b = p[1]; var r = std.filter(function (w) { return w >= a && w <= b; }); if (r.indexOf(a) < 0) r.unshift(a); if (r.indexOf(b) < 0) r.push(b); return r; }
  function sortRef(a, b) { var na = parseInt(String(a.ref).replace(/\D+/g, ''), 10), nb = parseInt(String(b.ref).replace(/\D+/g, ''), 10); var da = /^D-SLS-\d/.test(a.ref), db = /^D-SLS-\d/.test(b.ref); if (da !== db) return da ? -1 : 1; return (na || 999) - (nb || 999) || String(a.ref).localeCompare(String(b.ref)); }

  function css() {
    if (document.getElementById('cpkCss')) return;
    var s = document.createElement('style'); s.id = 'cpkCss';
    s.textContent = '.cpk-open{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:0 14px;border-radius:12px;font:800 14px system-ui;color:#fff;background:linear-gradient(180deg,#FFB14A,#F68A00);border:1px solid #B86200;box-shadow:0 3px 0 #B86200,inset 0 1px 0 rgba(255,255,255,.4)}.cpk-open:active{transform:translateY(2px);box-shadow:0 1px 0 #B86200}'
      + '.cpk-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.cpk-chip{all:unset;box-sizing:border-box;cursor:pointer;min-width:52px;text-align:center;padding:7px 10px;border-radius:10px;font:800 13px system-ui;color:#1E252C;background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 2px 0 #AEB5BF}.cpk-chip.on{color:#fff;background:linear-gradient(180deg,#34C27F,#1C9460);border-color:#12663F;box-shadow:0 2px 0 #12663F}'
      + '#cpkOv{position:fixed;inset:0;z-index:2147481500;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.35)}#cpkOv .cpk-in{width:min(760px,94vw);max-height:86vh;display:flex;flex-direction:column;background:var(--surface-1,#2E343B);color:var(--text-primary,#fff);border:1px solid var(--border-subtle,#555);border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.4);overflow:hidden}'
      + '#cpkOv .cpk-hd{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--border-subtle,#555)}#cpkOv .cpk-hd b{flex:1;font-size:16px}#cpkOv .cpk-hd small{display:block;font-weight:600;opacity:.75;font-size:12px}'
      + '#cpkOv .cpk-x{all:unset;cursor:pointer;padding:8px 12px;border-radius:10px;font:800 14px system-ui;color:#1E252C;background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 2px 0 #AEB5BF}'
      + '#cpkOv .cpk-q{margin:10px 14px 0;width:calc(100% - 28px);box-sizing:border-box}#cpkOv .cpk-l{flex:1;overflow:auto;padding:10px 14px 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}'
      + '#cpkOv .cpk-m{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:3px;padding:10px 12px;border-radius:12px;background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF;color:#1E252C}#cpkOv .cpk-m:active{transform:translateY(2px)}'
      + '#cpkOv .cpk-m b{color:#F68A00;font-size:14px}#cpkOv .cpk-m span{font:700 13.5px/1.25 system-ui}#cpkOv .cpk-m small{font-size:12px;color:#5F6873}'
      + 'body:not(.light-mode) #cpkOv .cpk-m{background:linear-gradient(180deg,#646B74,#575E67);border-color:#7A828C;box-shadow:0 3px 0 #353A40;color:#fff}body:not(.light-mode) #cpkOv .cpk-m small{color:#D5DAE0}'
      + '@media (max-width:820px){#cpkOv{align-items:stretch}#cpkOv .cpk-in{width:100%;max-height:none;height:100%;margin-top:calc(env(safe-area-inset-top,0px) + 10px);border-radius:16px 16px 0 0}#cpkOv .cpk-in::before{content:"";display:block;width:44px;height:5px;border-radius:3px;background:rgba(150,156,164,.7);margin:8px auto 0}#cpkOv .cpk-l{grid-template-columns:1fr}#cpkOv .cpk-q{font-size:16px!important}.cpk-open{width:100%;min-height:46px;font-size:15px}}';
    document.head.appendChild(s);
  }

  function ids(zone) { var nd = !!zone.querySelector('#nlRef'); return nd ? { pre: 'nl', ref: 'nlRef', pw: 'nlPw', box: 'nlPwBox', qte: 'nlQte' } : { pre: 'nfl', ref: 'nflRef', pw: 'nflPw', box: 'nflPwBox', qte: 'nflQ' }; }
  function fire(el, t) { el.dispatchEvent(new Event(t, { bubbles: true })); }

  function chipRow(zone) {
    var I = ids(zone), box = document.getElementById(I.box), inp = document.getElementById(I.pw); if (!box || !inp) return;
    var row = box.querySelector('.cpk-chips'); if (row) row.remove();
    inp.placeholder = 'Tapez la puissance (ex. 60)';
    if (inp.__free) return; inp.__free = 1;
    inp.setAttribute('inputmode', 'decimal'); inp.setAttribute('enterkeyhint', 'done');
    inp.style.cssText += ';width:100%;box-sizing:border-box;font-size:18px;font-weight:700;padding:12px 14px;min-height:48px';
    inp.addEventListener('focus', function () { try { inp.select(); } catch (e) {} });
  }

  function pick(zone, m) {
    var I = ids(zone), ref = document.getElementById(I.ref); if (!ref) return;
    ref.value = m.ref; fire(ref, 'input'); fire(ref, 'change');
    var ov = document.getElementById('cpkOv'); if (ov) ov.remove();
    setTimeout(function () { chipRow(zone); var b = document.getElementById(I.box); try { (b && b.style.display !== 'none' ? b : ref).scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }, 150);
  }

  function openList(zone) {
    css(); var old = document.getElementById('cpkOv'); if (old) old.remove();
    var L = cat().sort(sortRef), ov = document.createElement('div'); ov.id = 'cpkOv';
    ov.innerHTML = '<div class="cpk-in"><div class="cpk-hd"><b>' + T('t') + '<small>' + T('s') + '</small></b><button type="button" class="cpk-x">' + T('close') + '</button></div>'
      + '<input class="field-input cpk-q" type="search" autocomplete="off" placeholder="' + esc(T('q')) + '"><div class="cpk-l"></div></div>';
    document.body.appendChild(ov);
    var box = ov.querySelector('.cpk-l'), q = ov.querySelector('.cpk-q');
    function draw() { var f = String(q.value || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      box.innerHTML = L.filter(function (m) { return !f || (m.ref + ' ' + nm(m) + ' ' + (m.des || '')).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').indexOf(f) >= 0; })
        .map(function (m) { return '<button type="button" class="cpk-m" data-r="' + esc(m.ref) + '"><b>' + esc(m.ref) + '</b><span>' + esc(nm(m)) + '</span><small>' + (m.p ? '⚡ ' + m.p[0] + '–' + m.p[1] + ' W' : '') + '</small></button>'; }).join(''); }
    draw(); q.addEventListener('input', draw);
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('.cpk-x')) { ov.remove(); return; } var b = e.target.closest('[data-r]'); if (!b) return; var m = L.filter(function (x) { return x.ref === b.getAttribute('data-r'); })[0]; if (m) pick(zone, m); });
  }

  function setup(ov) {
    var zone = ov.querySelector('.lines-add-zone'); if (!zone || zone.querySelector('.cpk-open')) return;
    if (!zone.querySelector('#nlRef, #nflRef')) return;
    css();
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cpk-open'; b.textContent = T('btn');
    var w = document.createElement('div'); w.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin:2px 0 8px'; w.appendChild(b);
    var lab = zone.querySelector('.field-label, label'); var host = lab && lab.closest('div') && lab.closest('div').parentNode === zone ? null : null;
    zone.insertBefore(w, zone.firstChild.nextSibling || zone.firstChild);
    b.onclick = function () { openList(zone); };
    var I = ids(zone), ref = document.getElementById(I.ref), pw = document.getElementById(I.pw);
    if (ref) { ref.addEventListener('input', function () { setTimeout(function () { chipRow(zone); }, 60); }); ref.addEventListener('change', function () { setTimeout(function () { chipRow(zone); }, 60); }); }
    if (pw) pw.addEventListener('input', function () { setTimeout(function () { chipRow(zone); }, 30); });
  }

  /* Produits : rappel du bouton « Importer tout le catalogue » existant */
  var tm = 0;
  function tick() { addMore(); var ov = document.getElementById('modal-overlay'); if (ov && ov.classList.contains('show')) try { setup(ov); } catch (e) {} }
  new MutationObserver(function () { if (tm) return; tm = setTimeout(function () { tm = 0; tick(); }, 80); }).observe(document.documentElement, { childList: true, subtree: true });
  tick();
})();
