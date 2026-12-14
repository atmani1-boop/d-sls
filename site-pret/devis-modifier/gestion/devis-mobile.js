/* ═══════════════════════════════════════════════════════════════════════════
   Gestion D-SLS — DEVIS / FACTURE SUR IPHONE EN 5 ÉTAPES (2026-12-02 : parcours « exemple 1 » retenu)
   ① Client ② Articles ③ Totaux ④ Enregistrer (aperçu sur le vrai en-tête) ⑤ Envoyer (fenêtre d'envoi après l'enregistrement)
   + Retour, article hors catalogue (+ description), ✎ Modifier une ligne, 📋 Coller les coordonnées d'un nouveau client, champs manquants en rouge, « Suivant » bloqué si l'article n'est pas ajouté, confirmation avant de retirer une ligne, unités en plus.
   Version précédente : 3 étapes (2026-11-03, modèle 1 choisi)
   ① Client (réf, date, client, devise, état + montant demandé par le client)
   ② Produits (ajout : réf, désignation, unité, qté, prix U. HT — chaque produit en carte modifiable)
   ③ Envoyer (totaux, APERÇU du vrai PDF avant d'enregistrer, PDF cachet · PDF · Excel cachet · Excel · WhatsApp)
   Barre du bas : total TTC + « Suivant » puis « Enregistrer ». Seulement sur téléphone (≤ 820 px) ; le PC ne change pas.
   S'appuie sur la fenêtre existante (openNewDevis / openNewFacture) et sur montant-client.js (classe mc-doc).
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var MQ = window.matchMedia ? matchMedia('(max-width:820px)') : { matches: false };
  var LGS = ['fr', 'it', 'en', 'es', 'ar'];
  function li() { var l = 'fr'; try { l = (window.DSLS_I18N && DSLS_I18N.get && DSLS_I18N.get()) || localStorage.getItem('dsls_ui_lang') || (typeof currentLang === 'string' && currentLang) || 'fr'; } catch (e) {} var i = LGS.indexOf(String(l).slice(0, 2)); return i < 0 ? 0 : i; }
  var TX = {
    st: [['Client', 'Articles', 'Totaux', 'Enregistrer', 'Envoyer'], ['Cliente', 'Articoli', 'Totali', 'Salva', 'Invia'], ['Client', 'Items', 'Totals', 'Save', 'Send'], ['Cliente', 'Artículos', 'Totales', 'Guardar', 'Enviar'], ['الزبون', 'المواد', 'المجاميع', 'حفظ', 'إرسال']],
    next: ['Suivant ›', 'Avanti ›', 'Next ›', 'Siguiente ›', 'التالي ›'], back: ['‹ Retour', '‹ Indietro', '‹ Back', '‹ Atrás', '‹ رجوع'],
    snd: ['📤 Enregistrer et envoyer', '📤 Salva e invia', '📤 Save and send', '📤 Guardar y enviar', '📤 حفظ وإرسال'], save: ['💾 Enregistrer', '💾 Salva', '💾 Save', '💾 Guardar', '💾 حفظ'],
    tot: ['Total TTC', 'Totale IVA incl.', 'Total incl. VAT', 'Total IVA incl.', 'المجموع شامل الضريبة'],
    pv: ['Aperçu du document', 'Anteprima del documento', 'Document preview', 'Vista previa', 'معاينة الوثيقة'], big: ['🔍 Agrandir', '🔍 Ingrandisci', '🔍 Enlarge', '🔍 Ampliar', '🔍 تكبير'],
    wait: ['⏳ Préparation de l\'aperçu…', '⏳ Preparazione anteprima…', '⏳ Preparing preview…', '⏳ Preparando vista previa…', '⏳ تحضير المعاينة…'],
    none: ['Ajoutez au moins un produit à l\'étape ② pour voir le document.', 'Aggiungi almeno un prodotto al passo ②.', 'Add at least one product in step ②.', 'Añada al menos un producto en el paso ②.', 'أضف منتجًا واحدًا على الأقل في المرحلة ②.'],
    wa: ['💬 Envoyer par WhatsApp', '💬 Invia con WhatsApp', '💬 Send via WhatsApp', '💬 Enviar por WhatsApp', '💬 أرسل عبر واتساب'],
    t6: [['PDF<br>cachet','PDF','Excel<br>cachet','Excel','Aperçu','WhatsApp'],['PDF<br>timbro','PDF','Excel<br>timbro','Excel','Anteprima','WhatsApp'],['PDF<br>stamp','PDF','Excel<br>stamp','Excel','Preview','WhatsApp'],['PDF<br>sello','PDF','Excel<br>sello','Excel','Vista','WhatsApp'],['PDF<br>بالختم','PDF','Excel<br>بالختم','Excel','معاينة','واتساب']],
    edit: ['✏️ Modifier', '✏️ Modifica', '✏️ Edit', '✏️ Editar', '✏️ تعديل'], close: ['✕', '✕', '✕', '✕', '✕'],
    col: { u: ['Unité', 'Unità', 'Unit', 'Unidad', 'الوحدة'], q: ['Qté', 'Q.tà', 'Qty', 'Cant.', 'الكمية'], p: ['P.U. HT', 'Prezzo unit.', 'Unit price', 'P. unit.', 'الثمن'], t: ['Total HT', 'Imponibile', 'Subtotal', 'Base', 'المجموع'], d: ['Désignation', 'Descrizione', 'Description', 'Descripción', 'التسمية'] }
  };
  function T(k) { return TX[k][li()]; }
  function C(k) { return TX.col[k][li()]; }

  function css() {
    if (document.getElementById('wzCss')) return;
    var W = '#modal-overlay.wz ', L = li(), q = function (s) { return String(s).replace(/'/g, "\\'"); };
    var s = '@media(max-width:820px){'
      + W + '.wz-steps{position:sticky;top:-10px;z-index:3;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:-10px -10px 10px;padding:8px 10px;background:var(--bg-card,var(--surface-1,#2A3038));border-bottom:1px solid var(--border-subtle,rgba(255,255,255,.08))}'
      + W + '.wz-steps button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;padding:8px 4px;border-radius:12px;font:800 12.5px system-ui;color:#1E252C;background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 2px 0 #AEB5BF}'
      + W + '.wz-steps button.on{border:2px solid #F68A00;box-shadow:0 2px 0 #B86200}'
      /* affichage par étape */
      + W + '[data-wzs]{display:none!important}'
      + '#modal-overlay.wz[data-wz="0"] [data-wzs~="0"],#modal-overlay.wz[data-wz="1"] [data-wzs~="1"],#modal-overlay.wz[data-wz="2"] [data-wzs~="2"]{display:revert!important}'
      + '#modal-overlay.wz[data-wz="0"] .form-grid[data-wzs]{display:grid!important}#modal-overlay.wz .totals-row[data-wzs]{}#modal-overlay.wz[data-wz="2"] .totals-row[data-wzs~="2"]{display:flex!important}#modal-overlay.wz[data-wz="1"] .lines-add-zone[data-wzs~="1"],#modal-overlay.wz[data-wz="2"] .wz-pv[data-wzs~="2"],#modal-overlay.wz[data-wz="1"] .mc-box[data-wzs~="1"],#modal-overlay.wz[data-wz="0"] .mc-box[data-wzs~="0"]{display:block!important}#modal-overlay.wz[data-wz="0"] .mc-ht[data-wzs~="0"]{display:flex!important}#modal-overlay.wz[data-wz="0"] .mc-open[data-wzs~="0"]{display:block!important}#modal-overlay.wz .mc-box.mc-fold{display:none!important}'
      + '#modal-overlay.wz.mc-doc .modal-footer>*{display:none!important}' + '#modal-overlay.wz.mc-doc .modal-footer>.wz-bar{display:flex!important;grid-column:1/-1!important;height:auto!important;order:9}'
      + '#modal-overlay.wz.mc-doc[data-wz="3"] .modal-footer>.wz-r6{display:grid!important;grid-column:1/-1!important;order:8;height:auto!important}'+ W + '.wz-r6{grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:4px!important;padding:2px 0 4px!important;width:100%!important}' + W + '.wz-r6>button{min-width:0!important;width:auto!important;margin:0!important;grid-column:auto!important}'+ W + '.wz-r6 button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;font:800 10.5px/1.15 system-ui;color:inherit;text-align:center;-webkit-tap-highlight-color:transparent}'+ W + '.wz-r6 .bx{width:48px;height:48px;max-width:100%;border-radius:14px;display:grid;place-items:center;background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 4px 0 #AEB5BF,inset 0 1px 0 rgba(255,255,255,.7)}'+ W + '.wz-r6 button:active .bx{transform:translateY(2px);box-shadow:0 2px 0 #AEB5BF}' + W + '.wz-r6 svg{display:block;filter:drop-shadow(0 2px 1.5px rgba(0,0,0,.35))}'+ 'body:not(.light-mode) ' + W + '.wz-r6 .bx{background:linear-gradient(180deg,#646B74,#575E67);border-color:#7A828C;box-shadow:0 4px 0 #353A40}'
      + W + '.wz-bar{align-items:center;gap:10px;padding:2px 0 0;min-height:0!important}' + W + '.wz-bar .wt{flex:1;min-width:0;line-height:1.1}' + W + '.wz-bar .wt small{display:block;font-size:11px;opacity:.75}' + W + '.wz-bar .wt b{font-size:19px;color:#F68A00;white-space:nowrap}'
      + W + '.wz-bar button{all:unset;box-sizing:border-box;cursor:pointer;padding:10px 16px;border-radius:12px;font:800 15px system-ui;color:#fff;background:linear-gradient(180deg,#FFA23A,#F68A00);border:1px solid #B86200;box-shadow:0 3px 0 #B86200}'
      + W + '.wz-bar button.sv{background:linear-gradient(180deg,#2FB277,#1C9460);border-color:#12663F;box-shadow:0 3px 0 #12663F}'
       + W + '.modal-content{display:flex!important;flex-direction:column!important;height:calc(100% - 60px)!important;max-height:none!important}' + W + '.modal-body{flex:1 1 auto!important;min-height:0!important;max-height:none!important;overflow:auto!important}' + W + '.modal-header,' + W + '.modal-footer{flex:none!important}' + W + '.wz-wa{width:100%;margin-top:10px;min-height:44px;font-size:15px!important;display:flex!important;align-items:center;border-radius:12px;background:linear-gradient(180deg,#3BD16F,#1FA855)!important;color:#fff!important;border-color:#13843F!important;justify-content:center;font-weight:800}'
      /* produits en cartes avec tous les champs du PC */
      + W + '.table-wrap{overflow:visible!important;border:0!important;background:none!important}' + W + '.table-wrap table{min-width:0!important;width:100%!important;border:0!important}' + W + '.table-wrap thead{display:none}'
      + W + '.table-wrap tbody{display:flex;flex-direction:column;gap:8px}'
      + W + '.table-wrap tbody tr{display:grid;grid-template-columns:28px 1fr 1fr 1fr 40px;grid-auto-flow:row dense;gap:6px 8px;padding:9px 10px;border-radius:12px;border:1px solid var(--border-subtle,rgba(127,127,127,.3));background:var(--surface-2,rgba(127,127,127,.08));box-shadow:0 2px 0 rgba(0,0,0,.18)}'
      + W + '.table-wrap tbody td{display:flex;flex-direction:column;gap:2px;padding:0!important;border:0!important;min-width:0;text-align:left!important}'
      + W + '.table-wrap tbody td input,' + W + '.table-wrap tbody td select{width:100%!important;min-width:0!important;font-size:14.5px!important;padding:7px 8px!important;text-align:left!important}'
      + W + '.table-wrap tbody td:nth-child(1){grid-column:1;justify-content:center;align-items:center;width:24px;height:24px;border-radius:50%;background:#F68A00;color:#fff;font-weight:800;font-size:12px}'
      + W + '.table-wrap tbody td:nth-child(2){grid-column:2/5;justify-content:center;font-weight:800;color:#F68A00}'
      + W + '.table-wrap tbody td:nth-child(8){grid-column:5;grid-row:1;align-items:flex-end;justify-content:center}'
      + W + '.table-wrap tbody td:nth-child(3){grid-column:1/-1}' + W + '.table-wrap tbody td:nth-child(4){grid-column:1/3}' + W + '.table-wrap tbody td:nth-child(5){grid-column:1/-1}' + W + '.table-wrap tbody td:nth-child(6){grid-column:3/6}'
      + W + '.table-wrap tbody td:nth-child(7){grid-column:1/-1;flex-direction:row;justify-content:space-between;align-items:center;border-top:1px dashed rgba(127,127,127,.35)!important;padding-top:6px!important;font-size:15px}'
      + W + '.table-wrap tbody td:nth-child(3)::before{content:\'' + q(C('d')) + '\'}' + W + '.table-wrap tbody td:nth-child(4)::before{content:\'' + q(C('u')) + '\'}' + W + '.table-wrap tbody td:nth-child(5)::before{content:\'' + q(C('q')) + '\'}' + W + '.table-wrap tbody td:nth-child(6)::before{content:\'' + q(C('p')) + '\'}' + W + '.table-wrap tbody td:nth-child(7)::before{content:\'' + q(C('t')) + '\';font-size:10.5px;opacity:.75}'
      + W + '.table-wrap tbody td::before{font:800 10px system-ui;letter-spacing:.05em;text-transform:uppercase;opacity:.75}'
      /* aperçu */
      + W + '.wz-qs{display:flex!important;align-items:center;gap:6px;width:100%}' + W + '.wz-qs input{flex:1 1 auto;min-width:0!important;width:auto!important;text-align:center!important}'+ W + '.wz-qb{all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font:900 22px/1 system-ui;color:#1E252C;background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF;-webkit-tap-highlight-color:transparent;touch-action:manipulation}'+ W + '.wz-qb:active{transform:translateY(2px);box-shadow:0 1px 0 #AEB5BF}'+ W + '.wz-pv{margin-top:8px}' + W + '.wz-pv .pvh{font:800 10.5px system-ui;letter-spacing:.06em;text-transform:uppercase;opacity:.75;margin-bottom:6px}'
      + W + '.wz-pv .pvb{position:relative;background:#fff;border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,.3);overflow:hidden;min-height:120px;cursor:zoom-in}' + W + '.wz-pv canvas{display:block;width:100%;height:auto}'
      + W + '.wz-pv .pvm{padding:24px 14px;text-align:center;color:#5F6873;font-size:13px}' + W + '.wz-pv .zoom{position:absolute;right:8px;bottom:8px;background:rgba(30,37,44,.82);color:#fff;font:800 12px system-ui;border-radius:99px;padding:5px 10px}'
      + W + '.totals-row{flex-direction:column!important;gap:10px!important}' + W + '.arrete-panel{display:flex!important;flex:none!important;width:100%!important;min-width:0!important;box-sizing:border-box}' + W + '.arrete-panel input,' + W + '.arrete-panel textarea{max-width:100%;box-sizing:border-box;font-size:16px!important}' + W + '.arrete-panel textarea,' + W + '.arrete-panel input[id$="_cond"]{width:100%!important}'
      + '}'
      + '.wz-full{position:fixed;inset:0;z-index:100050;background:rgba(20,24,30,.6);display:flex;flex-direction:column;padding-top:max(24px,env(safe-area-inset-top))}'
      + '.wz-full .fh{flex:none;position:relative;display:flex;align-items:center;gap:8px;padding:14px 12px 10px;background:#EEF1F4;border-radius:18px 18px 0 0;color:#1E252C;font:800 15px system-ui}.wz-full .fh i{position:absolute;left:50%;top:5px;transform:translateX(-50%);width:44px;height:5px;border-radius:9px;background:#AEB5BF}'
      + '.wz-full .fb{flex:1;min-height:0;overflow:auto;background:#C9CED6;padding:10px;display:flex;flex-direction:column;gap:10px}.wz-full canvas{width:100%;height:auto;background:#fff;border-radius:6px;box-shadow:0 2px 10px rgba(0,0,0,.25)}'
      + '.wz-full .ff{flex:none;display:flex;gap:8px;padding:8px 12px max(14px,env(safe-area-inset-bottom));background:#EEF1F4}.wz-full button{all:unset;box-sizing:border-box;cursor:pointer;flex:1;text-align:center;padding:11px;border-radius:12px;font:800 15px system-ui;color:#1E252C;background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF}.wz-full button.sv{color:#fff;background:linear-gradient(180deg,#2FB277,#1C9460);border-color:#12663F;box-shadow:0 3px 0 #12663F}.wz-full .fh button{flex:none;padding:6px 11px;font-size:13px}';
    /* 2026-12-02 : 5 étapes, Retour, champs manquants, confirmation */
    var X = 'html:root:root:not(#q1):not(#q2):not(#q3):not(#q4) body ', O = X + '#modal-overlay.wz';
    s += '@media(max-width:820px){'
      + '#modal-overlay.wz[data-wz="3"] [data-wzs~="3"]{display:revert!important}#modal-overlay.wz[data-wz="3"] .wz-pv[data-wzs~="3"]{display:block!important}'
      + '#modal-overlay.wz[data-wz="2"] .mc-ht[data-wzs~="2"]{display:flex!important}#modal-overlay.wz[data-wz="2"] .mc-open[data-wzs~="2"]{display:block!important}#modal-overlay.wz[data-wz="2"] .mc-box[data-wzs~="2"]{display:block!important}'
      + W + '.wz-steps{gap:4px!important}' + W + '.wz-steps button{font-size:11.5px!important;padding:8px 2px!important;counter-increment:wzc}' + W + '.wz-steps{counter-reset:wzc}' + W + '.wz-steps button::before{content:counter(wzc);display:block;margin:0 auto 2px;width:20px;height:20px;border-radius:50%;background:#E9ECEF;color:#5E6773;font:800 11.5px/20px system-ui}' + W + '.wz-steps button.on::before{background:#F68A00;color:#fff}'
      + W + '.wz-bar .bk{background:#fff!important;color:#1E252C!important;border:1px solid #9AA3AD!important;box-shadow:none!important;padding:10px 12px!important}' + W + '.wz-bar .bk[hidden]{display:none!important}' + W + '.wz-bar button{white-space:nowrap}' + W + '.wz-bar .wt b{white-space:nowrap;font-size:clamp(14px,4.2vw,19px)!important}'
      + O + ' .lines-add-zone>div[style*="grid-template-columns"]{display:grid!important;grid-template-columns:1fr 1fr 1fr!important;gap:8px!important}'
      + O + ' .lines-add-zone>div[style*="grid-template-columns"]>div{grid-column:auto!important;min-width:0!important}'
      + O + ' .lines-add-zone>div[style*="grid-template-columns"]>div:nth-child(1),' + O + ' .lines-add-zone>div[style*="grid-template-columns"]>div:nth-child(2),' + O + ' .lines-add-zone>div[style*="grid-template-columns"]>div:nth-child(3),' + O + ' .lines-add-zone>div[style*="grid-template-columns"]>.btn{grid-column:1/-1!important}'
      + O + ' .lines-add-zone>div[style*="grid-template-columns"] select,' + O + ' .lines-add-zone>div[style*="grid-template-columns"] input{width:100%!important;min-width:0!important}'
      + O + ' .lines-add-zone label.field-label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      + O + ' .lines-add-zone>div[style*="grid-template-columns"]>div.wz-dsc.wz-dsc{grid-column:1/-1!important}'
      + 'body:has(#modal-overlay.wz.show) #aiCopilotBtn,body:has(#modal-overlay.wz.show) .ai-fab{display:none!important}'
      + '}'
      ;
    var el = document.createElement('style'); el.id = 'wzCss'; el.textContent = s; document.head.appendChild(el);
  }

  function kindOf(ov) { if (ov.querySelector('#ndRemise, #ndTotals')) return 'nd'; if (ov.querySelector('#nfRem, #nfTotals')) return 'nf'; return null; }
  function dtype(k) { return k === 'nd' ? 'devis' : 'facture'; }
  function lines(k) { try { return k === 'nd' ? newDevisLines : newFactLines; } catch (e) { return []; } }
  function data(k) { try { return _getFormDocData(dtype(k)); } catch (e) { return null; } }
  function money(v, c) { try { return (Number(v) || 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ' + (c || ''); } catch (e) { return String(v); } }

  function setup(ov) {
    if (!MQ.matches || !ov.classList.contains('mc-doc') || ov.querySelector('.wz-steps')) return;
    var k = kindOf(ov), body = ov.querySelector('.modal-body'), foot = ov.querySelector('.modal-footer'); if (!k || !body || !foot) return;
    css(); ov.classList.add('wz'); ov.setAttribute('data-wz', '0'); ov.setAttribute('data-wzk', k);
    var tag = function (sel, v) { var e = body.querySelector(sel); if (e) e.setAttribute('data-wzs', v); };
    tag('.form-grid', '0'); tag('.mc-ht', '2'); tag('.mc-open', '2'); tag('.mc-box', '2'); tag('.lines-add-zone', '1'); tag('.table-wrap', '1'); tag('.totals-row', '2'); tag('.remise-row', '2');
    units(ov);
    var bar = document.createElement('div'); bar.className = 'wz-steps';
    bar.innerHTML = TX.st[li()].map(function (t, i) { return '<button type="button" data-wzg="' + i + '"' + (i ? '' : ' class="on"') + '>' + t + '</button>'; }).join('');
    body.insertBefore(bar, body.firstChild);
    var pv = document.createElement('div'); pv.className = 'wz-pv'; pv.setAttribute('data-wzs', '3');
    pv.innerHTML = '<div class="pvh">' + T('pv') + '</div><div class="pvb"><div class="pvm">' + T('wait') + '</div></div>';
    body.appendChild(pv);
    var fb = document.createElement('div'); fb.className = 'wz-bar'; fb.innerHTML = '<div class="wt"><small>' + T('tot') + '</small><b>—</b></div><button type="button" class="bk" data-wzb hidden>' + T('back') + '</button><button type="button" data-wzn>' + T('next') + '</button>'; foot.appendChild(fb);
    var r6 = document.createElement('div'); r6.className = 'wz-r6'; r6.innerHTML = ICO.map(function (f, i) { return '<button type="button" data-t6="' + i + '"><span class="bx">' + f() + '</span><span>' + TX.t6[li()][i] + '</span></button>'; }).join(''); foot.insertBefore(r6, fb);
    r6.addEventListener('click', function (e) { var b = e.target.closest('[data-t6]'); if (b) act(ov, +b.dataset.t6); });
    bar.addEventListener('click', function (e) { var b = e.target.closest('[data-wzg]'); if (b) go(ov, +b.dataset.wzg); });
    fb.querySelector('[data-wzn]').onclick = function () { var n = +ov.getAttribute('data-wz'); if (n < 3) go(ov, n + 1); else save(ov, true); };
    fb.querySelector('[data-wzb]').onclick = function () { var n = +ov.getAttribute('data-wz'); if (n > 0) go(ov, n - 1); };
    pv.querySelector('.pvb').onclick = function () { full(ov); };
    total(ov);
  }
  var uid = 0;
  function docI(c1, c2, t, st) { var id = 'wzg' + (uid++); return '<svg width="28" height="28" viewBox="0 0 32 32"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs><path d="M7 2h13l7 7v19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="url(#' + id + ')"/><path d="M20 2v5a2 2 0 0 0 2 2h5z" fill="#fff" opacity=".55"/><rect x="7" y="17" width="18" height="8" rx="2" fill="#fff" opacity=".95"/><text x="' + (st ? 12.6 : 16) + '" y="23.4" text-anchor="middle" font-family="Arial" font-weight="900" font-size="' + (st ? 5.6 : 6.6) + '" fill="' + c2 + '">' + t + '</text>' + (st ? '<circle cx="25" cy="25.5" r="5.6" fill="#1F5FA8" stroke="#fff" stroke-width="1.6"/><path d="M23.3 25.6l1.2 1.2 2.3-2.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>' : '') + '</svg>'; }
  function eyeI() { var id = 'wzg' + (uid++); return '<svg width="28" height="28" viewBox="0 0 32 32"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB14A"/><stop offset="1" stop-color="#E07A00"/></linearGradient></defs><path d="M2 16C6 8.5 11 5.5 16 5.5S26 8.5 30 16c-4 7.5-9 10.5-14 10.5S6 23.5 2 16z" fill="url(#' + id + ')"/><circle cx="16" cy="16" r="6.5" fill="#fff"/><circle cx="16" cy="16" r="3.6" fill="#1E252C"/><circle cx="17.4" cy="14.6" r="1.2" fill="#fff"/></svg>'; }
  function waI() { var id = 'wzg' + (uid++); return '<svg width="28" height="28" viewBox="0 0 32 32"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5BE08A"/><stop offset="1" stop-color="#1FA855"/></linearGradient></defs><path d="M16 2.5A13.5 13.5 0 0 0 4.3 22.6L2.6 29.4l7-1.7A13.5 13.5 0 1 0 16 2.5z" fill="url(#' + id + ')"/><path d="M11.4 9.6c.4-.4 1-.4 1.3 0l1.6 2.2c.3.4.2.9-.1 1.2l-.9.9c.8 1.8 2.3 3.3 4.1 4.1l.9-.9c.3-.3.8-.4 1.2-.1l2.2 1.6c.4.3.4.9 0 1.3l-1.1 1.1c-.8.8-2 1-3 .6-3.4-1.4-6-4-7.4-7.4-.4-1-.2-2.2.6-3z" fill="#fff"/></svg>'; }
  var ICO = [function () { return docI('#F26A6A', '#C62828', 'PDF', 1); }, function () { return docI('#F26A6A', '#C62828', 'PDF', 0); }, function () { return docI('#3FC07C', '#1C7F4B', 'XLS', 1); }, function () { return docI('#3FC07C', '#1C7F4B', 'XLS', 0); }, eyeI, waI];
  /* tuiles 0..3 = les boutons d'origine PDF cachet / PDF / Excel cachet / Excel (même code que sur PC) */
  async function act(ov, i) {
    var k = ov.getAttribute('data-wzk');
    if (i < 4) { var src = ov.querySelectorAll('.modal-footer>div:not(.wz-bar):not(.wz-r6) button'); if (src[i]) src[i].click(); return; }
    if (!lines(k).length) { go(ov, 1); return; }
    if (i === 4) { if (!lastBlob) await preview(ov); full(ov); } else share(ov);
  }
  function go(ov, n) {
    var cur = +ov.getAttribute('data-wz');
    if (n === 4) { save(ov, true); return; }
    if (cur <= 1 && n >= 2 && !guard(ov)) { if (cur !== 1) go(ov, 1); return; }
    clearErr(ov);
    ov.setAttribute('data-wz', String(n));
    var bk = ov.querySelector('[data-wzb]'); if (bk) bk.hidden = n === 0;
    ov.querySelectorAll('.wz-steps [data-wzg]').forEach(function (b) { b.classList.toggle('on', +b.dataset.wzg === n); if (+b.dataset.wzg !== n) b.classList.remove('bt-on'); b.removeAttribute('style'); });
    setTimeout(function () { ov.querySelectorAll('.wz-steps [data-wzg]:not(.on)').forEach(function (b) { b.classList.remove('bt-on'); b.removeAttribute('style'); }); }, 120);
    var nb = ov.querySelector('[data-wzn]'); if (nb) { nb.textContent = n < 3 ? T('next') : T('save'); nb.classList.toggle('sv', n === 3); }
    var body = ov.querySelector('.modal-body'); if (body) body.scrollTop = 0;
    if (n === 3) preview(ov);
  }
  function save(ov, send) {
    var k = ov.getAttribute('data-wzk'); if (!guard(ov)) { go(ov, 1); return; }
    var arr = null; try { arr = k === 'nd' ? DB.devis : DB.factures; } catch (e) {}
    var n0 = arr ? arr.length : 0, ed = (document.getElementById(k === 'nd' ? 'ndEditId' : 'nfEditId') || {}).value || '';
    var b = document.getElementById(k === 'nd' ? 'ndSaveBtn' : 'nfSaveBtn'); if (b) b.click();
    if (!send || !arr) return;
    var tries = 0; (function wait() {
      var ovx = document.getElementById('modal-overlay'), closed = !ovx || !ovx.classList.contains('show') || ovx.style.display === 'none' || !ovx.querySelector('.wz-steps');
      if (!closed) { if (++tries < 20) setTimeout(wait, 150); return; }
      var d = ed ? arr.filter(function (x) { return x.id === ed; })[0] : (arr.length > n0 ? arr[arr.length - 1] : null); if (!d) return;
      setTimeout(function () { try { openSendDialog(k === 'nd' ? 'devis' : 'facture', d.id, d.ref || d.numero || '', d.client || ''); } catch (e) {} }, 250);
    })();
  }
  /* ---------- Articles : champs manquants, « Suivant » bloqué, confirmation avant de retirer ---------- */
  function ids(k) { return k === 'nd' ? { r: 'nlRef', d: 'nlDes', u: 'nlUnite', q: 'nlQte', p: 'nlPrix' } : { r: 'nflRef', d: 'nflDes', u: 'nflU', q: 'nflQ', p: 'nflP' }; }
  function val(id) { var e = document.getElementById(id); return e ? String(e.value || '').trim() : ''; }
  var ERR = [['Il manque', 'Manca', 'Missing', 'Falta', 'ينقص'], ['la référence ou la désignation', 'il riferimento o la descrizione', 'the reference or description', 'la referencia o la descripción', 'المرجع أو الوصف'], ['la quantité', 'la quantità', 'the quantity', 'la cantidad', 'الكمية'], ['le prix', 'il prezzo', 'the price', 'el precio', 'الثمن'],
    ['Cet article n\'est pas encore ajouté : touchez « + Ajouter la ligne » avant « Suivant ».', 'Articolo non ancora aggiunto: tocca « + » prima di « Avanti ».', 'This item is not added yet: tap « + » before « Next ».', 'Artículo aún no añadido: toque « + » antes de « Siguiente ».', 'لم تتم إضافة المادة بعد: اضغط « + » قبل « التالي ».'],
    ['Ajoutez au moins un article avant « Suivant ».', 'Aggiungi almeno un articolo prima di « Avanti ».', 'Add at least one item before « Next ».', 'Añada al menos un artículo antes de « Siguiente ».', 'أضف مادة واحدة على الأقل قبل « التالي ».']];
  function E(i) { return ERR[i][li()]; }
  function clearErr(ov) { (ov || document).querySelectorAll('.wz-err').forEach(function (x) { x.remove(); }); (ov || document).querySelectorAll('.wz-bad').forEach(function (x) { x.classList.remove('wz-bad'); }); }
  function showErr(ov, msg, bad) {
    baseCss(); clearErr(ov); var z = ov.querySelector('.lines-add-zone'); if (!z) return;
    var box = document.createElement('div'); box.className = 'wz-err'; box.textContent = '⚠️ ' + msg; z.appendChild(box);
    var first = null; (bad || []).forEach(function (id) { var e = document.getElementById(id); if (e) { e.classList.add('wz-bad'); if (!first) first = e; } });
    try { (first || box).scrollIntoView({ block: 'center', behavior: 'smooth' }); if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 250); } catch (e) {}
  }
  function pending(k) { var I = ids(k); return !!(val(I.r) || val(I.d) || val(I.q) || val(I.p)); }
  function guard(ov) {
    var k = ov.getAttribute('data-wzk');
    if (pending(k)) { if (+ov.getAttribute('data-wz') !== 1) { go(ov, 1); setTimeout(function () { showErr(ov, E(4)); }, 60); } else showErr(ov, E(4)); return false; }
    if (!lines(k).length) { if (+ov.getAttribute('data-wz') !== 1) { go(ov, 1); setTimeout(function () { showErr(ov, E(5)); }, 60); } else showErr(ov, E(5)); return false; }
    return true;
  }
  /* « + » : vérifie avant d'ajouter (case rouge + message qui reste) */
  function wrapAdd(name, k) {
    var f = window[name]; if (typeof f !== 'function' || f.__wz) return;
    var g = function () {
      var ov = document.getElementById('modal-overlay'), I = ids(k), miss = [], bad = [];
      if (!val(I.r) && !val(I.d)) { miss.push(E(1)); bad.push(I.r); }
      if (!(Number(val(I.q)) > 0)) { miss.push(E(2)); bad.push(I.q); }
      var prodPrice = 0; if (!(ov && ov.classList.contains('wz-free'))) { try { var pr = _pwFind(val(I.r)); prodPrice = pr && pr.prix || 0; } catch (e) {} }
      if (!(Number(val(I.p)) > 0) && !prodPrice) { miss.push(E(3)); bad.push(I.p); }
      if (miss.length && ov) { showErr(ov, E(0) + ' : ' + miss.join(', ').replace(/, ([^,]*)$/, ' / $1') + '.', bad); return; }
      if (ov) clearErr(ov);
      return addLine(f, this, arguments, ov, k);
    };
    g.__wz = 1; window[name] = g;
  }
  document.addEventListener('input', function (e) { var t = e.target; if (t && t.classList && t.classList.contains('wz-bad')) { t.classList.remove('wz-bad'); var ov = document.getElementById('modal-overlay'); if (ov && !ov.querySelector('.wz-bad')) { var b = ov.querySelector('.wz-err'); if (b) b.remove(); } } }, true);
  /* Retirer : confirmation */
  var DEL = [['Retirer cette ligne ?', 'Rimuovere questa riga?', 'Remove this line?', '¿Quitar esta línea?', 'حذف هذا السطر؟'], ['Annuler', 'Annulla', 'Cancel', 'Cancelar', 'إلغاء'], ['🗑 Oui, retirer', '🗑 Sì, rimuovi', '🗑 Yes, remove', '🗑 Sí, quitar', '🗑 نعم، احذف'], ['Les autres lignes ne changent pas.', 'Le altre righe non cambiano.', 'Other lines stay as they are.', 'Las demás líneas no cambian.', 'باقي الأسطر لا تتغير.']];
  function baseCss() { if (document.getElementById('wzCss2')) return; var st = document.createElement('style'); st.id = 'wzCss2'; st.textContent = '' + '.wz-bad{border-color:#D92D20!important;background:#FFF5F4!important;box-shadow:0 0 0 3px rgba(217,45,32,.15)!important}'
      + '.wz-err{margin-top:10px;background:#FEF3F2;border:1.5px solid #FDA29B;color:#B42318;border-radius:11px;padding:10px 12px;font:800 14.5px/1.35 system-ui}'
      + '.wz-del{position:fixed;inset:0;z-index:2147483600;background:rgba(20,26,32,.45);display:flex;align-items:flex-end;justify-content:center}'
      + '.wz-del .in{width:100%;max-width:480px;background:#fff;color:#1E252C;border-radius:18px 18px 0 0;padding:16px 14px calc(16px + env(safe-area-inset-bottom,0px));font:15px system-ui}'
      + '.wz-del .h{display:block;font-size:18px;margin-bottom:10px}.wz-del .cd{border:1.5px solid #F2B566;background:#FFFAF2;border-radius:12px;padding:10px 12px}.wz-del .cd b{display:block}.wz-del .cd small{display:block;color:#6B7480}.wz-del .cd span{display:block;text-align:right;font-weight:800;margin-top:4px}'
      + '.wz-pst{all:unset;box-sizing:border-box;display:block;width:100%;text-align:center;cursor:pointer;margin:0 0 10px;padding:11px;border-radius:11px;border:1.5px solid #F68A00;background:#FFF6EA;color:#C46A00;font:800 14.5px/1.3 system-ui}'
      + '.wz-pz{margin:0 0 10px;border:1.5px dashed #9AA3AD;border-radius:10px;padding:12px;background:#fff;color:#5E6773;font:14.5px/1.4 system-ui;min-height:56px;-webkit-user-select:text;user-select:text}.wz-ok{border-color:#1C9460!important;box-shadow:0 0 0 3px rgba(28,148,96,.15)!important}'
      + '.wz-mode{display:flex;gap:6px;margin:0 0 10px}.wz-mode button{all:unset;box-sizing:border-box;flex:1;text-align:center;cursor:pointer;padding:10px 4px;border-radius:11px;border:1.5px solid #D5DAE0;background:#fff;color:#1E252C;font:800 14px system-ui}.wz-mode button.on{border-color:#F68A00;background:#FFF1DE;color:#C46A00}'
      + '.wz-free .lines-add-zone #nlPwBox,.wz-free .lines-add-zone #nflPwBox,.wz-free .lines-add-zone .cpk-open,.wz-free .lines-add-zone .lines-label{display:none!important}.wz-dsc textarea{width:100%;min-height:54px;resize:vertical;font-family:inherit}html body #modal-overlay .lines-add-zone>div[style*="grid-template-columns"]>div.wz-dsc.wz-dsc{grid-column:1/-1!important}'
      + '.wz-ed{all:unset;box-sizing:border-box;cursor:pointer;margin:0 6px 0 0;padding:5px 10px;border-radius:999px;border:1.5px solid #F68A00;background:#FFF6EA;color:#C46A00;font:700 13px system-ui;white-space:nowrap}.wz-edrow{outline:2px solid #F68A00;outline-offset:-2px;border-radius:12px}'
      + '.wz-edb{display:flex;align-items:center;gap:8px;margin:0 0 10px;background:#FFF1DE;border:1px solid #F2B566;color:#C46A00;border-radius:10px;padding:8px 10px;font:600 13.5px/1.3 system-ui}.wz-edb span{flex:1}.wz-edb button{all:unset;cursor:pointer;padding:6px 10px;border-radius:9px;border:1px solid #CDD4DC;background:#fff;color:#1E252C;font:700 13px system-ui}'
      + '.wz-del p{color:#6B7480;font-size:13.5px;margin:8px 0 12px}.wz-del .bt{display:grid;grid-template-columns:1fr 1fr;gap:8px}.wz-del .bt button{all:unset;box-sizing:border-box;text-align:center;cursor:pointer;padding:13px 8px;border-radius:12px;border:1.5px solid #CDD4DC;background:#fff;font:800 15.5px system-ui;color:#1E252C}.wz-del .bt .y{background:#B42318;border-color:#B42318;color:#fff}'; document.head.appendChild(st); }
  var delOk = null;
  window.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#modal-overlay.mc-doc .table-wrap tbody td:last-child button:not(.wz-ed), #modal-overlay.mc-doc .table-wrap tbody td:last-child [data-h-click]:not(.wz-ed)'); if (!b) return;
    if (delOk === b) { delOk = null; return; }
    e.preventDefault(); e.stopImmediatePropagation();
    baseCss(); var tr = b.closest('tr'), cells = tr ? tr.querySelectorAll('td') : [], L = li();
    var ref = cells[1] ? cells[1].textContent.trim() : '', des = cells[2] ? ((cells[2].querySelector('input') || {}).value || cells[2].textContent.trim()) : '', tot = cells[6] ? cells[6].textContent.trim() : '';
    var sh = document.createElement('div'); sh.className = 'wz-del';
    sh.innerHTML = '<div class="in"><b class="h">' + DEL[0][L] + '</b><div class="cd"><b></b><small></small><span></span></div><p>' + DEL[3][L] + '</p><div class="bt"><button type="button" data-n>' + DEL[1][L] + '</button><button type="button" class="y" data-y>' + DEL[2][L] + '</button></div></div>';
    sh.querySelector('.cd b').textContent = des || ref; sh.querySelector('.cd small').textContent = ref; sh.querySelector('.cd span').textContent = tot;
    document.body.appendChild(sh);
    sh.addEventListener('click', function (ev) { if (ev.target === sh || ev.target.closest('[data-n]')) sh.remove(); else if (ev.target.closest('[data-y]')) { sh.remove(); delOk = b; b.click(); } });
  }, true);
  /* ---------- Article hors catalogue + description + ✎ Modifier (2026-12-02) ---------- */
  var FX = { cat: ['📦 Catalogue', '📦 Catalogo', '📦 Catalogue', '📦 Catálogo', '📦 الكتالوج'], free: ['✏️ Hors catalogue', '✏️ Fuori catalogo', '✏️ Not in catalogue', '✏️ Fuera de catálogo', '✏️ خارج الكتالوج'],
    desc: ['Description (facultatif)', 'Descrizione (facoltativa)', 'Description (optional)', 'Descripción (opcional)', 'وصف (اختياري)'], dph: ['Détails, marque, couleur, conditions…', 'Dettagli, marca, colore…', 'Details, brand, colour…', 'Detalles, marca, color…', 'تفاصيل، العلامة، اللون…'],
    rph: ['Référence (facultatif)', 'Riferimento (facoltativo)', 'Reference (optional)', 'Referencia (opcional)', 'المرجع (اختياري)'],
    ed: ['✎ Modifier', '✎ Modifica', '✎ Edit', '✎ Editar', '✎ تعديل'], edb: ['✎ Modification de la ligne', '✎ Modifica della riga', '✎ Editing line', '✎ Editando la línea', '✎ تعديل السطر'],
    edh: ['corrigez puis touchez « ✓ »', 'correggi poi tocca « ✓ »', 'correct then tap « ✓ »', 'corrija y toque « ✓ »', 'صحح ثم اضغط « ✓ »'], cancel: ['Annuler', 'Annulla', 'Cancel', 'Cancelar', 'إلغاء'], done: ['✓ Ligne modifiée', '✓ Riga modificata', '✓ Line updated', '✓ Línea modificada', '✓ تم تعديل السطر'] };
  function F(k2) { return FX[k2][li()]; }
  function refresh(k) { try { if (k === 'nd') { ndRenderLines(); ndCalcTotals(); } else { nfRefreshLines(); nfCalc(); } } catch (e) {} }
  var addBusy = false;
  function addLine(f, self, args, ov, k) {
    if (addBusy) return f.apply(self, args);
    addBusy = true; try { return addLine2(f, self, args, ov, k); } finally { addBusy = false; }
  }
  function addLine2(f, self, args, ov, k) {
    var I = ids(k), free = ov && ov.classList.contains('wz-free'), dx = document.getElementById('wzDesc'), dv = dx ? dx.value.trim() : '', de = document.getElementById(I.d);
    var editI = ov ? ov.__wzEdit : -1; if (editI == null) editI = -1;
    var arr = lines(k), n0 = arr.length;
    if (dv && de && de.value.indexOf(' — ' + dv) < 0) de.value = (de.value.trim() || val(I.r)) + ' — ' + dv;
    var ar = window.autoRegisterProduct; if (free && typeof ar === 'function') window.autoRegisterProduct = function () { return null; };
    var r; try { r = f.apply(self, args); } finally { if (free) window.autoRegisterProduct = ar; }
    if (arr.length > n0) {
      if (dx) dx.value = '';
      if (editI >= 0 && editI < n0) { var nl = arr.pop(); arr.splice(editI, 1, nl); arr.forEach(function (l, j) { l.l = j + 1; }); refresh(k); endEdit(ov); try { toast(F('done'), 'success'); } catch (e) {} }
    } else if (dv && de) { de.value = de.value.replace(' — ' + dv, ''); }
    return r;
  }
  function endEdit(ov) { if (!ov) return; ov.__wzEdit = -1; var b = ov.querySelector('.wz-edb'); if (b) b.remove(); ov.querySelectorAll('.wz-edrow').forEach(function (x) { x.classList.remove('wz-edrow'); }); var p = ov.querySelector('.lines-add-zone .btn-gold span'); if (p && p.__wzt != null) { p.textContent = p.__wzt; p.__wzt = null; } }
  function setMode(ov, free) { ov.classList.toggle('wz-free', !!free); var paint = function () { ov.querySelectorAll('.wz-mode button').forEach(function (b) { var on = (b.dataset.m === 'f') === !!free; b.classList.toggle('on', on); b.classList.remove('bt-on'); b.removeAttribute('style'); b.style.setProperty('background', on ? '#FFF1DE' : '#fff', 'important'); b.style.setProperty('border-color', on ? '#F68A00' : '#D5DAE0', 'important'); b.style.setProperty('color', on ? '#C46A00' : '#1E252C', 'important'); }); }; paint(); setTimeout(paint, 150); var k = ov.getAttribute('data-wzk'), r = document.getElementById(ids(k).r); if (r) { if (r.__ph == null) r.__ph = r.placeholder; r.placeholder = free ? F('rph') : r.__ph; if (free) r.removeAttribute('list'); else if (r.__list) r.setAttribute('list', r.__list); } }
  function freeUi(ov) {
    baseCss();
    var k = ov.getAttribute('data-wzk'), z = ov.querySelector('.lines-add-zone'); if (!z || z.querySelector('.wz-mode')) return;
    var I = ids(k), r = document.getElementById(I.r); if (r && r.getAttribute('list')) r.__list = r.getAttribute('list');
    var m = document.createElement('div'); m.className = 'wz-mode'; m.innerHTML = '<button type="button" data-m="c" class="on">' + F('cat') + '</button><button type="button" data-m="f">' + F('free') + '</button>';
    z.insertBefore(m, z.firstChild); setMode(ov, false);
    m.addEventListener('click', function (e) { var b = e.target.closest('[data-m]'); if (b) setMode(ov, b.dataset.m === 'f'); });
    var de = document.getElementById(I.d), host = de && de.closest('div');
    if (host && !document.getElementById('wzDesc')) { var w = document.createElement('div'); w.className = 'wz-dsc'; w.innerHTML = '<label class="field-label">' + F('desc') + '</label><textarea class="field-input" id="wzDesc" rows="2" placeholder="' + F('dph') + '"></textarea>'; host.parentNode.insertBefore(w, host.nextSibling); }
  }
  function edButtons(ov) {
    var k = ov.getAttribute('data-wzk');
    ov.querySelectorAll('.table-wrap tbody tr').forEach(function (tr, i) {
      var td = tr.querySelector('td:last-child'); if (!td || td.querySelector('.wz-ed')) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'wz-ed'; b.dataset.i = i; b.textContent = F('ed'); td.insertBefore(b, td.firstChild);
    });
  }
  window.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#modal-overlay.mc-doc .wz-ed'); if (b) {
      e.preventDefault(); e.stopImmediatePropagation();
      var ov = document.getElementById('modal-overlay'), k = ov.getAttribute('data-wzk'), i = +b.dataset.i, l = lines(k)[i]; if (!l) return;
      var I = ids(k), set = function (id, v) { var el = document.getElementById(id); if (el) { el.value = v == null ? '' : v; } };
      var inCat = false; try { inCat = !!(DB.products || []).filter(function (p) { return String(p.reference).toLowerCase() === String(l.ref || '').toLowerCase(); })[0]; } catch (x) {}
      endEdit(ov); clearErr(ov); setMode(ov, !inCat);
      set(I.r, l.ref); set(I.d, l.des); set(I.q, l.q); set(I.p, l.p); var u = document.getElementById(I.u); if (u) { units(ov); u.value = l.u; if (u.value !== l.u) { var o = document.createElement('option'); o.textContent = l.u; u.appendChild(o); u.value = l.u; } }
      ov.__wzEdit = i; var tr = b.closest('tr'); if (tr) tr.classList.add('wz-edrow');
      var z = ov.querySelector('.lines-add-zone'), bar = document.createElement('div'); bar.className = 'wz-edb'; bar.innerHTML = '<span><b>' + F('edb') + ' ' + (i + 1) + '</b> — ' + F('edh') + '</span><button type="button">' + F('cancel') + '</button>';
      bar.querySelector('button').onclick = function () { endEdit(ov); [I.r, I.d, I.q, I.p].forEach(function (id) { set(id, ''); }); };
      z.insertBefore(bar, z.querySelector('.wz-mode') ? z.querySelector('.wz-mode').nextSibling : z.firstChild);
      var p = z.querySelector('.btn-gold span'); if (p) { if (p.__wzt == null) p.__wzt = p.textContent; p.textContent = '✓'; }
      if (+ov.getAttribute('data-wz') !== 1) go(ov, 1);
      try { bar.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (x) {}
    }
  }, true);
  /* ---------- 📋 Coller les coordonnées dans « Nouveau client » ---------- */
  function parseContact(t){t=String(t||'').replace(/\r/g,'');var o={},L=t.split(/\n+|\s[-|;·•]\s/).map(function(x){return x.trim()}).filter(Boolean),rest=[];
 var m=t.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);if(m)o.e=m[0];
 m=t.match(/\bICE\s*[:n°#.-]*\s*(\d[\d\s]{13,20}\d)/i)||t.match(/\b(\d{15})\b/);if(m)o.i=m[1].replace(/\s/g,'');
 m=t.match(/(?:\+212|00212|\b0)\s*[5-7](?:[\s.-]*\d){8}/);if(m)o.t=m[0].replace(/[^\d+]/g,'').replace(/^00212/,'+212');
 L.forEach(function(x){if(o.e&&x.indexOf(o.e)>=0)return;if(/\bICE\b|\bRC\b|\bIF\b|\bpatente\b|\bCNSS\b/i.test(x))return;if(o.t&&x.replace(/[^\d]/g,'').indexOf(o.t.replace(/[^\d]/g,'').slice(-9))>=0&&x.replace(/[\d\s+().-]/g,'').length<12)return;rest.push(x)});
 rest=rest.filter(function(x){return !/^(bonjour|bonsoir|salam|salut|hello|voici|ci-dessous|merci|cordialement|bien à vous|bonne)/i.test(x)&&!/:\s*$/.test(x)&&!/^(tél|tel|gsm|fax|mob|portable|e-?mail|site|www)\b/i.test(x)});
 var isAd=function(x){return /^(\d|n°|rue|av\b|av\.|avenue|bd|boulevard|lot|lotissement|quartier|hay|zone|imm|résidence|route|km)/i.test(x)};
 var nmi=-1;for(var j=0;j<rest.length;j++){if(!isAd(rest[j])){nmi=j;break}}
 if(nmi>=0)o.n=rest[nmi].replace(/^(nom|société|client|raison sociale)\s*:\s*/i,'');
 var ad=rest.filter(function(x,j){return j!==nmi});if(ad.length)o.a=ad.join(', ').replace(/^(adresse)\s*:\s*/i,'');
 return o}
  var PX = { b: ['📋 Coller les coordonnées (signature, carte, WhatsApp…)', '📋 Incolla i dati (firma, biglietto, WhatsApp…)', '📋 Paste contact details (signature, card, WhatsApp…)', '📋 Pegar los datos (firma, tarjeta, WhatsApp…)', '📋 لصق بيانات الاتصال'],
    box: ['Touchez ici longuement puis « Coller » : nom, ICE, téléphone, e-mail et adresse se remplissent seuls.', 'Tieni premuto qui e poi « Incolla ».', 'Long-press here, then « Paste ».', 'Mantenga pulsado aquí y luego « Pegar ».', 'اضغط هنا مطولاً ثم « لصق ».'],
    ok: ['case(s) remplie(s) — vérifiez', 'campi compilati — verifica', 'field(s) filled — please check', 'campos rellenados — compruebe', 'خانات ملئت — تحقق'], none: ['Rien reconnu : collez un texte avec nom, téléphone, e-mail…', 'Nessun dato riconosciuto', 'Nothing recognised', 'Nada reconocido', 'لم يتم التعرف على شيء'] };
  function P2(k2) { return PX[k2][li()]; }
  function fillClient(t) {
    var o = parseContact(t), n = 0, map = { n: 'qcRS', i: 'qcICE', t: 'qcTel', e: 'qcEmail', a: 'qcAddr' };
    Object.keys(map).forEach(function (k2) { var el = document.getElementById(map[k2]); if (el && o[k2]) { el.value = o[k2]; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); el.classList.add('wz-ok'); n++; } });
    var bx = document.getElementById('wzPz'); if (bx) bx.remove();
    try { toast(n ? '✓ ' + n + ' ' + P2('ok') : P2('none'), n ? 'success' : 'error'); } catch (e) {}
  }
  function pasteUi() {
    var ov = document.getElementById('quickClientOverlay'), rs = document.getElementById('qcRS'); if (!ov || !rs || ov.querySelector('.wz-pst')) return;
    baseCss(); var host = rs.closest('div'), g = host.parentNode, b = document.createElement('button'); b.type = 'button'; b.className = 'wz-pst'; b.textContent = P2('b');
    if (g && g.parentNode && g !== ov) g.parentNode.insertBefore(b, g); else host.parentNode.insertBefore(b, host);
    b.onclick = function () {
      var box = function () { if (document.getElementById('wzPz')) return; var z = document.createElement('div'); z.id = 'wzPz'; z.className = 'wz-pz'; z.contentEditable = 'true'; z.textContent = P2('box'); b.parentNode.insertBefore(z, b.nextSibling); z.addEventListener('paste', function (e) { e.preventDefault(); var cd = e.clipboardData || window.clipboardData; fillClient(cd ? (cd.getData('text/plain') || cd.getData('text')) : ''); }); try { z.focus(); } catch (e) {} };
      try { if (navigator.clipboard && navigator.clipboard.readText) { navigator.clipboard.readText().then(function (t) { if (t && t.trim()) fillClient(t); else box(); }, box); return; } } catch (e) {}
      box();
    };
  }
  /* unités en plus (ml, m², kg, heure…) */
  var UNX = ['ml', 'm²', 'm³', 'kg', 'Litre', 'Heure', 'Jour', 'Forfait', 'Ensemble'];
  function units(root) { (root || document).querySelectorAll('#nlUnite, #nflU, .table-wrap select[data-fld="u"]').forEach(function (sel) { if (sel.__wzu) return; sel.__wzu = 1; var have = [].map.call(sel.options, function (o) { return o.value || o.text; }); UNX.forEach(function (u) { if (have.indexOf(u) < 0) { var o = document.createElement('option'); o.textContent = u; sel.appendChild(o); } }); if (sel.dataset.idx != null && sel.dataset.arr) { try { var L = window[sel.dataset.arr] || (sel.dataset.arr === 'newDevisLines' ? newDevisLines : newFactLines), want = L[+sel.dataset.idx] && L[+sel.dataset.idx].u; if (want) { if ([].map.call(sel.options, function (o) { return o.value; }).indexOf(want) < 0) { var o2 = document.createElement('option'); o2.textContent = want; sel.appendChild(o2); } sel.value = want; } } catch (e) {} } }); }
  function total(ov) {
    var k = ov.getAttribute('data-wzk'), d = data(k), b = ov.querySelector('.wz-bar .wt b'); if (!b) return;
    var txt = d ? money(d.ttc, d.currency) : '—'; if (b.textContent !== txt) b.textContent = txt;
    var sm = ov.querySelector('.wz-bar .wt small'); if (sm) { var lb = d && d.htOnly ? (['Total HT', 'Totale imponibile', 'Total excl. VAT', 'Total sin IVA', 'المجموع دون ضريبة'][li()] || 'Total HT') : T('tot'); if (sm.textContent !== lb) sm.textContent = lb; }
  }

  /* ---------- Aperçu : le vrai PDF (même moteur que les boutons PDF), page 1 ---------- */
  var lastBlob = null, seq = 0;
  async function pdfBlob(k, cachet) {
    var t0 = window.toast; window.toast = function () {};
    try { var r = await exportDocPDF(dtype(k), cachet ? 'cachet' : 'simple', data(k), false, true); return r && r.blob ? r : null; }
    catch (e) { return null; } finally { window.toast = t0; }
  }
  async function render(blob, canvas, page, width) {
    if (!(await _ensurePdfJS())) return false;
    var doc = await pdfjsLib.getDocument({ data: await blob.arrayBuffer() }).promise, pg = await doc.getPage(page || 1);
    var v0 = pg.getViewport({ scale: 1 }), sc = (width || 360) * Math.min(2, window.devicePixelRatio || 1) / v0.width, vp = pg.getViewport({ scale: sc });
    canvas.width = Math.round(vp.width); canvas.height = Math.round(vp.height);
    await pg.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise; return doc.numPages;
  }
  async function preview(ov) {
    var k = ov.getAttribute('data-wzk'), box = ov.querySelector('.wz-pv .pvb'), my = ++seq; if (!box) return;
    if (!lines(k).length) { box.innerHTML = '<div class="pvm">' + T('none') + '</div>'; lastBlob = null; return; }
    box.innerHTML = '<div class="pvm">' + T('wait') + '</div>';
    var r = await pdfBlob(k, false); if (my !== seq) return;
    if (!r) { box.innerHTML = '<div class="pvm">⚠</div>'; return; }
    lastBlob = r; var c = document.createElement('canvas');
    try { await render(r.blob, c, 1, box.clientWidth || 360); } catch (e) { box.innerHTML = '<div class="pvm">⚠</div>'; return; }
    if (my !== seq) return; box.innerHTML = ''; box.appendChild(c); var z = document.createElement('span'); z.className = 'zoom'; z.textContent = T('big'); box.appendChild(z);
  }
  async function full(ov) {
    if (!lastBlob) return; var f = document.createElement('div'); f.className = 'wz-full';
    f.innerHTML = '<div class="fh"><i></i><span style="flex:1">' + (lastBlob.ref || T('pv')) + '</span><button type="button" data-x>' + T('close') + '</button></div><div class="fb"></div><div class="ff"><button type="button" data-x>' + T('edit') + '</button><button type="button" class="sv" data-s>' + T('save') + '</button></div>';
    document.body.appendChild(f);
    f.addEventListener('click', function (e) { if (e.target.closest('[data-x]') || e.target === f) f.remove(); else if (e.target.closest('[data-s]')) { f.remove(); save(ov); } });
    var fb = f.querySelector('.fb'), w = fb.clientWidth - 20;
    try { var c = document.createElement('canvas'); fb.appendChild(c); var n = await render(lastBlob.blob, c, 1, w); for (var p = 2; p <= (n || 1); p++) { var c2 = document.createElement('canvas'); fb.appendChild(c2); await render(lastBlob.blob, c2, p, w); } } catch (e) {}
  }
  async function share(ov) {
    var k = ov.getAttribute('data-wzk'); if (!lines(k).length) { go(ov, 1); return; }
    var hasC = false; try { hasC = (DB.params.entetes || []).some(function (e) { return e.role === 'pdf_cachet'; }); } catch (e) {}
    var r = await pdfBlob(k, hasC); if (!r) return;
    var file = new File([r.blob], r.name || (dtype(k) + '.pdf'), { type: 'application/pdf' });
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: r.ref || '', text: (r.client ? r.client + ' — ' : '') + (r.ref || '') }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    var a = document.createElement('a'); a.href = URL.createObjectURL(r.blob); a.download = file.name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 3000);
  }

  /* ---------- Quantité : boutons − / + sur chaque produit (2026-11-03) ----------
     Le montant client reste bloqué : changer la quantité recalcule le prix unitaire (comportement voulu). */
  function steppers(ov) {
    ov.querySelectorAll('.table-wrap tbody input[data-fld="q"]').forEach(function (q) {
      if (q.dataset.st) return; q.dataset.st = '1';
      var w = document.createElement('span'); w.className = 'wz-qs'; q.parentNode.insertBefore(w, q);
      var m = document.createElement('button'), pl = document.createElement('button');
      m.type = pl.type = 'button'; m.className = 'wz-qb'; pl.className = 'wz-qb'; m.textContent = '−'; pl.textContent = '+';
      m.setAttribute('aria-label', '−1'); pl.setAttribute('aria-label', '+1');
      w.appendChild(m); w.appendChild(q); w.appendChild(pl);
      function step(d) { var v = Math.max(1, Math.round((parseFloat(q.value) || 0) + d)); q.value = String(v); q.dispatchEvent(new Event('input', { bubbles: true })); q.dispatchEvent(new Event('change', { bubbles: true })); }
      m.onclick = function (e) { e.preventDefault(); step(-1); }; pl.onclick = function (e) { e.preventDefault(); step(1); };
    });
  }

  /* ---------- PC : boutons du bas en 3D avec icônes (2026-11-03) ---------- */
  function xI() { return '<svg width="22" height="22" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#E9ECEF" stroke="#AEB5BF"/><path d="M11 11l10 10M21 11L11 21" stroke="#C62828" stroke-width="3" stroke-linecap="round"/></svg>'; }
  function svI() { return '<svg width="22" height="22" viewBox="0 0 32 32"><path d="M5 5a2 2 0 0 1 2-2h15l5 5v19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="#fff" opacity=".95"/><rect x="9" y="3" width="12" height="8" rx="1" fill="#1C9460"/><rect x="17" y="4.5" width="2.5" height="5" fill="#fff"/><rect x="9" y="17" width="14" height="9" rx="1.5" fill="#1C9460" opacity=".85"/></svg>'; }
  function css3() {
    if (document.getElementById('b3css')) return; var st = document.createElement('style'); st.id = 'b3css';
    var F = '#modal-overlay.b3.mc-doc .modal-footer ';
    st.textContent = F + '{display:flex!important;flex-wrap:nowrap;align-items:center;gap:7px!important;overflow-x:auto;padding-bottom:6px!important}'
      + F + '>div:not(.wz-bar):not(.wz-r6){display:flex!important;gap:7px!important;flex-wrap:nowrap!important;align-items:center;flex:none!important}'
      + F + 'button.b3b{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex!important;align-items:center;justify-content:center;gap:6px;height:44px;min-width:0!important;padding:0 11px!important;border-radius:12px!important;font:800 13.5px system-ui!important;color:#1E252C!important;background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 4px 0 #AEB5BF,inset 0 1px 0 rgba(255,255,255,.8)!important;white-space:nowrap;transition:transform .08s}'
      + F + 'button.b3b:hover{filter:brightness(1.03)}' + F + 'button.b3b:active{transform:translateY(3px);box-shadow:0 1px 0 #AEB5BF!important}'
      + F + 'button.b3b svg{width:24px;height:24px;display:block;flex:none;filter:drop-shadow(0 2px 1.2px rgba(0,0,0,.3))}'
      + F + 'button.b3b.b3s{color:#fff!important;background:linear-gradient(180deg,#34C27F,#1C9460)!important;border-color:#12663F!important;box-shadow:0 4px 0 #12663F,inset 0 1px 0 rgba(255,255,255,.35)!important;margin-left:auto}'
      + F + 'button.b3b.b3s:active{box-shadow:0 1px 0 #12663F!important}'
      + 'body:not(.light-mode) ' + F + 'button.b3b:not(.b3s){color:#fff!important;background:linear-gradient(180deg,#646B74,#575E67)!important;border-color:#7A828C!important;box-shadow:0 4px 0 #353A40!important}';
    document.head.appendChild(st);
  }
  function pc3d(ov) {
    if (!ov.classList.contains('mc-doc')) { ov.classList.remove('b3'); return; }
    var foot = ov.querySelector('.modal-footer'); if (!foot || foot.querySelector('.b3b')) { ov.classList.add('b3'); return; }
    var k = kindOf(ov); if (!k) return;
    css3(); ov.classList.add('b3');
    var src = foot.querySelectorAll(':scope>div:not(.wz-bar):not(.wz-r6) button'), all = foot.querySelectorAll('button');
    var lab = TX.t6[li()];
    function dress(b, ico, txt, cls) { if (!b) return; b.classList.add('b3b'); if (cls) b.classList.add(cls); b.removeAttribute('style'); b.innerHTML = ico + '<span>' + txt + '</span>'; }
    for (var i = 0; i < 4 && i < src.length; i++) dress(src[i], ICO[i](), lab[i].replace('<br>', ' '));
    all.forEach(function (b) {
      if (b.classList.contains('b3b')) return;
      var t = b.textContent || '';
      if (b.id === 'ndSaveBtn' || b.id === 'nfSaveBtn') dress(b, svI(), t.replace(/^[^A-Za-zÀ-ÿ؀-ۿ]+/, '').trim() || 'Enregistrer', 'b3s');
      else if (/Aper|Antepr|Preview|Vista|معاين/i.test(t)) dress(b, ICO[4](), t.replace(/^[^A-Za-zÀ-ÿ؀-ۿ]+/, '').trim());
      else if (b.classList.contains('btn-ghost')) dress(b, xI(), t.trim());
    });
    /* WhatsApp aussi sur PC (partage du PDF ; sinon téléchargement) */
    var sv = foot.querySelector('.b3s'), wa = document.createElement('button'); wa.type = 'button';
    dress(wa, ICO[5](), lab[5]); wa.onclick = function () { ov.setAttribute('data-wzk', k); share(ov); };
    if (sv) sv.parentNode.insertBefore(wa, sv); else foot.appendChild(wa);
  }

  /* ---------- Écran dynamique sur téléphone (2026-11-03) ----------
     1) champs à 16 px : l'iPhone ne zoome plus la page quand on touche un champ (page décalée à droite)
     2) clavier ouvert : la barre du bas se cache, le champ touché se place au milieu de l'écran
     3) fenêtre devis/facture ouverte : HOME et IA flottants du site se cachent */
  (function () {
    var st = document.createElement('style'); st.id = 'wzkb';
    st.textContent = '@media (max-width:820px){#modal-overlay input:not([type=checkbox]):not([type=radio]),#modal-overlay select,#modal-overlay textarea{font-size:16px!important}'
      + '#modal-overlay.wz.wz-kb .modal-footer{display:none!important}#modal-overlay.wz.wz-kb .modal-header{padding-top:4px!important;padding-bottom:4px!important}}';
    (document.head || document.documentElement).appendChild(st);
  })();
  function isField(t) { return t && t.matches && t.matches('input:not([type=checkbox]):not([type=radio]):not([type=button]),textarea,select') && !t.readOnly; }
  var kbT = 0;
  document.addEventListener('focusin', function (e) {
    var ov = document.getElementById('modal-overlay'); if (!ov || !ov.classList.contains('wz') || !ov.contains(e.target) || !isField(e.target)) return;
    clearTimeout(kbT); ov.classList.add('wz-kb');
    var t = e.target; setTimeout(function () { try { t.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (x) {} }, 320);
  }, true);
  document.addEventListener('focusout', function () {
    clearTimeout(kbT); kbT = setTimeout(function () { var ov = document.getElementById('modal-overlay'); if (ov && !isField(document.activeElement)) ov.classList.remove('wz-kb'); }, 150);
  }, true);
  function numPad(ov) {
    ov.querySelectorAll('.mc-box input, .table-wrap tbody input[data-fld="q"], .table-wrap tbody input[data-fld="p"], .lines-add-zone input[id$="Qte"], .lines-add-zone input[id$="Prix"], #nflQ, #nflP, .arrete-panel input[id$="_avPct"], .remise-row input')
      .forEach(function (i) { if (!i.getAttribute('inputmode')) i.setAttribute('inputmode', 'decimal'); });
  }
  /* boutons flottants du site (HOME, IA) : cachés tant que la fenêtre est ouverte sur téléphone */
  function siteFloat(on) {
    try {
      var d = window.top !== window ? window.top.document : null; if (!d) return;
      if (!d.getElementById('wzSiteCss')) { var s2 = d.createElement('style'); s2.id = 'wzSiteCss'; s2.textContent = 'html.ds-gmodal .ub-homef,html.ds-gmodal #dai-fab,html.ds-gmodal #dai{display:none!important}'; d.head.appendChild(s2); }
      d.documentElement.classList.toggle('ds-gmodal', !!on);
    } catch (e) {}
  }

  /* ---------- Branchement ---------- */
  var tmr = 0;
  function tick() {
    try { pasteUi(); } catch (e) {}
    var ov = document.getElementById('modal-overlay'); if (!ov) return;
    var open = ov.classList.contains('show') && ov.style.display !== 'none';
    if (open && !MQ.matches) { try { pc3d(ov); } catch (e) {} }
    siteFloat(open && MQ.matches && ov.classList.contains('mc-doc'));
    if (!open || !MQ.matches) { if (ov.classList.contains('wz') && !ov.querySelector('.wz-steps')) { ov.classList.remove('wz'); ov.removeAttribute('data-wz'); } return; }
    if (!ov.querySelector('.wz-steps')) { ov.classList.remove('wz'); ov.removeAttribute('data-wz'); setup(ov); } else total(ov);
    try { steppers(ov); numPad(ov); units(ov); wrapAdd('ndAddLine', 'nd'); wrapAdd('nfAdd', 'nf'); freeUi(ov); edButtons(ov); } catch (e) {}
  }
  new MutationObserver(function () { if (tmr) return; tmr = setTimeout(function () { tmr = 0; try { tick(); } catch (e) {} }, 80); }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  document.addEventListener('input', function () { var ov = document.getElementById('modal-overlay'); if (ov && ov.classList.contains('wz')) total(ov); }, true);
  var pvT = 0; document.addEventListener('change', function (e) { var ov = document.getElementById('modal-overlay'); if (!ov || !ov.classList.contains('wz') || ov.getAttribute('data-wz') !== '2' || !e.target.closest('.arrete-panel,.remise-row')) return; clearTimeout(pvT); pvT = setTimeout(function () { preview(ov); }, 300); }, true);
  tick();
})();

/* 2026-12-02 : fenêtre « Envoyer » — « Avec cachet / Sans cachet » change vraiment de couleur (la peinture des boutons figeait l'orange sur le 1er) */
(function () {
  function paint() {
    ['sendCachet', 'sendSimple'].forEach(function (id) {
      var b = document.getElementById(id); if (!b) return; var on = b.classList.contains('on');
      b.classList.remove('bt-on'); b.removeAttribute('style');
      b.style.setProperty('background', on ? '#F68A00' : '#fff', 'important'); b.style.setProperty('color', on ? '#111' : '#1E252C', 'important');
      b.style.setProperty('border', '1px solid ' + (on ? '#B86200' : '#CDD4DC'), 'important'); b.style.setProperty('box-shadow', 'none', 'important');
    });
  }
  function wrap() {
    var f = window.selectSendMode; if (typeof f !== 'function' || f.__wzp) return;
    var g = function () { var r = f.apply(this, arguments); paint(); setTimeout(paint, 60); setTimeout(paint, 300); return r; }; g.__wzp = 1; window.selectSendMode = g;
  }
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#sendCachet, #sendSimple')) { setTimeout(paint, 30); setTimeout(paint, 300); } }, true);
  new MutationObserver(function () { wrap(); if (document.getElementById('sendCachet') && !document.getElementById('sendCachet').__wzp) { document.getElementById('sendCachet').__wzp = 1; setTimeout(paint, 100); setTimeout(paint, 600); } }).observe(document.documentElement, { childList: true, subtree: true });
  wrap();
})();
/* ---------- ✏️ Modifier un devis / une facture existant(e) (2026-12-03) ----------
   Avant : « Modifier » rouvrait l'assistant à l'étape 1 avec la date du jour : on croyait repartir de zéro.
   Maintenant : la date enregistrée est remise, un résumé montre tout ce qui est gardé (client, date, articles, total),
   chaque ligne du résumé mène à son étape, et « 💾 Enregistrer les modifications » est possible à chaque étape.
   Rien n'est effacé : on change seulement ce qu'on veut. Résumé et bouton : téléphone seulement (≤ 820 px), comme l'assistant. Date et client remis : téléphone et PC. */
(function () {
  'use strict';
  var MQ = window.matchMedia ? matchMedia('(max-width:820px)') : { matches: false };
  var LGS = ['fr', 'it', 'en', 'es', 'ar'];
  function L() { var l = 'fr'; try { l = (window.DSLS_I18N && DSLS_I18N.get && DSLS_I18N.get()) || localStorage.getItem('dsls_ui_lang') || 'fr'; } catch (e) {} var i = LGS.indexOf(String(l).slice(0, 2)); return i < 0 ? 0 : i; }
  var X = {
    h: ['✏️ Modification — tout est gardé', '✏️ Modifica — tutto è conservato', '✏️ Editing — everything is kept', '✏️ Edición — todo se conserva', '✏️ تعديل — كل شيء محفوظ'],
    s: ['Changez seulement ce que vous voulez, puis « 💾 Enregistrer les modifications ». Touchez une ligne pour aller la modifier.', 'Cambia solo ciò che vuoi, poi « 💾 Salva le modifiche ». Tocca una riga per modificarla.', 'Change only what you want, then « 💾 Save changes ». Tap a line to edit it.', 'Cambie solo lo que quiera y luego « 💾 Guardar cambios ». Toque una línea para editarla.', 'غيّر فقط ما تريد ثم « 💾 حفظ التعديلات ». المس سطراً لتعديله.'],
    cl: ['Client', 'Cliente', 'Client', 'Cliente', 'الزبون'], dt: ['Date', 'Data', 'Date', 'Fecha', 'التاريخ'], ar: ['Articles', 'Articoli', 'Items', 'Artículos', 'المواد'], tt: ['Total TTC', 'Totale', 'Total', 'Total', 'المجموع'],
    sv: ['💾 Enregistrer les modifications', '💾 Salva le modifiche', '💾 Save changes', '💾 Guardar cambios', '💾 حفظ التعديلات']
  };
  function T(k) { return X[k][L()]; }
  function css() {
    if (document.getElementById('wzEdCss')) return; var st = document.createElement('style'); st.id = 'wzEdCss';
    var Z = 'html body #modal-overlay.wz:not(#z1):not(#z2) ';
    st.textContent = Z + '.wz-sum{margin:0 0 14px!important;border:1.5px solid #F2B566!important;background:#FFFAF2!important;border-radius:14px!important;padding:12px!important;color:#1E252C!important;font:14.5px/1.35 system-ui!important}'
      + Z + '.wz-sum b.h{display:block;color:#C46A00!important;font-size:16px;margin-bottom:4px}' + Z + '.wz-sum p{margin:0 0 8px;color:#5E6773!important;font-size:13.5px}'
      + Z + '.wz-sum button{all:unset;box-sizing:border-box!important;display:flex!important;width:100%!important;gap:8px;align-items:center;cursor:pointer;padding:9px 10px!important;margin-top:6px!important;background:#fff!important;border:1px solid #E3D3BC!important;border-radius:10px!important;box-shadow:none!important;color:#1E252C!important}'
      + Z + '.wz-sum button span{color:#6B7480!important;font-size:13px;min-width:72px}' + Z + '.wz-sum button b{flex:1;font-weight:800;color:#1E252C!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' + Z + '.wz-sum button i{font-style:normal;color:#C46A00!important;font-weight:800}'
      + Z + '.wz-sum{display:none!important}html body #modal-overlay.wz[data-wz="0"]:not(#z1):not(#z2) .wz-sum{display:block!important}'
      + Z + '.wz-bar{flex-wrap:wrap!important}'
      + Z + '.wz-bar .wz-esv{all:unset;box-sizing:border-box!important;order:-1!important;flex:1 0 100%!important;width:100%!important;text-align:center!important;cursor:pointer;margin:0 0 8px!important;padding:12px!important;border-radius:12px!important;background:#1C9460!important;border:0!important;box-shadow:none!important;color:#fff!important;font:800 15px system-ui!important}'
      + 'html body #modal-overlay.wz[data-wz="3"]:not(#z1):not(#z2) .wz-bar .wz-esv{display:none!important}';
    document.head.appendChild(st);
  }
  function $(id) { return document.getElementById(id); }
  function k(ov) { return ov.getAttribute('data-wzk'); }
  function P(kk) { return kk === 'nd' ? { e: 'ndEditId', d: 'ndDate', dt: 'ndDateText', c: 'ndClient', s: 'ndSaveBtn', t: 'ndTotals' } : { e: 'nfEditId', d: 'nfDate', dt: 'nfDateText', c: 'nfClient', s: 'nfSaveBtn', t: 'nfTotals' }; }
  function rec(kk, id) { try { return (kk === 'nd' ? DB.devis : DB.factures).filter(function (x) { return x.id === id; })[0] || null; } catch (e) { return null; } }
  function lines(kk) { try { return kk === 'nd' ? newDevisLines : newFactLines; } catch (e) { return []; } }
  function fr(d) { return /^\d{4}-\d{2}-\d{2}$/.test(d || '') ? d.split('-').reverse().join('/') : (d || ''); }
  function clientLabel(v) { if (!v) return ''; try { var c = DB.clients.filter(function (x) { return x.num === v || x.id === v || x.raison_social === v; })[0]; return c ? c.raison_social : v; } catch (e) { return v; } }
  function tot(ov) { var b = ov.querySelector('.wz-bar .wt b'); return b ? b.textContent : ''; }
  function fill(ov) {
    var sm = ov.querySelector('.wz-sum'), kk = k(ov), p = P(kk); if (!sm) return;
    var rows = [[T('cl'), clientLabel(($(p.c) || {}).value || ''), 0], [T('dt'), (($(p.dt) || {}).value || ''), 0], [T('ar'), String(lines(kk).length), 1], [T('tt'), tot(ov), 2]];
    sm.querySelectorAll('button').forEach(function (b, i) { b.querySelector('b').textContent = rows[i][1] || '—'; });
  }
  /* téléphone et PC : la date enregistrée (la case affichait la date du jour) et le client (vide quand la fiche n'avait que le nom) */
  function keep(ov) {
    var kk = ov.querySelector('#ndEditId') ? 'nd' : (ov.querySelector('#nfEditId') ? 'nf' : null); if (!kk) return;
    var p = P(kk), id = (($(p.e) || {}).value || ''); if (!id) { ov.__wzKeep = ''; return; } if (ov.__wzKeep === id) return; ov.__wzKeep = id;
    var r = rec(kk, id); if (!r) return;
    setTimeout(function () { var d = $(p.d), t = $(p.dt), c = $(p.c);
      if (r.date && d && d.value !== r.date) d.value = r.date; if (d && t && d.value) t.value = fr(d.value);
      if (c && !String(c.value || '').trim() && (r.ref_client || r.client)) c.value = r.ref_client || r.client;
      if (ov.classList.contains('wz')) fill(ov); }, 350);
  }
  function setup(ov) {
    if (!MQ.matches || !ov.classList.contains('wz') || ov.__wzEd) return;
    var kk = k(ov), p = P(kk), id = (($(p.e) || {}).value || ''); if (!id) return;
    ov.__wzEd = 1; css();
    var body = ov.querySelector('.modal-body'), bar = ov.querySelector('.wz-steps'); if (!body || !bar) return;
    var sm = document.createElement('div'); sm.className = 'wz-sum';
    sm.innerHTML = '<b class="h"></b><p></p>' + [[T('cl'), 0], [T('dt'), 0], [T('ar'), 1], [T('tt'), 2]].map(function (x) { return '<button type="button" data-g="' + x[1] + '"><span>' + x[0] + '</span><b>—</b><i>✎</i></button>'; }).join('');
    sm.querySelector('.h').textContent = T('h'); sm.querySelector('p').textContent = T('s');
    sm.addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (!b) return; var g = +b.dataset.g; if (g === 0) { var c = $(p.c); if (c) { c.focus(); try { c.scrollIntoView({ block: 'center' }); } catch (x) {} } return; } var s = ov.querySelector('.wz-steps [data-wzg="' + g + '"]'); if (s) s.click(); });
    bar.parentNode.insertBefore(sm, bar.nextSibling);
    var fb = ov.querySelector('.wz-bar'), nx = fb && fb.querySelector('[data-wzn]');
    if (nx) { var sv = document.createElement('button'); sv.type = 'button'; sv.className = 'wz-esv'; sv.textContent = T('sv');
      /* même chemin que l'étape « Enregistrer » : contrôles (article non ajouté…) puis le bouton d'origine, qui met à jour le même devis (pas de nouveau numéro) */
      sv.onclick = function () { var s4 = ov.querySelector('.wz-steps [data-wzg="3"]'); if (s4) s4.click(); setTimeout(function () { if (ov.getAttribute('data-wz') === '3') { var n = ov.querySelector('[data-wzn]'); if (n) n.click(); } }, 80); };
      fb.insertBefore(sv, nx); }
    fill(ov); var t = setInterval(function () { if (!document.body.contains(ov) || !ov.classList.contains('show')) { clearInterval(t); return; } fill(ov); }, 700);
  }
  function scan() { var ov = $('modal-overlay'); if (!ov) return; try { keep(ov); } catch (e) {} if (!ov.querySelector('.wz-steps')) { ov.__wzEd = 0; return; } if (!ov.querySelector('.wz-sum')) ov.__wzEd = 0; setup(ov); }
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(scan, 800);
})();
