/* ═══════════════════════════════════════════════════════════════════════════
   Gestion D-SLS — MONTANT DU CLIENT EN HAUT DU DEVIS / DE LA FACTURE (2026-11-02)
   Le client donne son montant (ex. 300 000 DH TTC) : on le tape dès l'ouverture, en haut, avant les produits.
   Chaque produit ajouté ensuite est recalculé pour que le total tombe pile sur ce montant
   (même calcul que « Montant exact à atteindre » : _fitTotal ; les quantités ne changent jamais).
   Aussi : sur téléphone, les boutons du bas (PDF, Excel…) ne sont plus cachés par « Retour » ni par la bulle IA.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var TX = {
    t: ['🎯 Montant demandé par le client', '🎯 Importo richiesto dal cliente', '🎯 Amount requested by the client', '🎯 Importe pedido por el cliente', '🎯 المبلغ الذي طلبه الزبون'],
    s: ['Facultatif. Tapez le montant puis ajoutez vos produits : les prix s\'ajustent tout seuls pour tomber exactement sur ce total (les quantités ne changent pas).', 'Facoltativo. Inserisci l\'importo e poi aggiungi i prodotti: i prezzi si adattano da soli per arrivare esattamente a questo totale (le quantità non cambiano).', 'Optional. Type the amount, then add your products: prices adjust by themselves to land exactly on this total (quantities never change).', 'Opcional. Escriba el importe y añada sus productos: los precios se ajustan solos para llegar exactamente a este total (las cantidades no cambian).', 'اختياري. اكتب المبلغ ثم أضف منتجاتك: تتعدل الأثمنة تلقائيًا لتصل بالضبط إلى هذا المجموع (الكميات لا تتغير).'],
    ok: ['✔ Total ajusté', '✔ Totale adattato', '✔ Total adjusted', '✔ Total ajustado', '✔ تم ضبط المجموع'],
    wait: ['En attente des produits…', 'In attesa dei prodotti…', 'Waiting for products…', 'Esperando productos…', 'في انتظار المنتجات…'],
    clr: ['Effacer', 'Cancella', 'Clear', 'Borrar', 'مسح'],
    ht: ['Devis hors taxes', 'Preventivo senza IVA', 'Quote excluding VAT', 'Presupuesto sin IVA', 'عرض سعر دون ضريبة'],
    hts: ['Aucune TVA — total en HT', 'Nessuna IVA — totale imponibile', 'No VAT — total excl. VAT', 'Sin IVA — total sin impuestos', 'بدون ضريبة — المجموع دون ضريبة'],
    open: ['Le client impose un montant', 'Il cliente impone un importo', 'The client sets an amount', 'El cliente impone un importe', 'الزبون يحدد مبلغًا'],
    tag: ['HORS TAXES', 'SENZA IVA', 'EXCL. VAT', 'SIN IVA', 'دون ضريبة']
  };
  var LGS = ['fr', 'it', 'en', 'es', 'ar'];
  function li() { var l = 'fr'; try { l = (window.DSLS_I18N && DSLS_I18N.get && DSLS_I18N.get()) || localStorage.getItem('dsls_ui_lang') || (typeof currentLang === 'string' && currentLang) || 'fr'; } catch (e) {} var i = LGS.indexOf(String(l).slice(0, 2)); return i < 0 ? 0 : i; }
  var TG = { nd: null, nf: null };          // { v: montant, m: 'HT' | 'TTC' }
  function lines(k) { try { return k === 'nd' ? newDevisLines : newFactLines; } catch (e) { return null; } }
  function cur() { try { return typeof getActiveCurrency === 'function' ? getActiveCurrency() : ''; } catch (e) { return ''; } }
  function fmt(v) { try { return v.toLocaleString(li() === 4 ? 'fr' : LGS[li()], { minimumFractionDigits: 2, maximumFractionDigits: 2 }); } catch (e) { return String(v); } }

  var CSS = '.mc-box{margin:0 0 14px;padding:10px 12px;border-radius:12px;border:1.5px dashed rgba(232,137,10,.6);background:rgba(232,137,10,.07)}'
    + '.mc-box .mc-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--gold,#F68A00)}'
    + '.mc-box .mc-r{display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap}.mc-box input{flex:1 1 160px;min-width:0;padding:9px 10px;font-size:18px;font-weight:800;color:var(--gold,#F68A00)}'
    + '.mc-seg{display:inline-flex;gap:4px}.mc-seg button{all:unset;cursor:pointer;padding:7px 11px;border-radius:10px;font:800 13px system-ui;border:1px solid rgba(232,137,10,.45);color:inherit}.mc-seg button.on{background:#F68A00;color:#fff;border-color:#B86200}'
    + '.mc-st{font-size:12px;font-weight:700;color:#1C9460}.mc-x{all:unset;cursor:pointer;font-size:12px;font-weight:700;opacity:.75;padding:4px 6px}.mc-box small{display:block;margin-top:6px;font-size:11.5px;opacity:.8;line-height:1.35}'
    /* téléphone : rien ne cache les boutons du bas des fenêtres */
    + 'html.mc-modal #dsBack{display:none!important}'
    + '@media(max-width:820px){html.mc-inframe #modal-overlay .modal-footer{padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))!important}'
    /* téléphone : devis / facture compacts, comme sur PC */
    + '#modal-overlay.mc-doc .modal-body{padding:10px!important}#modal-overlay.mc-doc .field-label{font-size:10.5px!important;margin-bottom:2px!important;letter-spacing:.04em}#modal-overlay.mc-doc .field-input{min-height:36px!important;height:auto;padding:6px 9px!important;font-size:14.5px!important}'
    + '#modal-overlay.mc-doc .form-grid{grid-template-columns:1fr 1fr!important;gap:6px 8px!important;margin-bottom:10px!important}#modal-overlay.mc-doc .form-grid>div:has(input[id$=Client]){grid-column:1/-1!important}'
    + '#modal-overlay.mc-doc .mc-box{padding:8px 10px;margin-bottom:10px}#modal-overlay.mc-doc .mc-box small{display:none}#modal-overlay.mc-doc .mc-box .mc-r{margin-top:6px}#modal-overlay.mc-doc .mc-box input{font-size:17px;padding:6px 9px}'
    + '#modal-overlay.mc-doc .lines-add-zone{padding:8px 10px!important;margin-bottom:10px!important}#modal-overlay.mc-doc .lines-add-zone .lines-label{font-size:10.5px!important;margin-bottom:6px!important}#modal-overlay.mc-doc .lines-add-zone .lines-label .btn{font-size:11.5px!important;padding:4px 8px!important;min-height:0!important}'
    + '#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]{grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:6px!important}#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]>*{grid-column:span 2!important;min-width:0}#modal-overlay.mc-doc .lines-add-zone input,#modal-overlay.mc-doc .lines-add-zone select{min-width:0!important;width:100%!important}'
    + '#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]>div:has(#nlRef),#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]>div:has(#nflRef),#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]>div:has(#nlDes),#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]>div:has(#nflDes){grid-column:span 3!important}'
    + '#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]>div:has(#nlPw),#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]>div:has(#nflPw){grid-column:1/-1!important}#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]>div:has(#nlQte),#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]>div:has(#nflQ),#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]>button{grid-column:span 1!important}#modal-overlay.mc-doc .lines-add-zone>div[style*=grid]>button{align-self:end;min-height:36px!important;height:36px;padding:0!important}'
    + '#modal-overlay.mc-doc .table-wrap{overflow-x:auto!important}#modal-overlay.mc-doc .table-wrap table{font-size:12px!important;min-width:600px}#modal-overlay.mc-doc .table-wrap th,#modal-overlay.mc-doc .table-wrap td{padding:5px 6px!important}'
    + '#modal-overlay.mc-doc .totals-row{gap:8px!important;margin-top:8px!important}#modal-overlay.mc-doc .totals-inner{padding:10px 12px!important}#modal-overlay.mc-doc .total-row{padding:3px 0!important;font-size:13.5px!important}#modal-overlay.mc-doc .total-row.grand{font-size:16px!important}#modal-overlay.mc-doc .fit-box{display:none!important}'
    + '#modal-overlay.mc-doc .modal-footer{display:grid!important;grid-template-columns:repeat(6,1fr);gap:6px!important;padding:8px 10px!important}#modal-overlay.mc-doc .modal-footer>*{grid-column:span 2!important;min-height:38px!important;height:38px;padding:0 6px!important;font-size:13px!important;margin:0!important;width:auto!important}'
    + '#modal-overlay.mc-doc .modal-footer>div{grid-column:1/-1!important;display:grid!important;grid-template-columns:repeat(4,1fr);gap:6px!important;height:auto}#modal-overlay.mc-doc .modal-footer>div>.btn{width:auto!important;min-height:38px!important;height:38px;padding:0 3px!important;font-size:11.5px!important;letter-spacing:-.2px;margin:0!important;white-space:nowrap;overflow:hidden}'
    + '#modal-overlay.mc-doc .modal-footer>.btn-ghost:first-child{order:2}#modal-overlay.mc-doc .modal-footer>div{order:1}#modal-overlay.mc-doc .modal-footer>.btn:not(.btn-ghost):not(#ndSaveBtn):not(#nfSaveBtn){order:3}#modal-overlay.mc-doc .modal-footer>#ndSaveBtn,#modal-overlay.mc-doc .modal-footer>#nfSaveBtn,#modal-overlay.mc-doc .modal-footer>.btn-gold{order:4}}';
  CSS += '.mc-ht{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 10px;padding:10px 12px;border-radius:12px;border:1.5px solid var(--border-subtle,#E3E7EC);cursor:pointer;user-select:none}'
    + '.mc-ht b{display:block;font-size:14.5px}.mc-ht small{display:block;font-size:12px;opacity:.7}.mc-tg{width:46px;height:26px;border-radius:13px;background:#C9CED6;position:relative;flex:none;transition:background .2s}'
    + '.mc-tg:after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.2)}.mc-ht.on .mc-tg{background:#F68A00}.mc-ht.on .mc-tg:after{left:23px}'
    + '.mc-open{all:unset;cursor:pointer;display:block;margin:0 0 10px;font:800 13.5px system-ui;color:var(--gold,#F68A00)}.mc-box.mc-fold{display:none!important}'
    + '.mc-seg button[disabled]{opacity:.35;pointer-events:none}.mc-tag{display:none;margin-left:8px;font:800 10.5px system-ui;letter-spacing:.06em;padding:3px 7px;border-radius:6px;background:rgba(246,138,0,.15);color:#C46A00;vertical-align:middle}html.mc-htmode .mc-tag{display:inline-block}'
    + '#ndHtWrap.mc-hid{display:none!important}';
  function css() { if (document.getElementById('mcCss')) return; var s = document.createElement('style'); s.id = 'mcCss'; s.textContent = CSS; document.head.appendChild(s); }

  function kindOf(ov) { if (ov.querySelector('#ndRemise, #ndTotals')) return 'nd'; if (ov.querySelector('#nfRem, #nfTotals')) return 'nf'; return null; }
  function box(ov) {
    var k = kindOf(ov); if (!k || ov.querySelector('.mc-box')) return;
    var zone = ov.querySelector('.lines-add-zone'); if (!zone) return;
    css(); var L = li(), m = TG[k] ? TG[k].m : 'TTC';
    var d = document.createElement('div'); d.className = 'mc-box'; d.setAttribute('data-k', k); if (L === 4) d.dir = 'rtl';
    d.innerHTML = '<div class="mc-h">' + TX.t[L] + '<span class="mc-st"></span></div><div class="mc-r"><span class="mc-seg"><button type="button" data-m="HT">HT</button><button type="button" data-m="TTC">TTC</button></span>'
      + '<input class="field-input" type="text" inputmode="decimal" placeholder="' + (m === 'HT' ? 'HT' : 'TTC') + ' (' + cur() + ')"><button type="button" class="mc-x">' + TX.clr[L] + '</button></div><small>' + TX.s[L] + '</small>';
    zone.parentNode.insertBefore(d, zone);
    var htSel = k === 'nd' ? ov.querySelector('#ndHt') : null, hsw = null;
    if (htSel) {
      var hw = ov.querySelector('#ndHtWrap'); if (hw) hw.classList.add('mc-hid');
      hsw = document.createElement('div'); hsw.className = 'mc-ht'; hsw.setAttribute('role', 'switch');
      hsw.innerHTML = '<span><b>' + TX.ht[L] + '</b><small>' + TX.hts[L] + '</small></span><span class="mc-tg"></span>';
      d.parentNode.insertBefore(hsw, d);
      var op = document.createElement('button'); op.type = 'button'; op.className = 'mc-open';
      d.parentNode.insertBefore(op, d);
      var fold = function (f) { d.classList.toggle('mc-fold', f); op.textContent = (f ? '＋ ' : '－ ') + TX.open[L]; };
      fold(!TG[k]); op.onclick = function () { fold(!d.classList.contains('mc-fold')); };
      var tt = ov.querySelector('.modal-title'); if (tt && !tt.querySelector('.mc-tag')) { var tg = document.createElement('span'); tg.className = 'mc-tag'; tg.textContent = TX.tag[L]; tt.appendChild(tg); }
    }
    var inp = d.querySelector('input'), seg = d.querySelectorAll('.mc-seg button');
    function isHt() { return !!(htSel && htSel.value === 'ht'); }
    function setM(x) { if (isHt()) x = 'HT'; m = x; seg.forEach(function (b) { b.classList.toggle('on', b.dataset.m === x); b.disabled = b.dataset.m === 'TTC' && isHt(); }); inp.placeholder = x + ' (' + cur() + ')'; }
    function syncHt() { var on = isHt(); if (hsw) hsw.classList.toggle('on', on); document.documentElement.classList.toggle('mc-htmode', on); setM(m); }
    if (hsw) hsw.onclick = function () { htSel.value = isHt() ? 'ttc' : 'ht'; try { ndCalcTotals(); } catch (e) {} syncHt(); if (read()) go(); };
    if (htSel) htSel.addEventListener('change', syncHt);
    setM(m); if (htSel) setTimeout(syncHt, 0); if (TG[k]) { inp.value = String(TG[k].v); setTimeout(function () { status(k, TX.ok[L] + ' : ' + fmt(TG[k] ? TG[k].v : 0) + ' ' + cur() + ' ' + (TG[k] ? TG[k].m : '')); }, 0); }
    function read() { var v = Number(String(inp.value).replace(/\s/g, '').replace(',', '.')); return v > 0 ? v : 0; }
    function go() { var v = read(); TG[k] = v ? { v: v, m: m } : null; apply(k); }
    seg.forEach(function (b) { b.onclick = function () { setM(b.dataset.m); if (read()) go(); }; });
    inp.addEventListener('change', go); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    inp.addEventListener('blur', function () { if (read() && (!TG[k] || TG[k].v !== read())) go(); });
    d.querySelector('.mc-x').onclick = function () { inp.value = ''; TG[k] = null; status(k, ''); };
  }
  function status(k, s) { var b = document.querySelector('.mc-box[data-k="' + k + '"] .mc-st'); if (b) b.textContent = s; }

  /* ---------- Appliquer le montant (même calcul que « Ajuster ») ---------- */
  var busy = false;
  function apply(k) {
    var T = TG[k]; if (!T || busy) return; var L = li(), ls = lines(k);
    if (!ls || !ls.length) { status(k, '⏳ ' + TX.wait[L]); return; }
    busy = true;
    try {
      if (ls.reduce(function (a, l) { return a + (Number(l.q) || 0) * (Number(l.p) || 0); }, 0) <= 0) ls.forEach(function (l) { if (!(Number(l.p) > 0)) l.p = 1; });
      if (typeof _fitMode !== 'undefined') _fitMode[k] = T.m;
      if (!document.getElementById(k + 'FitVal')) { try { k === 'nd' ? ndCalcTotals() : nfCalc(); } catch (e) {} }
      var fv = document.getElementById(k + 'FitVal'); if (fv) fv.value = String(T.v);
      var t0 = window.toast; window.toast = function () {};   // pas de message à chaque produit ajouté
      try { _fitTotal(k); } finally { window.toast = t0; }
      status(k, TX.ok[L] + ' : ' + fmt(T.v) + ' ' + cur() + ' ' + T.m);
    } catch (e) { status(k, ''); }
    busy = false;
  }
  function wrap(name, k) {
    var f = window[name]; if (typeof f !== 'function' || f.__mc) return;
    window[name] = function () { var n0 = (lines(k) || []).length, r = f.apply(this, arguments); if (TG[k] && (lines(k) || []).length !== n0) setTimeout(function () { apply(k); }, 0); return r; };
    window[name].__mc = 1;
  }

  /* ---------- Branchement ---------- */
  try { if (window.top !== window) document.documentElement.classList.add('mc-inframe'); } catch (e) { document.documentElement.classList.add('mc-inframe'); }
  var tmr = 0;
  function tick() {
    /* correctif : « Ajuster » de la facture appelait nfRenderLines, qui n'existe pas (la liste des lignes ne se mettait pas à jour) */
    if (typeof window.nfRenderLines !== 'function' && typeof window.nfRefreshLines === 'function') window.nfRenderLines = function () { return window.nfRefreshLines.apply(this, arguments); };
    wrap('ndAddLine', 'nd'); wrap('importStudyToDevis', 'nd'); wrap('nfAdd', 'nf');
    var ov = document.getElementById('modal-overlay'), open = !!(ov && ov.classList.contains('show') && ov.style.display !== 'none');
    css(); document.documentElement.classList.toggle('mc-modal', open);
    if (open) { box(ov); ov.classList.toggle('mc-doc', !!ov.querySelector('.mc-box')); } else { TG.nd = TG.nf = null; if (ov) ov.classList.remove('mc-doc'); document.documentElement.classList.remove('mc-htmode'); }
  }
  new MutationObserver(function () { if (tmr) return; tmr = setTimeout(function () { tmr = 0; try { tick(); } catch (e) {} }, 50); }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
  tick();
})();
