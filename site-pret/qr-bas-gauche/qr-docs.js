/* ═══════════════════════════════════════════════════════════════════════════
   QR-DOCS — QR code d'identification sur TOUS les PDF de la Gestion (2026-11-03)
   - Chaque page de chaque PDF reçoit en bas à droite un QR (15 mm, fond blanc) lisible
     hors-ligne par l'appareil photo de n'importe quel téléphone.
   - Devis / factures / BL / proforma : société, type, n°, date, client, total TTC, ICE, adresse, tél, e-mail.
   - Autres PDF (paie, fiscal, achats, RH, rapports) : société, nom du fichier, date d'édition.
   - Ne touche pas aux planches d'étiquettes ni aux fiches qui ont déjà leurs propres QR.
   - Option : Paramètres → DB.params.qr_docs === false pour désactiver.
   Dépend de qr.js (QR.drawPdf) et de jsPDF (chargé à la demande par _ensureJsPDF).
   2026-11-30 — QR SIGNÉ : pour une société connectée au Cloud D-SLS, devis / factures / BL /
   proforma / avoirs / bons de commande sont signés par le serveur (api/doc-sign.php) au moment
   de l'export, avec ou sans cachet. Le QR ouvre alors la page « Vérifier un document » et le
   n° + le code de contrôle sont imprimés sous le QR. Hors ligne ou démo : QR texte comme avant.
   Option : DB.params.qr_signe === false pour ne pas signer ; DB.params.qr_place = {x,y,s} (mm,
   depuis le coin haut-gauche) pour placer le QR dans le cadre « Sceau numérique » de l'en-tête.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var TYPES = { devis: 'DEVIS', facture: 'FACTURE', bl: 'BON DE LIVRAISON', proforma: 'FACTURE PROFORMA', avoir: 'AVOIR', bc: 'BON DE COMMANDE' };
  var ctx = null;          /* données du document en cours (exportDocPDF) */

  function on() { try { return !(typeof DB !== 'undefined' && DB.params && DB.params.qr_docs === false); } catch (e) { return true; } }
  function P() { try { return (typeof DB !== 'undefined' && DB.params) || {}; } catch (e) { return {}; } }
  function company() { try { return (typeof DB !== 'undefined' && DB.company) || P().raison_sociale || 'D-SLS'; } catch (e) { return 'D-SLS'; } }
  function money(v, c) { try { return (Number(v) || 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/ | /g, ' ') + ' ' + (c || ''); } catch (e) { return String(v); } }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  /* le QR reste en ASCII-latin simple : accents conservés (UTF-8), pas d'emoji */
  function clean(s) { return String(s == null ? '' : s).replace(/[\u{1F000}-\u{1FFFF}☀-➿]/gu, '').replace(/\s+/g, ' ').trim(); }

  var SIGN = { devis: 1, facture: 1, bl: 1, proforma: 1, avoir: 1, bc: 1 }, noLogin = 0;
  function signOn() { var p = P(); return p.qr_signe !== false && on(); }
  function clientIce(name) { try { var c = (DB.clients || []).find(function (x) { return x && (x.raison_social === name || x.nom === name); }); return c ? (c.ice || '') : ''; } catch (e) { return ''; } }
  /* demande la signature au serveur (4 s au plus) ; rien si hors ligne, démo ou non connecté */
  async function sign(d) {
    if (!d || !SIGN[d.docType] || !d.ref || /BROUILLON|DRAFT|BOZZA|BORRADOR/i.test(String(d.ref)) || !signOn() || (noLogin && Date.now() - noLogin < 300000)) return null;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 4000);
    try {
      var r = await fetch('/api/doc-sign.php', { method: 'POST', credentials: 'same-origin', cache: 'no-store', signal: ctl ? ctl.signal : undefined, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ a: 'sign', t: d.docType, n: String(d.ref), d: String(d.date || ''), c: String(d.clientName || ''), ice: clientIce(d.clientName), ttc: d.docType === 'bl' ? '' : String(d.ttc == null ? '' : d.ttc), dev: String(d.currency || ''), e: clean(company()) }) });
      if (r.status === 401) { noLogin = Date.now(); return null; }
      var j = await r.json(); return j && j.ok && j.url ? { url: j.url, code: j.code, id: j.id } : null;
    } catch (e) { return null; } finally { clearTimeout(tm); }
  }

  function textFor(pdf) {
    if (pdf.__dsQrCtx && pdf.__dsQrCtx.sig) return pdf.__dsQrCtx.sig.url;
    var p = P(), L = [clean(company())];
    if (pdf.__dsQrCtx) {
      var d = pdf.__dsQrCtx;
      L.push((TYPES[d.docType] || String(d.docType || 'DOCUMENT').toUpperCase()) + ' N° ' + clean(d.ref));
      if (d.date) L.push('Date : ' + clean(d.date));
      if (d.clientName) L.push('Client : ' + clean(d.clientName).slice(0, 60));
      if (d.docType !== 'bl' && d.ttc != null) L.push('Total TTC : ' + money(d.ttc, d.currency));
    } else {
      if (pdf.__dsQrName) L.push('Document : ' + clean(pdf.__dsQrName.replace(/\.pdf$/i, '')).slice(0, 70));
      L.push('Édité le : ' + today());
    }
    if (p.ice) L.push('ICE : ' + clean(p.ice));
    var adr = ''; try { adr = (typeof _companyAddrLine === 'function' && _companyAddrLine()) || p.adresse || ''; } catch (e) { adr = p.adresse || ''; }
    if (adr) L.push('Adresse : ' + clean(adr).slice(0, 90));
    if (p.tel) L.push('Tél : ' + clean(p.tel));
    if (p.email) L.push('E-mail : ' + clean(p.email));
    return L.join('\n');
  }

  function stamp(pdf) {
    if (pdf.__dsQrDone || !on() || typeof QR === 'undefined' || !QR.drawPdf) return;
    pdf.__dsQrDone = true;
    if (pdf.__dsQrOwn && !pdf.__dsQrCtx) return;               /* étiquettes / fiches parc : QR déjà présents */
    var txt = textFor(pdf), n = pdf.internal.getNumberOfPages(), cur = pdf.internal.getCurrentPageInfo ? pdf.internal.getCurrentPageInfo().pageNumber : n;
    var sig = pdf.__dsQrCtx && pdf.__dsQrCtx.sig, pl = P().qr_place;
    /* 2026-12-02 : l'ancienne place en haut à droite (sur l'adresse de l'en-tête) n'est plus utilisée d'office : QR en bas à gauche, sauf si « Place 5 » a été choisie de nouveau dans Paramètres */
    if (pl && !P().qr_place_ok && Math.abs(Number(pl.x) - 170.5) < 1 && Math.abs(Number(pl.y) - 14) < 1) pl = null;
    var s = sig ? 17 : (txt.length > 170 ? 20 : 15), m = 5;
    if (sig) {
      for (var j = 1; j <= n; j++) {
        try {
          pdf.setPage(j);
          var W2 = pdf.internal.pageSize.getWidth(), H2 = pdf.internal.pageSize.getHeight();
          var ss = pl && pl.s ? Number(pl.s) : s, x2 = pl && pl.x != null ? Number(pl.x) : (P().qr_pos === 'br' ? W2 - m - 30 : m + 10), y2 = pl && pl.y != null ? Number(pl.y) : H2 - m - ss - 10.5;
          pdf.setFillColor(255, 255, 255); pdf.setDrawColor(246, 138, 0); pdf.setLineWidth(0.3);
          if (!pl) pdf.roundedRect(x2 - 1.5, y2 - 1.5, 33, ss + 13.2, 1.5, 1.5, 'FD');
          var qx = pl ? x2 : x2 + (30 - ss) / 2;
          pdf.setFillColor(255, 255, 255); pdf.rect(qx - 0.6, y2 - 0.6, ss + 1.2, ss + 1.2, 'F');
          QR.__inner = true; QR.drawPdf(pdf, txt, qx, y2, ss, 'M'); QR.__inner = false;
          var cx = pl ? x2 + ss / 2 : x2 + 15, ty = y2 + ss + 3;
          pdf.setTextColor(40, 40, 40); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(5.6);
          pdf.text('DOCUMENT SIGNÉ · D-SLS', cx, ty, { align: 'center' });
          pdf.setFont('courier', 'bold'); pdf.setFontSize(6.2);
          pdf.text(String(sig.id || ''), cx, ty + 2.6, { align: 'center' }); pdf.text(String(sig.code || ''), cx, ty + 5.1, { align: 'center' });
          pdf.setFont('helvetica', 'normal'); pdf.setFontSize(4.8); pdf.setTextColor(90, 90, 90);
          pdf.text('d-sls.it/verif/document.html', cx, ty + 7.4, { align: 'center' });
        } catch (e) { QR.__inner = false; }
      }
      try { pdf.setPage(cur); } catch (e) {}
      try { pdf.setTextColor(0, 0, 0); pdf.setFont('helvetica', 'normal'); } catch (e) {}
      return;
    }
    for (var i = 1; i <= n; i++) {
      try {
        pdf.setPage(i);
        var W = pdf.internal.pageSize.getWidth(), H = pdf.internal.pageSize.getHeight(), x = W - m - s, y = H - m - s;
        pdf.setFillColor(255, 255, 255); pdf.setDrawColor(210, 214, 220); pdf.setLineWidth(0.2);
        pdf.roundedRect(x - 1.2, y - 1.2, s + 2.4, s + 2.4, 1.2, 1.2, 'FD');
        QR.__inner = true; QR.drawPdf(pdf, txt, x, y, s, 'M'); QR.__inner = false;
      } catch (e) { QR.__inner = false; }
    }
    try { pdf.setPage(cur); } catch (e) {}
  }

  function hook(pdf) {
    if (!pdf || pdf.__dsQrHook) return pdf; pdf.__dsQrHook = true;
    if (ctx) pdf.__dsQrCtx = ctx;
    var out = pdf.output, sav = pdf.save;
    if (typeof out === 'function') pdf.output = function () { try { stamp(this); } catch (e) {} return out.apply(this, arguments); };
    if (typeof sav === 'function') pdf.save = function (name) { try { if (name && !this.__dsQrName) this.__dsQrName = String(name); stamp(this); } catch (e) {} return sav.apply(this, arguments); };
    return pdf;
  }
  /* jsPDF définit output/save sur chaque instance : on enveloppe le constructeur */
  function patch() {
    var ns = window.jspdf, J = ns && ns.jsPDF; if (!J) return false; if (J.__dsQr) return true;
    var W = function () { var a = [null].concat([].slice.call(arguments)); return hook(new (Function.prototype.bind.apply(J, a))()); };
    try { Object.setPrototypeOf(W, J); } catch (e) {} W.prototype = J.prototype; W.API = J.API; W.version = J.version; W.__dsQr = true; W.__orig = J;
    try { ns.jsPDF = W; } catch (e) { return false; }
    if (window.jsPDF === J) window.jsPDF = W;
    return true;
  }

  /* repère les PDF qui dessinent déjà leurs propres QR (étiquettes entrepôt, fiches parc) */
  function wrapQR() {
    if (typeof QR === 'undefined' || !QR.drawPdf || QR.__dsWrapped) return;
    var d0 = QR.drawPdf; QR.__dsWrapped = true;
    QR.drawPdf = function (pdf) { try { if (!QR.__inner && pdf && !pdf.__dsQrCtx) pdf.__dsQrOwn = true; } catch (e) {} return d0.apply(this, arguments); };
  }

  function wrapExport() {
    if (typeof window.exportDocPDF !== 'function' || window.exportDocPDF.__dsQr) return;
    var f = window.exportDocPDF;
    var w = async function (docType, mode, saved) {
      var prev = ctx;
      try { var d = saved || (typeof _getFormDocData === 'function' ? _getFormDocData(docType) : null); ctx = d ? { docType: d.docType || docType, ref: d.ref, date: d.date, clientName: d.clientName, ttc: d.ttc, currency: d.currency } : { docType: docType }; } catch (e0) { ctx = { docType: docType }; }
      try { ctx.sig = await sign(ctx); } catch (e1) {}
      try { return await f.apply(this, arguments); } finally { ctx = prev; }
    };
    w.__dsQr = true; window.exportDocPDF = w;
  }

  /* _ensureJsPDF charge jsPDF à la demande : on applique le patch dès qu'il est là */
  function wrapEnsure() {
    if (typeof window._ensureJsPDF !== 'function' || window._ensureJsPDF.__dsQr) return;
    var e0 = window._ensureJsPDF;
    var w = async function () { var r = await e0.apply(this, arguments); try { patch(); wrapQR(); } catch (e) {} return r; };
    w.__dsQr = true; window._ensureJsPDF = w;
  }

  function init() { wrapQR(); wrapExport(); wrapEnsure(); patch(); }
  init();
  var k = 0, t = setInterval(function () { init(); if (++k > 40) clearInterval(t); }, 250);
  /* Paramètres → En-têtes : réglage du QR signé (case « Sceau numérique » du modèle 5) */
  var PLACE5 = { x: 170.5, y: 14, s: 20 };
  function opt() {
    try {
      var list = document.getElementById('enteteList'); if (!list) return;
      var sec = list.closest('.param-section'); if (!sec || sec.querySelector('#qrSigOpt')) return;
      var p = P(), d = document.createElement('div'); d.id = 'qrSigOpt';
      d.style.cssText = 'margin:12px 0 0;padding:10px 12px;border:1px solid rgba(246,138,0,.45);border-radius:12px;font-size:13px;line-height:1.45';
      d.innerHTML = '<div style="font-weight:800;color:#F68A00;margin-bottom:4px">🔏 QR signé sur vos documents</div>'
        + '<div style="opacity:.85">Devis, factures, BL, avoirs et bons de commande reçoivent un QR signé par le serveur D-SLS (avec ou sans cachet). Le client le scanne : la page « Vérifier un document » confirme qu’il est authentique. Actif quand vous êtes connecté au Cloud D-SLS ; les brouillons ne sont pas signés.</div>'
        + '<label style="display:flex;gap:8px;align-items:center;margin-top:8px;cursor:pointer"><input type="checkbox" id="qrSigOn"' + (p.qr_signe !== false ? ' checked' : '') + '> Signer mes documents</label>'
        + '<label style="display:flex;gap:8px;align-items:center;margin-top:6px">Position du QR : <select id="qrSigPos" style="flex:1;padding:6px;border-radius:8px"><option value="bl"' + ((!p.qr_place || !p.qr_place_ok) && p.qr_pos !== 'br' ? ' selected' : '') + '>En bas à gauche</option><option value="br"' + (!p.qr_place && p.qr_pos === 'br' ? ' selected' : '') + '>En bas à droite</option><option value="m5"' + (p.qr_place && p.qr_place_ok ? ' selected' : '') + '>Cadre « Sceau numérique » de l\u2019en-tête (modèle 5, en haut à droite)</option></select></label>';
      sec.appendChild(d);
      d.addEventListener('change', function (e) {
        var q = P(); if (!q) return;
        if (e.target.id === 'qrSigOn') q.qr_signe = e.target.checked ? true : false;
        if (e.target.id === 'qrSigPos') { var v = e.target.value; if (v === 'm5') { q.qr_place = { x: PLACE5.x, y: PLACE5.y, s: PLACE5.s }; q.qr_place_ok = true; } else { delete q.qr_place; delete q.qr_place_ok; q.qr_pos = v; } }
        try { scheduleSave(); } catch (x) {} try { toast('✓ Réglage enregistré', 'success'); } catch (x) {}
      });
    } catch (e) {}
  }
  var ot = 0; new MutationObserver(function () { if (ot) return; ot = setTimeout(function () { ot = 0; opt(); }, 150); }).observe(document.documentElement, { childList: true, subtree: true });

  window.DSLS_QRDOCS = { stamp: stamp, text: textFor, sign: sign };
})();
