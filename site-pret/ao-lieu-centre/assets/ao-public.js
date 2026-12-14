/* D-SLS — Appels d'offres Maroc (plateforme publique, compte gratuit) */
(function () {
  'use strict';
  /* recherche tapée dans la barre du site (2026-11-01) : pays et continent (« Tunisie », « Europe »), sinon même compréhension que la voix (région, ville, commune, référence, mots-clés) */
  window.__aoAsk = function (t) { voiceAsk._typed = true; var raw = String(t || '').trim(); if (!raw) return; var n = ' ' + plNorm(raw) + ' ', hit = null;
    WORLD.forEach(function (c) { var zc = plNorm(c.t); if (zc && n.indexOf(' ' + zc + ' ') >= 0 && (!hit || zc.length > hit.z.length)) hit = { cont: c.k, z: zc, nm: c.t, ic: c.ic };
      c.p.forEach(function (x) { var z = plNorm(x[1]); if (z && n.indexOf(' ' + z + ' ') >= 0 && (!hit || z.length >= hit.z.length)) hit = { cc: x[0], z: z, nm: x[1], ic: x[2] }; }); });
    if (!hit) { voiceAsk(raw); return; }
    var rest = n.replace(' ' + hit.z + ' ', ' ').split(' ').filter(function (w) { return w && w.length > 1 && VSTOP.indexOf(' ' + w + ' ') < 0; }).join(' ');
    if (hit.cc === 'MA' && rest) { voiceAsk(raw.replace(new RegExp('\\b(au |du |le )?maroc\\b', 'i'), ' ').trim() || raw); return; }
    G.reg = -1; G.prov = -1; G.com = ''; G.regs = []; G.provs = []; G.coms = []; G.xreg = G.xprov = G.xcity = ''; G.ccs = [];
    if (hit.cc) { G.cc = hit.cc; G.cont = CONT[hit.cc]; } else { G.cc = ''; G.cont = hit.cont; }
    G.q = rest; var qi = $('.dQ'); if (qi) qi.value = rest; var pi = $('.dPlace'); if (pi) pi.value = ''; ST = 'open'; go();
    voiceTell('🔎 « ' + esc(raw) + ' » → <b>' + esc(hit.ic + ' ' + hit.nm) + '</b>' + (rest ? ' · mots-clés <b>' + esc(rest) + '</b>' : '') + ' · ouverts');
    setTimeout(function () { var an = $('.ao-tw') || $('#aoN'); if (an) window.scrollTo(0, an.getBoundingClientRect().top + window.pageYOffset - 150); }, 900); };
  var API = '/api/ao-public.php', $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var U = null, FREE = null, ST = 'open', PAGE = 1, PUB = '', LAST = null;
  var EMBED = /[?&]embed=1/.test(location.search) && window.parent !== window, HAVE = {}, CUR = null;
  function toG(m) { m.dsls = 'aobase'; try { window.parent.postMessage(m, location.origin); } catch (e) {} }
  function markHave() { $$('#aoRows tr.r').forEach(function (tr) { var id = HAVE[tr.dataset.rc], td = tr.querySelector('td.lim'); if (id && td && !td.querySelector('.ao-in')) td.insertAdjacentHTML('beforeend', '<span class="ao-in">✓ mes AO</span>'); }); }
  function gBtn(r) { var b = $('#bGes'); if (!b) return; var id = HAVE[r.rc]; b.textContent = id ? '📂 Ouvrir dans mes appels d\'offres' : '➕ Ajouter à mes appels d\'offres'; b.onclick = function () { if (HAVE[r.rc]) toG({ op: 'open', id: HAVE[r.rc] }); else { b.disabled = true; b.textContent = '⏳ Ajout…'; toG({ op: 'add', item: r }); } }; }
  if (EMBED) { document.documentElement.classList.add('embed');
    window.addEventListener('message', function (e) { if (e.origin !== location.origin || !e.data || e.data.dsls !== 'aobase') return;
      if (e.data.op === 'have') { Object.keys(e.data.map || {}).forEach(function (k) { HAVE[k] = e.data.map[k]; }); markHave(); }
      if (e.data.op === 'added') { HAVE[e.data.rc] = e.data.id; var b = $('#bGes'); if (b) { b.disabled = false; if (CUR && CUR.rc == e.data.rc) gBtn(CUR); } markHave(); } }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(v, cur) { v = Number(v) || 0; return v ? v.toLocaleString('fr-FR', { maximumFractionDigits: 0 }) + (cur === 'EUR' ? ' €' : cur === 'TND' ? ' DT' : (!cur || cur === 'MAD') ? ' DH' : ' ' + cur) : '—'; }
  function selCur() { var c = crit().cc || ''; if (c === 'MA') return 'MAD'; if (c && c.split(',').every(function (x) { return ['FR', 'IT', 'ES', 'DE', 'BE', 'AT', 'HR', 'CY', 'EE', 'FI', 'GR', 'IE', 'LV', 'LT', 'LU', 'MT', 'NL', 'PT', 'SK', 'SI', 'ME'].indexOf(x) >= 0; })) return 'EUR'; return ''; }
  function api(a, params, body, n) { n = n || 0;
    var retry = function (j) { if (!body && n < 2) return new Promise(function (ok) { setTimeout(ok, n ? 1500 : 600); }).then(function () { return api(a, params, body, n + 1); }); return j; };
    var q = API + '?a=' + a + (params ? '&' + Object.keys(params).filter(function (k) { return params[k] !== '' && params[k] != null; }).map(function (k) { return k + '=' + encodeURIComponent(params[k]); }).join('&') : '');
    return fetch(q, { method: body ? 'POST' : 'GET', credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' })
      .then(function (r) { return r.json().catch(function () { return retry({ ok: false, err: 'Réponse invalide du serveur.' }); }).then(function (j) { if (r.status === 401) { U = null; show(); } return j; }); })
      .catch(function () { return retry({ ok: false, err: 'Connexion impossible. Vérifiez votre réseau.' }); });
  }
  function days(lim) { if (!lim) return null; var d = new Date(lim.replace(' ', 'T')), t = new Date(); t.setHours(0, 0, 0, 0); var d0 = new Date(d); d0.setHours(0, 0, 0, 0); return Math.round((d0 - t) / 864e5); }
  function fdate(lim) { if (!lim) return '—'; var p = lim.split(' '), d = p[0].split('-'); return d[2] + '/' + d[1] + '/' + d[0]; }
  function msg(el, t, ok) { el.textContent = t || ''; el.className = 'ao-msg ' + (t ? (ok ? 'ok' : 'err') : ''); }

  /* ── Chiffres publics ── */
  api('stats').then(function (j) { if (!j.ok) return; $('#kTot').textContent = j.total.toLocaleString('fr-FR'); $('#kOpen').textContent = j.open.toLocaleString('fr-FR');
    /* compteurs complémentaires : « — » si le serveur ne les fournit pas */
    var nb = function (v) { return typeof v === 'number' && isFinite(v) ? v.toLocaleString('fr-FR') : '—'; };
    if ($('#kC7')) $('#kC7').textContent = nb(j.closing7); if ($('#kNew')) $('#kNew').textContent = nb(j.today);
    window._aoBud = typeof j.budget_open === 'number' && isFinite(j.budget_open) ? j.budget_open : null; aoBud();
    if (j.updated) { var d = new Date(j.updated); $('#kUpd').textContent = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); } else $('#kUpd').textContent = 'en cours'; });

  /* ── Accès ── */
  function teaser() { api('teaser').then(function (j) { var el = $('#aoTeaser'); if (!j.ok || !j.rows.length) return;
    var tg = Object.keys(j.tags || {}).slice(0, 10).map(function (k) { return '<span>' + esc(k) + ' <b>' + j.tags[k] + '</b></span>'; }).join('');
    el.innerHTML = '<div style="font-size:13px;font-weight:700;margin-bottom:6px">Aperçu des marchés ouverts en ce moment</div>' + (tg ? '<div class="ao-chips">' + tg + '</div>' : '')
      + '<div class="ao-tz"><div class="ao-tw"><table class="ao-t"><thead><tr><th style="width:96px">Date limite</th><th style="width:26%">Acheteur</th><th>Objet</th><th style="width:130px">Lieu</th><th style="width:128px;text-align:right">Estimation TTC</th></tr></thead><tbody>'
      + j.rows.map(function (r, i) { var d = days(r.lim); return '<tr class="' + (i >= 4 ? 'bl' : '') + '"><td class="lim">' + fdate(r.lim) + '<small>J-' + d + '</small></td><td class="ach">' + esc(r.acheteur) + '</td><td><div class="obj">' + esc(r.objet) + '</div></td><td class="loc"><div title="' + esc(r.lieu) + '">' + esc(r.lieu) + '</div></td><td class="est">' + money(r.est) + '</td></tr>'; }).join('')
      + '</tbody></table></div><div class="ao-fade"><a class="ao-btn pri" href="#aoGate">Créer mon compte gratuit pour tout voir ↓</a></div></div>'; }); }
  function guestBox() { var g = $('#aoTeaser'); if (!g || !FREE || $('#aoGuest')) return; var d = document.createElement('div'); d.id = 'aoGuest'; d.className = 'ao-card'; d.style.cssText = 'grid-column:1/-1;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;border-color:#1F9D63';
    d.innerHTML = '<div><b style="font-size:16px">👀 Entrer sans compte</b><div style="font-size:13px;color:var(--muted);margin-top:2px">Accès libre et gratuit à tous les marchés et aux dossiers jusqu\'au <b>' + fdFR(FREE) + '</b>, sans inscription. Le compte gratuit sert à mémoriser vos secteurs, recevoir les alertes e-mail et utiliser l\'analyse IA.</div></div><button class="ao-btn pri" type="button" id="bGuest" style="background:#1F9D63;border-color:#1F9D63">Entrer sans compte →</button>';
    d.style.marginBottom = '12px'; var tz = $('#aoTeaser'); tz.parentNode.insertBefore(d, tz); $('#bGuest').onclick = function () { lsG(true); U = guestU(); show(); var a = $('#aoApp'); if (a) a.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; }
  function show() { if (!U) guestBox(); var gb = $('#aoGuest'); if (gb) gb.classList.toggle('ao-hide', !!U); $('#aoGate').classList.toggle('ao-hide', !!U); $('#aoTeaser').classList.toggle('ao-hide', !!U); if (!U && !$('#aoTeaser').innerHTML) teaser(); $('#aoApp').classList.toggle('ao-hide', !U); if (U) { userBar(); if (!LAST) { loadDays(); Promise.all([initDash(), loadSec()]).then(function () { PAGE = 1; refresh(); var m = /[?&]ao=(\d+)/.exec(location.search); if (m) open(+m[1]); else refAuto(); }); } } }
  function lsG(v) { try { if (v === undefined) return localStorage.getItem('ao_guest') === '1'; if (v) localStorage.setItem('ao_guest', '1'); else localStorage.removeItem('ao_guest'); } catch (e) { return false; } }
  function guestU() { return { guest: true, societe: 'Invité', nom: 'Invité', ia_left: 0, ia_max: 0, alert: 0, admin: false }; }
  function fdFR(d) { return d ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4) : ''; }
  function toGate(t) { lsG(false); U = null; LAST = null; show(); var b = $('.ao-tabs button[data-t="' + (t || 'reg') + '"]'); if (b) b.click(); var g = $('#aoGate'); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  function needAcc(what) { return '<div class="ao-box">🔒 <b>' + what + '</b> : réservé aux comptes gratuits (e-mail + mot de passe, 1 minute). <button class="ao-btn pri" type="button" data-acc="reg">Créer mon compte</button> <button class="ao-btn" type="button" data-acc="log">Se connecter</button></div>'; }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-acc]'); if (!b) return; var ov = document.querySelector('.ao-ov'); if (ov) ov.remove(); toGate(b.dataset.acc); });
  function userBar() { if (U.guest) { $('#aoUser').innerHTML = '<button type="button" data-acc="log" title="Connexion facultative : alertes, analyse IA et sélection sur tous vos appareils" style="margin-left:auto;background:none;border:0;padding:2px 4px;color:var(--muted);font:600 12.5px system-ui,sans-serif;text-decoration:underline;cursor:pointer">🔑 Se connecter (facultatif)</button>'; return; } /* accès libre : plus de bandeau d'inscription au milieu de la liste, juste un petit lien discret */
    $('#aoUser').innerHTML = '<span>' + esc(U.societe) + '</span>' + (U.admin ? '<span>· 🤖 analyses illimitées (administrateur)</span>' : '<span>· 🤖 ' + U.ia_left + '/' + U.ia_max + ' analyses ce mois</span>') + '<button class="ao-btn al-bell al-3d" type="button" id="bAl"><span class="al-k" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg></span><span class="al-bt"><b>Alertes</b><small>+ configuration</small></span></button><button class="ao-btn" type="button" id="bProf">👤 Profil</button><button class="ao-btn" type="button" id="bOut">Déconnexion</button>';
    $('#bOut').onclick = function () { api('logout', null, {}).then(function () { U = null; LAST = null; show(); }); }; $('#bProf').onclick = profile; $('#bAl').onclick = alertsPanel; }
  $$('.ao-tabs button').forEach(function (b) { b.onclick = function () { $$('.ao-tabs button').forEach(function (x) { x.classList.toggle('on', x === b); }); $('#fReg').classList.toggle('ao-hide', b.dataset.t !== 'reg'); $('#fLog').classList.toggle('ao-hide', b.dataset.t !== 'log'); $('#fReset').classList.add('ao-hide'); msg($('#gMsg')); }; });
  function form(f) { var o = {}; $$('input,select', f).forEach(function (i) { if (i.name) o[i.name] = i.type === 'checkbox' ? (i.checked ? i.value : '') : i.value.trim(); }); return o; }
  $('#fReg').onsubmit = function (e) { e.preventDefault(); var b = $('button[type=submit]', this); b.disabled = true; api('register', null, form(this)).then(function (j) { b.disabled = false; if (!j.ok) return msg($('#gMsg'), j.err); U = j.user; show(); }); };
  $('#fLog').onsubmit = function (e) { e.preventDefault(); var b = $('button[type=submit]', this); b.disabled = true; api('login', null, form(this)).then(function (j) { b.disabled = false; if (!j.ok) return msg($('#gMsg'), j.err); U = j.user; show(); }); };
  $('#bForgot').onclick = function () { $('#fLog').classList.add('ao-hide'); $('#fReset').classList.remove('ao-hide'); $('input[name=email]', $('#fReset')).value = $('input[name=email]', $('#fLog')).value; msg($('#gMsg')); };
  $('#bSendCode').onclick = function () { var em = $('input[name=email]', $('#fReset')).value.trim(); if (!em) return msg($('#gMsg'), 'Indiquez votre e-mail.'); api('forgot', null, { email: em }).then(function (j) { msg($('#gMsg'), j.ok ? 'Si un compte existe, un code vient d\'être envoyé par e-mail (vérifiez aussi les indésirables).' : j.err, j.ok); }); };
  $('#fReset').onsubmit = function (e) { e.preventDefault(); api('reset', null, form(this)).then(function (j) { if (!j.ok) return msg($('#gMsg'), j.err); U = j.user; show(); }); };

  /* ── Tableau de bord : pays › région › ville › commune, recherche, dates, type, procédure, administrations / établissements publics, familles ── */
  var ICO = { 'Éclairage public': '💡', 'Solaire & photovoltaïque': '☀️', 'Électricité & réseaux': '⚡', 'Énergie & efficacité': '🔋', 'Signalisation & feux': '🚦', 'Voirie & routes': '🛣️', 'Bâtiment & génie civil': '🏗️', 'Eau & assainissement': '💧', 'Espaces verts': '🌳', 'Informatique & télécom': '💻', 'Vidéosurveillance & sécurité': '📹', 'Climatisation & froid': '❄️', 'Véhicules & engins': '🚚', 'Santé & médical': '🏥', 'Alimentation & restauration': '🍽️', 'Nettoyage & gardiennage': '🧹', 'Mobilier & bureau': '🪑', 'Études & contrôle': '📐', 'Communication & événementiel': '📢', 'Agriculture & élevage': '🌾', 'Sport & loisirs': '⚽', 'Formation & conseil': '🎓' };
  var FAM = [['⚡ Énergie & éclairage', ['Éclairage public', 'Solaire & photovoltaïque', 'Électricité & réseaux', 'Énergie & efficacité', 'Signalisation & feux']],
    ['🏗️ BTP & infrastructures', ['Voirie & routes', 'Bâtiment & génie civil', 'Eau & assainissement', 'Espaces verts', 'Climatisation & froid']],
    ['💻 Technologies', ['Informatique & télécom', 'Vidéosurveillance & sécurité']],
    ['📦 Fournitures', ['Véhicules & engins', 'Santé & médical', 'Alimentation & restauration', 'Mobilier & bureau', 'Agriculture & élevage']],
    ['🧾 Services', ['Études & contrôle', 'Nettoyage & gardiennage', 'Communication & événementiel', 'Sport & loisirs', 'Formation & conseil']]];
  var WORLD = [
    { k: 'afr', t: 'Afrique', ic: '🌍', p: [['MA', 'Maroc', '🇲🇦'], ['DZ', 'Algérie', '🇩🇿'], ['TN', 'Tunisie', '🇹🇳'], ['LY', 'Libye', '🇱🇾'], ['EG', 'Égypte', '🇪🇬'], ['MR', 'Mauritanie', '🇲🇷'], ['SN', 'Sénégal', '🇸🇳'], ['CI', 'Côte d\'Ivoire', '🇨🇮'], ['ZA', 'Afrique du Sud', '🇿🇦'], ['AO', 'Angola', '🇦🇴'], ['BJ', 'Bénin', '🇧🇯'], ['BW', 'Botswana', '🇧🇼'], ['BF', 'Burkina Faso', '🇧🇫'], ['BI', 'Burundi', '🇧🇮'], ['CV', 'Cap-Vert', '🇨🇻'], ['CM', 'Cameroun', '🇨🇲'], ['CF', 'Centrafrique', '🇨🇫'], ['KM', 'Comores', '🇰🇲'], ['CG', 'Congo', '🇨🇬'], ['CD', 'RD Congo', '🇨🇩'], ['DJ', 'Djibouti', '🇩🇯'], ['ER', 'Érythrée', '🇪🇷'], ['SZ', 'Eswatini', '🇸🇿'], ['ET', 'Éthiopie', '🇪🇹'], ['GA', 'Gabon', '🇬🇦'], ['GM', 'Gambie', '🇬🇲'], ['GH', 'Ghana', '🇬🇭'], ['GN', 'Guinée', '🇬🇳'], ['GW', 'Guinée-Bissau', '🇬🇼'], ['GQ', 'Guinée équatoriale', '🇬🇶'], ['KE', 'Kenya', '🇰🇪'], ['LS', 'Lesotho', '🇱🇸'], ['LR', 'Liberia', '🇱🇷'], ['MG', 'Madagascar', '🇲🇬'], ['MW', 'Malawi', '🇲🇼'], ['ML', 'Mali', '🇲🇱'], ['MU', 'Maurice', '🇲🇺'], ['MZ', 'Mozambique', '🇲🇿'], ['NA', 'Namibie', '🇳🇦'], ['NE', 'Niger', '🇳🇪'], ['NG', 'Nigeria', '🇳🇬'], ['UG', 'Ouganda', '🇺🇬'], ['RW', 'Rwanda', '🇷🇼'], ['ST', 'Sao Tomé-et-Principe', '🇸🇹'], ['SC', 'Seychelles', '🇸🇨'], ['SL', 'Sierra Leone', '🇸🇱'], ['SO', 'Somalie', '🇸🇴'], ['SD', 'Soudan', '🇸🇩'], ['SS', 'Soudan du Sud', '🇸🇸'], ['TZ', 'Tanzanie', '🇹🇿'], ['TD', 'Tchad', '🇹🇩'], ['TG', 'Togo', '🇹🇬'], ['ZM', 'Zambie', '🇿🇲'], ['ZW', 'Zimbabwe', '🇿🇼']] },
    { k: 'eur', t: 'Europe', ic: '🇪🇺', p: [['FR', 'France', '🇫🇷'], ['IT', 'Italie', '🇮🇹'], ['ES', 'Espagne', '🇪🇸'], ['DE', 'Allemagne', '🇩🇪'], ['AL', 'Albanie', '🇦🇱'], ['AT', 'Autriche', '🇦🇹'], ['BE', 'Belgique', '🇧🇪'], ['BA', 'Bosnie-Herzégovine', '🇧🇦'], ['BG', 'Bulgarie', '🇧🇬'], ['CY', 'Chypre', '🇨🇾'], ['HR', 'Croatie', '🇭🇷'], ['DK', 'Danemark', '🇩🇰'], ['EE', 'Estonie', '🇪🇪'], ['FI', 'Finlande', '🇫🇮'], ['GR', 'Grèce', '🇬🇷'], ['HU', 'Hongrie', '🇭🇺'], ['IE', 'Irlande', '🇮🇪'], ['IS', 'Islande', '🇮🇸'], ['LV', 'Lettonie', '🇱🇻'], ['LI', 'Liechtenstein', '🇱🇮'], ['LT', 'Lituanie', '🇱🇹'], ['LU', 'Luxembourg', '🇱🇺'], ['MK', 'Macédoine du Nord', '🇲🇰'], ['MT', 'Malte', '🇲🇹'], ['MD', 'Moldavie', '🇲🇩'], ['ME', 'Monténégro', '🇲🇪'], ['NO', 'Norvège', '🇳🇴'], ['NL', 'Pays-Bas', '🇳🇱'], ['PL', 'Pologne', '🇵🇱'], ['PT', 'Portugal', '🇵🇹'], ['CZ', 'République tchèque', '🇨🇿'], ['RO', 'Roumanie', '🇷🇴'], ['GB', 'Royaume-Uni', '🇬🇧'], ['RS', 'Serbie', '🇷🇸'], ['SK', 'Slovaquie', '🇸🇰'], ['SI', 'Slovénie', '🇸🇮'], ['SE', 'Suède', '🇸🇪'], ['CH', 'Suisse', '🇨🇭'], ['TR', 'Turquie', '🇹🇷'], ['UA', 'Ukraine', '🇺🇦']] },
    { k: 'ame', t: 'Amériques', ic: '🌎', p: [['US', 'États-Unis', '🇺🇸'], ['CA', 'Canada', '🇨🇦'], ['MX', 'Mexique', '🇲🇽'], ['BR', 'Brésil', '🇧🇷'], ['CO', 'Colombie', '🇨🇴'], ['AR', 'Argentine', '🇦🇷'], ['CL', 'Chili', '🇨🇱'], ['PE', 'Pérou', '🇵🇪'], ['EC', 'Équateur', '🇪🇨'], ['BO', 'Bolivie', '🇧🇴'], ['PY', 'Paraguay', '🇵🇾'], ['UY', 'Uruguay', '🇺🇾'], ['VE', 'Venezuela', '🇻🇪'], ['GT', 'Guatemala', '🇬🇹'], ['HN', 'Honduras', '🇭🇳'], ['SV', 'Salvador', '🇸🇻'], ['NI', 'Nicaragua', '🇳🇮'], ['CR', 'Costa Rica', '🇨🇷'], ['PA', 'Panama', '🇵🇦'], ['DO', 'République dominicaine', '🇩🇴'], ['HT', 'Haïti', '🇭🇹'], ['CU', 'Cuba', '🇨🇺'], ['JM', 'Jamaïque', '🇯🇲'], ['TT', 'Trinité-et-Tobago', '🇹🇹'], ['BZ', 'Belize', '🇧🇿'], ['GY', 'Guyana', '🇬🇾'], ['SR', 'Suriname', '🇸🇷'], ['BS', 'Bahamas', '🇧🇸'], ['BB', 'Barbade', '🇧🇧'], ['LC', 'Sainte-Lucie', '🇱🇨'], ['GD', 'Grenade', '🇬🇩'], ['DM', 'Dominique', '🇩🇲'], ['VC', 'Saint-Vincent-et-les-Grenadines', '🇻🇨'], ['AG', 'Antigua-et-Barbuda', '🇦🇬'], ['KN', 'Saint-Christophe-et-Niévès', '🇰🇳']] },
    { k: 'mo', t: 'Moyen-Orient', ic: '🕌', p: [['SA', 'Arabie saoudite', '🇸🇦'], ['AE', 'Émirats arabes unis', '🇦🇪'], ['QA', 'Qatar', '🇶🇦'], ['KW', 'Koweït', '🇰🇼'], ['BH', 'Bahreïn', '🇧🇭'], ['OM', 'Oman', '🇴🇲'], ['YE', 'Yémen', '🇾🇪'], ['IQ', 'Irak', '🇮🇶'], ['JO', 'Jordanie', '🇯🇴'], ['LB', 'Liban', '🇱🇧'], ['SY', 'Syrie', '🇸🇾'], ['PS', 'Palestine', '🇵🇸'], ['IR', 'Iran', '🇮🇷']] },
    { k: 'asi', t: 'Asie', ic: '🌏', p: [['CN', 'Chine', '🇨🇳'], ['JP', 'Japon', '🇯🇵'], ['IN', 'Inde', '🇮🇳'], ['PK', 'Pakistan', '🇵🇰'], ['AF', 'Afghanistan', '🇦🇫']] }];
  /* noms des pays dans la langue choisie par le visiteur */
  try { var DNL = (window.__dslsLg && window.__dslsLg()) || (document.documentElement.lang || 'fr').slice(0, 2), DN = new Intl.DisplayNames([DNL], { type: 'region' }); WORLD.forEach(function (c) { c.p.forEach(function (x) { try { var n = DN.of(x[0]); if (n && n !== x[0]) x[1] = n; } catch (e) {} }); }); } catch (e) {}
  /* « Date limite » expliquée : dernier jour et heure pour déposer son offre (dans la langue du visiteur) */
  function DLT() { var l = (window.__dslsLg && window.__dslsLg()) || (document.documentElement.lang || 'fr').slice(0, 2);
    return ({ fr: ['Date limite de dépôt des offres', 'Dernier jour et heure pour déposer votre offre ; après, le marché est clôturé', 'Date limite de dépôt'],
      it: ['Scadenza presentazione offerte', 'Ultimo giorno e ora per presentare l\'offerta; dopo, la gara è chiusa', 'Scadenza offerte'],
      en: ['Bid submission deadline', 'Last day and time to submit your bid; after that the tender is closed', 'Bid deadline'],
      es: ['Fecha límite de presentación de ofertas', 'Último día y hora para presentar su oferta; después, la licitación se cierra', 'Plazo de ofertas'],
      ar: ['آخر أجل لإيداع العروض', 'آخر يوم وساعة لإيداع عرضك؛ بعد ذلك تُغلق الصفقة', 'آخر أجل للإيداع'] })[l] || null || ['Date limite de dépôt des offres', 'Dernier jour et heure pour déposer votre offre ; après, le marché est clôturé', 'Date limite de dépôt']; }
  var CONT = {}, CCN = {}; WORLD.forEach(function (c) { c.p.forEach(function (x) { CONT[x[0]] = c.k; CCN[x[0]] = x; }); });
  var ANN = [['ao', '📢', 'Appels d\'offres', 1], ['bc', '🧾', 'Bons de commande', 0], ['pv', '📋', 'Extraits de PV (commission)', 0], ['res', '🏆', 'Résultats définitifs', 0], ['att', '📑', 'Marchés attribués', 0], ['info', 'ℹ️', 'Annonces d\'information', 0], ['pp', '🗓', 'Programmes prévisionnels', 0], ['annul', '🚫', 'Consultations annulées', 0], ['ach', '✅', 'Rapports d\'achèvement', 0], ['pres', '📄', 'Rapports de présentation', 0], ['resil', '⛔', 'Décisions de résiliation', 0], ['conv', '🤝', 'Conventions & contrats', 0], ['audit', '🔍', 'Synthèses d\'audit', 0], ['excl', '🚷', 'Sociétés exclues', 0]];
  var PROCS = [['AOO', 'Appel d\'offres ouvert'], ['AOS', 'Appel d\'offres simplifié'], ['ARCH', 'Consultation / concours architectural'], ['AMI', 'Manifestation d\'intérêt'], ['MN', 'Marché négocié'], ['EEI', 'Enchère électronique']];
  var RSHORT = ['Tanger', 'L\'Oriental', 'Fès-Meknès', 'Rabat-Salé', 'Béni Mellal', 'Casa-Settat', 'Marrakech', 'Drâa-Tafilalet', 'Souss-Massa', 'Guelmim', 'Laâyoune', 'Dakhla'];
  var GEO = { regions: [], prov: [] }, FC = null, SEC = [], SECOPEN = false;
  function newG() { return { ccs: [], regs: [], provs: [], coms: [], cont: 'afr', cc: 'MA', reg: -1, prov: -1, com: '', xreg: '', xprov: '', xcity: '', nat: false, q: '', emin: '', emax: '', d1: '', d2: '', days: 0, ann: 'ao', proc: '', sort: '', mk: ['pub', 'pri', 'prv'] }; }
  var G = newG();
  /* Suivre sur WhatsApp : message pré-rempli avec les critères du visiteur */
  var WAI = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="vertical-align:-3px"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
  function waFollow() {
    var zone = [].map.call(document.querySelectorAll('.d-crumb select'), function (x) { var o = x.options[x.selectedIndex]; return o ? o.text.replace(/\s*\([\d\s  ]+\)\s*$/, '').replace(/^[^A-Za-zÀ-ÿ\u0600-\u06FF]+/, '').trim() : ''; }).filter(function (t) { return t && !/^(Tou|Commune \(|Monde|Afrique|Europe|Am[ée]riques|Asie|Moyen-Orient|Oc[ée]anie)/i.test(t); });
    var mkL = { pub: 'Public', pri: 'Semi-public', prv: 'Privé' };
    var t = 'Bonjour D-SLS, je souhaite suivre sur WhatsApp les nouveaux appels d\'offres :\n'
      + '• Secteurs : ' + (SEC.length ? SEC.join(', ') : 'tous') + '\n'
      + '• Zone : ' + (zone.length ? zone.join(' › ') : 'tout le Maroc') + '\n'
      + '• Acheteurs : ' + G.mk.map(function (k) { return mkL[k] || k; }).join(', ') + '\n'
      + (U && !U.guest && U.societe ? '• Société : ' + U.societe + '\n' : '')
      + '(Appels d\'offres Maroc · d-sls.it)';
    return 'https://wa.me/393337650586?text=' + encodeURIComponent(t);
  }
  window.__aoWa = waFollow;
  function nice(t) { return String(t).toLowerCase().replace(/(^|[\s\-'])([a-zà-ÿ])/g, function (m, a, b) { return a + b.toUpperCase(); }).replace('Taroudannt', 'Taroudant'); }
  function crit() { var o = { st: ST, p: PAGE, sort: G.sort, q: G.q, emin: G.emin, emax: G.emax, d1: G.d1, d2: G.d2, days: G.days || '', ann: G.ann, proc: G.proc, mk: G.mk.length >= 3 ? '' : G.mk.join(','), nat: '' };
    o.cc = (G.ccs && G.ccs.length > 1) ? G.ccs.join(',') : G.cc || (G.cont ? WORLD.filter(function (w) { return w.k === G.cont; })[0].p.map(function (x) { return x[0]; }).join(',') : 'ALL');
    if (G.regs && G.regs.length > 1) o.reg = G.regs.join(','); else if (G.reg >= 0) o.reg = G.reg; if (G.provs && G.provs.length > 1) o.prov = G.provs.join(','); else if (G.prov >= 0) o.prov = G.prov; if (G.coms && G.coms.length > 1) o.com = G.coms.join('~'); else if (G.com) o.com = G.com; if (G.cc && G.cc !== 'MA') { if (G.xreg) o.xreg = G.xreg; if (G.xprov) o.xprov = G.xprov; if (G.xcity) o.xcity = G.xcity; } if (SEC.length) o.tag = SEC.join('|'); if (PUB) { o.pub = PUB; o.st = 'all'; } return o; }
  /* 2026-10-30 : l'icône de chaque liste (pays, région, ville, commune) est affichée en grand à gauche de la liste */
  function sel(cls, label, opts, dis) { return '<span class="d-sw"><i class="d-si" aria-hidden="true"></i><select class="' + cls + '" aria-label="' + label + '"' + (dis ? ' disabled' : '') + '>' + opts + '</select></span>'; }
  function opt(v, t, on, dis) { var m = /^([^A-Za-z0-9À-ÿ\u0600-\u06FF‹(—]+?)\s+(.*)$/.exec(String(t)), ic = m ? m[1].trim() : '', tx = m ? m[2] : t; return '<option value="' + esc(v) + '"' + (ic ? ' data-ic="' + esc(ic) + '"' : '') + (on ? ' selected' : '') + (dis ? ' disabled' : '') + '>' + tx + '</option>'; }
  /* bandeaux verticaux : grande icône à toucher (la liste s'ouvre), petit titre + valeur + nombre (choix n° 4, 2026-10-30) */
  var LBL = { dAnn: 'Annonce', dProc: 'Procédure', dSort: 'Tri', dCont: 'International', dCty: 'Pays', dReg: 'Région', dProv: 'Ville', dCom: 'Commune', dXReg: 'Région', dXProv: 'Province', dXCity: 'Ville / commune' };
  function selIcons(root) { [].forEach.call((root || document).querySelectorAll('.d-crumb .d-sw'), function (w) {
    var s = w.querySelector('select'), i = w.querySelector('.d-si'), cb = w.querySelector('.dCtyBtn');
    var tx = w.querySelector('.d-tx'); if (!tx) { tx = document.createElement('span'); tx.className = 'd-tx'; tx.innerHTML = '<small></small><b></b>'; w.appendChild(tx); var em = document.createElement('em'); em.className = 'd-n'; w.appendChild(em); }
    var em2 = w.querySelector('.d-n');
    if (cb) { tx.querySelector('small').textContent = 'Pays'; var m = /^(.*?)(?:\s*\(([\d\s  ]+)\))?$/.exec(cb.firstChild ? cb.firstChild.textContent : cb.textContent); tx.querySelector('b').textContent = m ? m[1] : ''; em2.textContent = m && m[2] ? m[2] : ''; i.onclick = null; w.onclick = ctyPick; w.style.cursor = 'pointer'; tx.onclick = null; return; }
    if (!s || !i) return;
    var cls = [].filter.call(s.classList, function (c) { return LBL[c]; })[0];
    var PK = { dReg: [regPick, 'regs', 'régions'], dProv: [provPick, 'provs', 'villes'], dCom: [comPick, 'coms', 'communes'], dXReg: [function () { xPick('xreg', 'Choisir les régions'); }, 'xreg', 'régions'], dXProv: [function () { xPick('xprov', 'Choisir les provinces'); }, 'xprov', 'provinces'], dXCity: [function () { xPick('xcity', 'Choisir les villes'); }, 'xcity', 'villes'] }[cls];
    if (PK) { s.style.pointerEvents = 'none'; i.onclick = null; w.onclick = PK[0]; w.style.cursor = 'pointer'; }
    tx.querySelector('small').textContent = LBL[cls] || s.getAttribute('aria-label') || '';
    var up = function () { var o = s.options[s.selectedIndex]; i.textContent = (o && o.getAttribute('data-ic')) || (s.options[0] && s.options[0].getAttribute('data-ic')) || ''; var t = o ? o.text : '', m = /^(.*?)(?:\s*\(([\d\s  ]+)\))?$/.exec(t); tx.querySelector('b').textContent = m ? m[1] : t; em2.textContent = m && m[2] ? m[2] : ''; w.classList.toggle('d-dis', !!s.disabled);
      if (PK && /^x/.test(PK[1])) { var xa = G[PK[1]] ? G[PK[1]].split('~') : []; if (xa.length > 1) { tx.querySelector('b').textContent = xa.length + ' ' + PK[2] + ' : ' + xa.join(', '); em2.textContent = ''; } return; }
      if (PK && G[PK[1]] && G[PK[1]].length > 1) { var arr = G[PK[1]], nm = arr.map(function (v) { var op = [].filter.call(s.options, function (q) { return q.value === String(v); })[0]; return op ? op.text.replace(/\s*\([\d\s  ]+\)\s*$/, '') : (PK[1] === 'coms' ? String(v).split(':')[1] : (PK[1] === 'regs' ? GEO.regions[v] : nice(GEO.prov[v][0]))); }); tx.querySelector('b').textContent = arr.length + ' ' + PK[2] + ' : ' + nm.join(', '); em2.textContent = ''; } };
    up(); s.addEventListener('change', function () { up(); rings(); }); }); rings(); try { geoRows(); } catch (e) {} aoHead(); }
  /* anneau 3D autour du nombre (choix n° 5, 2026-10-30) : l'anneau se remplit selon la part du bandeau précédent */
  /* en-tête : icône du lieu + « Appels d'offres <lieu> » qui suit le pays / continent choisi + guide en 3 étapes (choix n° 5, 2026-10-30) */
  function aoHead() {
    var h = document.querySelector('.ao-h'), L = h && h.firstElementChild; if (!L) return;
    if (!L.__aoh) { L.__aoh = 1; L.className = 'aoh'; var seen = false; try { seen = localStorage.getItem('aoGuide') === '1'; } catch (e) {}
      L.innerHTML = '<div class="aoh-bar"><span class="aoh-fl"></span><h1 class="aoh-t">Appels d’offres <em></em></h1><span class="aoh-free">Gratuit</span><span class="aoh-sp"></span><button type="button" class="aoh-i" aria-label="Guide" title="Guide">i</button></div>'
        + '<div class="aoh-g"><p class="aoh-d"></p><div class="aoh-sts"><div class="aoh-st"><b>1</b><div><strong>Lieu</strong><span class="aoh-s1"></span></div></div><div class="aoh-st"><b>2</b><div><strong>Filtres</strong><span>Acheteur, activité, montant, date.</span></div></div><div class="aoh-st"><b>3</b><div><strong>Alertes</strong><span>Chaque nouveau marché par e-mail.</span></div></div></div></div>';
      if (!seen) { L.classList.add('open'); try { localStorage.setItem('aoGuide', '1'); } catch (e) {} }
      L.querySelector('.aoh-i').onclick = function () { L.classList.toggle('open'); }; try { ntMount(); } catch (e) {}
      if (!document.getElementById('aohCss')) { var P = 'html:root:root:not(#z1):not(#z2) body ', D = 'html:root:root[data-theme=day]:not(#z1):not(#z2) body ', st = document.createElement('style'); st.id = 'aohCss';
        st.textContent = P + '.ao-h{align-items:flex-start!important}' + P + '.aoh{flex:1 1 auto;min-width:0;border:1px solid #262B31;background:linear-gradient(180deg,#4A525C,#353B43);box-shadow:0 4px 0 #1B1F24;border-radius:14px;padding:10px 12px;color:#fff}'
          + P + '.aoh-bar{display:flex;align-items:center;gap:12px;min-width:0}' + P + '.aoh-sp{flex:1 1 auto}'
          + P + '.aoh-fl{flex:0 0 44px;height:44px;display:grid;place-items:center;font-size:24px;border-radius:11px;border:1px solid #262B31;background:linear-gradient(180deg,#5A636E,#3E454E);box-shadow:0 3px 0 #1B1F24}'
          + P + '.aoh-t{margin:0!important;font:800 22px/1.15 system-ui,-apple-system,"Segoe UI",sans-serif!important;color:#fff!important;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}' + P + '.aoh-t em{font-style:normal;color:#F6B04A}'
          + P + '.aoh-free{font:800 10.5px/1 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.07em;color:#fff;background:linear-gradient(180deg,#3FBF6A,#23934A);border-radius:20px;padding:5px 10px;white-space:nowrap}'
          + P + '.aoh-i{flex:0 0 38px;height:38px;border-radius:11px;cursor:pointer;font:700 17px/1 Georgia,serif;color:#F6B04A;border:1px solid #262B31;background:linear-gradient(180deg,#5A636E,#3E454E);box-shadow:0 3px 0 #1B1F24}'
          + P + '.aoh.open .aoh-i{color:#fff;border-color:#B8650A;background:linear-gradient(180deg,#F6B04A,#D97A06);box-shadow:0 3px 0 #9A5408}' + P + '.aoh-i:active{transform:translateY(2px);box-shadow:0 1px 0 #1B1F24}'
          + P + '.aoh-g{display:none;margin-top:10px}' + P + '.aoh.open .aoh-g{display:block}' + P + '.aoh-d{margin:0 0 8px!important;font-size:13px!important;line-height:1.45;color:#E3E7EC!important}' + P + '.aoh-d a{color:#F6B04A!important}'
          + P + '.aoh-sts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}' + P + '.aoh-st{display:flex;gap:10px;align-items:flex-start;padding:9px 11px;border-radius:11px;border:1px solid #262B31;background:linear-gradient(180deg,#5A636E,#3E454E);box-shadow:0 3px 0 #1B1F24;font-size:12.5px;line-height:1.35;color:#E3E7EC}'
          + P + '.aoh-st b{flex:0 0 26px;height:26px;border-radius:8px;display:grid;place-items:center;color:#fff;font-weight:800;background:linear-gradient(180deg,#F6B04A,#D97A06)}' + P + '.aoh-st strong{display:block;color:#fff;font-size:13px}'
          + D + '.aoh,' + D + '.aoh-fl,' + D + '.aoh-i,' + D + '.aoh-st{border-color:#C9CED6;background:linear-gradient(180deg,#fff,#E9ECEF);box-shadow:0 4px 0 #AEB5BF;color:#1E2329}'
          + D + '.aoh-t{color:#1E2329!important}' + D + '.aoh-t em{color:#D97A06}' + D + '.aoh-i{color:#D97A06}' + D + '.aoh.open .aoh-i{color:#fff;border-color:#B8650A;background:linear-gradient(180deg,#F6B04A,#D97A06);box-shadow:0 3px 0 #9A5408}'
          + D + '.aoh-d{color:#5B636D!important}' + D + '.aoh-d a{color:#D97A06!important}' + D + '.aoh-st{color:#5B636D}' + D + '.aoh-st strong{color:#1E2329}'
          + '@media(max-width:760px){' + P + '.aoh-sts{grid-template-columns:1fr}' + P + '.aoh-t{font-size:18px!important;white-space:normal!important;overflow:visible!important}' + P + '.aoh-bar{flex-wrap:wrap}' + P + '.aoh-fl{flex-basis:38px;height:38px;font-size:20px}}';
        (document.head || document.documentElement).appendChild(st); } }
    /* lieu affiché : pays choisi (ou nombre de pays), sinon continent, sinon Monde */
    var nm = '', ic = '', cb = document.querySelector('.dCtyBtn'), cw = cb && cb.closest('.d-sw');
    if (G.ccs && G.ccs.length > 1) { nm = G.ccs.length + ' pays'; ic = '🌐'; }
    else if (G.cc && cw) { var b = cw.querySelector('.d-tx b'), i = cw.querySelector('.d-si'); nm = b ? b.textContent.trim() : ''; ic = i ? i.textContent.trim() : ''; }
    if (!nm) { var cs = document.querySelector('select.dCont'), o = cs && cs.options[cs.selectedIndex]; if (o && o.value) { nm = o.text.replace(/\s*\([\d\s  ]+\)\s*$/, ''); ic = o.getAttribute('data-ic') || '🌍'; } }
    if (!nm) { nm = 'Monde'; ic = '🌐'; }
    /* plateforme mondiale : titre fixe « du monde entier » (2026-11-02) */
    L.querySelector('.aoh-t em').textContent = 'du monde entier'; L.querySelector('.aoh-fl').textContent = '🌐';
    var ma = G.cc === 'MA' && !(G.ccs && G.ccs.length > 1);
    L.querySelector('.aoh-d').innerHTML = '<span>Les appels d’offres publics du monde entier — Afrique, Europe, Amériques, Moyen-Orient, Asie — avec l’estimation TTC, les dates limites, les résultats des commissions et l’analyse des dossiers par intelligence artificielle.</span>' + (ma ? ' <a href="marches-publics/">Parcourir par secteur et région →</a>' : '');
    L.querySelector('.aoh-s1').textContent = ma ? 'Choisissez région, ville ou commune.' : (G.cc ? 'Choisissez région ou ville.' : 'Choisissez un pays.');
  }
  /* lieu en icônes horizontales : continents → pays → région… (2026-10-30) */
  /* pays (choix n°2, 2026-11-02) : 5 continents ; on en touche un → ses pays avec interrupteur rouge/vert ; « Valider » ferme la liste et ne garde que les pays choisis. Défaut : Maroc. */
  var GOPEN = '', GPEND = null;
  function geoRows() {
    var cs = document.querySelector('select.dCont'), cw = cs && cs.closest('.d-sw'); if (!cw) return;
    var host = cw.parentNode, old = host.querySelector('.d-geo'), oldSc = old && old.querySelector('.gp-list') ? old.querySelector('.gp-list').scrollTop : 0, oldCs = old && old.querySelector('.g-conts') ? old.querySelector('.g-conts').scrollLeft : 0; if (old) old.remove();
    var pw = document.querySelector('.dCtyBtn'), pws = pw && pw.closest('.d-sw');
    var TT = function (x) { try { return window.DSLS_I18N ? DSLS_I18N.t(x) : x; } catch (z) { return x; } };
    var box = document.createElement('div'); box.className = 'd-geo';
    var cur = (G.ccs && G.ccs.length > 1) ? G.ccs.slice() : (G.cc ? [G.cc] : []);
    if (!cur.length) { cur = ['MA']; G.cc = 'MA'; G.ccs = []; G.cont = 'afr'; }
    var L = GOPEN ? (GPEND || cur) : cur;
    function nIn(k) { return L.filter(function (c) { return CONT[c] === k; }).length; }
    var h = '<div class="g-row g-conts">' + WORLD.map(function (c) { var n = nIn(c.k); return '<button type="button" class="g-t' + (GOPEN === c.k ? ' on' : '') + '" data-c="' + c.k + '"><i>' + c.ic + '</i><span>' + esc(c.t) + '</span>' + (n ? '<em>' + n + '</em>' : '') + '</button>'; }).join('') + '</div>';
    var W = GOPEN && WORLD.filter(function (c) { return c.k === GOPEN; })[0];
    if (W) { var ps = W.p.map(function (x) { return [x, cnt('cc', x[0])]; }).sort(function (a, b) { return b[1] - a[1]; });
      h += '<div class="gp-list">' + ps.map(function (q) { var x = q[0], on = L.indexOf(x[0]) >= 0; return '<button type="button" class="g-t gp-r' + (on ? ' gp-on' : '') + '" data-cc="' + x[0] + '"><i>' + x[2] + '</i><span>' + esc(x[1]) + '</span><em>' + q[1] + '</em><u class="gp-sw"></u></button>'; }).join('') + '</div>'
        + '<div class="gp-bar"><button type="button" class="g-t" data-a="all">✓ ' + esc(TT('Tout cocher')) + '</button><button type="button" class="g-t" data-a="clr">✕ ' + esc(TT('Effacer')) + '</button><button type="button" class="g-t gp-ok" data-a="ok">✓ ' + esc(TT('Valider')) + ' (' + L.length + ')</button></div>'; }
    else h += '<div class="gp-sum">' + cur.map(function (c) { var x = CCN[c] || [c, c, '🏳️']; return '<span class="gp-tag"><i>' + x[2] + '</i>' + esc(x[1]) + (cnt('cc', c) ? ' <em>' + cnt('cc', c) + '</em>' : '') + (cur.length > 1 || c !== 'MA' ? '<b data-x="' + c + '"></b>' : '') + '</span>'; }).join('') + '</div>';
    box.innerHTML = h; host.insertBefore(box, cw);
    cw.classList.add('d-gh'); if (pws) pws.classList.add('d-gh');
    var ls = box.querySelector('.gp-list'); if (ls) ls.scrollTop = oldSc; var cr = box.querySelector('.g-conts'); if (cr) cr.scrollLeft = oldCs;
    function apply(list) { G.reg = -1; G.prov = -1; G.com = ''; G.regs = []; G.provs = []; G.coms = []; G.xreg = G.xprov = G.xcity = '';
      if (!list.length) list = ['MA']; if (list.length > 1) { G.ccs = list; G.cc = ''; var k0 = CONT[list[0]]; G.cont = list.every(function (c) { return CONT[c] === k0; }) ? k0 : ''; } else { G.ccs = []; G.cc = list[0]; G.cont = CONT[list[0]]; }
      go(); }
    box.onclick = function (e) { var x = e.target.closest('[data-x]'), b = e.target.closest('.g-t');
      if (x) { apply(cur.filter(function (c) { return c !== x.getAttribute('data-x'); })); return; }
      if (!b) return; var a = b.getAttribute('data-a');
      if (b.hasAttribute('data-c')) { var k = b.getAttribute('data-c'); if (GOPEN === k) { GOPEN = ''; GPEND = null; } else { GOPEN = k; GPEND = GPEND || cur.slice(); } geoRows(); return; }
      if (b.hasAttribute('data-cc')) { var c = b.getAttribute('data-cc'), i = GPEND.indexOf(c); if (i >= 0) GPEND.splice(i, 1); else GPEND.push(c); geoRows(); return; }
      if (a === 'all' || a === 'clr') { var ks = WORLD.filter(function (w) { return w.k === GOPEN; })[0].p.map(function (y) { return y[0]; }); GPEND = GPEND.filter(function (c) { return ks.indexOf(c) < 0; }); if (a === 'all') GPEND = GPEND.concat(ks); geoRows(); return; }
      if (a === 'ok') { var nl = GPEND || cur; GOPEN = ''; GPEND = null; apply(nl.slice()); } };
    box.addEventListener('wheel', function (e) { var r = e.target.closest('.g-row'); if (r && Math.abs(e.deltaY) > Math.abs(e.deltaX) && r.scrollWidth > r.clientWidth) { r.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    if (!document.getElementById('geoCss')) { var P = 'html:root:root:not(#z1):not(#z2) body ', D = 'html:root:root[data-theme=day]:not(#z1):not(#z2) body ', st = document.createElement('style'); st.id = 'geoCss';
      st.textContent = P + '.d-geo{display:flex;flex-direction:column;gap:8px;margin:2px 0 8px;min-width:0;width:100%;flex:1 1 100%;grid-column:1/-1}' + P + '.g-row{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:thin;min-width:0}'
        + P + '.g-conts{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));overflow:visible}'
        + P + '.g-t{flex:0 0 auto;width:auto;height:auto;margin:0;display:flex;align-items:center;gap:8px;padding:7px 12px 7px 7px;border-radius:12px;cursor:pointer;font:700 13.5px/1.1 system-ui,-apple-system,sans-serif;color:#fff;border:1px solid #262B31;background:linear-gradient(180deg,#4A525C,#353B43);box-shadow:0 4px 0 #1B1F24;white-space:nowrap;min-width:0}'
        + P + '.g-t i{font-style:normal;flex:0 0 32px;height:32px;display:grid;place-items:center;font-size:19px;border-radius:9px;background:rgba(255,255,255,.08)}' + P + '.g-t span{overflow:hidden;text-overflow:ellipsis}'
        + P + '.g-t em{margin-left:auto;font:800 11px/1 ui-monospace,monospace;font-style:normal;color:#E3E7EC;background:rgba(0,0,0,.22);border-radius:10px;padding:4px 7px}'
        + P + '.g-t.on{border-color:#B8650A;background:linear-gradient(180deg,#F6B04A,#D97A06);box-shadow:0 4px 0 #9A5408;color:#fff}' + P + '.g-t.on em{color:#fff;background:rgba(0,0,0,.18)}'
        + P + '.g-t:active{transform:translateY(3px);box-shadow:0 1px 0 #1B1F24}' + P + '.g-t.g-z{opacity:.55}' + P + '.g-c{padding-right:10px}'
        + D + '.g-t{color:#1E2329;border-color:#C9CED6;background:linear-gradient(180deg,#fff,#E9ECEF);box-shadow:0 4px 0 #AEB5BF}' + D + '.g-t i{background:rgba(0,0,0,.05)}' + D + '.g-t em{color:#1E2329;background:rgba(0,0,0,.07)}'
        + D + '.g-t.on{color:#fff;border-color:#B8650A;background:linear-gradient(180deg,#F6B04A,#D97A06);box-shadow:0 4px 0 #9A5408}' + D + '.g-t.on em{color:#fff;background:rgba(0,0,0,.15)}'
        + P + '.g-conts{grid-template-columns:repeat(5,minmax(0,1fr))}'
        + P + '.gp-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;max-height:300px;overflow-y:auto;padding:2px 2px 6px;scrollbar-width:thin}'
        + P + '.d-geo .gp-list .g-t.gp-r{width:100%;max-width:100%;padding:6px 10px 6px 6px}' + P + '.d-geo .gp-bar .g-t{width:auto}' + P + '.d-geo .gp-list .gp-r span{flex:1 1 auto;min-width:0;text-align:start}' + P + '.d-geo .gp-list .gp-r em{margin:0;margin-inline-start:auto}'
        + P + '.gp-sw{display:block;position:relative;flex:0 0 30px;width:30px;height:17px;border-radius:9px;background:linear-gradient(180deg,#F04438,#C4271C);box-shadow:inset 0 1px 2px rgba(0,0,0,.25),0 2px 0 #7A140E;text-decoration:none}'
        + P + '.gp-sw::after{content:"";position:absolute;top:2.5px;inset-inline-start:2.5px;width:12px;height:12px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.35)}'
        + P + '.gp-on .gp-sw{background:linear-gradient(180deg,#5EE0A0,#25B572);box-shadow:0 0 0 1.5px rgba(255,255,255,.7)}' + P + '.gp-on .gp-sw::after{inset-inline-start:15.5px}'
        + P + '.gp-r.gp-on,' + D + '.gp-r.gp-on,' + P + '.gp-ok,' + D + '.gp-ok{color:#fff;border-color:#167A4E;background:linear-gradient(180deg,#25B572,#1C9460);box-shadow:0 4px 0 #0F5C3A}'
        + P + '.gp-r.gp-on em,' + D + '.gp-r.gp-on em{color:#fff;background:rgba(255,255,255,.25)}'
        + P + '.gp-bar{display:flex;gap:8px}' + P + '.gp-bar .g-t{padding:9px 12px;justify-content:center}' + P + '.gp-ok{flex:1 1 auto}'
        + P + '.gp-sum{display:flex;flex-wrap:wrap;gap:8px;align-items:center}'
        + P + '.gp-tag{display:inline-flex;align-items:center;gap:6px;padding:6px 8px;border-radius:999px;font:700 13.5px/1.1 system-ui,-apple-system,sans-serif;color:#fff;background:linear-gradient(180deg,#25B572,#1C9460);border:1px solid #167A4E;box-shadow:0 3px 0 #0F5C3A}'
        + P + '.gp-tag i{font-style:normal;font-size:17px}' + P + '.gp-tag em{font:800 11px/1 ui-monospace,monospace;font-style:normal;background:rgba(255,255,255,.25);border-radius:10px;padding:3px 6px}'
        + P + '.gp-tag b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,.3);font-size:10px;cursor:pointer}' + P + '.gp-tag b::before{content:"✕"}'
        + '@media(max-width:760px){' + P + '.gp-list{grid-template-columns:1fr}}'
        + '@media(max-width:760px){' + P + '.g-conts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));overflow:visible}' + P + '.g-conts .g-t{width:100%;min-width:0}}' + P + '.d-crumb .d-sw.d-gh{display:none}' + P + '.cty-ov{background:rgba(15,18,22,.72);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}' + 'html:root:root:not(#z1):not(#z2) .cty-ov{background:rgba(15,18,22,.72);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}';
      st.textContent = st.textContent.replace(/([^;{}]+:[^;{}]+)(?=[;}])/g, '$1!important');
      (document.head || document.documentElement).appendChild(st); }
  }
  function rings() { [].forEach.call(document.querySelectorAll('.d-crumb'), function (g) { var prev = 0; [].forEach.call(g.querySelectorAll('.d-n'), function (e) { var raw = e.textContent, n = /k$/.test(raw) ? (+e.getAttribute('data-n') || 0) : (parseInt(raw.replace(/\D/g, ''), 10) || 0); if (!n) return; e.setAttribute('data-n', n); if (n >= 100000) e.textContent = Math.round(n / 1000) + 'k'; var p = prev ? Math.max(3, Math.min(100, Math.round(n / prev * 100))) : 100; e.style.setProperty('--p', p); e.title = p + ' %'; prev = n; }); }); }
  (function () { if (document.getElementById('aoSelCss')) return; var st = document.createElement('style'); st.id = 'aoSelCss';
    st.textContent = '.d-sw{display:inline-flex;align-items:center;gap:4px;min-width:0;max-width:100%}.d-sw select{min-width:0;flex:1}.d-si{font-style:normal;font-size:25px;line-height:1;flex:none;width:28px;text-align:center;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}.d-si:empty{display:none}#secWa{display:none!important}html body .d-tile.d-sw{background:rgba(255,255,255,.05)!important;border:1.5px solid rgba(255,255,255,.28)!important;box-shadow:none!important}html body .d-tile.d-sw .dk{background:linear-gradient(180deg,#FFFFFF,#D9DEE4)!important;color:#1E252C!important;border:0!important;box-shadow:0 4px 0 rgba(0,0,0,.4),inset 0 1px 0 #fff!important}html body .d-tile.d-sw .dk svg{stroke:#1E252C!important}html body .d-tile.d-sw > b{background:#fff!important;color:#1E252C!important;border:0!important;box-shadow:none!important}html body .d-tile.d-sw .dsw{background:#C9CED6!important;border:0!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.3)!important}html body .d-tile.d-sw:not(.on) .dsw{background:rgba(255,255,255,.18)!important}html body .d-tile.d-sw:not(.on){opacity:.6}html body .ao-pick,html body .ao-pick--all{background:transparent!important;border:1.5px solid #fff!important;color:#fff!important}html body .ao-pick em{background:#fff!important;color:#1E252C!important}html body .sec-b.sec-go,html body .sec-b.al-bell{background:linear-gradient(180deg,#FFFFFF,#D9DEE4)!important;color:#1E252C!important;border:1px solid #AEB5BF!important;box-shadow:0 4px 0 rgba(0,0,0,.4),inset 0 1px 0 #fff!important}html body .sec-b.al-bell *{color:#1E252C!important}html body .sec-b.al-bell .al-k{background:none!important;box-shadow:none!important}html body .sec-b.al-bell svg{stroke:#1E252C!important}html body #aoSec #secAll,html body #secAll{background:linear-gradient(180deg,#FFFFFF,#D9DEE4)!important;color:#1E252C!important;-webkit-text-fill-color:#1E252C!important;border:1px solid #AEB5BF!important;box-shadow:0 4px 0 rgba(0,0,0,.4),inset 0 1px 0 #fff!important;opacity:1!important}html body .d-tag.on,html body .d-rgall.on,html body .d-city.on{background:linear-gradient(180deg,#FFFFFF,#D9DEE4)!important;color:#1E252C!important;border-color:#AEB5BF!important}html body .d-tag.on *{color:#1E252C!important}html body .d-tag.on .d-bar s{background:#1E252C!important}html body .d-tag.on .d-bar{background:rgba(30,37,44,.15)!important}html body #secSave{background:linear-gradient(180deg,#5A6472,#3A424D)!important;color:#fff!important;border:1px solid #2A3038!important;box-shadow:0 4px 0 #1E232A!important;opacity:1!important}html body .d-bar s{background:#fff!important}html[data-theme=day] body .d-bar s{background:#1E252C!important}html body #aoSec #secAl,html body #aoSec #secAl b,html body #aoSec #secAl small,html body #aoSec #secAl span{color:#1E252C!important;-webkit-text-fill-color:#1E252C!important;text-shadow:none!important}html body #aoSec #secAl svg{stroke:#1E252C!important}html body #aoSec #secAl .al-k{background:none!important;box-shadow:none!important;border:0!important}.d-crumb{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:8px!important}.d-crumb .d-ar{display:none!important}.d-crumb .d-sw{position:relative;display:flex!important;align-items:center;gap:12px;flex:none!important;width:100%;max-width:none;border-radius:14px;padding:8px 12px 8px 8px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.04);box-sizing:border-box}.d-crumb .d-sw .d-si{position:relative;flex:none;width:58px!important;height:58px;border-radius:13px;font-size:44px!important;line-height:58px;text-align:center;display:block!important;overflow:hidden;cursor:pointer;border:1px solid rgba(255,255,255,.38);background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.07));box-shadow:0 4px 0 rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.55);filter:none}.d-crumb .d-sw select{position:absolute!important;left:8px;top:8px;width:58px!important;height:58px!important;opacity:0!important;z-index:2;cursor:pointer;flex:none!important;min-width:0!important;padding:0!important;border:0!important;font-size:16px}.d-crumb .d-sw .dCtyBtn{display:none!important}.d-crumb .d-tx{flex:1;min-width:0;pointer-events:none}.d-crumb .d-tx small{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;opacity:.75}.d-crumb .d-tx b{display:block;font-size:19px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.d-crumb .d-n{--p:100;--rc:#fff;--rt:rgba(255,255,255,.18);--rd:#454B53;flex:none;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font:800 12.5px/1 ui-monospace,monospace;font-style:normal;color:#fff;letter-spacing:-.02em;padding:0;pointer-events:none;background:radial-gradient(circle at 50% 22%,rgba(255,255,255,.16) 0,transparent 13px),radial-gradient(circle,var(--rd) 0,var(--rd) 21.5px,transparent 22px),conic-gradient(var(--rc) calc(var(--p)*1%),var(--rt) 0);box-shadow:0 4px 0 rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.35)}.d-crumb .d-n:empty{display:none}.d-crumb .d-sw.d-dis{opacity:.5}.d-crumb .d-sw .d-si:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.45)}html[data-theme=day] .d-crumb .d-sw{border-color:rgba(30,37,44,.2);background:rgba(30,37,44,.03)}html[data-theme=day] .d-crumb .d-sw .d-si{background:linear-gradient(180deg,#fff,#E6EAEE);border-color:rgba(30,37,44,.2);box-shadow:0 4px 0 rgba(30,37,44,.2)}html[data-theme=day] .d-crumb .d-n{--rc:#1E252C;--rt:rgba(30,37,44,.15);--rd:#fff;color:#1E252C;background:radial-gradient(circle at 50% 22%,#fff 0,transparent 13px),radial-gradient(circle,#E6EAEE 0,#E6EAEE 21.5px,transparent 22px),conic-gradient(var(--rc) calc(var(--p)*1%),var(--rt) 0);box-shadow:0 4px 0 rgba(30,37,44,.2)}/* n° 9 Mini 3D (2026-10-30) : Graphite la nuit, Blanc relief le jour */html body .d-crumb{gap:9px!important}html body .d-crumb .d-sw{gap:10px;padding:4px 7px 4px 4px;border-radius:12px;color:#fff;border:1px solid #262B31;background:linear-gradient(180deg,#4A525C,#353B43);box-shadow:0 4px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.18)}html body .d-crumb .d-sw .d-si{width:38px!important;height:38px;border-radius:9px;font-size:25px!important;line-height:38px;border:0;background:linear-gradient(180deg,#5D6670,#434A53);box-shadow:0 3px 0 rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.5)}html body .d-crumb .d-sw select{left:0;top:0;width:100%!important;height:100%!important}html body .d-crumb .d-sw{cursor:pointer}html body .d-crumb .d-sw:active{transform:translateY(3px);box-shadow:0 1px 0 #1B1F24!important}html[data-theme=day] body .d-crumb .d-sw:active{box-shadow:0 1px 0 #AEB5BF!important}html body .d-crumb .d-sw .d-tx small{font-size:9px;letter-spacing:.14em;opacity:1;color:#B9C0C9}html body .d-crumb .d-sw .d-tx b{font-size:15px;color:inherit}html body .d-crumb .d-sw .d-n{--rc:#fff;--rt:rgba(255,255,255,.18);--rd:#3D444C;width:36px;height:36px;font-size:9.5px;color:#fff;background:radial-gradient(circle,var(--rd) 0,var(--rd) 13.5px,transparent 14px),conic-gradient(var(--rc) calc(var(--p)*1%),var(--rt) 0);box-shadow:0 3px 0 rgba(0,0,0,.3)}html[data-theme=day] body .d-crumb .d-sw{color:#1E252C;border-color:#C9CED6;background:linear-gradient(180deg,#fff,#E9ECEF);box-shadow:0 4px 0 #AEB5BF}html[data-theme=day] body .d-crumb .d-sw .d-si{background:linear-gradient(180deg,#fff,#E3E7EB);box-shadow:0 3px 0 rgba(0,0,0,.2),inset 0 1px 0 #fff}html[data-theme=day] body .d-crumb .d-sw .d-tx small{color:#6B7480}html[data-theme=day] body .d-crumb .d-sw .d-n{--rc:#1E252C;--rt:rgba(30,37,44,.14);--rd:#F1F3F5;color:#1E252C;box-shadow:0 3px 0 rgba(0,0,0,.18)}/* même design « Mini 3D » sur toute la page (2026-10-30) */html body #aoMk .d-tiles{gap:9px!important}html body #aoMk .d-tile.d-sw{min-height:0!important;padding:4px 8px 4px 4px!important;border-radius:12px!important;gap:10px!important;color:#fff!important;background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.18)!important}html body #aoMk .d-tile.d-sw .dk{flex:none;width:38px!important;height:38px!important;border-radius:9px!important;display:grid;place-items:center}html body #aoMk .d-tile.d-sw .dk svg{width:20px;height:20px}html body #aoMk .d-tile.d-sw em{font-size:15px;color:inherit!important}html body #aoMk .d-tile.d-sw small{font-size:11px;color:#B9C0C9!important;opacity:1}html body #aoMk .d-tile.d-sw > b{--p:100;--rc:#fff;--rt:rgba(255,255,255,.18);--rd:#3D444C;flex:none;width:40px!important;height:40px!important;min-width:0!important;padding:0!important;border-radius:50%!important;display:grid!important;place-items:center;font:800 9.5px/1 ui-monospace,monospace!important;letter-spacing:-.04em;white-space:nowrap;color:#fff!important;-webkit-text-fill-color:currentColor;background:radial-gradient(circle,var(--rd) 0,var(--rd) 15.5px,transparent 16px),conic-gradient(var(--rc) calc(var(--p)*1%),var(--rt) 0)!important;border:0!important;box-shadow:0 3px 0 rgba(0,0,0,.3)!important}html[data-theme=day] body #aoMk .d-tile.d-sw{color:#1E252C!important;background:linear-gradient(180deg,#fff,#E9ECEF)!important;border-color:#C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important}html[data-theme=day] body #aoMk .d-tile.d-sw small{color:#6B7480!important}html[data-theme=day] body #aoMk .d-tile.d-sw > b{--rc:#1E252C;--rt:rgba(30,37,44,.14);--rd:#F1F3F5;color:#1E252C!important;box-shadow:0 3px 0 rgba(0,0,0,.18)!important}html body #aoSec .sec-b{min-height:44px!important;border-radius:12px!important}html body #aoSec #secAl{min-height:46px!important;padding:4px 10px!important}html body #aoSec #secAl .al-bt small{font-size:11px}.ck{flex:none;width:19px;height:19px;fill:none;stroke:#12A150;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;vertical-align:-4px}html body #aoMk .d-tile.d-sw{cursor:pointer;-webkit-tap-highlight-color:transparent}html body #aoMk .d-tile.d-sw:active{transform:translateY(3px)!important;box-shadow:0 1px 0 #1B1F24!important}html[data-theme=day] body #aoMk .d-tile.d-sw:active{box-shadow:0 1px 0 #AEB5BF!important}html body #aoSec .al-2,html body #aoSec .al-2 *{box-sizing:border-box}html body #aoSec .al-2{max-width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;flex:1 1 100%;width:100%}html body #aoSec .al-2 .sec-b{width:100%!important;min-width:0!important;max-width:100%!important;transform:none!important;min-height:46px!important;height:auto!important;margin:0!important;display:flex!important;align-items:center;justify-content:flex-start!important;gap:7px;padding:4px 7px 4px 5px!important;text-align:left}html body #aoSec .al-2 .al-bt{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.15}html body #aoSec .al-2 .al-bt b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html body #aoSec .al-2 .al-bt small{font-size:10.5px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.75}html body #aoSec .al-2 .al-k svg{width:20px;height:20px}html body #aoSec .nt-sw{flex:none;position:relative;width:40px;height:24px;border-radius:12px;background:#AEB5BF;box-shadow:inset 0 1px 3px rgba(0,0,0,.3)}html body #aoSec .nt-sw::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.35);transition:left .15s}html body #aoSec #secNt.on .nt-sw{background:linear-gradient(180deg,#2EE07A,#16A34A)}html body #aoSec #secNt.on .nt-sw::after{left:19px}html body #aoSec #secNt.off .nt-sw{background:linear-gradient(180deg,#F87171,#DC2626)}html body #aoSec #secNt.on small{color:#15803D!important;-webkit-text-fill-color:#15803D!important;opacity:1}html body #aoSec #secNt.off small{color:#DC2626!important;-webkit-text-fill-color:#DC2626!important;opacity:1}html body #aoDash .d-go2{flex:1 1 100%;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin-top:2px}html body #aoDash .d-go2 button,html body #aoDash .d-go2 #dGo,html body #aoDash .d-go2 #dSel{text-align:center;display:flex!important;align-items:center!important;justify-content:center!important;gap:6px;transform:none!important;position:static!important;top:auto!important;align-self:stretch!important;background:linear-gradient(180deg,#FFFFFF,#D9DEE4)!important;color:#1E252C!important;-webkit-text-fill-color:#1E252C!important;border:1px solid #AEB5BF!important;box-shadow:0 4px 0 rgba(0,0,0,.4),inset 0 1px 0 #fff!important;min-height:44px!important;height:auto!important;border-radius:12px!important;font:800 15px/1.1 system-ui,-apple-system,sans-serif!important;padding:6px 8px!important;margin:0!important;width:100%!important;max-width:100%!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:none!important;cursor:pointer}html body #aoDash .d-go2 button:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.4)!important}html body #aoDash .d-go2 #dSel.v{background:linear-gradient(180deg,#F8BE5E,#E08A12)!important;border-color:#B86E08!important;color:#1E1407!important;-webkit-text-fill-color:#1E1407!important}html body #aoSec #secSave{display:none!important}@media(min-width:901px){html body main#page.aop .wrap{max-width:none!important;width:auto!important;margin:0!important;padding-left:18px!important;padding-right:18px!important}}@media(min-width:900px){html body .ao-md.al-md.al-wide{max-width:min(1180px,96vw)!important;width:96vw;max-height:94vh;overflow:auto;padding:14px 18px!important}html body .al-wide .al-2c{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:16px;align-items:start}html body .al-wide .al-c1,html body .al-wide .al-c2{display:flex;flex-direction:column;gap:8px;min-width:0}html body .al-wide .al-c1>*,html body .al-wide .al-c2>*{margin:0!important}html body .al-wide .al-plan{font-size:12.5px;line-height:1.35}html body .al-wide .al-top{margin-bottom:8px!important}html body .al-wide .al-ft{margin-top:10px!important}}@media(min-width:761px){html body #aoSec .ao-sec-h{display:flex;flex-wrap:wrap;align-items:center;gap:10px}html body #aoSec .sec-acts{flex:1 1 100%!important;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:10px!important;margin:0!important;width:100%}html body #aoSec .sec-acts > .sec-b,html body #aoSec .sec-acts .al-2 .sec-b{width:100%!important;margin:0!important;min-height:48px!important;flex:none!important;justify-content:center}html body #aoSec .sec-acts .al-2{display:contents!important}html body #aoSec .sec-acts #secSave,html body #aoSec .sec-acts #secWa{display:none!important}html body #aoSec .sec-acts .al-2 .sec-b{justify-content:flex-start!important}}/* puces Montant / Date limite, résumé des filtres, anneau des jours restants (2026-10-30) */html body #aoDash .d-pills{flex-wrap:wrap}html body #aoDash .d-pl{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 100%;min-width:0}html body #aoDash .d-pill,html body #aoDays button{border-radius:999px!important;padding:7px 10px!important;font:700 13px/1.1 system-ui,-apple-system,sans-serif!important;color:#fff!important;background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.16)!important;cursor:pointer;min-height:0!important;margin:0!important}html body #aoDash .d-pill:active,html body #aoDays button:active{transform:translateY(2px);box-shadow:0 1px 0 #1B1F24!important}html body #aoDash .d-pill.on,html body #aoDays button.on{background:linear-gradient(180deg,#25D366,#1FA855)!important;border-color:#1FA855!important;color:#fff!important;box-shadow:0 3px 0 #126B35!important}html[data-theme=day] body #aoDash .d-pill:not(.on),html[data-theme=day] body #aoDays button:not(.on){color:#1E252C!important;background:linear-gradient(180deg,#fff,#E9ECEF)!important;border-color:#C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important}html body #aoDash .d-pin{display:flex;flex-wrap:wrap;gap:8px;align-items:center;flex:1 1 100%;margin-top:8px}html body #aoDash .d-pin input{flex:1 1 130px;min-width:0}html body #aoDays{display:flex!important;flex-wrap:wrap;gap:7px;align-items:center}html body #aoDays > span{flex:1 1 100%;font-weight:800}html body #aoDash .d-crumb2{margin-top:4px}html body #aoDash .d-sum .d-pl{gap:6px}html body #aoDash .d-fc{display:inline-flex;align-items:center;gap:7px;max-width:100%;border-radius:999px;padding:6px 6px 6px 11px;font:700 13px/1.15 system-ui,-apple-system,sans-serif;color:#fff;background:linear-gradient(180deg,#4A525C,#353B43);border:1px solid #262B31;box-shadow:0 3px 0 #1B1F24;cursor:pointer}html body #aoDash .d-fc i{font-style:normal;flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;background:#DC2626;color:#fff;font-size:11px;font-weight:900}html[data-theme=day] body #aoDash .d-fc{color:#1E252C;background:linear-gradient(180deg,#fff,#E9ECEF);border-color:#C9CED6;box-shadow:0 3px 0 #AEB5BF}html body #aoDash .d-clr{border:0;background:none;color:#F3A33A;font:800 13.5px system-ui,-apple-system,sans-serif;text-decoration:underline;cursor:pointer;padding:6px 4px}html[data-theme=day] body #aoDash .d-clr{color:#B86A00}.ao-t tr.r td.lim{position:relative}.ao-dr{--p:100;--rc:#22C55E;position:static;display:inline-grid!important;vertical-align:middle;margin-inline-end:8px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;align-content:center;line-height:1;background:radial-gradient(circle,#3D444C 0,#3D444C 12.5px,transparent 13px),conic-gradient(var(--rc) calc(var(--p)*1%),rgba(255,255,255,.16) 0);box-shadow:0 3px 0 rgba(0,0,0,.35);z-index:2;pointer-events:none}.ao-dr b{font:800 12px/1 ui-monospace,monospace;color:#fff}.ao-dr small{font:700 7.5px/1 system-ui,sans-serif;color:#C9CED6;margin-top:1px}html[data-theme=day] .ao-dr{background:radial-gradient(circle,#F1F3F5 0,#F1F3F5 12.5px,transparent 13px),conic-gradient(var(--rc) calc(var(--p)*1%),rgba(30,37,44,.12) 0);box-shadow:0 3px 0 rgba(0,0,0,.15)}html[data-theme=day] .ao-dr b{color:#1E252C}html[data-theme=day] .ao-dr small{color:#6B7480}/* boutons Secteurs / Alertes / Configuration : Graphite la nuit, blanc le jour, comme Acheteur (2026-10-30) */html body #aoSec#aoSec .sec-b:not(.sec-wa){background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.18)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;opacity:1!important}html body #aoSec#aoSec .sec-b:not(.sec-wa) *{color:#fff!important;-webkit-text-fill-color:#fff!important}html body #aoSec#aoSec .sec-b:not(.sec-wa) svg:not(.ck){stroke:#fff!important}html body #aoSec#aoSec .ck.ck-all{stroke:#fff!important}html body #aoSec#aoSec .sec-b:not(.sec-wa):active{transform:translateY(3px);box-shadow:0 1px 0 #1B1F24!important}html body #aoSec#aoSec #secNt.on small{color:#4ADE80!important;-webkit-text-fill-color:#4ADE80!important}html body #aoSec#aoSec #secNt.off small{color:#F87171!important;-webkit-text-fill-color:#F87171!important}html[data-theme=day] body #aoSec#aoSec .sec-b:not(.sec-wa){background:linear-gradient(180deg,#fff,#E9ECEF)!important;border-color:#C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important;color:#1E252C!important;-webkit-text-fill-color:#1E252C!important}html[data-theme=day] body #aoSec#aoSec .sec-b:not(.sec-wa) *{color:#1E252C!important;-webkit-text-fill-color:#1E252C!important}html[data-theme=day] body #aoSec#aoSec .sec-b:not(.sec-wa) svg:not(.ck){stroke:#1E252C!important}html[data-theme=day] body #aoSec#aoSec .ck.ck-all{stroke:#1E252C!important}html[data-theme=day] body #aoSec#aoSec #secNt.on small{color:#15803D!important;-webkit-text-fill-color:#15803D!important}html[data-theme=day] body #aoSec#aoSec #secNt.off small{color:#DC2626!important;-webkit-text-fill-color:#DC2626!important}.ck.ck-all{stroke:#1E252C;stroke-width:2.2}html body .ao-top #aoUser{display:none!important}html body .ao-top #aoN:not(.show){display:none!important}html body .ao-top:not(:has(#aoN.show)){display:none!important}/* « Tous » coché : Ouverts et Clôturés aussi en vert (2026-10-30) */html body #aoDash #segSt:has(.st-all.on) button,html[data-theme] body #aoDash #segSt:has(.st-all.on) button{background:linear-gradient(180deg,#25D366,#1FA855)!important;border-color:#1FA855!important;color:#fff!important;box-shadow:0 4px 0 #126B35,inset 0 1px 0 rgba(255,255,255,.35)!important}/* interrupteurs Acheteur : vert = activé, rouge = désactivé (2026-10-30) */html body #aoMk .d-tile.d-sw.on .dsw{background:linear-gradient(180deg,#2EE07A,#16A34A)!important;border:0!important;box-shadow:inset 0 1px 3px rgba(0,0,0,.3)!important}html body #aoMk .d-tile.d-sw:not(.on) .dsw{background:linear-gradient(180deg,#F87171,#DC2626)!important;border:0!important;box-shadow:inset 0 1px 3px rgba(0,0,0,.3)!important}/* Ouverts / Clôturés / Tous : 3 bandeaux Mini 3D sur une ligne sous Commune (2026-10-30) */html body #aoDash .d-strow{display:block!important;margin:9px 0 6px}html body #aoDash #segSt{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important;padding:0!important;margin:0!important;width:100%;flex:none!important;min-width:0!important}html body #aoDash #segSt button{flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;text-align:left!important;gap:5px!important;padding:5px 4px!important;min-height:0!important;min-width:0!important;width:100%;border-radius:12px!important;transform:none!important;color:#fff!important;background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.18)!important}html body #aoDash #segSt button:active{transform:translateY(3px)!important;box-shadow:0 1px 0 #1B1F24!important}html body #aoDash #segSt .st-k{flex:none;width:28px!important;height:28px!important;border-radius:8px!important}html body #aoDash #segSt .st-k svg{width:16px!important;height:16px!important}html body #aoDash #segSt .st-t{flex:1;min-width:0;display:block}html body #aoDash #segSt .st-t b{display:block;font-size:13.5px!important;letter-spacing:-.01em;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html body #aoDash #segSt .st-t small{display:none!important}html body #aoDash #segSt button.on{background:linear-gradient(180deg,#25D366,#1FA855)!important;border-color:#1FA855!important;box-shadow:0 4px 0 #126B35,inset 0 1px 0 rgba(255,255,255,.35)!important}html[data-theme=day] body #aoDash #segSt button:not(.on){color:#1E252C!important;background:linear-gradient(180deg,#fff,#E9ECEF)!important;border-color:#C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important}';
    document.head.appendChild(st); })();
  function cnt(o, k) { return FC && FC[o] && FC[o][k] ? FC[o][k] : 0; }
  /* pays hors Maroc : région → province → ville / commune (données des portails officiels) */
  function xzone() { var R = (FC && FC.xreg) || {}, P = (FC && FC.xprov) || {}, C = (FC && FC.xcity) || {}, ks = function (o) { return Array.isArray(o) ? [] : Object.keys(o); };
    var rk = ks(R), pk = ks(P), ck = ks(C); if (!rk.length && !ck.length) return '<span class="d-hint">Région et ville : pas encore précisées par la source de ce pays.</span>';
    var srt = function (o) { return function (a, b) { return a.localeCompare(b); }; };
    var h = '<span class="d-ar">›</span>' + sel('dXReg', 'Région', opt('', '🗺️ Toutes les régions', !G.xreg) + rk.sort(srt(R)).map(function (k) { return opt(k, '🗺️ ' + esc(k) + ' (' + R[k] + ')', (G.xreg ? G.xreg.split('~') : []).indexOf(k) >= 0); }).join(''));
    if (pk.length) h += '<span class="d-ar">›</span>' + sel('dXProv', 'Province', opt('', '🏛️ Toutes les provinces', !G.xprov) + pk.sort(srt(P)).map(function (k) { return opt(k, '🏛️ ' + esc(k) + ' (' + P[k] + ')', (G.xprov ? G.xprov.split('~') : []).indexOf(k) >= 0); }).join(''));
    h += '<span class="d-ar">›</span>' + sel('dXCity', 'Ville ou commune', opt('', '🏘️ Toutes les villes et communes', !G.xcity) + ck.sort(srt(C)).map(function (k) { return opt(k, '🏘️ ' + esc(k) + ' (' + C[k] + ')', (G.xcity ? G.xcity.split('~') : []).indexOf(k) >= 0); }).join(''));
    return h; }
  /* montant et date limite en puces, résumé des filtres actifs (2026-10-30) */
  var MNT = [['', '500000', '< 500 k'], ['500000', '2000000', '500 k – 2 M'], ['2000000', '10000000', '2 – 10 M'], ['10000000', '', '> 10 M']], MSHOW = false, DSHOW = false;
  function mntOn(m) { return String(G.emin || '') === m[0] && String(G.emax || '') === m[1] && (m[0] || m[1]); }
  function mntCustom() { return (G.emin || G.emax) && !MNT.some(mntOn); }
  function sumBar() { var D = newG(), c = [], nm = function (x) { return x.replace(/\s*\([\d\s  ]+\)\s*$/, ''); };
    var ccs = (G.ccs && G.ccs.length > 1) ? G.ccs : (G.cc && G.cc !== D.cc ? [G.cc] : []);
    if (ccs.length) c.push(['cc', (ccs.length > 1 ? ccs.length + ' pays' : (CCN[ccs[0]] ? CCN[ccs[0]][2] + ' ' + CCN[ccs[0]][1] : ccs[0]))]);
    if (G.regs && G.regs.length > 1) c.push(['reg', '🗺️ ' + G.regs.length + ' régions']); else if (G.reg >= 0) c.push(['reg', '🗺️ ' + GEO.regions[G.reg]]);
    if (G.provs && G.provs.length > 1) c.push(['prov', '🏙️ ' + G.provs.length + ' villes']); else if (G.prov >= 0) c.push(['prov', '🏙️ ' + nice(GEO.prov[G.prov][0])]);
    if (G.coms && G.coms.length > 1) c.push(['com', '🏘️ ' + G.coms.length + ' communes']); else if (G.com) c.push(['com', '🏘️ ' + String(G.com).split(':')[1]]);
    SEC.forEach(function (k) { c.push(['sec:' + k, (ICO[k] ? ICO[k] + ' ' : '') + k]); });
    if (G.mk.length < 3) c.push(['mk', '🏷 ' + G.mk.map(function (k) { return { pub: 'Public', pri: 'Semi-public', prv: 'Privé' }[k]; }).join(' + ')]);
    if (G.q) c.push(['q', '🔎 « ' + G.q + ' »']);
    if (G.emin || G.emax) { var mm = MNT.filter(mntOn)[0]; c.push(['mn', '💰 ' + (mm ? mm[2] : (G.emin ? G.emin + ' DH' : '0') + ' – ' + (G.emax ? G.emax + ' DH' : '…'))]); }
    if (G.days) c.push(['dy', '📅 ≤ ' + G.days + ' j']); else if (G.d1 || G.d2) c.push(['dy', '📅 ' + (G.d1 || '…') + ' → ' + (G.d2 || '…')]);
    if (G.ann !== D.ann) { var an = ANN.filter(function (a) { return a[0] === G.ann; })[0]; c.push(['ann', an ? an[1] + ' ' + an[2] : G.ann]); }
    if (G.proc) { var pr = PROCS.filter(function (x) { return x[0] === G.proc; })[0]; c.push(['proc', '⚖️ ' + (pr ? pr[1] : G.proc)]); }
    if (!c.length) return '';
    return '<div class="d-row d-sum"><span class="d-l">✅ Filtres actifs</span><div class="d-pl">' + c.map(function (x) { return '<button type="button" class="d-fc" data-rm="' + esc(x[0]) + '" title="Retirer ce filtre">' + esc(nm(x[1])) + '<i aria-hidden="true">✕</i></button>'; }).join('') + '<button type="button" class="d-clr" id="dClr">Tout effacer</button></div></div>'; }
  function rmF(k) { var D = newG();
    if (k === 'cc') { G.cc = D.cc; G.cont = D.cont; G.ccs = []; G.reg = -1; G.regs = []; G.prov = -1; G.provs = []; G.com = ''; G.coms = []; G.xreg = G.xprov = G.xcity = ''; }
    else if (k === 'reg') { G.reg = -1; G.regs = []; G.prov = -1; G.provs = []; G.com = ''; G.coms = []; }
    else if (k === 'prov') { G.prov = -1; G.provs = []; G.com = ''; G.coms = []; }
    else if (k === 'com') { G.com = ''; G.coms = []; }
    else if (k.indexOf('sec:') === 0) { var t = k.slice(4); SEC = SEC.filter(function (x) { return x !== t; }); renderSec(); }
    else if (k === 'mk') G.mk = D.mk.slice(); else if (k === 'q') G.q = ''; else if (k === 'mn') { G.emin = ''; G.emax = ''; MSHOW = false; }
    else if (k === 'dy') { G.days = 0; G.d1 = ''; G.d2 = ''; DSHOW = false; } else if (k === 'ann') G.ann = D.ann; else if (k === 'proc') G.proc = '';
    go(); }
  function renderDash() { var el = $('#aoDash'); if (!el) return; var ma = G.cc === 'MA';
    var conts = sel('dCont', 'Continent', opt('', '🌐 Monde', !G.cont) + WORLD.map(function (c) { var n = c.p.reduce(function (a, x) { return a + cnt('cc', x[0]); }, 0); return opt(c.k, c.ic + ' ' + c.t + (n ? ' (' + n + ')' : ''), G.cont === c.k); }).join(''));
    var ctys = sel('dCty', 'Pays', opt('', '🌍 Tous les pays', !G.cc) + WORLD.filter(function (c) { return !G.cont || c.k === G.cont; }).map(function (c) { return c.p.map(function (x) { var n = cnt('cc', x[0]); return opt(x[0], x[2] + ' ' + x[1] + (n ? ' (' + n + ')' : ' — bientôt'), G.cc === x[0]); }).join(''); }).join(''));
    var ccsL = (G.ccs && G.ccs.length > 1) ? G.ccs : (G.cc ? [G.cc] : []);
    var ctyLbl = ccsL.length > 1 ? ccsL.length + ' pays : ' + ccsL.map(function (c) { return CCN[c] ? CCN[c][1] : c; }).join(', ') : ccsL.length ? (CCN[ccsL[0]] ? CCN[ccsL[0]][1] : ccsL[0]) + (cnt('cc', ccsL[0]) ? ' (' + cnt('cc', ccsL[0]) + ')' : '') : 'Tous les pays';
    var ctyIc = ccsL.length === 1 && CCN[ccsL[0]] ? CCN[ccsL[0]][2] : '🌍';
    ctys = '<span class="d-sw"><i class="d-si d-si-fix" aria-hidden="true">' + ctyIc + '</i><button type="button" class="dCtyBtn" aria-haspopup="dialog">' + esc(ctyLbl) + '<span class="dcb-ar">☑</span></button></span>';
    var zone = ma ? '<span class="d-ar">›</span>' + sel('dReg', 'Région', opt(-1, '🗺️ Toutes les régions', G.reg < 0) + GEO.regions.map(function (r, i) { return opt(i, '🗺️ ' + esc(r) + ' (' + cnt('reg', i) + ')', G.reg === i); }).join(''))
      + '<span class="d-ar">›</span>' + sel('dProv', 'Province ou ville', opt(-1, '🏙️ Toutes les villes', G.prov < 0) + GEO.prov.map(function (p, i) { return { i: i, t: p[0], r: p[1] }; }).filter(function (x) { return (G.regs && G.regs.length > 1) ? G.regs.indexOf(x.r) >= 0 : (G.reg < 0 || x.r === G.reg); }).sort(function (a, b) { return a.t.localeCompare(b.t); }).map(function (x) { var n = cnt('prov', x.i); return opt(x.i, '🏙️ ' + esc(nice(x.t)) + ' (' + n + ')', G.prov === x.i, !n && G.prov !== x.i); }).join(''))
      + '<span class="d-ar">›</span>' + sel('dCom', 'Commune', opt('', (G.prov < 0 && !(G.provs && G.provs.length > 1)) ? '🏘️ Écrire la commune…' : '🏘️ Toutes les communes', !G.com) + (FC && (G.prov >= 0 || (G.provs && G.provs.length > 1)) ? Object.keys(FC.com || {}).map(function (k) { return opt(k, '🏘️ ' + esc(k.split(':')[1]) + ' (' + FC.com[k] + ')', G.com === k); }).join('') + (G.com && !(G.com in (FC.com || {})) ? opt(G.com, '🏘️ ' + esc(String(G.com).split(':').slice(1).join(':')) + ' (0)', true) : '') : ''), G.prov < 0 && !(G.provs && G.provs.length > 1))
      : (G.cc ? xzone() : (G.ccs && G.ccs.length > 1) ? '<span class="d-hint">' + G.ccs.length + ' pays cochés — choisissez un seul pays pour descendre jusqu\'à la ville.</span>' : '');
    var quick = '', bar = function (n, mx) { return '<span class="d-bar"><s style="width:' + Math.max(2, Math.round(n / (mx || 1) * 100)) + '%"></s></span>'; };
    if (false && ma && G.reg < 0) { var rmx = Math.max.apply(null, GEO.regions.map(function (r, i) { return cnt('reg', i); }).concat([1]));
      quick = '<div class="d-row d-qk"><span class="d-l">⚡ Accès rapide<small>Régions — touchez une région pour voir ses villes</small></span><div class="d-q">' + GEO.regions.map(function (r, i) { var n = cnt('reg', i); return '<button type="button" class="d-tag" data-rg="' + i + '" title="Région ' + esc(r) + '"><b>' + esc(r) + '</b><span class="mono">' + n + '</span>' + bar(n, rmx) + '</button>'; }).join('') + '</div></div>'; }
    else if (false && ma) { var rn = cnt('reg', G.reg), cities = GEO.prov.map(function (p, i) { return { i: i, t: p[0], r: p[1], n: cnt('prov', i) }; }).filter(function (x) { return x.r === G.reg; }).sort(function (a, b) { return (b.n - a.n) || a.t.localeCompare(b.t); });
      quick = '<div class="d-row d-qk"><span class="d-l">🏙️ Villes<small>' + esc(GEO.regions[G.reg]) + '</small></span><div class="d-q">'
        + '<button type="button" class="d-tag d-back" data-rg="-1" title="Revenir à toutes les régions"><b>‹ Toutes les régions</b></button>'
        + '<button type="button" class="d-tag d-rgall' + (G.prov < 0 ? ' on' : '') + '" data-pv="-1"><b>Toute la région</b><span class="mono">' + rn + '</span>' + bar(rn, rn) + '</button>'
        + cities.map(function (x) { return '<button type="button" class="d-tag d-city' + (G.prov === x.i ? ' on' : '') + (x.n ? '' : ' d-zero') + '" data-pv="' + x.i + '" title="' + esc(nice(x.t)) + '"><b>' + esc(nice(x.t)) + '</b><span class="mono">' + x.n + '</span>' + bar(x.n, rn) + '</button>'; }).join('') + '</div></div>'; }
    var STI = { open: '<path d="M7 11V7a5 5 0 0 1 9.6-2"/><rect x="5" y="11" width="14" height="10" rx="2"/>', closed: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', all: '<path d="M4 6h16M4 12h16M4 18h10"/>' };
    var seg = '<div class="ao-seg st3d" id="segSt">' + [['open', 'Ouverts', 'dépôt possible'], ['closed', 'Clôturés', 'date limite passée'], ['all', 'Tous', 'tout l\'historique']].map(function (x) { return '<button type="button" class="st-' + x[0] + (ST === x[0] ? ' on' : '') + '" data-v="' + x[0] + '" aria-pressed="' + (ST === x[0]) + '"><span class="st-k" aria-hidden="true"><svg viewBox="0 0 24 24">' + STI[x[0]] + '</svg></span><span class="st-t"><b>' + x[1] + '</b><small>' + x[2] + '</small></span></button>'; }).join('') + '</div>';
    var lbl = G.cc && CCN[G.cc] ? CCN[G.cc][2] + ' ' + CCN[G.cc][1] : (G.cont ? WORLD.filter(function (w) { return w.k === G.cont; })[0].t : 'Monde');
    var KI = { pub: '<path d="M12 3l8 4v2H4V7z"/><path d="M6 9v8M10 9v8M14 9v8M18 9v8"/><path d="M4 20h16"/>', pri: '<path d="M4 20V9l5 3V9l5 3V5h6v15z"/><path d="M8 16h1M12 16h1M16 16h1"/>', prv: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2"/><path d="M3.5 12.5h17"/>' };
    var TILES = '<div class="d-row"><span class="d-l">🏷 Acheteur</span><div class="d-tiles d-sws">' + [['pub', 'Public', 'État & collectivités', 'ministères, régions, provinces, préfectures, communes'], ['pri', 'Semi-public', 'Offices & sociétés d\'État', 'offices et sociétés publiques : ONEE, sociétés régionales multiservices, CNSS, universités, ports…'], ['prv', 'Privé', 'Entreprises & délégataires', 'sociétés privées, délégataires (Amendis, Redal, Lydec), cliniques, écoles privées, fondations, associations, coopératives']].map(function (m) { var on = G.mk.indexOf(m[0]) >= 0; return '<button type="button" class="d-tile d-sw d-' + m[0] + (on ? ' on' : '') + '" role="switch" aria-checked="' + on + '" aria-pressed="' + on + '" data-mk="' + m[0] + '" title="' + m[3] + '"><i class="dk"><svg viewBox="0 0 24 24">' + KI[m[0]] + '</svg></i><span><em>' + m[1] + '</em><small>' + m[2] + '</small></span><b>' + (FC ? (FC.mk[m[0]] || 0).toLocaleString('fr-FR') : '…') + '</b><u class="dsw" aria-hidden="true"></u></button>'; }).join('') + '</div></div>';
    var h = '<div class="d-box">'
      + '<div class="d-row d-crumb">' + conts + '<span class="d-ar">›</span>' + ctys + zone + '</div>' + quick
      + '<div class="d-row d-strow">' + seg + '</div>'
      + '<div class="d-row"><div class="d-qq"><label class="d-qb d-qpl"><i>📍</i><input class="dPlace" type="search" autocomplete="off" placeholder="Ville, commune ou région… (ex. Béni Mellal)"><button type="button" class="dMic" title="Demander à la voix" aria-label="Demander à la voix">🎤</button><div class="dPlL" hidden></div></label><label class="d-qb"><i class="d-mgi"><svg class="ds-mg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></i><input class="dQ" type="search" placeholder="Mots-clés : lampadaire, LED, câble, route, informatique…" value="' + esc(G.q) + '"><button type="button" class="dRef" title="Recherche par référence ou par fichier" aria-label="Recherche par référence">📑<span>Référence</span></button></label></div><div class="d-go2"><button type="button" class="ao-btn pri" id="dGo"><svg class="ds-mg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><span>Rechercher</span></button><button type="button" class="ao-selh" id="dSel">⭐ Ma sélection</button><button type="button" id="dDep">📥 Mon dépôt</button></div></div>'
      + '<div class="d-row d-pills"><span class="d-l">💰 Montant</span><div class="d-pl">' + MNT.map(function (m, i) { return '<button type="button" class="d-pill' + (mntOn(m) ? ' on' : '') + '" data-mn="' + i + '">' + m[2] + '</button>'; }).join('') + '<button type="button" class="d-pill' + (MSHOW || mntCustom() ? ' on' : '') + '" data-mn="x">✏️ Autre</button></div>' + (MSHOW || mntCustom() ? '<div class="d-pin"><input class="dMin" type="number" min="0" inputmode="numeric" placeholder="Montant min DH" value="' + esc(G.emin) + '"><input class="dMax" type="number" min="0" inputmode="numeric" placeholder="Montant max DH" value="' + esc(G.emax) + '"></div>' : '') + '</div>'
      + '<div class="d-row d-pills"><span class="d-l notranslate" title="' + DLT()[1] + '">📅 ' + DLT()[0] + '</span><div class="d-pl">' + [3, 7, 15, 30].map(function (d) { return '<button type="button" class="d-pill' + (G.days === d ? ' on' : '') + '" data-dy="' + d + '">≤ ' + d + ' j</button>'; }).join('') + '<button type="button" class="d-pill' + (DSHOW || G.d1 || G.d2 ? ' on' : '') + '" data-dy="x">📅 Dates</button></div>' + (true ? '<div class="d-pin"><span class="d-hint">du</span><input class="dD1" type="date" value="' + G.d1 + '" aria-label="Date limite du"><span class="d-hint">au</span><input class="dD2" type="date" value="' + G.d2 + '" aria-label="Date limite au"></div>' : '') + '</div>'
      + '<div class="d-row d-crumb d-crumb2">' + sel('dAnn', 'Type d\'annonce', ANN.map(function (a) { return opt(a[0], a[1] + ' ' + a[2] + (a[3] ? '' : ' — bientôt'), G.ann === a[0]); }).join('')) + sel('dProc', 'Procédure', opt('', '⚖️ Toutes les procédures', !G.proc) + PROCS.map(function (x) { return opt(x[0], '⚖️ ' + esc(x[1]) + ' (' + cnt('proc', x[0]) + ')', G.proc === x[0]); }).join('')) + sel('dSort', 'Tri', [['', '↕️ Date limite'], ['recent', '🆕 Derniers publiés'], ['est_desc', '💰 Montant ↓'], ['est_asc', '💰 Montant ↑']].map(function (x) { return opt(x[0], x[1], G.sort === x[0]); }).join('')) + '</div>'
      + sumBar()
      + '</div>';
    var mk = $('#aoMk'); var prevN = {}; $$('.d-tile b', mk || el).forEach(function (x, i) { x.__tw = (x.__tw || 0) + 1; prevN[i] = parseInt(x.textContent.replace(/\D/g, ''), 10) || 0; });
    if (mk) morph(mk, '<div class="d-box">' + TILES + '</div>'); morph(el, h); bindDash(el); renderSec(); ringMk(); try { selHead(); } catch (e) {} $$('.d-tile b', mk || el).forEach(function (x, i) { var to = parseInt(x.textContent.replace(/\D/g, ''), 10) || 0; if (prevN[i] !== undefined && prevN[i] !== to) tween(x, prevN[i], to); }); }
  /* anneau sur les compteurs Acheteur : part de chaque type d'acheteur (2026-10-30) */
  function ringMk() { var bs = $$('#aoMk .d-tile > b'), v = bs.map(function (x) { return parseInt(x.textContent.replace(/\D/g, ''), 10) || 0; }), t = v.reduce(function (a, b) { return a + b; }, 0) || 1; bs.forEach(function (x, i) { x.style.setProperty('--p', Math.max(3, Math.round(v[i] / t * 100))); }); }
  /* 2026-12-02 : une seule animation à la fois par compteur, jamais en dessous de 0, et toujours le chiffre exact à la fin
     (deux animations qui se croisaient pouvaient laisser un nombre faux, ex. « −9 755 ») */
  function tween(x, from, to) { from = Math.max(0, +from || 0); to = Math.max(0, +to || 0); var id = (x.__tw = (x.__tw || 0) + 1), fin = to.toLocaleString('fr-FR');
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { x.textContent = fin; return; } var t0 = performance.now();
    (function f(t) { if (x.__tw !== id) return; var p = Math.min(1, Math.max(0, (t - t0) / 350)); x.textContent = p >= 1 ? fin : Math.max(0, Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)))).toLocaleString('fr-FR'); if (p < 1) requestAnimationFrame(f); })(t0); }
  /* mise à jour douce : on ne remplace que ce qui change (pas de clignotement) */
  function morph(el, html) { var t = document.createElement(el.tagName === 'TBODY' ? 'tbody' : 'div'); t.innerHTML = html; mKids(el, t); }
  function mKids(a, b) { var bc = Array.prototype.slice.call(b.childNodes), ac = Array.prototype.slice.call(a.childNodes);
    bc.forEach(function (n, i) { if (i >= ac.length) { if (n.nodeName === 'TR') n.classList.add('fresh'); a.appendChild(n); } else mNode(ac[i], n); }); for (var i = ac.length - 1; i >= bc.length; i--) a.removeChild(ac[i]); }
  function mNode(a, b) { if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { if (b.nodeName === 'TR') b.classList.add('fresh'); a.parentNode.replaceChild(b, a); return; }
    if (a.nodeName === 'TR' && a.getAttribute('data-rc') !== b.getAttribute('data-rc')) { b.classList.add('fresh'); a.parentNode.replaceChild(b, a); return; }
    if (a.nodeType === 3 || a.nodeType === 8) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; } if (a.nodeType !== 1) return;
    Array.prototype.slice.call(b.attributes).forEach(function (x) { if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value); });
    Array.prototype.slice.call(a.attributes).forEach(function (x) { if (!b.hasAttribute(x.name)) a.removeAttribute(x.name); });
    var tag = a.nodeName; if (tag === 'INPUT') { if (document.activeElement !== a && a.value !== (b.getAttribute('value') || '')) a.value = b.getAttribute('value') || ''; a.checked = b.hasAttribute('checked'); return; }
    if (tag === 'TEXTAREA') return; mKids(a, b);
    if (tag === 'SELECT') { var so = b.querySelector('option[selected]'), v = so ? so.value : (b.options && b.options[0] ? b.options[0].value : ''); if (a.value !== v) a.value = v; a.disabled = b.hasAttribute('disabled'); } }
  function go() { PAGE = 1; refresh(); }
  /* Recherche rapide d'un lieu (Maroc) : région, ville/province ou commune en une saisie (2026-10-31) */
  var PL = null, PLp = null;
  function plNorm(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  /* recherche en arabe avec correction automatique : chaque nom (arabe ou latin) est réduit à son squelette de consonnes,
     puis comparé avec tolérance de fautes ; القصيبة = El Ksiba, الزمامرة = Zemamra (2026-11-02) */
  var AR_COM = null; function arCom() { if (AR_COM) return Promise.resolve(AR_COM); return fetch('/assets/i18n/ao-com.ar.json?v=1').then(function (r) { return r.json(); }).catch(function () { return {}; }).then(function (j) { AR_COM = j || {}; return AR_COM; }); }
  var AR_PROV = {"Tanger-Assilah": "طنجة-أصيلة", "Mdiq-Fnideq": "المضيق-الفنيدق", "Tetouan": "تطوان", "Fahs-Anjra": "الفحص-أنجرة", "Larache": "العرائش", "Al Hoceima": "الحسيمة", "Chefchaouen": "شفشاون", "Ouezzane": "وزان", "Oujda-Angad": "وجدة-أنجاد", "Nador": "الناظور", "Driouch": "الدريوش", "Jerada": "جرادة", "Berkane": "بركان", "Taourirt": "تاوريرت", "Guercif": "جرسيف", "Figuig": "فجيج", "Fes": "فاس", "Meknes": "مكناس", "El-Hajeb": "الحاجب", "Ifrane": "إفران", "Moulay-Yacoub": "مولاي يعقوب", "Sefrou": "صفرو", "Boulemane": "بولمان", "Taounate": "تاونات", "Taza": "تازة", "Rabat": "الرباط", "Sale": "سلا", "Skhirate-Temara": "الصخيرات-تمارة", "Kenitra": "القنيطرة", "Khemisset": "الخميسات", "Sidi Kacem": "سيدي قاسم", "Sidi Slimane": "سيدي سليمان", "Beni Mellal": "بني ملال", "Azilal": "أزيلال", "Fquih Ben Salah": "الفقيه بن صالح", "Khenifra": "خنيفرة", "Khouribga": "خريبكة", "Casablanca": "الدار البيضاء", "Mohammadia": "المحمدية", "El Jadida": "الجديدة", "Nouaceur": "النواصر", "Mediouna": "مديونة", "Benslimane": "بنسليمان", "Berrechid": "برشيد", "Settat": "سطات", "Sidi Bennour": "سيدي بنور", "Marrakech": "مراكش", "Chichaoua": "شيشاوة", "Al Haouz": "الحوز", "El Kelaa Des Sraghna": "قلعة السراغنة", "Essaouira": "الصويرة", "Rehamna": "الرحامنة", "Safi": "آسفي", "Youssoufia": "اليوسفية", "Errachidia": "الرشيدية", "Ouarzazate": "ورزازات", "Midelt": "ميدلت", "Tinghir": "تنغير", "Zagora": "زاكورة", "Agadir Ida Ou Tanane": "أكادير إداوتنان", "Inezgane-Ait Melloul": "إنزكان-آيت ملول", "Chtouka-Ait Baha": "اشتوكة-آيت باها", "Taroudant": "تارودانت", "Tiznit": "تيزنيت", "Tata": "طاطا", "Guelmim": "كلميم", "Assa-Zag": "آسا-الزاك", "Tan-Tan": "طانطان", "Sidi Ifni": "سيدي إفني", "Laayoune": "العيون", "Boujdour": "بوجدور", "Tarfaya": "طرفاية", "Es-Semara": "السمارة", "Oued Ed Dahab": "وادي الذهب", "Aousserd": "أوسرد"}, AR_REG = ["طنجة-تطوان-الحسيمة", "الشرق", "فاس-مكناس", "الرباط-سلا-القنيطرة", "بني ملال-خنيفرة", "الدار البيضاء-سطات", "مراكش-آسفي", "درعة-تافيلالت", "سوس-ماسة", "كلميم-واد نون", "العيون-الساقية الحمراء", "الداخلة-وادي الذهب"];
  function isAr(t) { return /[؀-ۿ]/.test(t); }
  function arName(x) { if (x.k === 'com') return (AR_COM && AR_COM[x.t]) || ''; if (x.k === 'reg') return AR_REG[x.i] || ''; if (x.k === 'prov') { var pv = GEO.prov[x.i]; return pv ? AR_PROV[nice(pv[0])] || '' : ''; } return ''; }
  function skL(t) { t = String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z ]+/g, ' ');
    t = t.replace(/\b(el|al|ad|ed|es|er|et|az|ez|an|en|at)[\s-]+/g, '').replace(/\b(el|al)(?=[a-z]{3})/g, '');
    t = t.replace(/kh/g, 'x').replace(/gh/g, 'G').replace(/ch|sh/g, 'C').replace(/dj/g, 'j').replace(/th/g, 't').replace(/dh/g, 'd').replace(/ou/g, '').replace(/[qcg]/g, 'k').replace(/G/g, 'g').replace(/C/g, 'c').replace(/p/g, 'b').replace(/v/g, 'f').replace(/[aeiouywh\s]/g, '');
    return t.replace(/(.)\1+/g, '$1'); }
  function skA(t) { t = String(t).replace(/[ً-ْـ]/g, '').replace(/(^|\s|-)ال/g, '$1');
    var M = { 'ب': 'b', 'پ': 'b', 'ت': 't', 'ط': 't', 'ث': 't', 'ج': 'j', 'خ': 'x', 'د': 'd', 'ذ': 'd', 'ض': 'd', 'ظ': 'd', 'ر': 'r', 'ز': 'z', 'س': 's', 'ص': 's', 'ش': 'c', 'غ': 'g', 'ف': 'f', 'ڤ': 'f', 'ق': 'k', 'ك': 'k', 'ڭ': 'k', 'گ': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n' };
    var o = ''; for (var i = 0; i < t.length; i++) o += M[t[i]] || ''; return o.replace(/(.)\1+/g, '$1'); }
  function arN(t) { return String(t).replace(/[ً-ْـ]/g, '').replace(/[أإآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[\s-]+/g, ' ').trim(); }
  function lev(a, b, mx) { if (Math.abs(a.length - b.length) > mx) return mx + 1; var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) { var c = [i], lo = i; for (j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (c[j] < lo) lo = c[j]; } if (lo > mx) return mx + 1; p = c; } return p[b.length]; }
  /* score : 0 = identique, plus petit = meilleur ; -1 = rejeté */
  function plScore(x, raw) { var q = String(raw).trim(); if (!q) return -1;
    if (!isAr(q)) { var n = plNorm(q), ws = n.split(' '); if (!n) return -1; if (ws.every(function (w) { return x.z.indexOf(w) >= 0; })) return x.z.indexOf(n) === 0 ? 0 : 1;
      if (n.length < 4) return -1; var a = skL(n), b = x.sk || (x.sk = skL(x.t)); if (!a || a.length < 2) return -1; if (b.indexOf(a) === 0) return 2; var d = lev(a, b.slice(0, a.length + 1), a.length > 4 ? 2 : 1); return d <= (a.length > 4 ? 2 : 1) ? 3 + d : -1; }
    var an = arN(q), ar = x.ar != null ? x.ar : (x.ar = arName(x)); if (ar && arN(ar).indexOf(an) >= 0) return arN(ar).indexOf(an) === 0 ? 0 : 1;
    var qa = skA(q), sb = x.sk || (x.sk = skL(x.t)); if (!qa || qa.length < 2) return -1;
    if (sb === qa) return 1.5; if (sb.indexOf(qa) === 0) return 2; var tol = qa.length > 4 ? 2 : 1, dd = Math.min(lev(qa, sb, tol), lev(qa, sb.slice(0, qa.length), tol)); return dd <= tol ? 3 + dd : -1; }
  function plFind(L, raw, keep) { var out = []; L.forEach(function (x) { if (keep && !keep(x)) return; var sc = plScore(x, raw); if (sc >= 0) out.push([sc, x]); });
    out.sort(function (a, b) { return (a[0] - b[0]) || ((b[1].n || 0) - (a[1].n || 0)); }); return out.map(function (o) { return o[1]; }); }
  /* 2026-11-07 — recherche tapée en arabe, quelle que soit la langue de la plateforme : le lieu écrit en arabe (بني ملال, الزمامرة…)
     devient le filtre de lieu (nom français affiché), les mots arabes courants restants passent en mots-clés français */
  var AR_KW = { 'إنارة': 'éclairage', 'انارة': 'éclairage', 'الإنارة': 'éclairage', 'الانارة': 'éclairage', 'العمومية': '', 'العمومي': '', 'كهرباء': 'électricité', 'الكهرباء': 'électricité', 'الكهربائية': 'électricité',
    'طاقة': 'énergie', 'الطاقة': 'énergie', 'الشمسية': 'solaire', 'شمسية': 'solaire', 'طريق': 'route', 'طرق': 'route', 'الطرق': 'route', 'ماء': 'eau', 'الماء': 'eau', 'تطهير': 'assainissement', 'التطهير': 'assainissement',
    'بناء': 'construction', 'تهيئة': 'aménagement', 'صيانة': 'entretien', 'الصيانة': 'entretien', 'أشغال': 'travaux', 'اشغال': 'travaux', 'الأشغال': 'travaux', 'توريد': 'fourniture', 'اقتناء': 'acquisition',
    'دراسة': 'étude', 'دراسات': 'études', 'مصابيح': 'lampadaires', 'أعمدة': 'candélabres', 'ملاعب': 'terrains', 'ملعب': 'terrain', 'في': '', 'من': '', 'مدينة': '', 'جماعة': '', 'إقليم': '', 'اقليم': '', 'جهة': '' };
  function arTyped(t, done) { Promise.all([plLoad(), arCom()]).then(function (R) { var L = R[0], ws = t.split(/\s+/).filter(Boolean), best = null;
      /* le plus long groupe de mots qui désigne un lieu ; un mot courant (إنارة, في…) n'est jamais pris pour un lieu */
      for (var k = ws.length; k >= 1 && !best; k--) for (var i = 0; i + k <= ws.length && !best; i++) { var sw = ws.slice(i, i + k), sp = sw.join(' '), an = arN(sp);
        if (!isAr(sp) || an.replace(/ /g, '').length < 3 || sw.some(function (w) { return AR_KW[w] != null || AR_KW[arN(w)] != null; })) continue;
        var m = plFind(L, sp).filter(function (x) { var sc = plScore(x, sp), ar = x.ar || ''; if (sc === 0) return true; if (sc === 1 && arN(ar).indexOf(an) >= 0) return an.length >= 4;
          return skA(sp).length >= 4 && (sc === 1.5 || (k === ws.length && sc >= 2 && sc <= 4)); });
        if (m.length) { m.sort(function (a, b) { return (arN(a.ar || '') === an ? 0 : 1) - (arN(b.ar || '') === an ? 0 : 1); }); best = { x: m[0], i: i, k: k }; } }
      var rest = (best ? ws.slice(0, best.i).concat(ws.slice(best.i + best.k)) : ws).map(function (w) { var z = arN(w); return AR_KW[w] != null ? AR_KW[w] : AR_KW[z] != null ? AR_KW[z] : w; }).filter(Boolean).join(' ');
      done(best ? best.x : null, rest); }).catch(function () { done(null, t); }); }
  function plLabel(x) { return (document.documentElement.classList.contains('ao-ar') && (x.ar != null ? x.ar : (x.ar = arName(x)))) || x.t; }
  function plProvLbl(pi) { var pv = GEO.prov[pi]; if (!pv) return ''; var ar = document.documentElement.classList.contains('ao-ar'); return '🏙️ ' + esc(ar ? AR_PROV[nice(pv[0])] || nice(pv[0]) : nice(pv[0])) + ' · 🗺️ ' + esc(ar ? AR_REG[pv[1]] || '' : GEO.regions[pv[1]] || ''); }
  /* 2026-11-28 : la liste attend les villes (sinon elle restait vide, ex. « Zmamra » introuvable) et se recharge si une réponse manque */
  function plLoad() { if (PL) return Promise.resolve(PL); if (PLp) return PLp; arCom();
    var gp = GEO.prov.length ? Promise.resolve() : api('geo').then(function (j) { if (j && j.ok && !GEO.prov.length) GEO = j; }, function () {});
    var fj = function (st) { var ids = GEO.prov.map(function (p, i) { return i; }).join(','); return fetch(API + '?a=facets&st=' + st + '&cc=MA&prov=' + ids, { credentials: 'same-origin' }).then(function (r) { return r.json(); }).catch(function () { return {}; }); };
    PLp = gp.then(function () { return Promise.all([fj('open'), fj('all')]); }).then(function (a) { var j = a[0] || {}, J = a[1] || {}, CA = (J.f && J.f.com) || {};
      var L = [], C = (j && j.f && j.f.com) || {}, P = (j && j.f && j.f.prov) || {}, R = (j && j.f && j.f.reg) || {};
      GEO.regions.forEach(function (r, i) { L.push({ k: 'reg', i: i, t: r, s: 'Région', n: R[i] || cnt('reg', i) }); });
      GEO.prov.forEach(function (p, i) { L.push({ k: 'prov', i: i, t: nice(p[0]), s: 'Ville · ' + GEO.regions[p[1]], n: P[i] || cnt('prov', i) }); });
      var CK = Object.keys(C); Object.keys(CA).forEach(function (k) { if (!(k in C)) CK.push(k); }); CK.forEach(function (k) { var pi = +k.split(':')[0], pv = GEO.prov[pi]; L.push({ k: 'com', i: k, t: k.split(':').slice(1).join(':'), s: 'Commune · ' + (pv ? nice(pv[0]) : ''), n: C[k] || 0 }); });
      L.forEach(function (x) { x.z = plNorm(x.t); }); var full = GEO.prov.length && Object.keys(CA).length; return arCom().then(function () { L.forEach(function (x) { x.ar = arName(x); }); if (full) PL = L; else PLp = null; return L; }); }); return PLp; }
  function plPick(x) { G.cc = 'MA'; G.ccs = []; G.cont = 'afr'; G.regs = []; G.provs = []; G.coms = []; G.com = ''; G.prov = -1; G.reg = -1;
    if (x.k === 'reg') G.reg = x.i; else if (x.k === 'prov') { G.prov = x.i; G.reg = GEO.prov[x.i][1]; } else { var pi = +String(x.i).split(':')[0]; G.prov = pi; G.reg = GEO.prov[pi] ? GEO.prov[pi][1] : -1; G.com = x.i; }
    go(); }
  function plShow(inp) { var box = inp.parentNode.querySelector('.dPlL'), q = inp.value.trim(); if (!q) { box.hidden = true; return; }
    plLoad().then(function (L) { if (inp.value.trim() !== q) return;
      var m = plFind(L, q).slice(0, 9);
      box.__m = m; box.innerHTML = m.length ? m.map(function (x, i) { return '<button type="button" class="dPlI" data-i="' + i + '"><i>' + (x.k === 'reg' ? '🗺️' : x.k === 'prov' ? '🏙️' : '🏘️') + '</i><span><b>' + esc(plLabel(x)) + '</b><small>' + (x.k === 'com' ? plProvLbl(+String(x.i).split(':')[0]) : x.k === 'prov' ? plProvLbl(x.i) : (document.documentElement.classList.contains('ao-ar') ? 'الجهة' : esc(x.s))) + '</small></span><em>' + (x.n || 0) + '</em></button>'; }).join('') : '<div class="dPlE">Aucun lieu trouvé</div>';
      box.hidden = false; }); }
  document.addEventListener('input', function (e) { if (e.target.classList && e.target.classList.contains('dPlace')) plShow(e.target); });
  document.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('dPlace')) { plLoad(); if (e.target.value) plShow(e.target); } });
  document.addEventListener('keydown', function (e) { if (!(e.target.classList && e.target.classList.contains('dPlace'))) return; var box = e.target.parentNode.querySelector('.dPlL');
    if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (box.__m && box.__m.length) { var x = box.__m[0]; e.target.value = plLabel(x); box.hidden = true; plPick(x); } } else if (e.key === 'Escape') box.hidden = true; }, true);
  document.addEventListener('mousedown', function (e) { var b = e.target.closest && e.target.closest('.dPlI'); if (b) { e.preventDefault(); var box = b.parentNode, x = box.__m[+b.dataset.i], inp = box.parentNode.querySelector('.dPlace'); inp.value = plLabel(x); box.hidden = true; plPick(x); return; }
    if (!(e.target.closest && e.target.closest('.d-qpl'))) [].forEach.call(document.querySelectorAll('.dPlL'), function (x) { x.hidden = true; }); }, true);
  /* liste à cocher générique (régions, villes, communes) */
  function multiPick(title, items, cur, ok) {
    var o = document.createElement('div'); o.className = 'cty-ov';
    o.innerHTML = '<div class="cty-bx" role="dialog" aria-modal="true"><div class="cty-hd"><b>' + esc(title) + '</b><button type="button" class="cty-x" aria-label="Fermer">✕</button></div><input type="search" class="cty-q" placeholder="Rechercher…"><div class="cty-l"><div class="cty-g"><div class="cty-gh"><b>' + items.length + ' choix</b><button type="button" class="cty-all">Tout cocher</button></div>'
      + items.map(function (x) { return '<label class="cty-i' + (x.n ? '' : ' cty-z') + '" data-n="' + esc(String(x.t).toLowerCase()) + '"><input type="checkbox" value="' + esc(x.v) + '"' + (cur.indexOf(String(x.v)) >= 0 ? ' checked' : '') + '><span class="cty-t">' + esc(x.t) + '</span><em>' + (x.n || 0) + '</em></label>'; }).join('') + '</div></div><div class="cty-ft"><button type="button" class="cty-clr">Effacer</button><button type="button" class="cty-ok">Valider <span class="cty-n"></span></button></div></div>';
    document.body.appendChild(o);
    var upd = function () { var n = o.querySelectorAll('input[type=checkbox]:checked').length; o.querySelector('.cty-n').textContent = n ? '(' + n + ')' : '(tous)'; }; upd(); o.addEventListener('change', upd);
    o.querySelector('.cty-q').oninput = function () { var q = this.value.trim().toLowerCase(); [].forEach.call(o.querySelectorAll('.cty-i'), function (l) { l.style.display = !q || l.dataset.n.indexOf(q) >= 0 ? '' : 'none'; }); };
    o.addEventListener('click', function (e) {
      if (e.target === o || e.target.closest('.cty-x')) { o.remove(); return; }
      if (e.target.closest('.cty-all')) { var bx = [].slice.call(o.querySelectorAll('.cty-i input')).filter(function (b) { return b.closest('.cty-i').style.display !== 'none'; }), all = bx.every(function (b) { return b.checked; }); bx.forEach(function (b) { b.checked = !all; }); upd(); return; }
      if (e.target.closest('.cty-clr')) { [].forEach.call(o.querySelectorAll('input[type=checkbox]'), function (b) { b.checked = false; }); upd(); return; }
      if (e.target.closest('.cty-ok')) { var v = [].map.call(o.querySelectorAll('input[type=checkbox]:checked'), function (b) { return b.value; }); o.remove(); ok(v); }
    });
  }
  /* pays hors Maroc : plusieurs régions / provinces / villes au choix (2026-10-30) */
  function xPick(f, title) { var O = (FC && FC[f]) || {}; if (Array.isArray(O)) O = {}; var items = Object.keys(O).sort(function (a, b) { return a.localeCompare(b); }).map(function (k) { return { v: k, t: k, n: O[k] }; });
    var cur = G[f] ? G[f].split('~') : []; multiPick(title, items, cur, function (v) { G[f] = v.join('~'); if (f === 'xreg') { G.xprov = ''; G.xcity = ''; } if (f === 'xprov') G.xcity = ''; go(); }); }
  function regPick() { var cur = G.regs.length > 1 ? G.regs.map(String) : (G.reg >= 0 ? [String(G.reg)] : []);
    multiPick('Choisir les régions', GEO.regions.map(function (r, i) { return { v: i, t: r, n: cnt('reg', i) }; }), cur, function (v) { v = v.map(Number); G.provs = []; G.coms = []; G.prov = -1; G.com = ''; if (v.length > 1) { G.regs = v; G.reg = -1; } else { G.regs = []; G.reg = v.length ? v[0] : -1; } go(); }); }
  function provPick() { var cur = G.provs.length > 1 ? G.provs.map(String) : (G.prov >= 0 ? [String(G.prov)] : []);
    var it = GEO.prov.map(function (p, i) { return { v: i, t: nice(p[0]), r: p[1], n: cnt('prov', i) }; }).filter(function (x) { return G.regs.length > 1 ? G.regs.indexOf(x.r) >= 0 : (G.reg < 0 || x.r === G.reg); }).sort(function (a, b) { return (b.n - a.n) || a.t.localeCompare(b.t); });
    multiPick('Choisir les villes', it, cur, function (v) { v = v.map(Number); G.coms = []; G.com = ''; if (v.length > 1) { G.provs = v; G.prov = -1; } else { G.provs = []; G.prov = v.length ? v[0] : -1; if (G.prov >= 0 && G.regs.length < 2) G.reg = GEO.prov[G.prov][1]; } go(); }); }
  /* arabe : fenêtres de choix (régions, villes, pays, communes, activités) écrites de droite à gauche (2026-11-02) */
  try { (function () { var de = document.documentElement, st = document.createElement('style');
    st.textContent = 'html.ao-ar body{direction:rtl}html.ao-ar body .utilbar,html.ao-ar body .topbar,html.ao-ar body #dsM10,html.ao-ar body #dsFsBar{direction:ltr}html.ao-ar body input[type=email],html.ao-ar body input[type=tel],html.ao-ar body .ao-ref,html.ao-ar body [data-ltr]{direction:ltr}html.ao-ar .cty-bx{direction:rtl;text-align:right}html.ao-ar body .al-hd{font-size:13px!important}html.ao-ar body #aoSec .sg-nt,html.ao-ar body #aoSec .sg-cfg{text-align:right!important}html.ao-ar body #aoSec .sg-cfg{justify-content:flex-start!important}html.ao-ar body .d-tx small,html.ao-ar body [class*=d-] small{letter-spacing:0!important;text-transform:none!important}html.ao-ar body .sg-h .sg-n{flex:0 0 auto!important}html.ao-ar body .sg-h{justify-content:flex-start!important}html.ao-ar body .sg-h .sg-all{margin-inline-start:6px}html.ao-ar body [data-rc]{direction:ltr!important;text-align:left!important}html.ao-ar body [data-rc] *{text-align:left}html.ao-ar .cty-bx input{text-align:right}html.ao-ar .cty-i,html.ao-ar .ct-c{text-align:right}';
    (document.head || de).appendChild(st);
    var up = function () { var l = ''; try { l = window.DSLS_I18N && DSLS_I18N.get ? DSLS_I18N.get() : ''; } catch (e) {} de.classList.toggle('ao-ar', (l || de.lang || '').slice(0, 2) === 'ar'); };
    up(); setTimeout(up, 800); window.addEventListener('dsls-lang', up);
    /* titres courts des colonnes de « Mes alertes » en arabe */
    new MutationObserver(function () { if (!de.classList.contains('ao-ar')) return; [['.al-hd.al-hm', 'البريد'], ['.al-hd.al-hw', 'واتساب']].forEach(function (q) { [].forEach.call(document.querySelectorAll(q[0]), function (h) { if (h.__ar) return; h.__ar = 1; h.setAttribute('data-noi18n', ''); [].slice.call(h.childNodes).forEach(function (n) { if (n.nodeType === 3 && n.nodeValue.trim()) n.nodeValue = q[1]; }); }); }); }).observe(document.body || de, { childList: true, subtree: true }); })(); } catch (e) {}
  /* Acheteur en grille 2 × 2 : Public, Semi-public, Privé + Annonce (proposition n° 2 choisie le 2026-11-02) */
  try { (function () { var busy = false;
    function mv() { if (busy) return; var tl = document.querySelector('#aoMk .d-tiles'); if (!tl) return; var src = document.querySelector('#aoDash .d-crumb2 > .d-sw:has(.dAnn)');
      if (src) { busy = true; [].forEach.call(tl.querySelectorAll(':scope > .d-sw:has(.dAnn)'), function (o) { o.remove(); }); src.classList.add('d-annt'); tl.appendChild(src); busy = false; } }
    var R = 'html:not(#z1):not(#z2):not(#z3):not(#z4) body #aoMk ', D = 'html[data-theme="day"]:not(#z1):not(#z2):not(#z3):not(#z4) body #aoMk ', st = document.createElement('style');
    st.textContent = R + '.d-tiles{display:grid!important;grid-template-columns:1fr 1fr;gap:9px!important}'
      + R + '.d-tile.d-sw{display:flex!important;flex-wrap:nowrap;align-items:flex-start;position:relative;min-width:0;padding:10px 8px 30px!important;gap:8px!important}'
      + R + '.d-tile.d-sw > span{flex:1;min-width:0;text-align:start!important;padding-inline-end:14px}' + R + '.d-annt .d-tx{text-align:start!important}' + R + '.d-tile.d-sw em{display:block;font-size:15px!important;font-style:normal;font-weight:800;line-height:1.2}' + R + '.d-tile.d-sw small{display:block;font-size:11px!important;line-height:1.25}'
      + R + '.d-tile.d-sw .dsw{display:none!important}' + R + '.d-tile.d-sw .dk{width:34px!important;height:34px!important}'
      + R + '.d-tile.d-sw > b{position:absolute!important;bottom:7px;inset-inline-end:8px;width:auto!important;height:auto!important;min-width:26px!important;padding:2px 7px!important;border-radius:999px!important;font:800 11.5px/1.2 ui-monospace,monospace!important;background:rgba(30,37,44,.08)!important;box-shadow:none!important}'
      + R + '.d-tile.d-sw.on{background:linear-gradient(180deg,#25B572,#1C9460)!important;border:1px solid #167A4E!important;box-shadow:0 4px 0 #0F5C3A!important;color:#fff!important;opacity:1!important}'
      + R + '.d-tile.d-sw.on small,' + R + '.d-tile.d-sw.on em{color:#fff!important;-webkit-text-fill-color:#fff!important}' + R + '.d-tile.d-sw.on > b{background:rgba(255,255,255,.25)!important;color:#fff!important;-webkit-text-fill-color:#fff!important}'
      + R + '.d-tile.d-sw.on::after{content:"✓";position:absolute;top:4px;inset-inline-end:8px;font:900 12px system-ui;color:#fff}'
      + R + '.d-tile.d-sw:not(.on){opacity:1!important}'
      + R + '.d-tile.d-sw:not(.on) .dsw{display:block!important;position:absolute!important;bottom:7px;inset-inline-start:9px;width:40px!important;height:22px!important;border-radius:11px!important;background:linear-gradient(180deg,#F04438,#C4271C)!important;border:0!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.3),0 2px 0 #7A140E!important;margin:0!important}'
      + R + '.d-tile.d-sw:not(.on) .dsw::after{content:""!important;position:absolute!important;top:3px!important;left:3px!important;right:auto!important;width:16px!important;height:16px!important;border-radius:50%!important;background:#fff!important;box-shadow:0 1px 3px rgba(0,0,0,.35)!important;transform:none!important;margin:0!important}'
      + R + '.d-tile.d-sw:not(.on) > b{opacity:1!important;filter:none!important;background:linear-gradient(180deg,#F04438,#C4271C)!important;color:#fff!important;-webkit-text-fill-color:#fff!important}'
      + R + '.d-annt{position:relative;display:flex!important;align-items:center;gap:7px!important;padding:8px!important;border-radius:12px!important;border:2px solid #F68A00!important;box-shadow:0 4px 0 #C46A00!important;min-width:0;background:linear-gradient(180deg,#fff,#E9ECEF)!important;color:#1E252C!important}'
      + 'html:not([data-theme="day"]):not(#z1):not(#z2):not(#z3):not(#z4) body #aoMk .d-annt{background:linear-gradient(180deg,#4A525C,#353B43)!important;color:#fff!important}'
      + R + '.d-annt .d-si{width:34px!important;height:34px!important;font-size:22px!important;line-height:34px!important;border-radius:9px!important}'
      + R + '.d-annt select{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:100%!important;opacity:0!important;z-index:2;padding:0!important;border:0!important;min-width:0!important}'
      + R + '.d-annt .d-si{flex:none;display:block!important;text-align:center;overflow:hidden;background:linear-gradient(180deg,#fff,#D9DEE4);box-shadow:0 3px 0 rgba(0,0,0,.25)}' + R + '.d-annt .d-tx b,' + R + '.d-annt .d-tx small{display:block}'
      + R + '.d-tile.d-sw small{white-space:normal!important;overflow:visible!important;text-overflow:clip!important}' + R + '.d-tile.d-sw em{white-space:normal!important}'
      + R + '.d-annt .d-tx{flex:1;min-width:0}' + R + '.d-annt .d-tx b{font-size:14px!important;white-space:normal!important;line-height:1.2}' + R + '.d-annt .d-tx small{font-size:10.5px!important;letter-spacing:0!important;text-transform:none!important}' + R + '.d-annt .d-n{display:none!important}'
      + R + '.d-annt::after{content:"▾";font-size:11px;opacity:.6;margin-inline-start:2px}';
    (document.head || document.documentElement).appendChild(st);
    new MutationObserver(function () { mv(); }).observe(document.documentElement, { childList: true, subtree: true }); mv(); })(); } catch (e) {}
  /* Procédure et Tri côte à côte (2026-11-02) */
  try { (function () { var R = 'html:not(#z1):not(#z2):not(#z3):not(#z4) body #aoDash ', st = document.createElement('style');
    st.textContent = R + '.d-crumb.d-crumb2{display:grid!important;grid-template-columns:1fr 1fr;gap:8px!important;align-items:stretch!important}'
      + R + '.d-crumb2 .d-sw:has(.dAnn),' + R + '.d-crumb2 > :not(.d-sw){grid-column:1/-1}'
      + R + '.d-crumb2 .d-sw:has(.dProc),' + R + '.d-crumb2 .d-sw:has(.dSort){flex-wrap:wrap;align-content:center;gap:8px!important;padding:6px 8px 7px 6px!important;min-width:0}'
      + R + '.d-crumb2 .d-sw:has(.dProc) .d-si,' + R + '.d-crumb2 .d-sw:has(.dSort) .d-si{width:42px!important;height:42px!important;font-size:30px!important;line-height:42px!important;border-radius:11px}'
      + R + '.d-crumb2 .d-sw:has(.dProc) select,' + R + '.d-crumb2 .d-sw:has(.dSort) select{left:0!important;top:0!important;width:100%!important;height:100%!important}'
      + R + '.d-crumb2 .d-sw:has(.dProc) .d-tx,' + R + '.d-crumb2 .d-sw:has(.dSort) .d-tx{flex:1 1 0!important;max-width:none!important;min-width:0}'
      + R + '.d-crumb2 .d-sw:has(.dProc) .d-tx b,' + R + '.d-crumb2 .d-sw:has(.dSort) .d-tx b{font-size:14.5px!important;white-space:normal!important;line-height:1.2;overflow:visible}'
      + R + '.d-crumb2 .d-sw:has(.dProc) .d-tx small,' + R + '.d-crumb2 .d-sw:has(.dSort) .d-tx small{font-size:10px!important}'
      + R + '.d-crumb2 .d-sw .ds-trih{flex:1 1 100%!important;margin:0 2px!important;text-align:start!important;font-size:11px!important;line-height:1.3!important}'
      + R + '.d-crumb2 .d-sw:has(.dProc) .d-n,' + R + '.d-crumb2 .d-sw:has(.dSort) .d-n{display:none}';
    (document.head || document.documentElement).appendChild(st); })(); } catch (e) {}
  /* écrire directement la commune (ex. « El Ksiba ») : ville et région se remplissent seules (2026-11-02) */
  function ctSty() { if (!document.getElementById('ctTyS')) { var st = document.createElement('style'); st.id = 'ctTyS'; st.textContent = '.d-crumb .d-sw.d-dis:has(.dCom){opacity:1}.cty-tip{margin:0 4px 8px;font-size:13px;opacity:.8;line-height:1.35}.ct-c{display:flex;align-items:center;gap:10px;width:100%;text-align:left;font:inherit;cursor:pointer}.ct-c .cty-t{flex:1;min-width:0;display:flex;flex-direction:column}.ct-c small{font-size:12px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ct-c em{font-style:normal;font-weight:800}.cty-e{padding:12px;opacity:.7}'; document.head.appendChild(st); } }
  try { ctSty(); } catch (e) {}

  /* export de l'analyse IA : PDF, Word, partage WhatsApp (2026-11-02) */
  (function () {
    var JSPDF = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', jp = null;
    function lib() { if (window.jspdf) return Promise.resolve(window.jspdf); if (jp) return jp; jp = new Promise(function (ok, ko) { var sc = document.createElement('script'); sc.src = JSPDF; sc.onload = function () { ok(window.jspdf); }; sc.onerror = function () { jp = null; ko(new Error('lib')); }; document.head.appendChild(sc); }); return jp; }
    function clean(t) { return String(t || '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/…/g, '...').replace(/[  ]/g, ' ').replace(/[^\x09\x0A\x20-\x7E -ÿ€•Œœ]/g, '').replace(/\s+/g, ' ').trim(); }
    /* contenu structuré : [{t:'h'|'p'|'li', x}] lu dans la boîte affichée */
    function blocks(box) { var out = [];
      [].forEach.call(box.childNodes, function (n) { if (n.nodeType !== 1 || n.classList.contains('ao-anx')) return;
        if (n.tagName === 'H3') return;
        var b = n.querySelector(':scope > b'), lis = n.querySelectorAll('li');
        if (b && n.firstElementChild === b) { out.push({ t: 'h', x: clean(b.textContent) }); if (lis.length) [].forEach.call(lis, function (l) { out.push({ t: 'li', x: clean(l.textContent) }); }); else { var c = n.cloneNode(true); c.removeChild(c.querySelector(':scope > b')); out.push({ t: 'p', x: clean(c.textContent) }); } }
        else out.push({ t: n.style && /11\.5px/.test(n.getAttribute('style') || '') ? 'n' : 'p', x: clean(n.textContent) }); });
      return out.filter(function (o) { return o.x; }); }
    function meta() { var r = window.__aoAnaR || {}; return { ref: clean(r.ref), obj: clean(r.objet), ach: clean(r.acheteur), lieu: clean(r.lieu), date: new Date().toLocaleDateString('fr-FR') }; }
    function fname(ext) { var m = meta(); return ('Analyse-IA-' + (m.ref || 'marche')).replace(/[^A-Za-z0-9._-]+/g, '-').replace(/-+/g, '-').slice(0, 80) + '.' + ext; }
    function pdf(box) { return lib().then(function (J) { var d = new J.jsPDF({ unit: 'mm', format: 'a4' }), W = 210, M = 16, y = 18, CW = W - 2 * M, m = meta();
      var page = function (h) { if (y + h > 282) { d.addPage(); y = 18; } };
      var txt = function (t, sz, st, col, ind) { d.setFont('helvetica', st || 'normal'); d.setFontSize(sz); d.setTextColor.apply(d, col || [30, 37, 44]); var L = d.splitTextToSize(t, CW - (ind || 0)), lh = sz * 0.43; L.forEach(function (l) { page(lh); d.text(l, M + (ind || 0), y); y += lh; }); };
      d.setFillColor(246, 138, 0); d.rect(0, 0, W, 4, 'F');
      txt('D-SLS - Digital Smart Lighting Solutions', 9, 'bold', [246, 138, 0]); y += 2;
      txt('Analyse IA du dossier d\'appel d\'offres', 16, 'bold'); y += 1;
      if (m.ref) txt('Référence : ' + m.ref, 10.5, 'bold');
      if (m.obj) txt('Objet : ' + m.obj, 10.5);
      if (m.ach) txt('Acheteur : ' + m.ach + (m.lieu ? ' - ' + m.lieu : ''), 10.5);
      txt('Édité le ' + m.date, 9, 'normal', [100, 108, 118]); y += 2; d.setDrawColor(213, 218, 224); d.line(M, y, W - M, y); y += 6;
      blocks(box).forEach(function (o) {
        if (o.t === 'h') { y += 2; page(10); txt(o.x, 12, 'bold', [246, 138, 0]); y += 1; }
        else if (o.t === 'li') { page(5); d.setFont('helvetica', 'normal'); d.setFontSize(10.5); d.setTextColor(30, 37, 44); d.text('•', M + 1.5, y); txt(o.x, 10.5, 'normal', null, 6); y += 0.8; }
        else if (o.t === 'n') { y += 3; txt(o.x, 9, 'italic', [100, 108, 118]); }
        else { txt(o.x, 10.5); y += 1.5; } });
      var n = d.getNumberOfPages(); for (var i = 1; i <= n; i++) { d.setPage(i); d.setFont('helvetica', 'normal'); d.setFontSize(8); d.setTextColor(140, 146, 154); d.text('www.d-sls.it  -  page ' + i + ' / ' + n, W / 2, 292, { align: 'center' }); }
      return new File([d.output('blob')], fname('pdf'), { type: 'application/pdf' }); }); }
    function doc(box) { var m = meta(), e = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }, h = '', inL = false;
      blocks(box).forEach(function (o) { if (o.t === 'li') { if (!inL) { h += '<ul>'; inL = true; } h += '<li>' + e(o.x) + '</li>'; return; } if (inL) { h += '</ul>'; inL = false; }
        h += o.t === 'h' ? '<h2>' + e(o.x) + '</h2>' : o.t === 'n' ? '<p class="n">' + e(o.x) + '</p>' : '<p>' + e(o.x) + '</p>'; }); if (inL) h += '</ul>';
      var html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>Analyse IA</title><style>body{font-family:Arial,sans-serif;font-size:11pt;color:#1E252C}h1{font-size:16pt;margin:0 0 6pt}h2{font-size:12.5pt;color:#F68A00;margin:12pt 0 4pt}.b{color:#F68A00;font-weight:bold;font-size:9pt}.m{margin:0 0 2pt}.n{font-size:9pt;color:#646C76;font-style:italic}li{margin:0 0 3pt}</style></head><body>'
        + '<p class="b">D-SLS — Digital Smart Lighting Solutions</p><h1>Analyse IA du dossier d\'appel d\'offres</h1>'
        + (m.ref ? '<p class="m"><b>Référence :</b> ' + e(m.ref) + '</p>' : '') + (m.obj ? '<p class="m"><b>Objet :</b> ' + e(m.obj) + '</p>' : '') + (m.ach ? '<p class="m"><b>Acheteur :</b> ' + e(m.ach) + (m.lieu ? ' — ' + e(m.lieu) : '') + '</p>' : '') + '<p class="n">Édité le ' + m.date + ' — www.d-sls.it</p><hr>' + h + '</body></html>';
      return Promise.resolve(new File(['﻿' + html], fname('doc'), { type: 'application/msword' })); }
    function touch() { return matchMedia('(hover:none)').matches || /iPhone|iPad|Android/i.test(navigator.userAgent); }
    function give(f, share) { var sh = navigator.canShare && navigator.canShare({ files: [f] });
      if ((share || touch()) && sh) return navigator.share({ files: [f], title: f.name }).catch(function () {});
      if (share) toast('Partage direct indisponible ici : le fichier est téléchargé, joignez-le dans WhatsApp.');
      var u = URL.createObjectURL(f), a = document.createElement('a'); a.href = u; a.download = f.name; a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 4000); }
    function toast(t) { var d = document.createElement('div'); d.className = 'ao-anxt'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 4500); }
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.ao-anx [data-ax]'); if (!b) return; e.preventDefault();
      var box = b.closest('.ao-ana'), k = b.dataset.ax, lab = b.innerHTML; if (b.disabled) return; b.disabled = true; b.innerHTML = '<i class="ao-spin" aria-hidden="true"></i>Préparation…';
      (k === 'doc' ? doc(box) : pdf(box)).then(function (f) { b.disabled = false; b.innerHTML = lab; return give(f, k === 'wa'); }).catch(function () { b.disabled = false; b.innerHTML = lab; toast('Export impossible pour le moment, réessayez.'); }); });
    try { var st = document.createElement('style'); st.textContent = '@keyframes aoSpin{to{transform:rotate(360deg)}}.ao-spin{display:inline-block;width:20px;height:20px;margin:0 10px -4px 0;border-radius:50%;border:3px solid rgba(246,138,0,.22);border-top-color:#F68A00;animation:aoSpin .8s linear infinite;flex:none}@media (prefers-reduced-motion:reduce){.ao-spin{animation-duration:2s}}.ao-anx{margin-top:12px;display:flex;flex-wrap:wrap;gap:8px}.ao-anxt{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;background:#1E252C;color:#fff;padding:10px 16px;border-radius:12px;font:600 14px system-ui,sans-serif;max-width:90vw;text-align:center}'; document.head.appendChild(st); } catch (x) {}
  })();
  /* fiche : le résultat d'une option (analyse IA, commission, dossier) vient tout seul sous les yeux (2026-11-02) */
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('#aoOv #bAna, #aoOv #bCom, #aoOv #bDce'); if (!b) return;
    var t = { bAna: 'xAna', bCom: 'xCom', bDce: 'xDce' }[b.id], n = 0; ['xAna', 'xCom', 'xDce'].forEach(function (id) { var z = document.getElementById(id); if (z) z.style.display = id === t ? '' : 'none'; }); var go2 = function () { var x = document.getElementById(t); if (x && x.offsetHeight > 4) { var ov = document.getElementById('aoOv'), md = ov.querySelector('.ao-md'); if (md && md.scrollHeight > md.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(md).overflowY)) ov = md; var r = x.getBoundingClientRect(), o = ov.getBoundingClientRect(); ov.scrollTo({ top: ov.scrollTop + r.top - o.top - 12, behavior: 'smooth' }); return; } if (++n < 20) setTimeout(go2, 150); };
    setTimeout(go2, 120); }, true);
  function comType() {
    var o = document.createElement('div'); o.className = 'cty-ov';
    o.innerHTML = '<div class="cty-bx" role="dialog" aria-modal="true"><div class="cty-hd"><b>Écrire la commune</b><button type="button" class="cty-x" aria-label="Fermer">✕</button></div><input type="search" class="cty-q" autocomplete="off" placeholder="Ex. El Ksiba, Kasbat Tadla…"><p class="cty-tip">Tapez le nom de la commune : la ville et la région se remplissent toutes seules.</p><div class="cty-l"><div class="cty-g ct-r"></div></div></div>';
    document.body.appendChild(o);
    var q = o.querySelector('.cty-q'), R = o.querySelector('.ct-r'), M = [];
    var draw = function () { var t = q.value.trim(); plLoad().then(function (L) { if (q.value.trim() !== t) return;
      M = t ? plFind(L, t, function (x) { return x.k === 'com'; }).slice(0, 40) : L.filter(function (x) { return x.k === 'com'; }).sort(function (a, b) { return (b.n - a.n) || a.t.localeCompare(b.t); }).slice(0, 40);
      R.innerHTML = M.length ? M.map(function (x, i) { var pi = +String(x.i).split(':')[0], pv = GEO.prov[pi]; return '<button type="button" class="cty-i ct-c" data-i="' + i + '"><span class="cty-t"><b>🏘️ ' + esc(x.t) + '</b><small>' + plProvLbl(pi) + '</small></span><em>' + (x.n || 0) + '</em></button>'; }).join('') : '<div class="cty-e">Aucune commune trouvée</div>'; }); };
    q.oninput = draw; draw(); setTimeout(function () { try { q.focus(); } catch (e) {} }, 30);
    q.onkeydown = function (e) { if (e.key === 'Enter' && M.length) { e.preventDefault(); o.remove(); plPick(M[0]); } else if (e.key === 'Escape') o.remove(); };
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('.cty-x')) { o.remove(); return; } var b = e.target.closest('.ct-c'); if (b) { o.remove(); plPick(M[+b.dataset.i]); } });
  }
  function comPick() { if (!(G.prov >= 0 || G.provs.length > 1)) { comType(); return; } var cur = G.coms.length > 1 ? G.coms : (G.com ? [G.com] : []);
    multiPick('Choisir les communes', Object.keys((FC && FC.com) || {}).map(function (k) { return { v: k, t: k.split(':')[1], n: FC.com[k] }; }), cur, function (v) { if (v.length > 1) { G.coms = v; G.com = ''; } else { G.coms = []; G.com = v[0] || ''; } go(); }); }
  /* choix de plusieurs pays : liste à cocher par continent (2026-10-30) */
  function ctyPick(focus) { if (typeof focus !== 'string') focus = '';
    var cur = (G.ccs && G.ccs.length > 1) ? G.ccs.slice() : (G.cc ? [G.cc] : []);
    var o = document.createElement('div'); o.className = 'cty-ov';
    var WL = focus ? WORLD.filter(function (c) { return c.k === focus; }).concat(WORLD.filter(function (c) { return c.k !== focus; })) : WORLD;
    var list = WL.map(function (c) { return '<div class="cty-g" data-k="' + c.k + '"><div class="cty-gh"><b>' + c.ic + ' ' + esc(c.t) + '</b><button type="button" class="cty-all" data-k="' + c.k + '">Tout cocher</button></div>'
      + c.p.map(function (x) { var n = cnt('cc', x[0]); return '<label class="cty-i' + (n ? '' : ' cty-z') + '" data-n="' + esc((x[1] + ' ' + x[0]).toLowerCase()) + '"><input type="checkbox" value="' + x[0] + '"' + (cur.indexOf(x[0]) >= 0 ? ' checked' : '') + '><span class="cty-f">' + x[2] + '</span><span class="cty-t">' + esc(x[1]) + '</span><em>' + (n || 'bientôt') + '</em></label>'; }).join('') + '</div>'; }).join('');
    o.innerHTML = '<div class="cty-bx" role="dialog" aria-modal="true"><div class="cty-hd"><b>Choisir les pays</b><button type="button" class="cty-x" aria-label="Fermer">✕</button></div><input type="search" class="cty-q" placeholder="Rechercher un pays…"><div class="cty-l">' + list + '</div><div class="cty-ft"><button type="button" class="cty-clr">Effacer</button><button type="button" class="cty-clr cty-every">Tout cocher</button><button type="button" class="cty-ok">Valider <span class="cty-n"></span></button></div></div>';
    document.body.appendChild(o);
    var upd = function () { var n = o.querySelectorAll('input[type=checkbox]:checked').length; o.querySelector('.cty-n').textContent = n ? '(' + n + ')' : '(tous)'; };
    upd();
    o.addEventListener('change', upd);
    o.querySelector('.cty-q').oninput = function () { var q = this.value.trim().toLowerCase(); [].forEach.call(o.querySelectorAll('.cty-i'), function (l) { l.style.display = !q || l.dataset.n.indexOf(q) >= 0 ? '' : 'none'; }); };
    o.addEventListener('click', function (e) {
      if (e.target === o || e.target.closest('.cty-x')) { o.remove(); return; }
      if (e.target.closest('.cty-every')) { var vis = [].filter.call(o.querySelectorAll('.cty-i'), function (l) { return l.style.display !== 'none'; }).map(function (l) { return l.querySelector('input'); }); var all2 = vis.every(function (b) { return b.checked; }); vis.forEach(function (b) { b.checked = !all2; }); upd(); return; }
      var a = e.target.closest('.cty-all'); if (a) { var bx = [].slice.call(o.querySelectorAll('.cty-g[data-k="' + a.dataset.k + '"] input')), all = bx.every(function (b) { return b.checked; }); bx.forEach(function (b) { b.checked = !all; }); upd(); return; }
      if (e.target.closest('.cty-clr')) { [].forEach.call(o.querySelectorAll('input[type=checkbox]'), function (b) { b.checked = false; }); upd(); return; }
      if (e.target.closest('.cty-ok')) {
        var sel = [].map.call(o.querySelectorAll('input[type=checkbox]:checked'), function (b) { return b.value; });
        G.reg = -1; G.prov = -1; G.com = ''; G.regs = []; G.provs = []; G.coms = []; G.xreg = G.xprov = G.xcity = '';
        if (sel.length === 1) { G.ccs = []; G.cc = sel[0]; G.cont = CONT[sel[0]]; }
        else if (sel.length > 1) { G.ccs = sel; G.cc = ''; var cs = sel.map(function (c) { return CONT[c]; }); G.cont = cs.every(function (k) { return k === cs[0]; }) ? cs[0] : ''; }
        else { G.ccs = []; G.cc = ''; G.cont = focus || ''; }
        o.remove(); go();
      }
    });
  }
  (function () { if (document.getElementById('ctyCss')) return; var st = document.createElement('style'); st.id = 'ctyCss';
    st.textContent = '.dCtyBtn{flex:1 1 auto;min-width:0;width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;text-align:left;border-radius:999px;padding:9px 14px;font:inherit;cursor:pointer;background:inherit;color:inherit;border:1px solid rgba(255,255,255,.18);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dcb-ar{flex:none;opacity:.8}'
      + '.cty-ov,.cty-ov *{box-sizing:border-box}.cty-ov{position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;max-width:100%;overflow:hidden;z-index:2147482000;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}@media(min-width:700px){.cty-ov{align-items:center}}'
      + '.cty-bx{width:100%;max-width:min(460px,100vw);height:min(680px,calc(100vh - 40px));background:#2D3239;color:#fff;border-radius:20px 20px 0 0;display:flex;flex-direction:column;overflow:hidden;padding-bottom:env(safe-area-inset-bottom,0px);font:15px/1.35 system-ui,-apple-system,sans-serif}@media(min-width:700px){.cty-bx{border-radius:20px}}'
      + '.cty-hd{display:flex;align-items:center;justify-content:space-between;padding:12px 14px}.cty-hd b{font-size:17px}.cty-x{width:36px;height:36px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff;font-size:18px;cursor:pointer}'
      + '.cty-q{display:block;width:calc(100% - 28px);margin:0 14px 8px;padding:10px 12px;border-radius:12px;border:1px solid #1C2026;background:#23272D;color:#fff;font:600 16px system-ui,sans-serif}'
      + '.cty-l{flex:1;overflow-y:auto;padding:0 10px 10px}.cty-g{margin-top:8px}.cty-gh{display:flex;align-items:center;justify-content:space-between;padding:6px 4px;position:sticky;top:0;background:#2D3239;z-index:1}.cty-all{border:1px solid rgba(255,255,255,.4);background:none;color:#fff;border-radius:999px;padding:4px 10px;font:700 12px system-ui,sans-serif;cursor:pointer}'
      + '.cty-i{display:flex;align-items:center;gap:10px;padding:9px 8px;width:100%;min-width:0;border-radius:10px;cursor:pointer}.cty-i:active{background:rgba(255,255,255,.06)}.cty-i input{-webkit-appearance:none;appearance:none;width:26px;height:26px;margin:0;flex:none;border-radius:8px;border:2px solid rgba(255,255,255,.55);background:transparent center/18px no-repeat;cursor:pointer;transition:background-color .12s,border-color .12s}.cty-i input:checked{background-color:#16A34A;border-color:#16A34A;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M5 12.5l4.5 4.5L19 7.5%27 fill=%27none%27 stroke=%27white%27 stroke-width=%273.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E");box-shadow:0 2px 0 #0E6B30}.cty-bx .cty-i:has(input:checked){background:rgba(34,197,94,.16)!important}.cty-bx .cty-i:not(:has(input:checked)) .cty-t,.cty-bx .cty-i:not(:has(input:checked)) em{opacity:.6}.cty-f{font-size:20px}.cty-t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cty-i em{font-style:normal;font-family:ui-monospace,monospace;font-size:12.5px;opacity:.75}.cty-z .cty-t,.cty-z em{opacity:.5}.cty-bx .cty-i,.cty-bx .cty-t,.cty-bx .cty-i em,.cty-bx .cty-gh b{color:#fff!important;-webkit-text-fill-color:#fff!important;text-transform:none!important;letter-spacing:normal!important;font-family:system-ui,-apple-system,sans-serif!important;font-size:15.5px!important;font-weight:600!important;text-shadow:none!important;background:none!important}.cty-bx .cty-i em{font-size:12.5px!important;opacity:.75}.cty-bx .cty-i{display:flex!important}.dCtyBtn{max-width:100%}.d-crumb .d-sw:has(.dCtyBtn){flex:1 1 100%!important;min-width:0}'
      + '.cty-ft{display:grid;grid-template-columns:1fr 2fr;gap:8px;padding:10px 14px;border-top:1px solid rgba(255,255,255,.1)}.cty-ft:has(.cty-every){grid-template-columns:1fr 1.2fr 1.3fr}.cty-ft button{white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}.cty-ft .cty-ok{background:linear-gradient(180deg,#F6B04A,#D97A06)!important;color:#1E1407!important;border-color:#B86A00!important;box-shadow:0 4px 0 #8A4F00!important}.cty-ft button{border-radius:12px;padding:12px;font:800 15px system-ui,sans-serif;cursor:pointer}.cty-clr{background:linear-gradient(180deg,#5A6472,#3A424D);color:#fff;border:1px solid #2A3038;box-shadow:0 4px 0 #1E232A}.cty-ok{background:linear-gradient(180deg,#fff,#D9DEE4);color:#1E252C;border:1px solid #AEB5BF;box-shadow:0 4px 0 rgba(0,0,0,.4)}';
    document.head.appendChild(st); })();
  /* Recherche par référence : une ou plusieurs références saisies, ou un fichier (Excel, Word, PDF, CSV) — tous pays, tous statuts (2026-10-31) */
  function refShow(j) { LAST = null; PAGE = 1; rows(j); var miss = j.miss || [];
    $('#aoN').innerHTML = '📑 <b>Recherche par référence</b> — ' + j.total + ' marché(s) trouvé(s) pour ' + j.asked + ' référence(s)'
      + (miss.length ? '<br><span class="ao-refmiss">Introuvable(s) : ' + esc(miss.slice(0, 40).join(' · ')) + (miss.length > 40 ? ' …' : '') + '</span>' : '')
      + ((j.notes || []).length ? '<br><span class="ao-refmiss">⚠️ ' + esc(j.notes.slice(0, 6).join(' · ')) + '</span>' : '')
      + ' <button type="button" class="ao-btn" id="refBack">✕ Revenir aux filtres</button>';
    $('#aoN').classList.add('show', 'ao-refn'); var bk = $('#refBack'); if (bk) bk.onclick = function () { $('#aoN').classList.remove('show', 'ao-refn'); go(); };
    var an = $('#aoN'); if (an) setTimeout(function () { window.scrollTo(0, an.getBoundingClientRect().top + window.pageYOffset - 140); }, 250); }
  /* Référence dictée (Siri, dictée du clavier, micro) : « A O O 56 barre 2026 », « 56 2026 », « CTA AOO 03 2026 et 30 FDT 2026 » → références écrites (2026-10-31) */
  function spoken(q) { return String(q || '').split(/\s*(?:\n|;|,|\bet\b|\bpuis\b)\s*/i).map(function (x) {
      x = ' ' + x + ' ';
      x = x.replace(/\s(?:barre(?:\s+oblique)?|slash|sur)\s/gi, '/').replace(/\s(?:tiret|trait d'union)\s/gi, '-');
      x = x.replace(/\s(?:le|la|du|de|des|numéro|numero|num|n°|no|référence|reference|réf|ref|appels?|d'offres?|offres?|marchés?|dossiers?|d-sls)(?=\s)/gi, ' ').replace(/\s(?:le|la|du|de|des|numéro|numero|num|n°|no|référence|reference|réf|ref|appels?|d'offres?|offres?|marchés?|dossiers?|d-sls)(?=\s)/gi, ' ');
      x = x.replace(/\b([A-Za-z])\s+(?=[A-Za-z]\b)/g, '$1').replace(/\s+/g, ' ').trim();
      if (x && x.indexOf('/') < 0 && /\d/.test(x)) { var t = x.split(' '), pre = /^(AOO|AOS|AO|AOI|AON|CONSA|CONS|N)$/i.test(t[0]) && t.length > 2 ? t.shift() + ' ' : ''; x = pre + t.join('/'); }
      return x; }).filter(Boolean).join('\n'); }
  /* lien direct (raccourci Siri) : appels-offres?ref=AOO 56/2026 [&open=1] [&dce=1] */
  function refAuto() { var u = new URLSearchParams(location.search), q = u.get('ref'), vx = u.get('voix');
    if (vx && !q) { try { history.replaceState(null, '', location.pathname); } catch (e) {} var w1 = Date.now(); (function wv() { if (!LAST && Date.now() - w1 < 8000) { setTimeout(wv, 150); return; } voiceAsk(vx); })(); return; }
    if (!q) return; var op = u.get('open') === '1', dc = u.get('dce') === '1', v = spoken(q);
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    var w0 = Date.now(); (function wait() { if (!LAST && Date.now() - w0 < 8000) { setTimeout(wait, 150); return; }
    api('refs', null, { q: v || q }).then(function (j) { if (!j || !j.ok) { refDlg(v || q); var m = $('.ds-ref .ref-m'); if (m) msg(m, (j && j.err) || 'Erreur.'); return; }
      try { localStorage.setItem('ao_refs', (j.found || []).join('\n')); } catch (e) {} refShow(j);
      if ((op || dc) && j.rows.length) { open(j.rows[0].rc); if (dc) { var n = 0, t = setInterval(function () { var b = $('#bDce'); if (b || ++n > 40) { clearInterval(t); if (b) b.click(); } }, 250); } } }); })(); }
  /* Demande à la voix : « donne-moi les marchés de la commune de Rabat », « marchés d'éclairage à Béni Mellal clôturés », « AOO 56 barre 2026 » (2026-10-31) */
  var VSTOP = ' donne donnez moi nous montre montrez affiche affichez trouve trouvez cherche cherchez recherche je veux voudrais voir liste les le la l des de du d a au aux en dans sur pour par avec tous toutes tout marche marches appel appels offre offres d dossier dossiers projet projets s il te vous plait svp merci quels quelles quel sont y a ';
  /* compréhension de la voix (2026-11-01) : plusieurs propositions du micro + comparaison au son avec les vrais lieux + IA qui comprend la demande */
  function vPhon(z) { return ' ' + String(z || '') + ' '; }
  function vSnd(z) { return String(z || '').replace(/ /g, '').replace(/ph/g, 'f').replace(/qu|q|ck|c(?=[aou])|k/g, 'k').replace(/c(?=[eiy])/g, 's').replace(/ch|sh/g, 'x').replace(/gu(?=[ei])/g, 'g').replace(/h/g, '').replace(/y/g, 'i').replace(/eau|au/g, 'o').replace(/ou|oo/g, 'u').replace(/ai|ei/g, 'e').replace(/z/g, 's').replace(/(.)\1+/g, '$1').replace(/e$/, ''); }
  function vLev(a, b) { if (a === b) return 0; var m = a.length, n = b.length; if (!m) return n; if (!n) return m; var p = [], i, j; for (j = 0; j <= n; j++) p[j] = j;
    for (i = 1; i <= m; i++) { var q = [i]; for (j = 1; j <= n; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[n]; }
  function vCands(L, alts) { var grams = []; alts.forEach(function (al) { var w = plNorm(al).split(' ').filter(function (x) { return x && VSTOP.indexOf(' ' + x + ' ') < 0; });
      for (var i = 0; i < w.length; i++) for (var k = 1; k <= 3 && i + k <= w.length; k++) { var g = w.slice(i, i + k).join(' '); if (g.replace(/ /g, '').length >= 3) grams.push(vSnd(g)); } });
    var out = []; L.forEach(function (x) { if (!x.z || x.z.length < 3) return; var zs = x.sz || (x.sz = vSnd(x.z)), best = 0;
      grams.forEach(function (g) { if (Math.abs(g.length - zs.length) > Math.max(2, zs.length * .4)) return; var s = 1 - vLev(g, zs) / Math.max(g.length, zs.length); if (s > best) best = s; });
      if (best >= .6) out.push({ x: x, sc: best + ({ reg: .003, prov: .002, com: .001 }[x.k] || 0) + Math.min(.004, (x.n || 0) / 1e5) }); });
    out.sort(function (p, q) { return q.sc - p.sc; }); return out.slice(0, 14); }
  function voiceAsk(text, alts) { var raw = String(text || '').trim(); if (!raw) return; var snap = { g: JSON.stringify(G), st: ST, y: window.pageYOffset };
    alts = [raw].concat((alts || []).filter(function (x) { return x && x.trim() && x.trim() !== raw; })).slice(0, 5);
    function undo() { try { var o0 = JSON.parse(snap.g); Object.keys(o0).forEach(function (k) { G[k] = o0[k]; }); } catch (e) {} ST = snap.st; var qi = $('.dQ'); if (qi) qi.value = G.q || ''; var pi = $('.dPlace'); if (pi) pi.value = ''; go(); setTimeout(function () { window.scrollTo(0, snap.y); }, 400); }
    function asRef(r) { var sp = spoken(r); api('refs', null, { q: sp }).then(function (j) { if (j && j.ok) refShow(j); else voiceTell('🎤 « ' + esc(raw) + ' » : ' + esc((j && j.err) || 'aucun marché trouvé')); }); }
    var sp = spoken(raw); if (/\d+\s*\/\s*\w/.test(sp) || /\b\d{1,4}\s+20\d\d\b/.test(raw)) { asRef(raw); return; }
    var n = ' ' + plNorm(raw) + ' ', st = null, hint = null;
    if (/ (clotures?|fermes?|termines?|passes?|anciens?) /.test(n)) st = 'closed'; else if (/ (ouverts?|en cours|actuels?|actifs?) /.test(n)) st = 'open'; else if (/ (tous|toutes|historique) .*(statuts?|etats?|historique)/.test(n)) st = 'all';
    if (/ commune /.test(n)) hint = 'com'; else if (/ (ville|province|prefecture) /.test(n)) hint = 'prov'; else if (/ region /.test(n)) hint = 'reg';
    n = n.replace(/ (clotures?|fermes?|termines?|passes?|anciens?|ouverts?|en cours|actuels?|actifs?|commune|communes|ville|villes|province|provinces|prefecture|region|regions) /g, ' ');
    voiceTell('🎤 « ' + esc(raw) + ' » · je cherche ce que vous voulez dire…');
    plLoad().then(function (L) { var best = null;
      L.forEach(function (x) { if (!x.z || x.z.length < 3) return; if ((' ' + n + ' ').indexOf(' ' + x.z + ' ') < 0) return;
        var sc = x.z.length * 10 + (hint === x.k ? 500 : 0) + ({ reg: 3, prov: 2, com: 1 }[x.k] || 0) + Math.min(9, (x.n || 0) / 100);
        if (!best || sc > best.sc) best = { x: x, sc: sc }; });
      var rest = n; if (best) rest = (' ' + n + ' ').replace(' ' + best.x.z + ' ', ' ');
      var kw = rest.split(' ').filter(function (w) { return w && w.length > 1 && VSTOP.indexOf(' ' + w + ' ') < 0; }).join(' ');
      var kwz = kw.split(' '); kw = raw.replace(/['’]/g, ' ').split(/\s+/).filter(function (w) { var z = plNorm(w); var i = z ? kwz.indexOf(z) : -1; if (i < 0) return false; kwz.splice(i, 1); return true; }).join(' ') || kw;
      var C = vCands(L, alts); if (best) C = [{ x: best.x, sc: 2 }].concat(C.filter(function (c) { return c.x !== best.x; })).slice(0, 14);
      if (hint) C.sort(function (p, q) { return (q.x.k === hint) - (p.x.k === hint) || q.sc - p.sc; });
      /* sans IA : le lieu exact, sinon le lieu qui sonne le plus pareil ; le mot qui l'a désigné n'est plus un mot-clé */
      function local() { var b = best ? best.x : (C[0] && C[0].sc >= .82 ? C[0].x : null); if (b && !best) { var ws = kw.split(' '), zs = b.sz || vSnd(b.z), bi = -1, bk = 0, bs = .6; for (var i = 0; i < ws.length; i++) for (var k = 1; k <= 3 && i + k <= ws.length; k++) { var g = vSnd(plNorm(ws.slice(i, i + k).join(' '))); if (g.length < 3) continue; var sm = 1 - vLev(g, zs) / Math.max(g.length, zs.length); if (sm > bs) { bs = sm; bi = i; bk = k; } } if (bi >= 0) { ws.splice(bi, bk); kw = ws.join(' '); } }
        apply(b, kw, st, b && !best ? 'sonne comme' : ''); }
      /* 2026-11-01 : lieu dit clairement (nom exact trouvé) → résultat immédiat, sans attendre l'IA ; l'IA ne sert que si le lieu est mal entendu ou absent */
      if (best) { local(); return; }
      var to = new Promise(function (ok) { setTimeout(function () { ok({ ok: false, err: 'délai' }); }, 5000); });
      Promise.race([api('voice', null, { t: alts, c: C.map(function (c) { return { t: c.x.t, s: c.x.s }; }) }), to]).then(function (j) { var r = j && j.ok && j.r; if (!r) { local(); return; }
        if (r.reference) { asRef(String(r.reference)); return; }
        var li = (typeof r.lieu === 'number' && C[r.lieu]) ? C[r.lieu].x : null, ds = (r.doute || []).filter(function (i) { return typeof i === 'number' && C[i]; });
        var st2 = { open: 'open', closed: 'closed', all: 'all' }[r.statut] || st, kw2 = typeof r.mots === 'string' ? r.mots.trim() : kw;
        if (ds.length >= 2) { choose(ds.slice(0, 3).map(function (i) { return C[i].x; }), kw2, st2, r.compris); return; }
        apply(li, kw2, st2, '', r.compris); }); }); 
    function apply(b, kw, st, how, compris) {
      ST = st || 'open'; /* chaque nouvelle demande repart des marchés ouverts, sauf si la personne dit « clôturés » / « tous » */ G.q = kw; var qi = $('.dQ'); if (qi) qi.value = kw;
      if (b) { var pi = $('.dPlace'); if (pi) pi.value = b.t; plPick(b); } else go();
      voiceTell('🎤 « ' + esc(raw) + ' »' + (compris ? ' · 🧠 ' + esc(compris) : '') + ' → ' + (b ? (how ? how + ' ' : '') + '<b>' + esc(b.s.split(' · ')[0] + ' ' + b.t) + '</b>' : 'tout le Maroc') + (kw ? ' · mots-clés <b>' + esc(kw) + '</b>' : '') + ' · ' + ({ open: 'ouverts', closed: 'clôturés', all: 'tous' }[ST] || ''), undo);
      /* 2026-11-01 : 0 résultat → on élargit tout seul (d'abord les marchés clôturés aussi, puis sans les mots-clés) et on le dit */
      var msg0 = '🎤 « ' + esc(raw) + ' »' + (compris ? ' · 🧠 ' + esc(compris) : '') + ' → ' + (b ? '<b>' + esc(b.s.split(' · ')[0] + ' ' + b.t) + '</b>' : 'tout le Maroc'), step = 0;
      function wait(after) { var w2 = Date.now(); LAST = null; (function ws() { if (!LAST && Date.now() - w2 < 6000) { setTimeout(ws, 150); return; } after(LAST); })(); }
      function check(j) { var n = j && j.ok ? (j.total || 0) : -1;
        if (n === 0 && ST === 'open' && step < 1) { step = 1; ST = 'all'; voiceTell(msg0 + (kw ? ' · mots-clés <b>' + esc(kw) + '</b>' : '') + ' · aucun marché ouvert : j\'affiche aussi les marchés clôturés…', undo); go(); wait(check); return; }
        if (n === 0 && kw && step < 2) { step = 2; G.q = ''; var q2 = $('.dQ'); if (q2) q2.value = ''; voiceTell(msg0 + ' · aucun marché pour <b>' + esc(kw) + '</b> ici : j\'affiche tous les marchés de ce lieu', undo); go(); wait(check); return; }
        if (n === 0) voiceTell(msg0 + ' · aucun marché trouvé, même en élargissant. Essayez un autre lieu (la province ou la région).', undo);
        var an = $('.ao-tw') || $('#aoN'); if (an) window.scrollTo(0, an.getBoundingClientRect().top + window.pageYOffset - 150); }
      wait(check); }
    function choose(list, kw, st, compris) { var h = '🎤 « ' + esc(raw) + ' » · vouliez-vous dire : ' + list.map(function (x, i) { return '<button type="button" class="vch" data-i="' + i + '">' + esc(x.t) + ' <small>(' + esc(x.s.split(' · ')[0]) + ')</small></button>'; }).join(' ');
      var bar = dlBar(h, ''); [].forEach.call(bar.querySelectorAll('.vch'), function (bt) { bt.onclick = function () { bar.remove(); apply(list[+bt.getAttribute('data-i')], kw, st, '', compris); }; }); }
  }
  /* recherche tapée dans la barre du site (2026-11-01) : même compréhension que la voix — lieu (pays, région, ville, commune), mots-clés, référence */
  function voiceTell(h, back) { if (voiceAsk._typed) h = String(h).replace(/🎤/g, '🔎').replace(' · je cherche ce que vous voulez dire…', ' · recherche…'); var b = dlBar(h, back ? '↩ Retour' : ''); clearTimeout(voiceTell._t); voiceTell._t = setTimeout(function () { if (b.parentNode) b.remove(); }, 20000);
    if (back) b.querySelector('.ok').onclick = function () { b.remove(); back(); }; }
  function voiceDlg() { voiceAsk._typed = false; try { plLoad(); } catch (e) {} var SR = window.SpeechRecognition || window.webkitSpeechRecognition, o = document.createElement('div');
    /* 2026-11-01 : Chrome / Firefox / Edge sur iPhone n'ont pas la reconnaissance vocale (pas d'autorisation « Reconnaissance vocale ») → dictée du clavier de l'iPhone, plus fiable */
    var DICT = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); if (DICT) SR = null; /* iPhone / iPad (Safari, Chrome, application de l'écran d'accueil) : l'écoute directe n'est pas fiable → dictée du clavier, toujours */ o.className = 'cty-ov ds-ref ds-voice';
    o.innerHTML = '<div class="cty-bx" role="dialog" aria-modal="true" aria-label="Demander à la voix"><div class="cty-hd"><b>🎤 Demander à la voix</b><button type="button" class="cty-x" aria-label="Fermer">✕</button></div>'
      + '<p class="ref-h">Dites par exemple : « les marchés de la commune de Rabat », « éclairage public à Béni Mellal », « marchés clôturés à Agadir » ou une référence « AOO 56 barre 2026 ».' + '</p>' + (SR ? '' : '<div class="vdict">👇 Touchez le <b>🎙️ micro du clavier</b> (en bas à droite), parlez, puis touchez <b>🔎 Chercher</b>.</div>')
      + (SR ? '<button type="button" class="ref-mic">🎤 Parler</button><div class="vmtr" hidden aria-hidden="true">' + new Array(19).join('<i></i>') + '</div>' : '') + '<div class="vlive" aria-live="polite"></div><textarea class="cty-q ref-t" rows="2" placeholder="Les marchés de la commune de Rabat"></textarea><div class="ao-msg ref-m"></div>'
      + '<div class="cty-ft" style="grid-template-columns:1fr 1.4fr!important"><button type="button" class="cty-clr cty-x2">Annuler</button><button type="button" class="cty-ok ref-go">🔎 Chercher</button></div></div>';
    document.body.appendChild(o); var ta = $('.ref-t', o), m = $('.ref-m', o);
    /* 2026-11-01 : ce que le micro entend s'écrit en direct sous les barres — on voit tout de suite s'il écoute */
    function live(st, t) { VL = VL || $('.vlive', o); if (!VL) return; VL.className = 'vlive ' + st; VL.innerHTML = st === 'on' ? (t ? '<b>' + esc(t) + '</b><i>▍</i>' : '<span>🎙️ J\'écoute… parlez maintenant</span>') : st === 'ok' ? '✔ ' + esc(t) : st === 'err' ? esc(t) : ''; }
    /* iPhone : l'écoute s'arrête toute seule après 1,5 s de silence (12 s au plus) et la recherche part aussitôt ; fermer la fenêtre coupe le micro (2026-10-31) */
    var VL = null, IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), REC = null, said = '', ALT = [], sil = null, cap = null, done = false, MS = null, AC = null, RAF = 0, vm = $('.vmtr', o);
    /* niveau sonore pendant l'écoute : le micro répond, on voit les barres bouger (PC) ; iPhone : barres animées (2026-11-01) */
    function meterOn() { if (!vm) return; vm.hidden = false; var bars = [].slice.call(vm.children), ios = /iP(hone|ad|od)/.test(navigator.userAgent);
      if (ios || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !(window.AudioContext || window.webkitAudioContext)) { vm.classList.add('fake'); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) { if (!REC) { st.getTracks().forEach(function (t) { t.stop(); }); return; } MS = st; AC = new (window.AudioContext || window.webkitAudioContext)(); var an = AC.createAnalyser(); an.fftSize = 64; AC.createMediaStreamSource(st).connect(an); var buf = new Uint8Array(an.frequencyBinCount);
        (function loop() { an.getByteFrequencyData(buf); bars.forEach(function (b, i) { var v = buf[(i + 1) % buf.length] / 255; b.style.transform = 'scaleY(' + Math.max(.08, Math.min(1, v * 1.4)).toFixed(2) + ')'; }); RAF = requestAnimationFrame(loop); })(); })
        .catch(function () { vm.classList.add('fake'); }); }
    function meterOff() { cancelAnimationFrame(RAF); if (MS) MS.getTracks().forEach(function (t) { t.stop(); }); MS = null; if (AC) try { AC.close(); } catch (e) {} AC = null; if (vm) { vm.hidden = true; vm.classList.remove('fake'); } }
    function stopRec(abort) { clearTimeout(sil); clearTimeout(cap); meterOff(); if (REC) { try { abort ? REC.abort() : REC.stop(); } catch (e) {} } }
    function close() { done = true; stopRec(true); o.remove(); }
    function finish() { if (done) return; var v = (said || ta.value).trim(); if (!v) return; done = true; stopRec(true); o.remove(); voiceAsk(v, ta.value.trim() === v ? ALT : []); }
    function listen() { if (REC) { stopRec(false); return; } var rec = new SR(), mb = $('.ref-mic', o); REC = rec; said = ''; ALT = []; rec.lang = ({ ar: 'ar-MA', it: 'it-IT', en: 'en-US', es: 'es-ES' })[(document.documentElement.lang || 'fr').slice(0, 2)] || 'fr-FR'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 5; mb.classList.add('on'); mb.textContent = '⏹ J\'écoute… parlez maintenant'; meterOn(); live('on', '');
      cap = setTimeout(function () { stopRec(false); }, 12000); var nores = setTimeout(function () { if (said || done) return; stopRec(true); live('err', '🔇 Le micro direct ne répond pas : touchez la case ci-dessous puis le 🎙️ du clavier'); try { ta.focus(); } catch (e) {} }, 6000);
      rec.onresult = function (ev) { clearTimeout(nores); var t = ''; if (IOS) { for (var i = 0; i < ev.results.length; i++) { var c = ev.results[i][0].transcript; if (c.length >= t.length) t = c; } } else for (var i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript; t = t.split(/\s+/).filter(function (w, i, A) { return !i || w.toLowerCase() !== A[i - 1].toLowerCase(); }).join(' '); said = t; ta.value = t; live('on', t); clearTimeout(sil); var lr = ev.results[ev.results.length - 1], pre = t.slice(0, t.length - lr[0].transcript.length); ALT = []; for (var a2 = 1; a2 < lr.length; a2++) ALT.push((pre + lr[a2].transcript).trim());
        if (ev.results[ev.results.length - 1].isFinal) finish(); else sil = setTimeout(function () { stopRec(false); finish(); }, IOS ? 2200 : 1100); };
      rec.onerror = function (ev) { if (ev.error === 'aborted') return; meterOff(); live('err', ev.error === 'no-speech' ? '🔇 Aucun son entendu' : '⚠️ Micro indisponible'); msg(m, ev.error === 'not-allowed' || ev.error === 'service-not-allowed' ? (IOS ? 'Micro bloqué : touchez « 🎤 Parler ». Si rien ne se passe : Réglages de l\'iPhone → Chrome (ou Safari) → Micro et Reconnaissance vocale : activés ; et Réglages → Général → Clavier → Dictée : activée.' : 'Micro bloqué : cliquez sur le cadenas à gauche de l\'adresse du site, mettez « Micro » sur « Autoriser », puis touchez « Parler ».') : ev.error === 'no-speech' ? 'Je n\'ai rien entendu, touchez « Parler » et réessayez.' : 'Je n\'ai pas compris, réessayez.'); };
      rec.onend = function () { REC = null; meterOff(); if (said) live('ok', said); else if (VL && /on/.test(VL.className)) live('err', '🔇 Aucun son entendu — touchez « 🎤 Parler »'); clearTimeout(sil); clearTimeout(cap); mb.classList.remove('on'); mb.textContent = '🎤 Parler'; finish(); }; try { rec.start(); } catch (e) { REC = null; } }
    o.addEventListener('click', function (e) { var t = e.target; if (t === o || t.closest('.cty-x') || t.closest('.cty-x2')) { close(); return; }
      if (t.closest('.ref-mic')) { listen(); return; } if (t.closest('.ref-go')) { var v = ta.value.trim(); if (!v) { msg(m, 'Dites ou tapez votre demande.'); return; } said = v; finish(); } });
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); var v = ta.value.trim(); if (v) { said = v; finish(); } } });
    if (SR) { if (IOS) listen(); else setTimeout(listen, 250); } else { try { ta.focus(); } catch (e) {} live('on', '');
      var dt = null; ta.addEventListener('input', function () { var v = ta.value.trim(); live('on', v); clearTimeout(dt); if (v.split(/\s+/).length >= 2) dt = setTimeout(function () { if (done || ta.value.trim() !== v) return; live('ok', v); said = v; finish(); }, 2500); }); } }
  function refDlg(pre) { var last = pre || ''; if (!last) try { last = localStorage.getItem('ao_refs') || ''; } catch (e) {}
    var o = document.createElement('div'); o.className = 'cty-ov ds-ref';
    o.innerHTML = '<div class="cty-bx" role="dialog" aria-modal="true" aria-label="Recherche par référence"><div class="cty-hd"><b>📑 Recherche par référence</b><button type="button" class="cty-x" aria-label="Fermer">✕</button></div>'
      + '<p class="ref-h">Collez une ou plusieurs références (une par ligne), prenez une photo, ou importez des fichiers : PDF (même scanné), photos, Excel, Word, CSV ou ZIP. La recherche porte sur tous les marchés, ouverts et clôturés.</p>'
      + '<textarea class="cty-q ref-t" rows="5" placeholder="AOO 56/2026&#10;CTA/AOO/03/2026&#10;06/BC/2026">' + esc(last) + '</textarea>'
      + ((window.SpeechRecognition || window.webkitSpeechRecognition) ? '<button type="button" class="ref-mic" aria-label="Dicter la référence">🎤 Dicter</button>' : '')
      + '<div class="ao-msg ref-m"></div><input type="file" class="ref-f" hidden multiple accept=".xlsx,.xlsm,.docx,.pdf,.csv,.txt,.ods,.odt,.pptx,.zip,image/*"><input type="file" class="ref-c" hidden accept="image/*" capture="environment">'
      + '<div class="cty-ft"><button type="button" class="cty-clr ref-cam">📷 Photo</button><button type="button" class="cty-clr ref-imp">📂 Fichiers</button><button type="button" class="cty-ok ref-go">🔎 Chercher</button></div></div>';
    document.body.appendChild(o); var ta = $('.ref-t', o), m = $('.ref-m', o), busy = false;
    setTimeout(function () { if (window.innerWidth > 760) ta.focus(); }, 50);
    function lock(on) { $$('.cty-ft button', o).forEach(function (b) { b.disabled = on; }); }
    function run(p) { if (busy) return; busy = true; lock(true); msg(m, 'Recherche en cours…', true);
      p.then(function (j) { busy = false; lock(false); if (!j || !j.ok) { msg(m, (j && j.err) || 'Erreur.'); return; } if (j.found && j.found.length) { try { localStorage.setItem('ao_refs', j.found.join('\n').replace(/^rc:/gm, '').slice(0, 4000)); } catch (e3) {} } o.remove(); refShow(j); }); }
    o.addEventListener('click', function (e) { var t = e.target;
      if (t === o || t.closest('.cty-x')) { o.remove(); return; }
      if (t.closest('.ref-imp')) { $('.ref-f', o).click(); return; } if (t.closest('.ref-mic')) { var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = new SR(), mb = t.closest('.ref-mic'); rec.lang = 'fr-FR'; rec.interimResults = false; rec.maxAlternatives = 1;
        mb.classList.add('on'); mb.textContent = '🎤 Je vous écoute…'; rec.onresult = function (ev) { var v = spoken(ev.results[0][0].transcript); ta.value = (ta.value.trim() ? ta.value.trim() + '\n' : '') + v; msg(m, 'Entendu : ' + v.replace(/\n/g, ' · '), true); };
        rec.onerror = function (ev) { msg(m, ev.error === 'not-allowed' ? 'Micro refusé : autorisez le micro pour ce site, ou utilisez la dictée du clavier.' : 'Je n\'ai pas compris, réessayez.'); };
        rec.onend = function () { mb.classList.remove('on'); mb.textContent = '🎤 Dicter'; }; try { rec.start(); } catch (e4) {} return; } if (t.closest('.ref-cam')) { $('.ref-c', o).click(); return; }
      if (t.closest('.ref-go')) { var v = ta.value.trim(); if (!v) { msg(m, 'Saisissez au moins une référence.'); ta.focus(); return; }
        try { localStorage.setItem('ao_refs', v.slice(0, 4000)); } catch (e2) {} run(api('refs', null, { q: v + '\n' + spoken(v) })); } });
    /* photos réduites dans le téléphone avant l'envoi (plus rapide, même lisibilité) */
    function shrink(f) { return new Promise(function (ok) { if (!/^image\/(jpeg|png|webp|heic|heif)$/i.test(f.type) || f.size < 900000) return ok(f); var u = URL.createObjectURL(f), im = new Image();
      im.onload = function () { try { var k = Math.min(1, 2200 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(function (b) { ok(b && b.size < f.size ? new File([b], (f.name || 'photo').replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }) : f); }, 'image/jpeg', 0.85); } catch (e) { ok(f); } };
      im.onerror = function () { URL.revokeObjectURL(u); ok(f); }; im.src = u; }); }
    function send(list) { list = [].slice.call(list || []).slice(0, 20); if (!list.length) return; var tot = 0; list.forEach(function (f) { tot += f.size; });
      if (tot > 60 * 1048576) { msg(m, 'Fichiers trop lourds (60 Mo maximum en tout).'); return; }
      var img = list.some(function (f) { return /^image\/|pdf$/i.test(f.type) || /\.(zip|pdf)$/i.test(f.name); });
      msg(m, (list.length > 1 ? list.length + ' fichiers' : '« ' + list[0].name + ' »') + ' : lecture en cours…' + (img ? ' (photos et scans : quelques secondes)' : ''), true);
      run(Promise.all(list.map(shrink)).then(function (fs) { var fd = new FormData(); fs.forEach(function (f) { fd.append('f[]', f, f.name || 'photo.jpg'); });
        return fetch(API + '?a=refs', { method: 'POST', body: fd, credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.json().catch(function () { return { ok: false, err: r.status === 413 ? 'Fichiers trop lourds pour l\'envoi.' : 'Lecture impossible, réessayez.' }; }); }); })
        .catch(function () { return { ok: false, err: 'Envoi impossible. Vérifiez votre réseau.' }; })); }
    $('.ref-f', o).onchange = function () { var l = [].slice.call(this.files || []); this.value = ''; send(l); };
    $('.ref-c', o).onchange = function () { var l = [].slice.call(this.files || []); this.value = ''; send(l); }; }
  (function () { if (document.getElementById('refCss')) return; var st = document.createElement('style'), A = 'html body ', D = 'html[data-theme="day"] body ', N = 'html:not([data-theme="day"]) body '; st.id = 'refCss';
    st.textContent = A + '.d-qb .dRef{flex:none;margin-left:auto;min-width:40px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;gap:6px;font:800 13px/1 system-ui,-apple-system,sans-serif;padding:0 10px;cursor:pointer;color:inherit;white-space:nowrap}' + A + '.d-qb .dRef{font-size:13px}' + '@media(max-width:760px){' + A + '.d-qb .dRef span{display:none}' + A + '.d-qb .dRef{padding:0;width:40px;font-size:17px}}'
      + A + '.d-qb .dRef:active{transform:translateY(2px)}' + A + '.d-qb .dMic{flex:none;margin-left:auto;width:40px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:17px;padding:0;cursor:pointer}' + A + '.d-qb .dMic:active{transform:translateY(2px)}' + A + '.d-qb input.dPlace{flex:1 1 auto;min-width:0}' + D + '.d-qb .dMic{background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF}' + N + '.d-qb .dMic{background:linear-gradient(180deg,#4A525C,#353B43);border:1px solid #262B31;box-shadow:0 3px 0 #1B1F24}' + A + '.ds-voice .ref-t{min-height:70px!important;font:600 16px/1.4 system-ui,-apple-system,sans-serif!important}' + A + '.d-qb input.dQ{flex:1 1 auto;min-width:0}'
      + D + '.d-qb .dRef{background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF}' + N + '.d-qb .dRef{background:linear-gradient(180deg,#4A525C,#353B43);border:1px solid #262B31;box-shadow:0 3px 0 #1B1F24}'
      + A + '.ds-ref .cty-bx{height:auto!important;max-height:calc(100vh - 40px)!important}' + A + '.ds-ref .ref-h{margin:0 14px 10px;font-size:13.5px;line-height:1.4;opacity:.85}'
      + A + '.ds-ref .ref-t{resize:vertical;min-height:130px;font:600 15px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace!important}' + A + '.ds-ref .ref-m{margin:0 14px 8px}' + A + '.ds-ref .ref-m:empty{display:none}'
      + A + '.ds-ref .cty-ft{grid-template-columns:1fr 1fr 1.3fr!important}' + A + '.ds-ref .ref-mic{display:block;margin:0 14px 10px;width:calc(100% - 28px);height:42px;border-radius:12px;font:800 14px/1 system-ui,-apple-system,sans-serif;cursor:pointer}' + D + '.ds-ref .ref-mic{background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF;color:#1E252C}' + N + '.ds-ref .ref-mic{background:linear-gradient(180deg,#4A525C,#353B43);border:1px solid #262B31;box-shadow:0 3px 0 #1B1F24;color:#fff}' + A + '.vch{font:700 13px/1.2 system-ui,sans-serif;margin:3px 4px;padding:7px 11px;border-radius:10px;cursor:pointer;background:linear-gradient(180deg,#FFA23A,#F68A00);border:1px solid #C46A00;box-shadow:0 3px 0 #C46A00;color:#111}.vch small{font-weight:600;opacity:.75}.vch:active{transform:translateY(2px)}'
      + '.ds-voice .vdict{margin:0 14px 10px;padding:10px 12px;border-radius:12px;background:rgba(246,138,0,.12);border:1px solid #F68A00;font:600 15px/1.35 system-ui,-apple-system,sans-serif;text-align:center}'
      + '.ds-voice .vlive{min-height:46px;margin:0 14px 10px;padding:10px 12px;border-radius:12px;border:1px dashed rgba(128,128,128,.45);font:600 16px/1.35 system-ui,-apple-system,sans-serif;text-align:center;display:flex;align-items:center;justify-content:center;gap:2px;flex-wrap:wrap}.ds-voice .vlive:empty{display:none}.ds-voice .vlive.on{border-color:#F68A00;background:rgba(246,138,0,.08)}.ds-voice .vlive.on span{opacity:.75}.ds-voice .vlive.on i{font-style:normal;color:#F68A00;animation:vlb 1s steps(2) infinite}@keyframes vlb{50%{opacity:0}}.ds-voice .vlive.ok{border-style:solid;border-color:#2FA45C;color:#2FA45C}.ds-voice .vlive.err{border-color:#E8890A;color:#E8890A}'
      + '.ds-ref .ref-mic.on{background:#F68A00!important;border-color:#C46A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important}.ds-ref .ref-mic.on{animation:vpulse 1.2s ease-in-out infinite}@keyframes vpulse{0%,100%{box-shadow:0 3px 0 #C46A00,0 0 0 0 rgba(246,138,0,.55)}50%{box-shadow:0 3px 0 #C46A00,0 0 0 9px rgba(246,138,0,0)}}.ds-voice .vmtr{display:flex;align-items:center;justify-content:center;gap:4px;height:38px;margin:-2px 14px 10px}.ds-voice .vmtr[hidden]{display:none}.ds-voice .vmtr i{display:block;width:6px;height:34px;border-radius:3px;background:linear-gradient(180deg,#F68A00,#1E9E5A);transform:scaleY(.08);transform-origin:center;transition:transform .08s}.ds-voice .vmtr.fake i{animation:vbar .9s ease-in-out infinite}.ds-voice .vmtr.fake i:nth-child(3n){animation-delay:-.3s}.ds-voice .vmtr.fake i:nth-child(3n+1){animation-delay:-.6s}.ds-voice .vmtr.fake i:nth-child(4n){animation-duration:.7s}@keyframes vbar{0%,100%{transform:scaleY(.15)}50%{transform:scaleY(.9)}}' + A + '.ao-refmiss{font-size:12.5px;opacity:.85}' + A + '#refBack{margin-left:6px;padding:4px 10px;font-size:12.5px}' + A + '.ao-acts .ao-btn{max-width:100%!important;box-sizing:border-box!important;white-space:normal!important;text-align:center!important;overflow-wrap:anywhere}' + A + '.ao-acts .ao-etu{flex:1 1 100%!important;justify-content:center}';
    document.head.appendChild(st); })();
  function bindDash(el) {
    selIcons(el);
    $('.dCont', el).onchange = function () { G.ccs = []; G.regs = []; G.provs = []; G.coms = []; G.cont = this.value; G.cc = ''; G.xreg = G.xprov = G.xcity = ''; if (G.cont === 'afr') G.cc = 'MA'; G.reg = -1; G.prov = -1; G.com = ''; go(); };
    var cb = $('.dCtyBtn', el); if (cb) cb.onclick = ctyPick;
    if ($('.dCty', el)) $('.dCty', el).onchange = function () { G.cc = this.value; if (G.cc) G.cont = CONT[G.cc]; G.reg = -1; G.prov = -1; G.com = ''; G.xreg = G.xprov = G.xcity = ''; go(); };
    if ($('.dXReg', el)) $('.dXReg', el).onchange = function () { G.xreg = this.value; G.xprov = ''; G.xcity = ''; go(); };
    if ($('.dXProv', el)) $('.dXProv', el).onchange = function () { G.xprov = this.value; G.xcity = ''; go(); };
    if ($('.dXCity', el)) $('.dXCity', el).onchange = function () { G.xcity = this.value; go(); };
    if ($('.dReg', el)) $('.dReg', el).onchange = function () { G.regs = []; G.provs = []; G.coms = []; G.reg = +this.value; G.prov = -1; G.com = ''; go(); };
    if ($('.dProv', el)) $('.dProv', el).onchange = function () { G.provs = []; G.coms = []; G.prov = +this.value; G.com = ''; if (G.prov >= 0) G.reg = GEO.prov[G.prov][1]; go(); };
    if ($('.dCom', el)) $('.dCom', el).onchange = function () { G.coms = []; G.com = this.value; go(); };
    if ($('.dNat', el)) $('.dNat', el).onchange = function () { G.nat = this.checked; go(); };
    $$('[data-rg]', el).forEach(function (b) { b.onclick = function () { var i = +b.dataset.rg; G.reg = G.reg === i ? -1 : i; G.prov = -1; G.com = ''; go(); }; });
    $$('[data-pv]', el).forEach(function (b) { b.onclick = function () { var i = +b.dataset.pv; G.prov = (i < 0 || G.prov === i) ? -1 : i; G.com = ''; go(); }; });
    $$('#aoMk [data-mk], #aoDash [data-mk]').forEach(function (b) { b.onclick = function () { var k = b.dataset.mk, i = G.mk.indexOf(k); if (i >= 0) G.mk.splice(i, 1); else G.mk.push(k); if (!G.mk.length) G.mk = [k]; go(); }; });
    var rd = function () { var t = $('.dQ', el).value.trim(); if ($('.dMin', el)) G.emin = $('.dMin', el).value; if ($('.dMax', el)) G.emax = $('.dMax', el).value;
      if (isAr(t)) { arTyped(t, function (x, rest) { G.q = rest; var qi = $('.dQ'); if (qi && x) qi.value = rest; if (x) { var pi = $('.dPlace'); if (pi) pi.value = plLabel(x); plPick(x); } else go(); }); return; }
      G.q = t; go(); };
    $('#dGo', el).onclick = rd; var mic = $('.dMic', el); if (mic) mic.onclick = function (e) { e.preventDefault(); e.stopPropagation(); voiceDlg(); }; var rfb = $('.dRef', el); if (rfb) rfb.onclick = function (e) { e.preventDefault(); e.stopPropagation(); refDlg(); }; $$('.dQ,.dMin,.dMax', el).forEach(function (x) { x.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); rd(); } }; }); $$('.dMin,.dMax', el).forEach(function (x) { x.onchange = rd; });
    if ($('.dD1', el)) $('.dD1', el).onchange = function () { G.d1 = this.value; G.days = 0; go(); }; if ($('.dD2', el)) $('.dD2', el).onchange = function () { G.d2 = this.value; G.days = 0; go(); };
    $$('[data-dy]', el).forEach(function (b) { b.onclick = function () { var v = b.dataset.dy; if (v === 'x') { DSHOW = !(DSHOW || G.d1 || G.d2); if (!DSHOW) { G.d1 = ''; G.d2 = ''; } G.days = 0; go(); return; } v = +v; G.days = G.days === v ? 0 : v; G.d1 = ''; G.d2 = ''; DSHOW = false; go(); }; });
    $$('[data-mn]', el).forEach(function (b) { b.onclick = function () { var v = b.dataset.mn; if (v === 'x') { MSHOW = !(MSHOW || mntCustom()); if (!MSHOW) { G.emin = ''; G.emax = ''; } renderDash(); if (MSHOW && $('.dMin', el)) $('.dMin', el).focus(); if (!MSHOW) go(); return; } var m = MNT[+v]; if (mntOn(m)) { G.emin = ''; G.emax = ''; } else { G.emin = m[0]; G.emax = m[1]; } MSHOW = false; go(); }; });
    $$('[data-rm]', el).forEach(function (b) { b.onclick = function () { rmF(b.dataset.rm); }; });
    $('.dAnn', el).onchange = function () { G.ann = this.value; go(); }; $('.dProc', el).onchange = function () { G.proc = this.value; go(); }; $('.dSort', el).onchange = function () { G.sort = this.value; PAGE = 1; search(); };
    $$('#segSt button', el).forEach(function (b) { b.onclick = function () { ST = b.dataset.v; go(); }; });
    if ($('#dClr', el)) $('#dClr', el).onclick = function () { MSHOW = false; DSHOW = false; G = newG(); SEC = []; PUB = ''; ST = 'open'; renderDays(); go(); }; }
  function allK() { return FAM.reduce(function (a, f) { return a.concat(f[1]); }, []); }
  function inSec(k) { return !SEC.length || SEC.indexOf(k) >= 0; }
  function setSec(cur) { SEC = (!cur.length || cur.length >= allK().length) ? [] : cur; }
  function scChip(k) { var n = cnt('tag', k), on = inSec(k); return '<button type="button" class="ao-sc' + (on ? ' on' : '') + '" data-k="' + esc(k) + '" aria-pressed="' + on + '"><i>' + (ICO[k] || '•') + '</i><span>' + esc(k) + '</span><em>' + n + '</em></button>'; }
  function loadSec(q) { return api('sectors', q || null).then(function (j) { if (!j.ok) return j; if (!q || q.save !== undefined) SEC = j.mine || []; SECOPEN = !SEC.length && innerWidth > 700; renderSec(); return j; }); }
  /* Secteurs en grille d'icônes + cadre Alertes (version n° 4 choisie le 2026-11-02) */
  var SGCAP = '', SGT = 0, SGPICK = false;
  function renderSec() { var el = $('#aoSec'); if (!el) return;
    var K = allK(), sel = SEC.length ? SEC : [];
    var tiles = K.map(function (k) { var on = SEC.length ? SEC.indexOf(k) >= 0 : !SGPICK; return '<button type="button" class="sg-t' + (on ? ' on' : '') + '" data-k="' + esc(k) + '" aria-pressed="' + !!on + '" title="' + esc(k) + '"><i>' + (ICO[k] || '•') + '</i><em>' + cnt('tag', k) + '</em></button>'; }).join('');
    var cap = (SGCAP && Date.now() - SGT < 5000 ? SGCAP : '') || (sel.length ? '<b>' + sel.length + ' choisi' + (sel.length > 1 ? 's' : '') + ' :</b> ' + sel.map(esc).join(', ') : SGPICK ? '<b>Touchez les activités</b> qui vous intéressent.' : '<b>Toutes les activités</b> sont cochées. Touchez une icône pour la retirer.');
    var BELL = '<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>', GEAR = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v2.6M12 18.9v2.6M4.6 4.6l1.9 1.9M17.5 17.5l1.9 1.9M2.5 12h2.6M18.9 12h2.6M4.6 19.4l1.9-1.9M17.5 6.5l1.9-1.9"/></svg>';
    var h = '<div class="sg-h"><b>🏷 Secteurs</b><span class="sg-n">' + (sel.length ? sel.length + ' / ' + K.length : SGPICK ? '0 / ' + K.length : K.length + ' / ' + K.length) + '</span><button type="button" class="sg-all" id="sgAll">' + (sel.length || SGPICK ? '✓ Tout cocher' : '✕ Tout décocher') + '</button></div>'
      + '<div class="sg-g">' + tiles + '</div><div class="sg-cap" id="sgCap">' + cap + '</div>'
      + '<div class="sg-al"><button type="button" class="sg-nt" id="secNt" role="switch" title="Activer ou suspendre l\'envoi des nouveaux marchés de vos secteurs"><span class="al-k sg-k" aria-hidden="true">' + BELL + '</span><span class="sg-tx"><b>Alertes</b><small><span id="secNtS">…</span> · nouveaux marchés de vos secteurs</small></span><u class="sg-sw" aria-hidden="true"></u></button>'
      + '<button type="button" class="sg-cfg" id="sgCfg" title="Choisir quoi recevoir, par e-mail ou WhatsApp, et à quelle heure">' + GEAR + '<span><b>Régler mes alertes</b><small>e-mail · WhatsApp · heure</small></span></button></div>'
      + '<span hidden><button type="button" id="secSave"></button><a id="secWa" href="https://wa.me/393337650586" target="_blank" rel="noopener"></a></span>';
    morph(el, h);
    var wa = $('#secWa'); if (wa) wa.onclick = function () { wa.href = waFollow(); }; var sa = $('#sgCfg'); if (sa) sa.onclick = alertsPanel; ntBind();
    $('#sgAll').onclick = function () { if (!SEC.length && !SGPICK) { SGPICK = true; SGCAP = ''; renderSec(); return; } SGPICK = false; SEC = []; SGCAP = '<b>Toutes les activités</b> sont cochées.'; SGT = Date.now(); go(); };
    $$('#aoSec .sg-t').forEach(function (b) { b.onclick = function () { var k = b.dataset.k, cur = SEC.length ? SEC.slice() : (SGPICK ? [] : allK().slice()), i = cur.indexOf(k); if (i >= 0) cur.splice(i, 1); else cur.push(k); SGPICK = false; if (!cur.length) { SGPICK = true; SEC = []; } else setSec(cur);
      var TT = function (x) { try { return window.DSLS_I18N ? DSLS_I18N.t(x) : x; } catch (z) { return x; } }; SGCAP = (ICO[k] || '') + ' <b>' + esc(TT(k)) + '</b> — ' + TT(i >= 0 ? 'retiré' : 'ajouté') + ' · ' + (SEC.length ? SEC.length + ' ' + TT(SEC.length > 1 ? 'choisis' : 'choisi') : TT(SGPICK ? 'aucune activité' : 'toutes les activités')); SGT = Date.now(); go(); }; }); }
  (function () { try { var A = 'html:not(#z1):not(#z2):not(#z3) body #aoSec ', D = 'html[data-theme="day"]:not(#z1):not(#z2):not(#z3) body #aoSec ', N = 'html:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body #aoSec ', st = document.createElement('style');
    st.textContent = A + '.sg-h{display:flex;align-items:center;gap:10px;margin:2px 0 10px}' + A + '.sg-h b{font-size:16px}' + A + '.sg-n{flex:1;font:600 13px system-ui,sans-serif;opacity:.65}'
      + A + '.sg-all{font:700 13.5px \'Space Grotesk\',system-ui,sans-serif;padding:7px 13px;border-radius:12px;cursor:pointer;white-space:nowrap}'
      + A + '.sg-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(60px,1fr));gap:8px}' + '@media(min-width:1100px){' + A + '.sg-g{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px}}'
      + A + '.sg-t{position:relative;aspect-ratio:1;max-width:100%;border-radius:14px;display:grid;place-items:start center;cursor:pointer;padding:0;font:inherit;touch-action:manipulation}'
      + A + '.sg-t i{font-style:normal;font-size:18px;line-height:1;margin-top:20px}' + A + '.sg-t em{position:absolute;left:0;right:0;bottom:3px;text-align:center;font:800 10.5px system-ui,sans-serif;font-style:normal;opacity:.9}'
      + A + '.sg-t:not(.on)::before{content:"";position:absolute;top:4px;inset-inline-start:4px;inset-inline-end:auto;width:22px;height:13px;border-radius:7px;background:linear-gradient(180deg,#F04438,#C4271C);box-shadow:inset 0 1px 2px rgba(0,0,0,.25),0 2px 0 #7A140E}'
      + A + '.sg-t:not(.on)::after{content:"";position:absolute;top:6px;inset-inline-start:6px;inset-inline-end:auto;width:9px;height:9px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.35)}'
      + A + '.sg-t.on::before{content:"✓";position:absolute;inset-inline-start:7px;top:4px;font:900 12px system-ui,sans-serif;color:#fff}' + A + '.sg-t:active,' + A + '.sg-all:active,' + A + '.sg-cfg:active{transform:translateY(3px);box-shadow:none!important}'
      + A + '.sg-cap{font-size:13px;line-height:1.4;margin:9px 2px 12px;opacity:.85;min-height:18px}'
      + A + '.sg-al{display:flex;flex-direction:column;gap:9px;padding:11px 12px;border-radius:16px}'
      + A + '.sg-nt{display:flex;align-items:center;gap:12px;background:none!important;border:0!important;box-shadow:none!important;padding:2px 0;cursor:pointer;text-align:left;font:inherit;width:100%}'
      + A + '.sg-nt .sg-k{position:relative;display:grid!important;place-items:center;width:28px!important;height:28px!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;color:inherit!important}' + A + '.sg-nt .sg-k svg{stroke:currentColor!important}' + A + '.sg-nt svg,' + A + '.sg-cfg svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}'
      + A + '.sg-tx{flex:1;min-width:0}' + A + '.sg-tx b,' + A + '.sg-cfg b{display:block;font:700 16px \'Space Grotesk\',system-ui,sans-serif}' + A + '.sg-tx small,' + A + '.sg-cfg small{display:block;font:500 12px system-ui,sans-serif;opacity:.7}'
      + A + '#secNt.on #secNtS{color:#1C9460;font-weight:700}' + A + '.sg-sw{flex:none;width:46px;height:26px;border-radius:13px;background:#AEB5BF;position:relative;transition:background .2s}' + A + '.sg-sw::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:left .2s}'
      + A + '#secNt.on .sg-sw{background:#25B572}' + A + '#secNt.on .sg-sw::after{left:23px}'
      + A + '.sg-cfg{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:48px;padding:6px 12px;border-radius:13px;cursor:pointer;text-align:left;font:inherit}'
      + D + '.sg-t,' + D + '.sg-all:not(.on),' + D + '.sg-cfg{background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF;color:#1E252C}'
      + N + '.sg-cfg *{color:#fff!important;-webkit-text-fill-color:#fff!important;background:none!important}' + N + '.sg-t,' + N + '.sg-all:not(.on),' + N + '.sg-cfg{background:linear-gradient(180deg,#4A525C,#353B43);border:1px solid #262B31;box-shadow:0 3px 0 #1B1F24;color:#fff}'
      + A + '.sg-t.on,' + A + '.sg-all.on{background:linear-gradient(180deg,#25B572,#1C9460);border:1px solid #167A4E;box-shadow:0 3px 0 #0F5C3A;color:#fff}'
      + D + '.sg-al{background:linear-gradient(180deg,#F7F8FA,#ECEFF2);border:1px solid #D5DAE0;box-shadow:0 3px 0 #C9CED6;color:#1E252C}' + D + '.sg-nt{color:#1E252C}'
      + N + '.sg-al{background:rgba(255,255,255,.05);border:1px solid #262B31;box-shadow:0 3px 0 #1B1F24;color:#fff}' + N + '.sg-nt{color:#fff}' + N + '#secNt.on #secNtS{color:#5EE0A0}';
    (document.head || document.documentElement).appendChild(st); } catch (e) {} })();
  var DAYS = {};
  function loadDays() { api('days', { cc: crit().cc || 'ALL' }).then(function (j) { if (j.ok) { DAYS = j.days || {}; renderDays(); } }); }
  function renderDays() { var h = '<span>Nouveaux publiés :</span>', any = false;
    for (var i = 0; i < 7; i++) { var d = new Date(Date.now() - i * 864e5), k = d.toISOString().slice(0, 10), n = DAYS[k] || 0; if (!n && i > 1) continue; any = true; h += '<button type="button" data-d="' + k + '" class="' + (PUB === k ? 'on' : '') + '">' + (i === 0 ? 'Aujourd\'hui' : i === 1 ? 'Hier' : d.toLocaleDateString('fr-FR', { weekday: 'short', day: '2-digit', month: '2-digit' })) + ' (' + n + ')</button>'; }
    if (PUB) h += '<button type="button" data-d="">✕ Tous</button>';
    $('#aoDays').innerHTML = any ? h : ''; $$('#aoDays button').forEach(function (b) { b.onclick = function () { PUB = b.dataset.d; renderDays(); go(); }; }); }
  var REQ = 0;
  function idle() { var a = document.activeElement; return !document.hidden && PAGE === 1 && G.ann === 'ao' && !(a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.nodeName)) && !document.querySelector('.ao-ov:not(.ao-hide)'); }
  setInterval(function () { if (!U || !LAST || !idle()) return; var my = ++REQ, c = crit(); delete c.p; api('facets', c).then(function (j) { if (my !== REQ || !j.ok || !idle()) return; FC = j.f; renderDash(); renderSec(); }); search(true); }, 300000);
  /* hors Maroc : la ville choisie remplit sa région et sa province, la province remplit sa région (2026-11-28) */
  function xAuto() { var u = FC && FC.xup; if (!u || !G.cc || G.cc === 'MA' || !(G.xcity || G.xprov)) return false; var ch = false;
    if (!G.xreg && u.r && u.r.length) { G.xreg = u.r.join('~'); ch = true; }
    if (G.xcity && !G.xprov && u.p && u.p.length) { G.xprov = u.p.join('~'); ch = true; }
    if (ch) go(); return ch; }
  function refresh() { if (refresh._cc !== (crit().cc || 'ALL')) { refresh._cc = crit().cc || 'ALL'; loadDays(); } var my = ++REQ, c = crit(); delete c.p; /* affichage immédiat du choix ; les compteurs suivent dès la réponse du serveur */ if (GEO && FC) { try { renderDash(); } catch (e) {} } api('facets', c).then(function (j) { if (my !== REQ || !j.ok) return; FC = j.f; if (xAuto()) return; renderDash(); }); search(); }
  function search(quiet) { SELV = false; SELBK = null; var c = crit(); var tw = $('.ao-tw'); if (quiet) tw = null; if (tw) { tw.style.minHeight = tw.offsetHeight + 'px'; tw.classList.add('busy'); } var ap = quiet ? null : $('#aoApp'); if (ap) ap.classList.add('loading');
    if (G.ann !== 'ao') { var a = ANN.filter(function (x) { return x[0] === G.ann; })[0]; $('#aoN').innerHTML = a[1] + ' <b>' + esc(a[2]) + '</b> : rubrique du portail en cours de raccordement.'; $('#aoRows').innerHTML = '<tr><td colspan="5" style="padding:18px;text-align:center;color:var(--muted)">' + a[1] + ' ' + esc(a[2]) + ' : cette rubrique du portail sera bientôt disponible ici, avec les mêmes filtres (pays, zone, secteurs, dates).</td></tr>'; $('#aoPg').innerHTML = ''; return; }
    var an0 = $('#aoN'); if (an0 && an0.classList.contains('ao-refn')) an0.classList.remove('show', 'ao-refn'); api('search', c).then(function (j) { if (!j.ok) { $('#aoN').textContent = j.err || 'Erreur'; return; } LAST = j; rows(j); }); }
  function initDash() { return api('geo').then(function (j) { if (j.ok) GEO = j; renderDash(); }); }
  /* ── Ma sélection : cocher des marchés sans les ouvrir, puis « Préparer le dépôt » ou « Mettre en attente » ── */
  /* téléchargement sans quitter la plateforme (iPhone : pas de page « fichier » qui bloque le retour) (2026-10-31) */
  function dlz0(rc) { var a = document.createElement('a'); a.href = API + '?a=dcefile&rc=' + rc; a.setAttribute('download', ''); a.rel = 'noopener'; a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 1000); }
  /* iPhone / iPad : le dossier est téléchargé en restant sur la page, puis « Enregistrer » ouvre le panneau de partage d'iOS (Fichiers, iZip…) en bas de l'écran,
     au lieu de la page grise plein écran du navigateur (2026-10-31) */
  var IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), DLF = {};
  function canFiles() { try { return !!(navigator.canShare && navigator.canShare({ files: [new File(['x'], 'a.zip', { type: 'application/zip' })] })); } catch (e) { return false; } }
  function dlBar(html, btn) { var b = $('#dsDlBar'); if (!b) { b = document.createElement('div'); b.id = 'dsDlBar'; document.body.appendChild(b);
      var st = document.createElement('style'); st.textContent = '#dsDlBar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483000;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;font:700 14px/1.3 system-ui,-apple-system,sans-serif;max-width:520px;margin:0 auto}'
        + 'html[data-theme="day"] #dsDlBar{background:linear-gradient(180deg,#fff,#E9ECEF);border:2px solid #F68A00;box-shadow:0 4px 0 #C46A00,0 12px 30px rgba(30,37,44,.25);color:#1E252C}'
        + 'html:not([data-theme="day"]) #dsDlBar{background:linear-gradient(180deg,#4A525C,#353B43);border:2px solid #F68A00;box-shadow:0 4px 0 #C46A00,0 12px 30px rgba(0,0,0,.5);color:#fff}'
        + '#dsDlBar .t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}#dsDlBar button{flex:none;border-radius:11px;font:800 14px/1 system-ui,-apple-system,sans-serif;cursor:pointer;height:40px;padding:0 14px}'
        + '#dsDlBar .ok{background:#F68A00;border:1px solid #F68A00;box-shadow:0 3px 0 #C46A00;color:#111}#dsDlBar .x{width:40px;padding:0;background:transparent;border:1px solid rgba(127,127,127,.45);color:inherit}';
      document.head.appendChild(st); }
    b.innerHTML = '<span class="t">' + html + '</span>' + (btn ? '<button type="button" class="ok">' + btn + '</button>' : '') + '<button type="button" class="x" aria-label="Fermer">✕</button>';
    b.querySelector('.x').onclick = function () { b.remove(); }; return b; }
  function shareZip(rc) { var f = DLF[rc]; if (!f) return; navigator.share({ files: [f], title: f.name }).then(function () { var b = $('#dsDlBar'); if (b) b.remove(); }, function (e) {
      if (e && e.name === 'AbortError') return; var b = dlBar('📦 ' + dlt('ready') + ' : ' + esc(f.name), '💾 ' + dlt('save')); b.querySelector('.ok').onclick = function () { shareZip(rc); }; }); }
  var DLX = { load: ['Téléchargement du dossier…', 'جارٍ تحميل الملف…', 'Downloading the file…', 'Download del fascicolo…', 'Descargando el expediente…'],
    ready: ['Dossier prêt', 'الملف جاهز', 'File ready', 'Fascicolo pronto', 'Expediente listo'], save: ['Enregistrer', 'حفظ', 'Save', 'Salva', 'Guardar'],
    saved: ['enregistré dans Téléchargements', 'تم الحفظ في التنزيلات', 'saved to Downloads', 'salvato in Download', 'guardado en Descargas'], again: ['Encore', 'مرة أخرى', 'Again', 'Ancora', 'Otra vez'],
    fail: ['Téléchargement interrompu.', 'انقطع التحميل.', 'Download interrupted.', 'Download interrotto.', 'Descarga interrumpida.'], retry: ['Réessayer', 'أعد المحاولة', 'Retry', 'Riprova', 'Reintentar'] };
  function dlt(k) { var l = (document.documentElement.lang || 'fr').slice(0, 2), i = ['fr', 'ar', 'en', 'it', 'es'].indexOf(l); return DLX[k][i < 0 ? 0 : i]; }
  var MOB = IOS || /Android|Mobile/i.test(navigator.userAgent);
  /* Android / téléphones : le dossier est récupéré avec une barre de progression, puis « Enregistrer » (geste de l'utilisateur) l'enregistre dans Téléchargements (2026-11-08) */
  function saveZip(rc) { var f = DLF[rc]; if (!f) return; if (IOS && canFiles()) { shareZip(rc); return; }
    var u = URL.createObjectURL(f), a = document.createElement('a'); a.href = u; a.download = f.name; a.rel = 'noopener'; a.style.display = 'none'; document.body.appendChild(a); a.click();
    setTimeout(function () { a.remove(); URL.revokeObjectURL(u); }, 60000);
    var b = dlBar('✅ ' + esc(f.name) + ' — ' + dlt('saved'), '💾 ' + dlt('again')); b.querySelector('.ok').onclick = function () { saveZip(rc); }; }
  document.addEventListener('click', function (e) { var a = MOB && e.target.closest && e.target.closest('a[href*="a=dcefile"]'), m = a && /rc=(\d+)/.exec(a.getAttribute('href')); if (!m || (IOS && !canFiles()) || !window.fetch) return; e.preventDefault(); e.stopPropagation(); dlz(+m[1]); }, true);
  function dlz(rc) { if (!MOB || (IOS && !canFiles()) || !window.fetch) { dlz0(rc); return; }
    if (DLF[rc]) { saveZip(rc); return; }
    var bar = dlBar('⏳ ' + dlt('load')), t = bar.querySelector('.t');
    fetch(API + '?a=dcefile&rc=' + rc, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('http');
      var cd = r.headers.get('Content-Disposition') || '', m = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(cd), nm = m ? decodeURIComponent(m[1]) : 'dossier-' + rc + '.zip', nm0 = (function () { try { nm = decodeURIComponent(escape(nm)); } catch (e) {} })(),
        tot = +(r.headers.get('Content-Length') || 0), got = 0, parts = [];
      if (!r.body || !r.body.getReader) return r.blob().then(function (bl) { return [bl, nm]; });
      var rd = r.body.getReader();
      return (function pump() { return rd.read().then(function (x) { if (x.done) return [new Blob(parts), nm]; parts.push(x.value); got += x.value.length;
        t.textContent = '⏳ ' + dlt('load') + ' ' + (tot ? Math.round(got / tot * 100) + ' %' : Math.round(got / 1048576 * 10) / 10 + ' Mo'); return pump(); }); })(); })
      .then(function (z) { DLF[rc] = new File([z[0]], z[1], { type: 'application/zip' });
        var b = dlBar('📦 ' + dlt('ready') + ' : ' + esc(z[1]) + ' (' + (Math.round(z[0].size / 104857.6) / 10) + ' Mo)', '💾 ' + dlt('save')); b.querySelector('.ok').onclick = function () { saveZip(rc); }; })
      .catch(function () { var b = dlBar(dlt('fail'), dlt('retry')); b.querySelector('.ok').onclick = function () { b.remove(); dlz(rc); }; }); }
  /* lien du portail de l'État : directement le formulaire de demande de dossier (2026-10-31) */
  function govDl(u) { u = String(u || ''); var m = /marchespublics\.gov\.ma\/.*refConsultation=(\d+).*orgAcronyme=([a-z0-9]+)/i.exec(u); return m ? 'https://www.marchespublics.gov.ma/index.php?page=entreprise.EntrepriseDemandeTelechargementDce&refConsultation=' + m[1] + '&orgAcronyme=' + m[2] : u; }
  var PRE = {}; function pre(rc) { var r = ROWS[rc] || SEL[rc]; if (!rc || PRE[rc] || (r && (r.ext || r.src))) return; PRE[rc] = 1; api('dce', { rc: rc }); } /* dossier préparé à l'avance dès qu'un marché est choisi (2026-10-31) */
  var SEL = {}, ROWS = {}, SELL = false, SELV = false, SELBK = null, DEP = {}; /* DEP : marchés déjà enregistrés au dépôt (une seule fois) */
  var STL = { sel: ['⭐', 'à traiter'], depot: ['📥', 'dépôt'], pause: ['⏸️', 'en attente'] };
  function pickBtn(rc) { var x = SEL[rc]; return '<button type="button" class="ao-selpk' + (x ? ' on ' + x.st : '') + '" data-pick="' + rc + '" title="' + (x ? 'Retirer de ma sélection' : 'Ajouter à ma sélection') + '" aria-label="Sélectionner ce marché" aria-pressed="' + !!x + '">' + (x ? (x.st === 'sel' ? '✓' : STL[x.st][0]) : '') + '</button>'; }
  function selCss() { if (document.getElementById('aoPickCss')) return; var st = document.createElement('style'); st.id = 'aoPickCss';
    st.textContent = '.ao-selpk{flex:none;width:30px;height:30px;border-radius:50%;border:2px solid #E5484D;background:transparent;color:#fff;font:800 15px/1 system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;margin-inline-end:8px;padding:0;box-shadow:0 2px 0 rgba(0,0,0,.35);transition:transform .1s,background .15s}'
      + '.ao-selpk:active{transform:scale(.9)}.ao-selpk.on{background:linear-gradient(180deg,#FFB24A,#E8890A);border-color:#E8890A}.ao-selpk.on.depot{background:linear-gradient(180deg,#3FBF84,#1F9D63);border-color:#1F9D63;font-size:13px}.ao-selpk.on.pause{background:linear-gradient(180deg,#8A95A3,#5B6573);border-color:#5B6573;font-size:12px}'
      + '@media (max-width:900px){.ao-t tr.r .ao-selpk{position:absolute;top:10px;right:10px;margin:0;width:34px;height:34px;z-index:2}.ao-t tr.r td.lim{padding-right:44px!important}}'
      + '.ao-t tr.r.picked{outline:2px solid rgba(232,137,10,.65);outline-offset:-2px}'
      + '#aoSelBar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 86px);z-index:9000;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;max-width:calc(100vw - 24px);padding:8px 10px;border-radius:16px;background:#20252B;border:1px solid rgba(232,137,10,.6);box-shadow:0 12px 30px rgba(0,0,0,.5);color:#ECE7DC;font:600 13px system-ui,sans-serif}'
      + '#aoSelBar b{color:#F3A33A}#aoSelBar button{border:0;border-radius:11px;padding:8px 11px;font:700 13px system-ui,sans-serif;cursor:pointer;color:#fff;background:linear-gradient(180deg,#3E4757,#262D38);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 3px 0 #10141A}'
      + '#aoSelBar button.dp{background:linear-gradient(180deg,#3FBF84,#1F9D63);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 3px 0 #11603B}#aoSelBar button.pz{background:linear-gradient(180deg,#8A95A3,#5B6573);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 3px 0 #383F49}#aoSelBar button:active{transform:translateY(2px);box-shadow:none}'
      + '.ao-selh{display:inline-flex;align-items:center;gap:6px;margin-inline-start:10px;border:0;border-radius:11px;padding:6px 11px;font:700 13px system-ui,sans-serif;cursor:pointer;color:#1a1200;background:linear-gradient(180deg,#FFB24A,#E8890A);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 3px 0 #9A5206;vertical-align:middle}.ao-selh.v{background:linear-gradient(180deg,#3E4757,#262D38);color:#F3A33A;box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 3px 0 #10141A}'
      + '.ao-stb{display:inline-block;margin-inline-start:6px;border-radius:8px;padding:1px 7px;font:700 11px system-ui,sans-serif;background:rgba(232,137,10,.18);color:#F3A33A}.ao-stb.depot{background:rgba(31,157,99,.2);color:#3FBF84}.ao-stb.pause{background:rgba(127,140,155,.25);color:#B8C2CE}';
    document.head.appendChild(st); }
  function real() { return U && !U.guest; }
  function saveSel() { try { localStorage.setItem('ao_sel', JSON.stringify(SEL)); localStorage.setItem('ao_dep', JSON.stringify(Object.keys(DEP))); } catch (e) {} if (real()) api('selset', null, { sel: SEL, dep: Object.keys(DEP) }); }
  function loadSel() { SELL = true; var l = {}; try { l = JSON.parse(localStorage.getItem('ao_sel') || '{}') || {}; (JSON.parse(localStorage.getItem('ao_dep') || '[]') || []).forEach(function (k) { DEP[k] = 1; }); } catch (e) {} SEL = l; Object.keys(SEL).forEach(function (k) { if (SEL[k].st === 'depot') DEP[k] = 1; });
    if (real()) api('selget').then(function (j) { if (j && j.ok && j.sel) { (j.dep || []).forEach(function (k) { DEP[k] = 1; }); Object.keys(j.sel).forEach(function (k) { SEL[k] = j.sel[k]; if (SEL[k].st === 'depot') DEP[k] = 1; }); if (Object.keys(l).some(function (k) { return !j.sel[k]; })) saveSel(); } refreshPicks(); }); else refreshPicks(); }
  function refreshPicks() { $$('#aoRows tr.r').forEach(function (tr) { var b = tr.querySelector('.ao-selpk'), rc = tr.dataset.rc; if (b) b.outerHTML = pickBtn(rc); tr.classList.toggle('picked', !!SEL[rc]); }); bindPick(); selHead(); selBar(); }
  function bindPick() { selCss(); $$('#aoRows .ao-selpk').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); e.preventDefault(); var rc = b.dataset.pick, r = ROWS[rc] || SEL[rc];
      if (!SELV && (DEP[rc] || HAVE[rc])) { toast('📥 Déjà enregistré au dépôt — pas besoin de le refaire'); if (!SEL[rc] && r) { SEL[rc] = { rc: +rc, lim: r.lim, acheteur: r.acheteur, proc: r.proc, ref: r.ref, objet: r.objet, cat: r.cat, tags: r.tags, lieu: r.lieu, est: r.est, cur: r.cur, st: 'depot' }; saveSel(); refreshPicks(); } return; }
      if (SEL[rc]) delete SEL[rc]; else if (r) SEL[rc] = { rc: +rc, lim: r.lim, acheteur: r.acheteur, proc: r.proc, ref: r.ref, objet: r.objet, cat: r.cat, tags: r.tags, lieu: r.lieu, est: r.est, cur: r.cur, st: 'sel' }; if (SEL[rc]) pre(rc);
      saveSel(); if (SELV) showSel(); else refreshPicks(); }; }); }
  function selCnt() { var c = { all: 0, sel: 0, depot: 0, pause: 0 }; Object.keys(SEL).forEach(function (k) { c.all++; c[SEL[k].st] = (c[SEL[k].st] || 0) + 1; }); return c; }
  /* Ma sélection : à côté de Rechercher (2026-10-30) */
  function selHead() { var n = $('#aoN'), o = n && n.querySelector('.ao-selh'); if (o) o.remove(); if (n) n.classList.toggle('show', !!SELV || n.classList.contains('ao-refn')); var b = $('#dSel'); if (!b) return; var c; try { if (!SELL && typeof loadSel === 'function') loadSel(); c = selCnt(); } catch (e) { c = { all: 0 }; }
    b.textContent = SELV ? '↩ Tous les marchés' : '⭐ Ma sélection (' + c.all + ')'; b.classList.toggle('v', SELV); var dd = $('#dDep'); if (dd) { dd.textContent = '📥 Mon dépôt (' + (c.depot || 0) + ')'; dd.onclick = depView; }
    b.onclick = function () { if (SELV) { SELV = false; if (SELBK) rows(SELBK); SELBK = null; } else { SELBK = LAST; SELV = true; showSel(); } }; }
  function selBar() { var c = selCnt(), b = document.getElementById('aoSelBar'); if (!c.sel) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.id = 'aoSelBar'; document.body.appendChild(b); }
    b.innerHTML = '<span><b>' + c.sel + '</b> sélectionné' + (c.sel > 1 ? 's' : '') + '</span><button type="button" class="dp">📥 Préparer le dépôt</button><button type="button" class="pz">⏸ <span>Plus tard</span></button>' + (SELV ? '' : '<button type="button" class="vw">👁 <span>Ma sélection</span></button>');
    b.querySelector('.dp').onclick = function () { var add = [], dup = 0; Object.keys(SEL).forEach(function (k) { if (SEL[k].st === 'sel') { SEL[k].st = 'depot'; if (DEP[k] || HAVE[k]) dup++; else { add.push(SEL[k]); DEP[k] = 1; } } }); saveSel();
      if (!add.length) { toast(dup > 1 ? 'Ces ' + dup + ' marchés sont déjà dans 📥 Mon dépôt' : 'Ce marché est déjà dans 📥 Mon dépôt'); if (SELV) showSel(); else refreshPicks(); return; }
      if (EMBED) add.forEach(function (it) { if (!HAVE[it.rc]) toG({ op: 'add', item: Object.assign({}, ROWS[it.rc] || {}, it) }); });
      toast((dup ? dup + ' déjà enregistré' + (dup > 1 ? 's' : '') + ' (non répété' + (dup > 1 ? 's' : '') + ') · ' : '') + add.length + ' marché' + (add.length > 1 ? 's' : '') + (EMBED ? ' ajouté' + (add.length > 1 ? 's' : '') + ' à vos appels d\'offres (dépôt à préparer)' : ' ajouté' + (add.length > 1 ? 's' : '') + ' à 📥 Mon dépôt')); if (SELV) showSel(); else refreshPicks(); };
    b.querySelector('.pz').onclick = function () { var n = 0; Object.keys(SEL).forEach(function (k) { if (SEL[k].st === 'sel') { SEL[k].st = 'pause'; n++; } }); saveSel(); toast(n + ' marché' + (n > 1 ? 's' : '') + ' mis en attente'); if (SELV) showSel(); else refreshPicks(); };
    var vw = b.querySelector('.vw'); if (vw) vw.onclick = function () { SELBK = LAST; SELV = true; showSel(); }; }
  /* 📥 Mon dépôt : les marchés à déposer, avec dossier ZIP et lien direct vers le portail de l'État (2026-10-31) */
  var PORTAIL = 'https://www.marchespublics.gov.ma/';
  function depView() { var now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    var L = Object.keys(SEL).filter(function (k) { return SEL[k].st === 'depot'; }).map(function (k) { return Object.assign({}, ROWS[k] || {}, SEL[k], { rc: +k }); }).sort(function (a, b) { return String(a.lim).localeCompare(String(b.lim)); });
    var card = function (r) { var d = days(r.lim), op = (r.lim || '') >= now;
      return '<div class="dp-c" data-rc="' + r.rc + '"><div class="dp-h"><span class="ao-j' + (op && d <= 3 ? ' u' : op ? '' : ' c') + '">' + (op ? (d === 0 ? 'aujourd\'hui' : 'J-' + d) : 'clôturé') + '</span> <b>' + fdate(r.lim) + '</b> ' + esc((r.lim || '').slice(11)) + '</div>'
        + '<div class="dp-o">' + esc(r.objet || '') + '</div><div class="dp-a">' + esc(r.acheteur || '') + ' · ' + esc((r.proc || '') + ' ' + (r.ref || '')) + '</div>'
        + '<div class="dp-b"><button type="button" class="ao-btn pri dp-zip">📥 Dossier (ZIP)</button><a class="ao-btn dp-gov" href="' + esc(r.url ? govDl(r.url) : PORTAIL) + '" target="_blank" rel="noopener">🏛 Portail de l\'État ↗</a><button type="button" class="ao-btn dp-etu">📐 Étude photométrique</button><button type="button" class="ao-btn dp-fi">Fiche</button><button type="button" class="ao-btn dp-ck">✅ <span>Pièces</span> <b>' + ckN(r.rc) + '/' + CKL.length + '</b></button><button type="button" class="ao-btn dp-rm" title="Retirer du dépôt">🗑 Retirer</button></div><div class="dp-s"></div><div class="dp-ckl" hidden></div></div>'; };
    var o = modal('<div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><h2 style="margin:0">📥 Mon dépôt (' + L.length + ')</h2><button class="ao-btn" type="button" data-x>✕</button></div>'
      + '<div class="dp-tops"><button type="button" class="ao-btn dp-cal">📅 <span>Calendrier</span></button><a class="ao-btn dp-top" href="' + PORTAIL + '" target="_blank" rel="noopener">🏛 Portail des marchés publics de l\'État ↗</a></div>'
      + (L.length ? L.map(card).join('') : '<div class="ao-box">Aucun marché au dépôt. Touchez le cercle d\'un marché, puis « 📥 Préparer le dépôt ».</div>'));
    bindX(); o.querySelector('.dp-cal').onclick = function () { calView(); };
    L.forEach(function (r) { var c = o.querySelector('.dp-c[data-rc="' + r.rc + '"]'), st = c.querySelector('.dp-s'), z = c.querySelector('.dp-zip');
      api('item', { rc: r.rc }).then(function (j) { if (j && j.ok && j.item) { Object.assign(r, j.item); ROWS[r.rc] = Object.assign(ROWS[r.rc] || {}, j.item); if (r.url) c.querySelector('.dp-gov').href = govDl(r.url); if (r.dce_ready) z.textContent = '📥 Télécharger (ZIP)'; if (r.ext) z.style.display = 'none'; } });
      if (!r.ext && !r.src) { var t1 = Date.now(); z.textContent = '⏳ Préparation…'; (function pw() { api('dce', { rc: r.rc }).then(function (j) { if (!document.body.contains(c) || r.dce_ready) return; if (j && j.ok) { r.dce_ready = true; z.disabled = false; z.textContent = '📥 Télécharger (ZIP)'; st.textContent = '✅ Prêt (' + Math.round((j.size || 0) / 1024).toLocaleString('fr-FR') + ' Ko)'; if (c.__want) dlz(r.rc); return; } if (j && j.pending && Date.now() - t1 < 15 * 60e3) { if (Date.now() - t1 > 40e3) st.textContent = '⏳ Le portail de l\'État est lent pour ce dossier : utilisez « Portail de l\'État » pour aller plus vite.'; setTimeout(pw, 5000); return; } z.textContent = '📥 Dossier (ZIP)'; st.textContent = (j && j.msg) || 'Le portail n\'a pas délivré le dossier : ouvrez-le sur le portail de l\'État.'; }); })(); }
      z.onclick = function () { if (r.dce_ready) { dlz(r.rc); return; } if (!r.ext && !r.src && z.textContent.indexOf('⏳') === 0) { c.__want = 1; st.textContent = '⏳ Le téléchargement démarrera tout seul dès que le dossier est prêt.'; return; }
        z.disabled = true; z.textContent = '⏳ Préparation…'; st.textContent = 'Téléchargement du dossier depuis le portail (quelques minutes pour les gros dossiers)…';
        var t0 = Date.now(), poll = function () { api('dce', { rc: r.rc }).then(function (j) { if (!document.body.contains(c)) return;
          if (j.ok) { r.dce_ready = true; z.disabled = false; z.textContent = '📥 Télécharger (ZIP)'; st.innerHTML = '✅ Prêt : <b>' + esc(j.name || '') + '</b> (' + Math.round((j.size || 0) / 1024).toLocaleString('fr-FR') + ' Ko)'; dlz(r.rc); return; }
          if (j.pending && Date.now() - t0 < 15 * 60e3) { setTimeout(poll, 5000); return; }
          z.disabled = false; z.textContent = '📥 Dossier (ZIP)'; st.textContent = j.msg || (j.err === 'nodce' ? 'Le portail n\'a pas délivré le dossier : ouvrez-le sur le portail de l\'État.' : (j.err || 'Échec')); }); }; poll(); };
      c.querySelector('.dp-fi').onclick = function () { open(r.rc); };
      c.querySelector('.dp-ck').onclick = function () { var P = c.querySelector('.dp-ckl'); if (!P.hidden) { P.hidden = true; return; } var on = ckGet(r.rc);
        P.innerHTML = CKL.map(function (x, i) { return '<button type="button" class="ck-i' + (on.indexOf(i) >= 0 ? ' on' : '') + '" data-ck="' + i + '"><u class="ck-sw"></u><span>' + esc(x) + '</span></button>'; }).join(''); P.hidden = false;
        P.onclick = function (e) { var b = e.target.closest('[data-ck]'); if (!b) return; var i = +b.dataset.ck, L2 = ckGet(r.rc), k = L2.indexOf(i); if (k >= 0) L2.splice(k, 1); else L2.push(i); ckSet(r.rc, L2); b.classList.toggle('on', k < 0); c.querySelector('.dp-ck b').textContent = L2.length + '/' + CKL.length; ntPaint2(); }; };
      c.querySelector('.dp-etu').onclick = function () { var P = null; try { P = window.parent !== window && window.parent.__dsPlatFrame ? window.parent : null; } catch (x) {} if (P) { close(); P.postMessage({ dsDce: r.rc, ref: r.ref }, location.origin); } else window.open('etude-photometrique?dce=' + r.rc, '_blank'); };
      c.querySelector('.dp-rm').onclick = function () { delete SEL[r.rc]; delete DEP[r.rc]; saveSel(); refreshPicks(); c.remove(); var h = o.querySelector('h2'); if (h) h.textContent = '📥 Mon dépôt (' + o.querySelectorAll('.dp-c').length + ')'; toast('Retiré du dépôt'); };
    }); }
    /* 2026-11-02 — ✅ check-list des pièces, 📅 calendrier des échéances, 🔔 alertes dans l'application */
  var CKL = ['Caution provisoire', 'Attestation fiscale', 'Attestation CNSS', 'Registre de commerce (modèle 7)', 'Déclaration sur l\'honneur', 'Références techniques (attestations)', 'Fiches techniques et certificats', 'Bordereau des prix signé', 'Acte d\'engagement'];
  function ckAll() { try { return JSON.parse(localStorage.getItem('ao_ck') || '{}') || {}; } catch (e) { return {}; } }
  function ckGet(rc) { return (ckAll()[rc] || []).slice(); }
  function ckSet(rc, L) { var a = ckAll(); a[rc] = L; try { localStorage.setItem('ao_ck', JSON.stringify(a)); } catch (e) {} }
  function ckN(rc) { return ckGet(rc).length; }
  function nowS() { return new Date().toISOString().slice(0, 16).replace('T', ' '); }
  function selList() { var n = nowS(); return Object.keys(SEL).map(function (k) { var x = SEL[k], r = ROWS[k] || {}; return Object.assign({}, r, x, { rc: +k, lim: r.lim || x.lim, open: String(r.lim || x.lim || '') >= n }); }); }
  /* 📅 calendrier : échéances de Ma sélection et Mon dépôt ; export .ics pour le calendrier du téléphone */
  var CALM = null;
  function calView() { var L = selList().filter(function (r) { return r.lim; }); if (!CALM) { var t = new Date(); CALM = [t.getFullYear(), t.getMonth()]; }
    var y = CALM[0], m = CALM[1], first = new Date(y, m, 1), off = (first.getDay() + 6) % 7, nd = new Date(y, m + 1, 0).getDate(), MN = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    var by = {}; L.forEach(function (r) { var d = r.lim.slice(0, 10).split('-'); if (+d[0] === y && +d[1] === m + 1) (by[+d[2]] = by[+d[2]] || []).push(r); });
    var today = new Date(), h = '';
    for (var i = 0; i < off; i++) h += '<div class="cl-d cl-x"></div>';
    for (var d = 1; d <= nd; d++) { var isT = today.getFullYear() === y && today.getMonth() === m && today.getDate() === d;
      h += '<div class="cl-d' + (isT ? ' cl-t' : '') + '"><b>' + d + '</b>' + (by[d] || []).map(function (r) { return '<button type="button" class="cl-e cl-' + (r.st === 'depot' ? 'dp' : r.st === 'pause' ? 'pz' : 'sl') + (r.open ? '' : ' cl-c') + '" data-rc="' + r.rc + '" title="' + esc((r.acheteur || '') + ' · ' + (r.ref || '')) + '">' + esc((r.lim || '').slice(11, 16)) + ' ' + esc(String(r.acheteur || r.ref || '').replace(/^(Commune (urbaine|rurale) de |Commune de |Commune )/i, '').slice(0, 22)) + '</button>'; }).join('') + '</div>'; }
    var LGc = (window.__dslsLg && window.__dslsLg()) || (document.documentElement.lang || 'fr').slice(0, 2), mt = MN[m] + ' ' + y, WD = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    try { mt = new Intl.DateTimeFormat(LGc === 'ar' ? 'ar-MA' : LGc, { month: 'long', year: 'numeric' }).format(new Date(y, m, 1)); WD = [5, 6, 7, 8, 9, 10, 11].map(function (dd) { return new Intl.DateTimeFormat(LGc === 'ar' ? 'ar-MA' : LGc, { weekday: 'short' }).format(new Date(2024, 1, dd)); }); } catch (e) {}
    var o = modal('<div class="cl"><div class="cl-hd"><button type="button" class="ao-btn" data-m="-1">‹</button><h2 data-noi18n>📅 ' + esc(mt) + '</h2><button type="button" class="ao-btn" data-m="1">›</button><button class="ao-btn" type="button" data-x>✕</button></div>'
      + '<div class="cl-lg"><span class="cl-e cl-dp">📥 <span>Mon dépôt</span></span><span class="cl-e cl-sl">⭐ <span>À traiter</span></span><span class="cl-e cl-pz">⏸ <span>Plus tard</span></span></div>'
      + '<div class="cl-g">' + WD.map(function (x) { return '<div class="cl-w" data-noi18n>' + esc(x) + '</div>'; }).join('') + h + '</div>'
      + (function () { var M = L.filter(function (r) { var d = r.lim.slice(0, 7).split('-'); return +d[0] === y && +d[1] === m + 1; }).sort(function (a, b) { return a.lim < b.lim ? -1 : 1; }); return M.length ? '<div class="cl-ls">' + M.map(function (r) { return '<button type="button" class="cl-li" data-rc="' + r.rc + '"><i class="cl-e cl-' + (r.st === 'depot' ? 'dp' : r.st === 'pause' ? 'pz' : 'sl') + '"></i><b>' + fdate(r.lim) + ' · ' + esc(r.lim.slice(11, 16)) + '</b><span>' + esc((r.acheteur || '') + ' — ' + (r.ref || '')) + '</span></button>'; }).join('') + '</div>' : ''; })()
      + '<p class="cl-n">' + (L.length ? 'Heure = date limite de dépôt et ouverture des plis. Touchez un marché pour ouvrir sa fiche.' : 'Aucun marché dans Ma sélection : touchez le cercle d\'un marché pour l\'ajouter.') + '</p>'
      + '<button type="button" class="ao-btn pri cl-ics">📲 <span>Ajouter au calendrier du téléphone</span></button></div>'); bindX();
    o.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { CALM[1] += +b.dataset.m; if (CALM[1] < 0) { CALM[1] = 11; CALM[0]--; } if (CALM[1] > 11) { CALM[1] = 0; CALM[0]++; } calView(); }; });
    o.querySelectorAll('.cl-e[data-rc],.cl-li').forEach(function (b) { b.onclick = function () { open(+b.dataset.rc); }; });
    o.querySelector('.cl-ics').onclick = function () { icsSave(L.filter(function (r) { return r.open; })); }; }
  function icsSave(L) { if (!L.length) { toast('Aucune échéance à venir'); return; } var esc2 = function (t) { return String(t || '').replace(/[\\;,]/g, function (c) { return '\\' + c; }).replace(/\n/g, ' '); }, dt = function (l) { return l.slice(0, 10).replace(/-/g, '') + 'T' + (l.slice(11, 16) || '09:00').replace(':', '') + '00'; };
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//D-SLS//Marches publics//FR', 'CALSCALE:GREGORIAN', 'BEGIN:VTIMEZONE', 'TZID:Africa/Casablanca', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0100', 'END:STANDARD', 'END:VTIMEZONE'];
    L.forEach(function (r) { ics.push('BEGIN:VEVENT', 'UID:ao-' + r.rc + '@d-sls.it', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', 'DTSTART;TZID=Africa/Casablanca:' + dt(r.lim), 'DURATION:PT1H', 'SUMMARY:' + esc2('Dépôt / ouverture des plis — ' + (r.acheteur || '') + ' ' + (r.ref || '')), 'DESCRIPTION:' + esc2((r.objet || '') + ' — https://www.d-sls.it/fr/appels-offres'), 'BEGIN:VALARM', 'TRIGGER:-P3D', 'ACTION:DISPLAY', 'DESCRIPTION:J-3', 'END:VALARM', 'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:J-1', 'END:VALARM', 'END:VEVENT'); });
    ics.push('END:VCALENDAR'); var blob = new Blob([ics.join('\r\n')], { type: 'text/calendar' }), f = null; try { f = new File([blob], 'echeances-marches.ics', { type: 'text/calendar' }); } catch (e) {}
    if (f && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: 'Échéances' }).catch(function () {}); return; }
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'echeances-marches.ics'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000); toast('📅 ' + L.length + ' échéance(s) ajoutée(s)'); }
  /* 🔔 alertes dans l'application : dates limites proches, reports de date, nouveaux marchés du jour dans vos secteurs */
  var NTL = [], NTB = null, NTNEW = null;
  function ntSeen() { try { return JSON.parse(localStorage.getItem('ao_ntseen') || '{}') || {}; } catch (e) { return {}; } }
  function ntCompute() { var L = [];
    selList().forEach(function (r) { if (!r.open) return; var d = days(r.lim); if (d != null && d <= 3) L.push({ id: 'dl' + r.rc + '_' + d, ic: '⏰', t: (d === 0 ? '<span>Aujourd\'hui</span>' : 'J-' + d) + ' — ' + esc((r.acheteur || '') + ' ' + (r.ref || '')), s: '<span>Dépôt le</span> ' + fdate(r.lim) + ' · ' + esc((r.lim || '').slice(11, 16)) + (r.st === 'depot' && ckN(r.rc) < CKL.length ? ' · <span>Pièces</span> ' + ckN(r.rc) + '/' + CKL.length : ''), rc: r.rc, u: 1 });
      if (r.lim0 && r.lim0 !== r.lim) L.push({ id: 'mod' + r.rc + '_' + r.lim, ic: '⚡', t: '<span>Report de date limite</span> — ' + esc((r.acheteur || '') + ' ' + (r.ref || '')), s: '<span>Nouvelle date</span> : ' + fdate(r.lim) + ' · ' + esc((r.lim || '').slice(11, 16)) + ' (<span>avant</span> : ' + fdate(r.lim0) + ')', rc: r.rc, u: 2 }); });
    if (NTNEW) L.push({ id: 'new' + NTNEW.d + '_' + NTNEW.n, ic: '🆕', t: NTNEW.n + ' <span>nouveaux marchés aujourd\'hui avec vos filtres</span>', s: '<span>Publiés le</span> ' + fdate(NTNEW.d), pub: NTNEW.d, u: 3 });
    L.sort(function (a, b) { return a.u - b.u; }); NTL = L; return L; }
  function ntPaint2() { if (!NTB) return; var S = ntSeen(), k = ntCompute().filter(function (x) { return !S[x.id]; }).length, e = NTB.querySelector('em'); e.textContent = k > 9 ? '9+' : k; e.hidden = !k; }
  function ntPanel() { var L = ntCompute(), S = ntSeen();
    var o = modal('<div class="nt"><div class="cl-hd"><h2>🔔 <span>Mes alertes</span></h2><button class="ao-btn" type="button" data-x>✕</button></div>' + (L.length ? L.map(function (x, i) { return '<button type="button" class="nt-i' + (S[x.id] ? '' : ' nt-new') + '" data-i="' + i + '"><i>' + x.ic + '</i><span><b>' + x.t + '</b><small>' + x.s + '</small></span></button>'; }).join('') : '<div class="ao-box">Rien de nouveau pour le moment. Les dates limites proches et les reports des marchés de Ma sélection, et les nouveaux marchés de vos secteurs, s\'afficheront ici.</div>')
      + '<button type="button" class="ao-btn nt-set">⚙️ <span>Régler mes alertes (e-mail, WhatsApp)</span></button></div>'); bindX();
    L.forEach(function (x) { S[x.id] = 1; }); try { localStorage.setItem('ao_ntseen', JSON.stringify(S)); } catch (e) {} ntPaint2();
    o.querySelectorAll('.nt-i').forEach(function (b) { b.onclick = function () { var x = L[+b.dataset.i]; if (x.rc) { open(x.rc); return; } if (x.pub) { close(); PUB = x.pub; go(); } }; });
    o.querySelector('.nt-set').onclick = function () { try { alertsPanel(); } catch (e) {} }; }
  function ntCheck() { /* reports de date : on relit les marchés suivis encore ouverts ; nouveaux marchés du jour : selon les filtres affichés */
    var ks = Object.keys(SEL).filter(function (k) { return String(SEL[k].lim || '') >= nowS(); }).slice(0, 25), i = 0;
    (function nx() { if (i >= ks.length) { ntPaint2(); return; } var k = ks[i++]; api('item', { rc: k }).then(function (j) { if (j && j.ok && j.item) { var it = j.item; ROWS[k] = Object.assign(ROWS[k] || {}, it); if (it.lim && SEL[k] && SEL[k].lim && it.lim !== SEL[k].lim) { SEL[k].lim0 = SEL[k].lim0 || SEL[k].lim; SEL[k].lim = it.lim; saveSel(); } } nx(); }).catch(nx); })();
    try { var q = crit(), d = new Date(), td = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); q.pub = td; q.st = 'open'; q.p = 1;
      api('search', q).then(function (j) { if (j && j.ok) { NTNEW = j.total ? { d: td, n: j.total } : null; ntPaint2(); } }); } catch (e) {} }
  function ntMount() { var bar = document.querySelector('.aoh-bar'), ib = bar && bar.querySelector('.aoh-i'); if (!ib || bar.querySelector('.aoh-nt')) return;
    NTB = document.createElement('button'); NTB.type = 'button'; NTB.className = 'aoh-nt'; NTB.setAttribute('aria-label', 'Alertes'); NTB.innerHTML = '🔔<em hidden>0</em>'; bar.insertBefore(NTB, ib); NTB.onclick = ntPanel; ntPaint2();
    if (!ntMount.__c) { ntMount.__c = 1; setTimeout(ntCheck, 2500); setInterval(ntCheck, 10 * 60e3); } }
  (function () { var y = document.createElement('style'), A = 'html:not(#z1):not(#z2):not(#z3) body ';
    y.textContent = A + '.aoh-nt{position:relative;flex:0 0 42px;height:38px;border-radius:11px;cursor:pointer;font-size:19px;line-height:1;border:1px solid #C9CED6;background:linear-gradient(180deg,#fff,#E9ECEF);box-shadow:0 3px 0 #AEB5BF}'
      + 'html:not([data-theme=day]) body .aoh-nt{border-color:#262B31;background:linear-gradient(180deg,#5A636E,#3E454E);box-shadow:0 3px 0 #1B1F24}'
      + A + '.aoh-nt em{position:absolute;top:-7px;right:-7px;min-width:20px;height:20px;border-radius:10px;background:#D92D20;color:#fff;font:800 11px/20px system-ui,sans-serif;font-style:normal;padding:0 5px;box-shadow:0 0 0 2px #fff;text-align:center}'
      + A + '.aoh-nt em[hidden]{display:none}' + A + '.aoh-nt:active{transform:translateY(2px);box-shadow:0 1px 0 #AEB5BF}'
      + '.nt{display:flex;flex-direction:column;gap:8px}.cl-hd{display:flex;align-items:center;gap:8px}.cl-hd h2{flex:1;margin:0;font-size:18px;text-align:center}'
      + '.nt-i{display:flex;gap:10px;align-items:flex-start;text-align:start;padding:10px 12px;border-radius:12px;border:1px solid #D5DAE0;background:linear-gradient(180deg,#fff,#F1F3F5);box-shadow:0 3px 0 #C9CED6;cursor:pointer;font:inherit;color:inherit}'
      + '.nt-i i{font-style:normal;font-size:20px;line-height:1.2}.nt-i b{display:block;font-size:13.5px}.nt-i small{display:block;font-size:12px;opacity:.75;margin-top:2px}.nt-i.nt-new{border:2px solid #F68A00;box-shadow:0 3px 0 #B86200}'
      + 'html:not([data-theme=day]) .nt-i{background:linear-gradient(180deg,#4A525C,#3A4048);border-color:#262B31;box-shadow:0 3px 0 #1B1F24;color:#fff}'
      + '.dp-tops{display:flex;gap:8px;margin:10px 0 4px}.dp-tops .dp-top{flex:1;margin:0!important}.dp-tops .dp-cal{flex:none;padding:9px 13px}'
      + '.dp-ckl{display:flex;flex-direction:column;gap:6px;margin-top:8px}.dp-ckl[hidden]{display:none}.ck-i{display:flex;align-items:center;gap:10px;text-align:start;padding:9px 11px;border-radius:11px;border:1px solid #D5DAE0;background:linear-gradient(180deg,#fff,#F1F3F5);box-shadow:0 2px 0 #C9CED6;font:600 13px system-ui,sans-serif;color:inherit;cursor:pointer}'
      + '.ck-sw{flex:none;position:relative;width:30px;height:17px;border-radius:9px;background:linear-gradient(180deg,#F04438,#C4271C);box-shadow:0 2px 0 #7A140E;text-decoration:none}.ck-sw::after{content:"";position:absolute;top:2.5px;inset-inline-start:2.5px;width:12px;height:12px;border-radius:50%;background:#fff;transition:inset-inline-start .15s}'
      + '.ck-i.on{border-color:#167A4E}.ck-i.on .ck-sw{background:linear-gradient(180deg,#5EE0A0,#25B572);box-shadow:0 2px 0 #0F5C3A}.ck-i.on .ck-sw::after{inset-inline-start:15.5px}'
      + 'html:not([data-theme=day]) .ck-i{background:linear-gradient(180deg,#4A525C,#3A4048);border-color:#262B31;box-shadow:0 2px 0 #1B1F24;color:#fff}'
      + '.cl-lg{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.cl-g{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.cl-w{font:800 11px system-ui,sans-serif;text-align:center;opacity:.7}'
      + '.cl-d{min-height:58px;border-radius:9px;background:rgba(127,127,127,.08);border:1px solid rgba(127,127,127,.18);padding:3px;display:flex;flex-direction:column;gap:2px;min-width:0}.cl-d b{font-size:12px}.cl-x{background:none;border:0}.cl-t{border:2px solid #F68A00}'
      + '.cl-e{display:block;border:0;border-radius:6px;padding:2px 4px;font:700 10px/1.2 system-ui,sans-serif;color:#fff;text-align:start;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}span.cl-e{display:inline-block;font-size:11.5px;padding:3px 8px;cursor:default}'
      + '.cl-ls{display:flex;flex-direction:column;gap:6px;margin-top:10px}.cl-li{display:flex;align-items:center;gap:8px;text-align:start;padding:8px 10px;border-radius:11px;border:1px solid rgba(127,127,127,.3);background:rgba(127,127,127,.06);font:600 12.5px system-ui,sans-serif;color:inherit;cursor:pointer}.cl-li i{flex:none;width:12px;height:12px;padding:0;border-radius:50%}.cl-li b{flex:none}.cl-li span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
      + '@media(max-width:600px){.cl-d .cl-e{font-size:0;height:7px;padding:0;border-radius:4px}}' + '.cl-dp{background:#1C9460}.cl-sl{background:#F68A00}.cl-pz{background:#7A838E}.cl-c{opacity:.5}.cl-n{font-size:12px;opacity:.75;margin:8px 0}.cl-ics{width:100%;justify-content:center}';
    document.head.appendChild(y); })();
(function () { var y = document.createElement('style'); y.textContent = '.dp-top{display:flex!important;justify-content:center;margin:10px 0 4px;width:100%;box-sizing:border-box;text-align:center}.dp-c{border:1px solid var(--line,#D5DAE0);border-radius:14px;padding:10px 12px;margin-top:10px}.dp-h{font-size:13px;display:flex;gap:6px;align-items:center}.dp-o{font-weight:700;margin:6px 0 2px;line-height:1.3}.dp-a{font-size:12.5px;color:var(--muted)}.dp-b{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.dp-b .ao-btn{padding:8px 11px;font-size:13px}.dp-s{font-size:12.5px;margin-top:6px;color:var(--muted)}.dp-s:empty{display:none}html body #aoDash .d-go2 #dDep{grid-column:1/-1;background:linear-gradient(180deg,#5FD08F,#1F9D63)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:#17804F!important}'; document.head.appendChild(y); })();
  function toast(t) { var d = document.createElement('div'); d.textContent = t; d.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 14px);transform:translateX(-50%);z-index:9100;background:#1F9D63;color:#fff;border-radius:999px;padding:9px 16px;font:700 13px system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35);max-width:90vw;text-align:center'; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2600); }
  function showSel() { var now = new Date().toISOString().slice(0, 16).replace('T', ' '), ord = { sel: 0, depot: 1, pause: 2 };
    var L = Object.keys(SEL).map(function (k) { var x = SEL[k]; return Object.assign({}, ROWS[k] || {}, x, { rc: +k, open: (x.lim || '') >= now }); }).sort(function (a, b) { return (ord[a.st] - ord[b.st]) || String(a.lim).localeCompare(String(b.lim)); });
    rows({ ok: true, rows: L, total: L.length, per: 9999, sum: 0 });
    var c = selCnt(); $('#aoN').insertAdjacentHTML('afterbegin', '⭐ <b>Ma sélection</b> — ' + (c.sel || 0) + ' à traiter · ' + (c.depot || 0) + ' dépôt · ' + (c.pause || 0) + ' en attente<br>');
    $$('#aoRows tr.r').forEach(function (tr) { var x = SEL[tr.dataset.rc], sm = tr.querySelector('td.lim .ao-dt > small'); if (x && sm && !tr.querySelector('td.lim .ao-stb')) sm.insertAdjacentHTML('afterend', '<span class="ao-stb ' + x.st + '">' + STL[x.st][0] + ' ' + STL[x.st][1] + '</span>'); });
    if (!L.length) $('#aoRows').innerHTML = '<tr><td style="padding:18px;text-align:center;color:var(--muted)">Ma sélection est vide : touchez le cercle d\'un marché pour l\'ajouter.</td></tr>'; }
  function rows(j) {
    $('#aoN').innerHTML = '<b>' + j.total.toLocaleString('fr-FR') + '</b> marché(s)' + (j.sum && selCur() ? ' · total estimé <b>' + money(j.sum, selCur() === 'EUR' ? 'EUR' : '') + '</b>' : '') + (ST === 'closed' && !PUB ? ' · cliquez un marché pour voir le résultat de la commission' : '');
    var tw2 = $('.ao-tw'); if (tw2) { tw2.classList.remove('busy'); setTimeout(function () { tw2.style.minHeight = ''; }, 350); } var ap2 = $('#aoApp'); if (ap2) ap2.classList.remove('loading'); morph($('#aoRows'), j.rows.length ? j.rows.map(function (r) { var d = days(r.lim), tags = (r.tags || '').split(',').filter(Boolean);
      var jj = r.open ? '<span class="ao-j' + (d <= 3 ? ' u' : '') + '">' + (d === 0 ? 'aujourd\'hui' : 'J-' + d) + '</span>' : '<span class="ao-j c">clôturé</span>';
      var rp = r.open ? Math.max(4, Math.min(100, Math.round(d / 30 * 100))) : 100, rcl = !r.open ? '#7A8592' : d <= 3 ? '#EF4444' : d <= 7 ? '#F59E0B' : '#22C55E', rgx = '<span class="ao-dr" style="--p:' + rp + ';--rc:' + rcl + '" title="' + (r.open ? d + ' jour(s) restant(s)' : 'clôturé') + '"><b>' + (r.open ? (d === 0 ? '0' : d) : '✓') + '</b><small>' + (r.open ? 'j' : '') + '</small></span>';
      return '<tr class="r' + (SEL[r.rc] ? ' picked' : '') + '" data-rc="' + r.rc + '"><td class="lim">' + pickBtn(r.rc) + rgx + '<span class="ao-dt"><em class="ao-dlb">Date limite · ouverture des plis</em>' + fdate(r.lim) + '<small>' + esc((r.lim || '').slice(11)) + ' · ' + jj + '</small></span></td><td><div class="ach">' + esc(r.acheteur) + '</div><div class="ref">' + esc(r.proc) + ' ' + esc(r.ref) + '</div></td><td><div class="obj">' + esc(r.objet) + '</div><div>' + '<span class="ao-tag">' + esc(r.cat) + '</span>' + tags.map(function (t) { return '<span class="ao-tag' + (SEC.indexOf(t) >= 0 ? ' sel' : DSLS_TAGS.test(t) ? ' hot' : '') + '">' + (ICO[t] ? ICO[t] + ' ' : '') + esc(t) + '</span>'; }).join('') + (r.com_n ? '<span class="ao-tag hot">🏛 ' + r.com_n + ' offres</span>' : '') + '</div></td><td class="loc"><div title="' + esc(r.lieu) + '">' + esc(r.lieu) + '</div></td><td class="est">' + money(r.est, r.cur) + '</td></tr>'; }).join('') : '<tr><td colspan="5" style="padding:18px;text-align:center;color:var(--muted)">Aucun marché avec ces critères.' + (ST === 'open' ? ' Essayez « Clôturés » ou « Tous ».' : '') + '</td></tr>');
    $$('#aoRows tr.r').forEach(function (tr) { tr.onclick = function () { open(+tr.dataset.rc); }; });
    j.rows.forEach(function (r) { ROWS[r.rc] = r; }); bindPick(); selHead(); selBar(); if (!SELL) loadSel();
    if (EMBED && j.rows.length) toG({ op: 'have', rcs: j.rows.map(function (x) { return x.rc; }) });
    var np = Math.ceil(j.total / j.per); $('#aoPg').innerHTML = np > 1 ? '<button class="ao-btn" type="button" data-p="' + (PAGE - 1) + '"' + (PAGE <= 1 ? ' disabled' : '') + '>‹ Précédent</button><span>Page ' + PAGE + ' / ' + np.toLocaleString('fr-FR') + '</span><button class="ao-btn" type="button" data-p="' + (PAGE + 1) + '"' + (PAGE >= np ? ' disabled' : '') + '>Suivant ›</button>' : '';
    $$('#aoPg button').forEach(function (b) { b.onclick = function () { PAGE = +b.dataset.p; search(); window.scrollTo({ top: $('#aoApp').offsetTop - 80, behavior: 'smooth' }); }; });
  }

  /* ── Fiche d'un marché ── */
  function modal(html) { close(); var o = document.createElement('div'); o.className = 'ao-ov'; o.id = 'aoOv'; o.innerHTML = '<div class="ao-md" role="dialog" aria-modal="true">' + html + '</div>'; o.onclick = function (e) { if (e.target === o) close(); }; document.body.appendChild(o); document.body.style.overflow = 'hidden'; return o; }
  function close() { var o = $('#aoOv'); if (o) o.remove(); document.body.style.overflow = ''; }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  var DSLS_TAGS = /Éclairage|Solaire|Énergie|Électricité|Signalisation/;
  function open(rc) { modal('<p>Chargement…</p>'); api('item', { rc: rc }).then(function (j) { if (!j.ok) { modal('<p>' + esc(j.err) + '</p><button class="ao-btn" type="button" data-x>Fermer</button>'); bindX(); return; } fiche(j.item); }); }
  function bindX() { $$('#aoOv [data-x]').forEach(function (b) { b.onclick = close; if (b.textContent.trim() === '✕') { b.textContent = 'Exit'; b.classList.add('al-exit'); } }); }
  function fiche(r) { var d = days(r.lim), tags = (r.tags || '').split(',').filter(Boolean), lit = tags.some(function (t) { return DSLS_TAGS.test(t); });
    var h = '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><div><div class="ref" style="font-family:var(--font-mono);font-size:12px;color:var(--muted)">' + esc(r.proc_t || r.proc) + ' · Réf. ' + esc(r.ref) + '</div><h2>' + esc(r.objet) + '</h2></div><button class="ao-btn" type="button" data-x aria-label="Fermer">✕</button></div>'
      + '<div class="meta"><div><span>Acheteur public</span>' + esc(r.acheteur) + '</div><div><span>Lieu d\'exécution</span>' + esc(r.lieu || '—') + '</div><div><span class="notranslate">' + DLT()[2] + '</span>' + (document.documentElement.classList.contains('ao-ar') ? '<span data-noi18n dir="rtl">' + (r.open ? '<b>' + (d === 0 ? 'اليوم' : d === 1 ? 'غدًا' : 'بعد ' + d + ' أيام') + '</b>' : 'مغلقة') + ' · <bdi dir="ltr">' + fdate(r.lim) + '</bdi> على الساعة <bdi dir="ltr">' + esc((r.lim || '').slice(11)) + '</bdi></span>' : fdate(r.lim) + ' à ' + esc((r.lim || '').slice(11)) + (r.open ? ' · <b>' + (d === 0 ? 'aujourd\'hui' : 'J-' + d) + '</b>' : ' · clôturé')) + '</div><div><span>' + (r.ext ? 'Valeur estimée HT' : 'Estimation TTC') + '</span><b>' + money(r.est, r.cur) + '</b></div><div><span>Catégorie</span>' + esc(r.cat) + (tags.length ? ' · ' + tags.map(esc).join(', ') : '') + '</div></div>'
      + (r.ext ? '<div class="ao-acts">' + (EMBED ? '<button class="ao-btn pri" type="button" id="bGes"></button>' : '') + '<a class="ao-btn' + (EMBED ? '' : ' pri') + '" href="' + esc(r.url) + '" target="_blank" rel="noopener">📄 Avis et dossier sur la plateforme officielle ↗</a></div><div class="ao-box" style="font-size:12.5px">Source officielle : <b>' + ({ ted: 'TED — Journal officiel de l\'Union européenne', boamp: 'BOAMP — Bulletin officiel des annonces des marchés publics', es: 'Plataforma de Contratación del Sector Público' }[r.src] || r.src) + '</b>. Le dossier de consultation se télécharge sur l\'avis d\'origine.</div>' : '<div class="ao-acts">' + (EMBED ? '<button class="ao-btn pri" type="button" id="bGes"></button>' : '') + '<button class="ao-btn' + (EMBED ? '' : ' pri') + '" type="button" id="bDce">📥 Télécharger le dossier (ZIP)</button><button class="ao-btn" type="button" id="bAna">🤖 Analyse IA du dossier' + (r.ana_ready || U.admin ? '' : ' (' + U.ia_left + ' restante' + (U.ia_left > 1 ? 's' : '') + ')') + '</button>' + (!r.open || d === 0 ? '<button class="ao-btn" type="button" id="bCom">🏛 Résultat de la commission</button>' : '') + '<a class="ao-btn" href="' + esc(govDl(r.url)) + '" target="_blank" rel="noopener">🏛 Ouvrir sur le portail de l\'État ↗</a></div>')
      + '<div id="xDce"></div><div id="xCom">' + (r.com ? comHtml(r.com) : '') + '</div><div id="xAna"></div>'
      + (lit ? '<div class="ao-box ao-dsls"><h3>💡 Ce marché concerne l\'éclairage ou l\'énergie : D-SLS peut vous aider</h3><div>Luminaires LED et solaires conformes ' + (r.ext ? 'aux normes EN et au marquage CE' : 'aux CPS marocains') + ', étude photométrique EN 13201 gratuite pour votre offre, mémoire technique, fiches et fichiers LDT/IES.</div><div class="ao-acts"><a class="ao-btn pri ao-etu" id="bEtu" href="etude-photometrique?dce=' + r.rc + '" target="_blank">📐 Étude photométrique gratuite (dossier chargé)</a><a class="ao-btn" href="cctp" target="_blank">Mémoire technique</a><a class="ao-btn" href="collections#voirie" target="_blank">Luminaires D-SLS</a><a class="ao-btn" href="https://wa.me/393337650586?text=' + encodeURIComponent('Bonjour D-SLS, je réponds à l\'appel d\'offres ' + r.ref + ' (' + r.acheteur + ') et souhaite une offre.') + '" target="_blank" rel="noopener">Demander un prix sur WhatsApp</a></div></div>'
        : '<div class="ao-box" style="font-size:12.5px;color:var(--muted)">Plateforme offerte par <b style="color:var(--txt)">D-SLS</b> — éclairage public intelligent et accompagnement des communes. <a href="solutions#communes" style="color:var(--light)">En savoir plus</a></div>');
    modal(h); bindX(); CUR = r; if (EMBED) gBtn(r);
    if ($('#bDce')) $('#bDce').onclick = function () { dce(r); }; if ($('#bEtu')) $('#bEtu').onclick = function (e) { var P = null; try { P = window.parent !== window && window.parent.__dsPlatFrame ? window.parent : null; } catch (x) {} if (P) { e.preventDefault(); close(); P.postMessage({ dsDce: r.rc, ref: r.ref }, location.origin); } }; if ($('#bAna')) $('#bAna').onclick = function () { ana(r); }; if ($('#bCom')) $('#bCom').onclick = function () { com(r, true); };
    if (!r.open && !r.com && !r.ext) com(r, false);
    if (r.ana_ready && !r.ext) ana(r);
    if (lit && !r.ext && !r.dce_ready && r.open) pre(r.rc);
  }
  function comHtml(C) { if (!C || !C.n) return '<div class="ao-box"><h3>🏛 Commission</h3>Pas encore de résultat publié par le portail pour ce marché (plis pas encore ouverts, ou suivi non publié par l\'acheteur).</div>';
    var best = null; (C.lots || []).forEach(function (L) { L.rows.forEach(function (x) { var v = x.apres || x.avant; if (v && (!best || v < best)) best = v; }); });
    var b = function (t) { var n = String(t || '').toLowerCase(); return '<span class="' + (/écart|ecart|rejet|non admis|élimin|elimin/.test(n) ? 'ao-ko' : /admis|retenu|ouvert/.test(n) ? 'ao-ok' : '') + '">' + esc(t || '—') + '</span>'; };
    return '<div class="ao-box"><h3>🏛 Résultat de la commission — ' + C.n + ' soumissionnaire(s)' + (C.ouvert ? '' : ' · plis pas encore ouverts') + '</h3>' + (C.estimation ? '<div style="color:var(--muted);margin-bottom:4px">Estimation TTC : <b style="color:var(--txt)">' + money(C.estimation) + '</b></div>' : '')
      + (C.lots || []).map(function (L) { return (L.lot ? '<div style="font-weight:700;margin-top:6px">' + esc(L.lot) + '</div>' : '') + '<div style="overflow-x:auto"><table><thead><tr><th>Entreprise</th><th>Dossier administratif</th><th>Offre financière</th><th class="r">Offre</th><th class="r">Après correction</th><th class="r">Écart / estimation</th></tr></thead><tbody>'
        + L.rows.map(function (x) { var v = x.apres || x.avant, e = v && C.estimation ? Math.round((v / C.estimation - 1) * 1000) / 10 : null; return '<tr><td><b>' + esc(x.entreprise === '-' ? '(nom publié à l\'ouverture)' : x.entreprise) + '</b>' + (v && v === best ? ' <span class="ao-ok" style="font-size:11px">★ moins-disant</span>' : '') + '</td><td>' + b(x.env1) + '</td><td>' + b(x.financiere) + '</td><td class="r">' + money(x.avant) + '</td><td class="r">' + money(x.apres) + '</td><td class="r">' + (e === null ? '' : (e > 0 ? '+' : '') + String(e).replace('.', ',') + ' %') + '</td></tr>'; }).join('') + '</tbody></table></div>'; }).join('') + '</div>'; }
  function com(r, force) { var x = $('#xCom'); if (!x) return; x.innerHTML = '<div class="ao-box"><i class="ao-spin" aria-hidden="true"></i>Lecture du résultat de la commission sur le portail…</div>';
    api('com', { rc: r.rc, force: force ? 1 : '' }).then(function (j) { if (!$('#xCom')) return; x.innerHTML = j.ok ? comHtml(j.com) : '<div class="ao-box">' + esc(j.err) + '</div>'; }); }
  function dce(r) { var x = $('#xDce');
    if (r.dce_ready) { dlz(r.rc); return; }
    x.innerHTML = '<div class="ao-box"><i class="ao-spin" aria-hidden="true"></i>Récupération du dossier sur le portail… Le téléchargement démarre tout seul dès qu\'il est prêt (quelques minutes pour les gros dossiers).</div>';
    var t0 = Date.now(), poll = function () { api('dce', { rc: r.rc }).then(function (j) { if (!$('#xDce')) return;
      if (j.ok) { r.dce_ready = true; x.innerHTML = '<div class="ao-box">✅ Dossier prêt : <b>' + esc(j.name || '') + '</b> (' + Math.round((j.size || 0) / 1024).toLocaleString('fr-FR') + ' Ko) <a class="ao-btn pri" href="' + API + '?a=dcefile&rc=' + r.rc + '" download>📥 Télécharger</a></div>'; $('#bDce').textContent = '📥 Télécharger le dossier (ZIP)'; dlz(r.rc); return; }
      if (j.pending && Date.now() - t0 < 15 * 60e3) { if (Date.now() - t0 > 40e3 && !x.querySelector('.slow')) x.innerHTML = '<div class="ao-box slow"><i class="ao-spin" aria-hidden="true"></i>Le portail de l\'État est lent pour ce dossier (gros fichier ou marché ancien). Le téléchargement démarrera tout seul ; pour aller plus vite, ouvrez-le directement : <a class="ao-btn pri" href="' + esc(govDl(r.url)) + '" target="_blank" rel="noopener">🏛 Portail de l\'État ↗</a></div>'; setTimeout(poll, 4000); return; }
      x.innerHTML = '<div class="ao-box">' + esc(j.msg || (j.err === 'nodce' ? 'Le portail n\'a pas délivré le dossier (il peut être retiré ou réservé). Essayez depuis le portail.' : j.err || 'Échec')) + '</div>'; }); };
    poll(); }
  function li(a) { a = (a || []).filter(function (s) { return s && (typeof s !== 'string' || s.trim()); }); return a.length ? '<ul>' + a.map(function (s) { return '<li>' + esc(typeof s === 'string' ? s : Object.values(s).filter(Boolean).join(' · ')) + '</li>'; }).join('') + '</ul>' : ''; }
  function anaHtml(A) { if (!A) return ''; var m = A.montants || {}, d = A.dates || {};
    var sec = function (t, c) { return c ? '<div style="margin-top:6px"><b>' + t + '</b>' + c + '</div>' : ''; };
    return '<div class="ao-box ao-ana"><h3>🤖 Analyse IA du dossier</h3>' + (A.resume ? '<div>' + esc(A.resume) + '</div>' : '')
      + sec('Montants', li([m.estimation_ttc ? 'Estimation TTC : ' + money(m.estimation_ttc) : '', m.caution_provisoire ? 'Caution provisoire : ' + money(m.caution_provisoire) : '', m.caution_definitive ? 'Caution définitive : ' + m.caution_definitive : '', m.retenue_garantie ? 'Retenue de garantie : ' + m.retenue_garantie : '', m.penalites_retard ? 'Pénalités : ' + m.penalites_retard : '']))
      + sec('Dates', li([d.limite_depot ? 'Dépôt : ' + d.limite_depot + ' ' + (d.heure_depot || '') : '', d.visite_lieux ? 'Visite des lieux : ' + d.visite_lieux : '', d.echantillons ? 'Échantillons : ' + d.echantillons : '', A.delai_execution ? 'Délai d\'exécution : ' + A.delai_execution : '']))
      + sec('Qualification / classification', li((A.qualification_classification || []).map(function (q) { return [q.secteur, q.qualification, q.classe].filter(Boolean).join(' · '); })))
      + sec('Pièces administratives', li(A.pieces_administratives)) + sec('Pièces techniques', li(A.pieces_techniques)) + sec('Offre financière', li(A.offre_financiere))
      + sec('Exigences techniques', li((A.exigences_techniques || []).map(function (e) { return (e.article ? e.article + ' : ' : '') + (e.exigence || ''); })))
      + sec('⚠️ Points d\'attention', li(A.points_attention)) + sec('Questions à poser', li(A.questions_a_poser))
      + '<div style="font-size:11.5px;color:var(--muted);margin-top:6px">Analyse automatique indicative : vérifiez toujours dans les documents officiels.</div><div class="ao-acts ao-anx"><button type="button" class="ao-btn" data-ax="pdf">📄 PDF</button><button type="button" class="ao-btn" data-ax="doc">📝 Word</button><button type="button" class="ao-btn pri" data-ax="wa">📲 Envoyer (WhatsApp…)</button></div></div>'; }
  function ana(r) { window.__aoAnaR = r; var x = $('#xAna'); if (U && U.guest) { x.innerHTML = needAcc('L\'analyse IA du dossier (3 gratuites par mois)'); return; }
    if (!r.dce_ready) { x.innerHTML = '<div class="ao-box">L\'analyse lit les documents du dossier : obtenez d\'abord le dossier (📥).</div>'; return; }
    x.innerHTML = '<div class="ao-box"><i class="ao-spin" aria-hidden="true"></i>Lecture de tous les documents (RC, CPS, avis, bordereau)… 1 à 3 minutes.</div>';
    var t0 = Date.now(), poll = function () { api('ana', { rc: r.rc }).then(function (j) { if (!$('#xAna')) return;
      if (j.ok) { x.innerHTML = anaHtml(j.analyse); api('me').then(function (m) { if (m.user) { U = m.user; userBar(); } }); return; }
      if (j.pending && Date.now() - t0 < 12 * 60e3) { setTimeout(poll, 5000); return; }
      x.innerHTML = '<div class="ao-box">' + esc(j.msg || (j.err === 'ai' ? 'Le service d\'analyse est momentanément indisponible. Réessayez plus tard (votre analyse n\'est pas décomptée).' : j.err === 'nodce' ? 'Obtenez d\'abord le dossier.' : j.err || 'Échec')) + '</div>'; }); };
    poll(); }

  /* ── Panneau « Mes alertes » : tableau alerte × canal, destinataires, horaires, programmation en direct ── */
  var AL_T = [['new', 'Nouveaux marchés', 'dès leur publication'], ['due', 'Date limite proche', 'rappel avant la clôture'], ['mod', 'Report ou rectificatif', 'date limite modifiée'], ['end', 'Clôture / ouverture des plis', 'le jour où le marché se ferme'], ['res', 'Résultats de la commission', 'soumissionnaires et offres']];
  var AL_D = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'], AL_J = [[7, 'J-7'], [3, 'J-3'], [1, 'J-1'], [0, 'Jour J']];
  /* Notifications (activer / suspendre) + Configuration côte à côte (2026-10-30) */
  var NT = null, NTq = 0;
  function ntPaint() { var b = $('#secNt'), t = $('#secNtS'); if (!b || !t) return; var g = !U || U.guest; b.classList.toggle('on', NT === true); b.classList.toggle('off', NT === false); b.setAttribute('aria-checked', String(NT === true)); t.textContent = g ? 'compte requis' : NT === null ? '…' : NT ? 'activées' : 'suspendues'; }
  /* pastille rouge sur la cloche « Alertes » : nombre de nouveaux marchés de vos secteurs depuis votre dernière consultation (2026-11-02) */
  var NB = 0, NBt = 0, NBtop = 0;
  function nbDay(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function nbLoad(force) { if (!force && Date.now() - NBt < 120e3) { nbPaint(); return; } NBt = Date.now();
    api('search', { st: 'open', sort: 'recent', tag: (SEC || []).join('|'), cc: 'MA' }).then(function (j) { if (!j || !j.ok) return; var rows = j.rows || [], seen = 0; try { seen = +localStorage.getItem('ao_alseen') || 0; } catch (e) {}
      var td = nbDay(new Date()); NBtop = rows.length ? rows[0].rc : 0; NB = rows.filter(function (r) { return seen ? r.rc > seen : String(r.pub || '') >= td; }).length; nbPaint(); }).catch(function () {}); }
  function nbPaint() { var k = $('#secNt .al-k'); if (!k) return; var x = k.querySelector('.al-nb');
    if (!NB) { if (x) x.remove(); return; } if (!x) { x = document.createElement('i'); x.className = 'al-nb'; x.setAttribute('role', 'button'); k.appendChild(x); }
    x.textContent = NB > 49 ? '50+' : String(NB); x.title = NB + ' nouveau' + (NB > 1 ? 'x' : '') + ' marché' + (NB > 1 ? 's' : '') + ' dans vos secteurs — toucher pour les voir'; }
  document.addEventListener('click', function (e) { var x = e.target.closest && e.target.closest('.al-nb'); if (!x) return; e.preventDefault(); e.stopPropagation();
    try { if (NBtop) localStorage.setItem('ao_alseen', String(NBtop)); } catch (z) {} NB = 0; nbPaint(); G.sort = 'recent'; ST = 'open'; go();
    setTimeout(function () { var an = $('.ao-tw') || $('#aoN'); if (an) window.scrollTo({ top: an.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' }); }, 500); }, true);
  setInterval(function () { if (!document.hidden) nbLoad(true); }, 300e3);
  try { var nbs = document.createElement('style'); nbs.textContent = '#secNt .al-k{position:relative;overflow:visible!important}#secNt .al-nb{position:absolute;top:-10px;left:12px;min-width:22px;height:22px;padding:0 6px;box-sizing:border-box;border-radius:11px;background:linear-gradient(180deg,#F04438,#D92D20);border:2px solid #fff;box-shadow:0 2px 0 #9B1C14,0 3px 8px rgba(217,45,32,.45);color:#fff;-webkit-text-fill-color:#fff;font:800 12px/18px system-ui,sans-serif;font-style:normal;text-align:center;cursor:pointer;z-index:3;animation:alNb 1.6s ease-in-out infinite}@keyframes alNb{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}@media (prefers-reduced-motion:reduce){#secNt .al-nb{animation:none}}'; document.head.appendChild(nbs); } catch (e) {}
  function ntBind() { var b = $('#secNt'); if (!b) return; ntPaint(); nbLoad();
    if (U && !U.guest && NT === null && !NTq) { NTq = 1; api('alertcfg').then(function (j) { NTq = 0; if (j && j.ok && j.a) { NT = j.a.on !== 0; ntPaint(); } }).catch(function () { NTq = 0; }); }
    b.onclick = function () { if (!U || U.guest) { toGate('reg'); return; } if (NT === null) return; NT = !NT; ntPaint(); var body = { on: NT ? 1 : 0 }; if (NT) { var c = crit(), k = {}; ['tag', 'reg', 'prov', 'com', 'mk', 'cc', 'nat', 'q'].forEach(function (x) { if (c[x] !== '' && c[x] != null) k[x] = String(c[x]); }); body.crit = k; } api('alert', null, body).then(function (j) { if (!j || !j.ok) { NT = !NT; ntPaint(); } }).catch(function () { NT = !NT; ntPaint(); }); }; }
  try { (function () { var A = 'html:not(#z1):not(#z2):not(#z3) body ', st = document.createElement('style');
    st.textContent = A + '.al-sw.on{background:linear-gradient(180deg,#25B572,#1C9460)!important;box-shadow:inset 0 2px 3px rgba(0,0,0,.18),0 0 0 1px #167A4E!important}'
      + A + '.al-hd{display:flex!important;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;font:800 13px/1.15 \'Space Grotesk\',system-ui,sans-serif!important;letter-spacing:0!important;white-space:nowrap;overflow:visible}'
      + A + '.al-hd i{font-style:normal;font-size:19px;line-height:1;height:22px}' + A + '.al-hd small{display:none!important}' + A + '.al-hd.al-hw{font-size:10.5px!important;letter-spacing:-.2px!important}' + A + '.al-hd.al-hm{font-size:12.5px!important}' + A + '.al-grid{align-items:end}' + A + '.al-hd.al-hm{color:#2F5BD8!important}' + A + 'html[data-theme="dark"] .al-hd.al-hm,' + A + '.al-hd.al-hw{color:#1C9460!important}' + A + '.al-hd.al-hq{color:#C46A00!important}'
      + 'html:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body .al-hd.al-hm{color:#8FB0FF!important}html:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body .al-hd.al-hw{color:#5EE0A0!important}html:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body .al-hd.al-hq{color:#FFB547!important}';
    (document.head || document.documentElement).appendChild(st); })(); } catch (e) {}
  function alertsPanel() { if (!U || U.guest) { toGate('reg'); return; }
    modal('<p>Chargement…</p>'); api('alertcfg').then(function (j) { if (!j.ok) { modal('<p>' + esc(j.err || 'Erreur') + '</p><button class="ao-btn" type="button" data-x>Fermer</button>'); bindX(); return; } alDraw(j.a); }); }
  function alDraw(A) { var C = JSON.parse(JSON.stringify(A.cfg)), ON = A.on !== 0, CR = A.crit;
    function cb(k, ch) { var on = C.t[k][ch]; return '<button type="button" class="al-cb al-' + ch + (on ? ' on' : '') + '" data-k="' + k + '" data-c="' + ch + '" role="checkbox" aria-checked="' + !!on + '" aria-label="' + (ch === 'm' ? 'E-mail' : 'WhatsApp') + '">' + (on ? '✓' : '') + '</button>'; }
    function hrs(ch) { var hk = ch === 'm' ? 'hm' : 'hw', anyH = AL_T.some(function (t) { return C.t[t[0]][ch] && !C.t[t[0]].i; }), anyI = AL_T.some(function (t) { return C.t[t[0]][ch] && C.t[t[0]].i; });
      if (!anyH) return '<span class="al-inst">' + (anyI ? '⚡ Toutes ces alertes sont instantanées : pas d\'heure à choisir.' : 'Aucune alerte cochée pour ce canal.') + '</span>';
      var seg = '';
      return seg + C[hk].map(function (h, i) { return '<span class="al-h al-' + ch + '"><input type="time" step="300" value="' + h + '" data-eh="' + ch + '|' + i + '" aria-label="Modifier l\'heure ' + h + '"><button type="button" data-rh="' + ch + '|' + h + '" aria-label="Retirer ' + h + '">×</button></span>'; }).join('') + (C[hk].length < 3 ? '<label class="al-add"><span>+ Ajouter une heure</span><input type="time" step="300" data-ah="' + ch + '" aria-label="Ajouter une heure"></label>' : ''); }
    function critTxt() { if (!CR) return '<span class="al-warn">Aucun critère mémorisé : choisissez vos secteurs et votre zone puis « Utiliser les filtres affichés ».</span>';
      var p = []; if (CR.tag) p.push(CR.tag.split('|').join(', ')); if (CR.reg != null || CR.prov != null) p.push('zone mémorisée'); if (CR.q) p.push('« ' + CR.q + ' »'); if (CR.mk) p.push(CR.mk.split(',').map(function (k) { return { pub: 'Public', pri: 'Semi-public', prv: 'Privé' }[k] || k; }).join(' + ')); return esc(p.join(' · ') || 'tous les marchés'); }
    var h = '<div class="al"><div class="al-top"><b>🔔 Mes alertes</b><button type="button" class="al-sw' + (ON ? ' on' : '') + '" id="alOn" role="switch" aria-checked="' + ON + '" title="Activer / suspendre toutes les alertes"></button><button class="ao-btn al-exit" type="button" data-x>Exit</button></div>'
      + '<div class="al-crit"><span>Pour : ' + critTxt() + '</span><button type="button" class="ao-btn" id="alUse">Utiliser les filtres affichés</button></div>'
      + '<div class="al-grid"><span></span><span class="al-hd al-hm"><i>✉️</i>E-mail</span><span class="al-hd al-hw" title="Message préparé automatiquement, envoyé par l\'équipe D-SLS depuis son WhatsApp Business"><i>💬</i>WhatsApp<small style="display:block;font:600 9px/1.15 system-ui,sans-serif;letter-spacing:0;text-transform:none;opacity:.8">envoi D-SLS</small></span><span class="al-hd al-hq"><i>⚡</i>Instantané</span>' + AL_T.map(function (t) { var ins = !!C.t[t[0]].i; return '<span class="al-lb"><b>' + t[1] + '</b><small>' + t[2] + '</small></span>' + cb(t[0], 'm') + cb(t[0], 'w') + '<button type="button" class="al-cb al-i' + (ins ? ' on' : '') + '" data-q="' + t[0] + '" role="checkbox" aria-checked="' + ins + '" aria-label="Instantané" title="Coché : dès qu\'il y a du nouveau · Non coché : aux heures choisies">' + (ins ? '✓' : '') + '</button>'; }).join('') + '</div>'
      + '<div class="al-row"><span class="al-l">Rappels date limite</span>' + AL_J.map(function (x) { return '<button type="button" class="al-ch' + (C.due.indexOf(x[0]) >= 0 ? ' on' : '') + '" data-j="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>'
      + '<div class="al-dst"><label><span>✉ E-mail des alertes</span><input type="email" id="alMail" value="' + esc(C.mail) + '" placeholder="' + esc(A.email) + '"><small>Vide = e-mail du compte</small></label>'
      + '<label><span>WhatsApp des alertes</span><input type="tel" id="alWa" value="' + esc(C.wa) + '" placeholder="+212 6 12 34 56 78"><small>Peut être différent du numéro du compte' + (A.tel ? ' · <a href="#" id="alTel">utiliser ' + esc(A.tel) + '</a>' : '') + '</small></label></div>'
      + '<div class="al-row"><span class="al-l">🕘 Heures e-mail</span>' + hrs('m') + '</div><div class="al-row"><span class="al-l">🕘 Heures WhatsApp</span>' + hrs('w') + '</div>' + '<div class="al-row"><small class="al-hint" style="opacity:.75;font-size:11.5px">🕘 Ces heures servent seulement aux alertes sans ⚡. Les alertes ⚡ Instantané partent dès qu\'elles sont prêtes.</small></div>'
      + '<div class="al-row"><span class="al-l">Jours</span>' + AL_D.map(function (d, i) { return '<button type="button" class="al-ch' + (C.days.indexOf(i + 1) >= 0 ? ' on' : '') + '" data-d="' + (i + 1) + '">' + d + '</button>'; }).join('') + '</div>'
      + '<div class="al-plan" id="alPlan"></div><div id="alMsg" class="ao-msg"></div>'
      + '<div class="al-ft"><button class="ao-btn" type="button" id="alTest">Tester maintenant</button><button class="ao-btn pri" type="button" id="alSave">Enregistrer</button></div></div>';
    var o = modal(h); o.querySelector('.ao-md').classList.add('al-md'); bindX(); /* PC : 2 colonnes pour tout voir sans faire défiler (2026-10-30) */ (function () { if (innerWidth < 900) return; var al = o.querySelector('.al'); if (!al) return; var k = [].slice.call(al.children), c1 = document.createElement('div'), c2 = document.createElement('div'), w = document.createElement('div'); w.className = 'al-2c'; c1.className = 'al-c1'; c2.className = 'al-c2';
      k.forEach(function (e, i) { if (i >= 1 && i <= 3) c1.appendChild(e); else if (i >= 4 && i <= 9) c2.appendChild(e); }); w.appendChild(c1); w.appendChild(c2); al.insertBefore(w, al.children[1] || null); o.querySelector('.ao-md').classList.add('al-wide'); })();
    function plan() { var lab = function (t) { return t[0] === 'due' && C.due.length ? t[1] + ' (' + AL_J.filter(function (x) { return C.due.indexOf(x[0]) >= 0; }).map(function (x) { return x[1]; }).join(', ') + ')' : t[1]; };
      var pick = function (ch, ins) { return AL_T.filter(function (t) { return C.t[t[0]][ch] && !!C.t[t[0]].i === ins; }).map(lab); };
      var days = C.days.length === 7 ? 'tous les jours' : C.days.join(',') === '1,2,3,4,5' ? 'du lundi au vendredi' : C.days.map(function (d) { return AL_D[d - 1].toLowerCase(); }).join(', ');
      var at = function (a) { return 'à ' + a.join(' et '); }, out = '', wa = ($('#alWa') || {}).value || C.wa, ml = ($('#alMail') || {}).value || A.email;
      var lines = function (ch, hk) { var I = pick(ch, true), H = pick(ch, false), x = ''; if (I.length) x += '<span>⚡ dès qu\'il y a du nouveau · ' + days + ' : ' + esc(I.join(', ')) + '</span>'; if (H.length) x += '<span>🕘 ' + at(C[hk]) + ' · ' + days + ' : ' + esc(H.join(', ')) + '</span>'; return x || '<span>rien d\'envoyé</span>'; };
      if (!ON) out += '<div class="al-p al-off">⏸ Toutes les alertes sont suspendues.</div>';
      var lw = pick('w', true).concat(pick('w', false)), lm = pick('m', true).concat(pick('m', false));
      out += '<div class="al-p al-pm"><b>✉ E-mail → ' + esc(ml) + '</b>' + lines('m', 'hm') + '</div>';
      out += '<div class="al-p al-pw"><b>WhatsApp → ' + esc(wa || 'numéro à ajouter') + '</b>' + lines('w', 'hw') + (lw.length && !wa ? '<em class="al-warn">Ajoutez le numéro WhatsApp des alertes.</em>' : '') + (lw.length && wa ? '<em>Message préparé et envoyé par l\'équipe D-SLS depuis son WhatsApp Business.</em>' : '') + '</div>';
      var nx = alNext(C, lm.length, lw.length && wa); if (ON && nx) out += '<div class="al-p al-nx">⏱ Prochain envoi à heure fixe : <b>' + nx + '</b> <small>(heure du Maroc)</small></div>';
      $('#alPlan').innerHTML = out; }
    function redraw() { var keep = { m: ($('#alMail') || {}).value, w: ($('#alWa') || {}).value }; C.mail = keep.m != null ? keep.m : C.mail; C.wa = keep.w != null ? keep.w : C.wa; A.cfg = C; A.on = ON ? 1 : 0; A.crit = CR; alDraw(A); }
    o.onclick = function (e) { if (e.target === o) { close(); return; } var t = e.target.closest('button,a'); if (!t) return;
      if (t.dataset.k) { C.t[t.dataset.k][t.dataset.c] = C.t[t.dataset.k][t.dataset.c] ? 0 : 1; redraw(); }
      else if (t.dataset.q) { C.t[t.dataset.q].i = t.dataset.v != null ? +t.dataset.v : (C.t[t.dataset.q].i ? 0 : 1); redraw(); }
      else if (t.dataset.j != null) { var v = +t.dataset.j, i = C.due.indexOf(v); if (i >= 0) C.due.splice(i, 1); else C.due.push(v); C.due.sort(function (a, b) { return b - a; }); t.classList.toggle('on'); plan(); }
      else if (t.dataset.d) { var d = +t.dataset.d, k = C.days.indexOf(d); if (k >= 0) { if (C.days.length > 1) C.days.splice(k, 1); } else C.days.push(d); C.days.sort(); redraw(); }
      else if (t.dataset.rh) { var q = t.dataset.rh.split('|'), hk = q[0] === 'm' ? 'hm' : 'hw'; if (C[hk].length > 1) { C[hk] = C[hk].filter(function (x) { return x !== q[1]; }); redraw(); } }
      else if (t.id === 'alOn') { ON = !ON; t.classList.toggle('on', ON); plan(); }
      else if (t.id === 'alTel') { e.preventDefault(); $('#alWa').value = A.tel; plan(); }
      else if (t.id === 'alUse') { var c = crit(), kk = {}; ['tag', 'reg', 'prov', 'com', 'mk', 'cc', 'nat', 'q'].forEach(function (x) { if (c[x] !== '' && c[x] != null) kk[x] = String(c[x]); }); if (!kk.tag && SEC.length) kk.tag = SEC.join('|'); CR = kk; A.newCrit = kk; redraw(); }
      else if (t.id === 'alSave' || t.id === 'alTest') { var body = { cfg: Object.assign({}, C, { mail: $('#alMail').value.trim(), wa: $('#alWa').value.trim() }), on: ON ? 1 : 0 }; if (A.newCrit) body.crit = A.newCrit; var test = t.id === 'alTest'; t.disabled = true;
        api('alertcfg', null, body).then(function (j) { if (!j.ok) { t.disabled = false; return msg($('#alMsg'), j.err); } A = j.a; A.newCrit = null; if (j.user) U = j.user; C = JSON.parse(JSON.stringify(A.cfg)); if (!test) { t.textContent = '✓ Enregistré'; t.style.background = 'linear-gradient(180deg,#25B572,#1C9460)'; t.style.borderColor = '#167A4E'; t.style.color = '#fff'; NT = ON; try { ntPaint(); } catch (z) {} setTimeout(function () { close(); var ts = document.createElement('div'); ts.className = 'al-toast'; ts.textContent = '✓ Alertes enregistrées' + (ON ? '' : ' (suspendues)'); ts.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483000;background:linear-gradient(180deg,#25B572,#1C9460);color:#fff;font:700 15px \'Space Grotesk\',system-ui,sans-serif;padding:12px 20px;border-radius:14px;box-shadow:0 4px 0 #0F5C3A,0 10px 24px rgba(0,0,0,.25);transition:opacity .4s'; document.body.appendChild(ts); setTimeout(function () { ts.style.opacity = '0'; }, 2200); setTimeout(function () { ts.remove(); }, 2700); }, 700); return; }
          return api('alerttest', null, {}).then(function (r) { t.disabled = false; if (!r.ok) return msg($('#alMsg'), r.err); var m = r.m || {}, w = r.w || {};
            var s = m.skip === 'no_crit' ? 'Mémorisez d\'abord vos critères.' : (m.n ? '✉ E-mail de test envoyé à ' + esc(C.mail || A.email) + ' avec ' + m.n + ' alerte' + (m.n > 1 ? 's' : '') + ' des 7 derniers jours.' : '✉ Aucune alerte e-mail sur les 7 derniers jours pour ces réglages.') + (w.preview ? '<pre class="al-pre">' + esc(w.preview) + '</pre>' : (C.wa && Object.keys(C.t).some(function (k) { return C.t[k].w; }) ? '<br>WhatsApp : aucune alerte sur les 7 derniers jours.' : ''));
            $('#alMsg').innerHTML = '<div class="ao-box">' + s + '</div>'; }); }); } };
    o.onchange = function (e) { var t = e.target; if (t.dataset.eh && t.value) { var eq = t.dataset.eh.split('|'), ek = eq[0] === 'm' ? 'hm' : 'hw'; C[ek][+eq[1]] = t.value; C[ek] = C[ek].filter(function (x, i, a) { return a.indexOf(x) === i; }).sort(); redraw(); return; } if (t.dataset.ah && t.value) { var hk = t.dataset.ah === 'm' ? 'hm' : 'hw'; if (C[hk].indexOf(t.value) < 0 && C[hk].length < 3) { C[hk].push(t.value); C[hk].sort(); } redraw(); } };
    o.oninput = function (e) { if (e.target.id === 'alWa' || e.target.id === 'alMail') plan(); };
    plan(); }
  function alNext(C, m, w) { try { var f = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Casablanca', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }), parts = {}, now = new Date();
      f.formatToParts(now).forEach(function (p) { parts[p.type] = p.value; }); var wd = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'].indexOf(parts.weekday) + 1, cur = parts.hour + ':' + parts.minute;
      var hasH = function (ch) { return Object.keys(C.t).some(function (k) { return C.t[k][ch] && !C.t[k].i; }); }; m = m && hasH('m'); w = w && hasH('w');
      var slots = []; if (m) C.hm.forEach(function (h) { slots.push([h, 'e-mail']); }); if (w) C.hw.forEach(function (h) { slots.push([h, 'WhatsApp']); }); if (!slots.length || wd < 1) return '';
      slots.sort(); for (var dd = 0; dd < 8; dd++) { var day = (wd - 1 + dd) % 7 + 1; if (C.days.indexOf(day) < 0) continue; for (var i = 0; i < slots.length; i++) if (dd > 0 || slots[i][0] > cur) return (dd === 0 ? 'aujourd\'hui' : dd === 1 ? 'demain' : AL_D[day - 1].toLowerCase() + '.') + ' à ' + slots[i][0] + ' (' + slots[i][1] + ')'; } } catch (e) {} return ''; }
  function profile() { var f = function (n, l, v, t) { return '<label>' + l + '<input name="' + n + '" value="' + esc(v || '') + '"' + (t ? ' ' + t : '') + '></label>'; };
    modal('<div style="display:flex;justify-content:space-between"><h2>Mon profil</h2><button class="ao-btn" type="button" data-x>✕</button></div><form id="fP" class="ao-f" style="margin-top:8px">' + f('nom', 'Nom', U.nom) + f('societe', 'Société', U.societe) + f('tel', 'Téléphone', U.tel) + f('ville', 'Ville', U.ville) + f('metier', 'Métier', U.metier) + f('ice', 'ICE de la société', U.ice, 'inputmode="numeric"') + '<label class="full" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="pAl" style="width:auto"' + (U.alert !== 0 ? ' checked' : '') + '> 🔔 Recevoir chaque matin par e-mail les nouveaux marchés de mes critères mémorisés' + (U.alert_crit ? '' : ' <small style="color:var(--muted)">(cliquez d\'abord « Mémoriser » dans le tableau de bord)</small>') + '</label><div class="full" style="font-size:13px"><a class="ao-btn sec-wa" href="#" onclick="this.href=window.__aoWa?window.__aoWa():\'https://wa.me/393337650586\'" target="_blank" rel="noopener">' + WAI + ' Suivre aussi sur WhatsApp</a></div><div class="full"><button class="ao-btn pri" type="submit">Enregistrer</button></div></form><div id="pMsg" class="ao-msg"></div>');
    bindX(); $('#fP').onsubmit = function (e) { e.preventDefault(); var al = $('#pAl') && $('#pAl').checked ? 1 : 0; api('profile', null, form(this)).then(function (j) { if (!j.ok) return j; return api('alert', null, { on: al }); }).then(function (j) { if (!j.ok) return msg($('#pMsg'), j.err); U = j.user; userBar(); msg($('#pMsg'), 'Profil enregistré.', true); }); }; }

  api('me').then(function (j) { FREE = j && j.free_until; U = j && j.user; if (!U && FREE) U = guestU(); /* accès libre : on entre directement, sans le bandeau « Entrer sans compte » */ show(); });
})();

/* Budget ouvert au format court (« 12,4 Md MAD », « 845 M MAD ») selon la langue, montant exact en infobulle */
function aoBud() { var el = document.getElementById('kBud'); if (!el) return; var v = window._aoBud;
  if (v == null) { el.textContent = '—'; el.removeAttribute('title'); return; }
  var lg = (window.DSLS_I18N && DSLS_I18N.get && DSLS_I18N.get()) || 'fr', loc = { fr: 'fr-FR', it: 'it-IT', en: 'en-GB', es: 'es-ES', ar: 'fr-FR' }[lg] || 'fr-FR';
  var U = { fr: ['Md', 'M', 'k'], it: ['Mld', 'Mln', 'k'], en: ['bn', 'M', 'k'], es: ['mil M', 'M', 'k'], ar: ['مليار', 'مليون', 'ألف'] }[lg] || ['Md', 'M', 'k'];
  var f = function (x, d) { return x.toLocaleString(loc, { maximumFractionDigits: d, minimumFractionDigits: 0 }); }, s;
  if (v >= 1e9) s = f(v / 1e9, 1) + ' ' + U[0]; else if (v >= 1e6) s = f(Math.round(v / 1e6), 0) + ' ' + U[1]; else if (v >= 1e3) s = f(Math.round(v / 1e3), 0) + ' ' + U[2]; else s = f(v, 0);
  el.textContent = s + ' '; var c = document.createElement('small'); c.className = 'ao-cur'; c.textContent = 'MAD'; el.appendChild(c); el.setAttribute('title', v.toLocaleString(loc, { maximumFractionDigits: 0 }) + ' MAD TTC'); }
try { window.addEventListener('dsls-lang', aoBud); } catch (e) {}

/* chiffres du haut : bandeaux Mini 3D en 2 colonnes, icône à gauche (choix n° 2, 2026-10-30) */
(function () { var IC = { kTot: '<path d="M4 6h16M4 12h16M4 18h10"/>', kOpen: '<path d="M7 11V7a5 5 0 0 1 9.6-2"/><rect x="5" y="11" width="14" height="10" rx="2"/>', kC7: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', kNew: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M10 14h6M13 11v6"/>', kBud: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>', kUpd: '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/>' };
  function go() { if (!document.getElementById('aoKpiCss')) { var st = document.createElement('style'); st.id = 'aoKpiCss'; st.textContent = "html body .ao-kpis{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important}html body .ao-kpis .ao-k{display:grid!important;grid-template-columns:38px minmax(0,1fr);grid-template-areas:'i l' 'i v';column-gap:9px;row-gap:1px;align-items:center;min-width:0;min-height:0!important;padding:4px 7px 4px 4px!important;border-radius:12px!important;color:#fff;background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24,inset 0 1px 0 rgba(255,255,255,.18)!important}html body .ao-kpis .k-ic{grid-area:i;width:38px;height:38px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(180deg,#5D6670,#434A53);box-shadow:0 3px 0 rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.4)}html body .ao-kpis .k-ic svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}html body .ao-kpis .ao-k span{grid-area:l;align-self:end;display:block;margin:0!important;font-size:9.5px!important;letter-spacing:.12em;text-transform:uppercase;color:#B9C0C9!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.2}html body .ao-kpis .ao-k b{grid-area:v;align-self:start;display:block;margin:0!important;font:800 15px/1.2 ui-monospace,'SF Mono',monospace!important;color:#fff!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html body .ao-kpis .ao-k b small{font-size:10px}html body .ao-kpis .ao-k--hot b{color:#F3A33A!important}html[data-theme=day] body .ao-kpis .ao-k{color:#1E252C;background:linear-gradient(180deg,#fff,#E9ECEF)!important;border-color:#C9CED6!important;box-shadow:0 4px 0 #AEB5BF!important}html[data-theme=day] body .ao-kpis .k-ic{background:linear-gradient(180deg,#fff,#E3E7EB);box-shadow:0 3px 0 rgba(0,0,0,.2),inset 0 1px 0 #fff}html[data-theme=day] body .ao-kpis .k-ic svg{stroke:#1E252C}html[data-theme=day] body .ao-kpis .ao-k span{color:#6B7480!important}html[data-theme=day] body .ao-kpis .ao-k b{color:#1E252C!important}html[data-theme=day] body .ao-kpis .ao-k--hot b{color:#C76A00!important}"; document.head.appendChild(st); }
    [].forEach.call(document.querySelectorAll('.ao-kpis .ao-k'), function (k) { if (k.querySelector('.k-ic')) return; var b = k.querySelector('b'), p = b && IC[b.id]; if (!p) return; var i = document.createElement('i'); i.className = 'k-ic'; i.setAttribute('aria-hidden', 'true'); i.innerHTML = '<svg viewBox="0 0 24 24">' + p + '</svg>'; k.insertBefore(i, k.firstChild); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); })();
/* résultats des marchés en bandeaux 3D « Mini 3D » : graphite la nuit, blanc en relief le jour (2026-10-30) */
(function () { if (document.getElementById('aoRow3d')) return;
  var P = 'html:root:root:not(#z1):not(#z2) body ', D = 'html:root:root[data-theme=day]:not(#z1):not(#z2) body ', st = document.createElement('style'); st.id = 'aoRow3d';
  var css = '@media(min-width:761px){' + P + 'table.ao-t{border-collapse:separate;border-spacing:0 10px}'
    + P + 'table.ao-t tr.r > td{background:linear-gradient(180deg,#4A525C,#353B43);border-top:1px solid #262B31;border-bottom:1px solid #262B31;box-shadow:0 4px 0 #1B1F24;color:#fff}'
    + P + 'table.ao-t tr.r > td:first-child{border-left:1px solid #262B31;border-radius:14px 0 0 14px}' + P + 'table.ao-t tr.r > td:last-child{border-right:1px solid #262B31;border-radius:0 14px 14px 0}'
    + P + 'table.ao-t tr.r:hover > td{background:linear-gradient(180deg,#535C67,#3B424A)}' + P + 'table.ao-t tr.r:active > td{transform:translateY(2px);box-shadow:0 2px 0 #1B1F24}'
    + D + 'table.ao-t tr.r > td{background:linear-gradient(180deg,#fff,#E9ECEF);border-color:#C9CED6;box-shadow:0 4px 0 #AEB5BF;color:#1E2329}' + D + 'table.ao-t tr.r:hover > td{background:linear-gradient(180deg,#fff,#F3F5F7)}}'
    + '@media(max-width:760px){' + P + 'table.ao-t tr.r{background:linear-gradient(180deg,#4A525C,#353B43);border:1px solid #262B31;border-radius:14px;box-shadow:0 4px 0 #1B1F24;margin:0 0 12px;overflow:hidden}'
    + P + 'table.ao-t tr.r > td{background:none;border-color:transparent}' + P + 'table.ao-t tr.r:active{transform:translateY(2px);box-shadow:0 2px 0 #1B1F24}'
    + D + 'table.ao-t tr.r{background:linear-gradient(180deg,#fff,#E9ECEF);border-color:#C9CED6;box-shadow:0 4px 0 #AEB5BF}}';
  st.textContent = css.replace(/([^;{}]+:[^;{}]+)(?=[;}])/g, '$1!important').replace(/@media\(([^)]*)\)!important/g, '@media($1)');
  (document.head || document.documentElement).appendChild(st); })();

/* Lieu : Région, Ville et Commune sur une seule ligne, 3 bandeaux de même largeur (PC et tablette) — 2 lignes de moins avant les résultats (2026-10-31) */
(function () { try { var st = document.createElement('style');
  st.textContent = '@media (min-width:640px){html body .d-crumb{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:9px 10px!important;align-items:stretch!important}'
    + 'html body .d-crumb>.d-geo{grid-column:1/-1!important}'
    + 'html body .d-crumb>.d-sw:not(.d-gh){width:auto!important;min-width:0!important}'
    + 'html body .d-crumb .d-tx b,html body .d-crumb .d-tx{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Fenêtres « Choisir les régions / villes / communes » : chaque choix = bandeau 3D — blanc le jour, graphite la nuit ; coché = orange du logo (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = 'html:not(#z1):not(#z2) ', D = 'html[data-theme="day"]:not(#z1):not(#z2) ', N = 'html:not([data-theme="day"]):not(#z1):not(#z2) ';
  st.textContent = A + '.cty-bx{border-radius:16px!important}'
    + A + '.cty-g{display:flex;flex-direction:column;gap:8px;padding-bottom:6px}'
    + A + '.cty-gh{margin-bottom:2px}'
    + A + '.cty-i{display:flex!important;align-items:center!important;gap:12px!important;min-height:46px;margin:0!important;padding:6px 14px!important;border-radius:12px!important;cursor:pointer;box-sizing:border-box}'
    + A + '.cty-i .cty-t{flex:1;min-width:0}' + A + '.cty-i em{font-style:normal;font-weight:800;font-size:12px;padding:2px 8px;border-radius:999px}'
    + A + '.cty-i input{width:20px;height:20px;accent-color:#F68A00;flex:none;margin:0}'
    + A + '.cty-i:active{transform:translateY(2px)}'
    + A + '.cty-i:has(input:checked){background:#F68A00!important;border-color:#F68A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important}'
    + A + '.cty-i:has(input:checked) em{background:rgba(0,0,0,.14)!important;color:#111!important;-webkit-text-fill-color:#111!important}'
    + A + '.cty-ok{background:#F68A00!important;border:1px solid #F68A00!important;box-shadow:0 4px 0 #C46A00!important;color:#111!important;border-radius:12px!important}'
    + A + '.cty-x,' + A + '.cty-all,' + A + '.cty-clr{border-radius:12px!important}'
    /* jour */
    + D + '.cty-bx{background:#EEF1F4!important;border:1px solid #D5DAE0!important;box-shadow:0 4px 0 #C9CED6,0 20px 50px rgba(30,37,44,.3)!important;color:#1E252C!important}'
    + D + '.cty-hd b,' + D + '.cty-gh b{color:#1E252C!important}'
    + D + '.cty-q{background:#fff!important;border:1px solid #C9CED6!important;box-shadow:inset 0 2px 4px rgba(30,37,44,.06)!important;color:#1E252C!important;border-radius:12px!important}'
    + D + '.cty-i{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
    + D + '.cty-i em{background:#EEF1F4;color:#5A636E}'
    + D + '.cty-x,' + D + '.cty-all,' + D + '.cty-clr{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
    + D + '.cty-ft{background:#EEF1F4!important;border-top:1px solid #D5DAE0!important}'
    + D + '.cty-i .cty-t,' + D + '.cty-i span,' + D + '.cty-x,' + D + '.cty-x *{color:#1E252C!important;-webkit-text-fill-color:#1E252C!important;opacity:1!important}'
    + D + '.cty-i em{background:#E3E7EB!important;color:#3A424C!important;-webkit-text-fill-color:#3A424C!important}' + D + '.cty-gh b,' + D + '.cty-gh{color:#1E252C!important;-webkit-text-fill-color:#1E252C!important;opacity:1!important}'
    + D + '.cty-i input:not(:checked){background:#fff!important;border-color:#AEB5BF!important}'
    + D + '.cty-gh{background:transparent!important;color:#1E252C!important;border:0!important}'
    + A + '.cty-i:has(input:checked) .cty-t,' + A + '.cty-i:has(input:checked) span{color:#111!important;-webkit-text-fill-color:#111!important}'
    + N + '.cty-i .cty-t,' + N + '.cty-i span{color:#fff!important;-webkit-text-fill-color:#fff!important;opacity:1!important}' + N + '.cty-gh{background:transparent!important}'
    /* nuit */
    + N + '.cty-bx{background:#2E343B!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24,0 20px 50px rgba(0,0,0,.5)!important;color:#fff!important}'
    + N + '.cty-i{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}'
    + N + '.cty-i em{background:rgba(255,255,255,.1);color:#E5E9EE}'
    + N + '.cty-x,' + N + '.cty-all,' + N + '.cty-clr{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Rechercher · Mon dépôt · Ma sélection sur une seule ligne, 3 bandeaux de même largeur, Mon dépôt au milieu (PC/tablette) (2026-10-31) */
(function () { try { var st = document.createElement('style');
  st.textContent = '@media (min-width:640px){html body .d-go2{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}'
    + 'html body .d-go2>#dGo{order:1!important;grid-column:auto!important}html body .d-go2>#dDep{order:2!important;grid-column:auto!important;width:auto!important}html body .d-go2>#dSel{order:3!important;grid-column:auto!important}'
    + 'html body .d-go2>button{min-width:0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Montant et Date limite de dépôt des offres côte à côte sur une seule ligne (PC) (2026-10-31) */
(function () { try { var st = document.createElement('style'), B = 'html body .d-box:has(>.d-pills)';
  st.textContent = '@media (min-width:1000px){' + B + '{flex-direction:row!important;flex-wrap:wrap!important;column-gap:16px!important}'
    + B + '>*{flex:0 0 100%!important;max-width:100%!important;box-sizing:border-box}'
    + B + '>.d-pills{flex:1 1 calc(50% - 8px)!important;max-width:calc(50% - 8px)!important;min-width:0!important;align-items:center!important}'
    + B + '>.d-pills>.d-l{flex:none!important;width:auto!important;max-width:120px!important;line-height:1.2!important}'
    + B + '>.d-pills>.d-pl{flex:1!important;min-width:0!important}}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Annonce · Procédure · Tri : la liste s'ouvre en bandeaux 3D (même fenêtre que les régions) au lieu de la liste grise du navigateur (2026-10-31) */
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function open(sel) {
    var sw = sel.closest('.d-sw'), lab = sw && sw.querySelector('.d-tx small, .d-tx i, .d-tx span'), title = (lab && lab.textContent.trim()) || 'Choisir';
    title = title.charAt(0).toUpperCase() + title.slice(1).toLowerCase();
    var o = document.createElement('div'); o.className = 'cty-ov ds-one';
    o.innerHTML = '<div class="cty-bx" role="dialog" aria-modal="true"><div class="cty-hd"><b>' + esc(title) + '</b><button type="button" class="cty-x" aria-label="Fermer">✕</button></div><div class="cty-l"><div class="cty-g">'
      + [].map.call(sel.options, function (op, i) { return '<label class="cty-i' + (op.disabled ? ' ds-off' : '') + '"><input type="radio" name="dsone" value="' + i + '"' + (i === sel.selectedIndex ? ' checked' : '') + (op.disabled ? ' disabled' : '') + '><span class="cty-t">' + esc(op.text) + '</span></label>'; }).join('')
      + '</div></div></div>';
    document.body.appendChild(o);
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('.cty-x')) o.remove(); });
    o.addEventListener('change', function (e) { var i = +e.target.value; if (sel.selectedIndex !== i) { sel.selectedIndex = i; sel.dispatchEvent(new Event('change', { bubbles: true })); sel.dispatchEvent(new Event('input', { bubbles: true })); } setTimeout(function () { o.remove(); }, 120); });
  }
  function hit(e) { var s = e.target && e.target.closest && e.target.closest('.d-crumb2 select, .d-annt select'); if (!s || s.disabled) return; e.preventDefault(); e.stopPropagation(); if (e.type !== 'keydown') open(s); else if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') open(s); }
  /* fenêtre ouverte : la molette / le doigt font défiler la liste, jamais la page derrière (2026-11-02) */
  /* téléphone : les fenêtres de choix s'ouvrent en plein écran ; on peut les réduire ou les fermer en glissant la poignée vers le bas (2026-11-02) */
  (function () { var st = document.createElement('style'), Q = 'html:root:root:not(#z1):not(#z2):not(#z3) body .cty-ov.ds-sh ';
    st.textContent = '@media all{' + Q + '.cty-bx{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:env(safe-area-inset-top,0px)!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;border-radius:18px 18px 0 0!important;transition:transform .22s ease;will-change:transform}'
      + Q + '.cty-bx.ds-drag{transition:none}' + Q + '.ds-grab{flex:none;display:flex;justify-content:center;align-items:center;height:22px;margin:0 0 -4px;cursor:grab;touch-action:none}'
      + Q + '.ds-grab i{display:block;width:46px;height:6px;border-radius:3px;background:#AEB5BF}' + Q + '.cty-hd{touch-action:none}' + Q + '.cty-l{flex:1 1 auto!important;max-height:none!important;height:auto!important;min-height:0!important}}'
      + '.cty-ov:not(.ds-sh) .ds-grab{display:none!important}';
    (document.head || document.documentElement).appendChild(st);
    function tab() { var c = false; try { c = matchMedia('(pointer:coarse)').matches; } catch (e) {} return c || window.innerWidth < 700; }
    function full(on) { try { if (window.parent !== window) window.parent.postMessage({ dsSheet: on ? 1 : 0 }, location.origin); } catch (e) {} }
    function sheet(o) { if (o.__sh || !tab()) return; var bx = o.querySelector('.cty-bx'); if (!bx) return; o.__sh = 1; o.classList.add('ds-sh'); full(true);
      var g = document.createElement('div'); g.className = 'ds-grab'; g.innerHTML = '<i></i>'; bx.insertBefore(g, bx.firstChild);
      var y0 = 0, dy = 0, base = 0, on = false, H = function () { return bx.getBoundingClientRect().height || window.innerHeight; };
      function set(v) { bx.style.transform = v ? 'translateY(' + v + 'px)' : ''; }
      function down(e) { if (e.target.closest && e.target.closest('button,input,a')) return; var t = e.touches ? e.touches[0] : e; on = true; y0 = t.clientY; dy = 0; bx.classList.add('ds-drag'); }
      function move(e) { if (!on) return; var t = e.touches ? e.touches[0] : e; dy = t.clientY - y0; set(Math.max(0, base + dy)); if (e.cancelable) e.preventDefault(); }
      function up() { if (!on) return; on = false; bx.classList.remove('ds-drag'); var v = Math.max(0, base + dy), h = H();
        if (v > h * 0.72) { set(h); setTimeout(function () { o.remove(); }, 200); return; }
        base = v > h * 0.25 ? Math.round(h * 0.45) : 0; set(base); }
      [g, bx.querySelector('.cty-hd')].forEach(function (el) { if (!el) return; el.addEventListener('touchstart', down, { passive: true }); el.addEventListener('mousedown', down); });
      document.addEventListener('touchmove', move, { passive: false }); document.addEventListener('mousemove', move);
      document.addEventListener('touchend', up); document.addEventListener('mouseup', up);
      g.addEventListener('click', function () { if (base) { base = 0; set(0); } }); }
    function scan() { [].forEach.call(document.querySelectorAll('.cty-ov'), sheet); if (!document.querySelector('.cty-ov.ds-sh')) full(false); }
    try { new MutationObserver(scan).observe(document.body || document.documentElement, { childList: true }); } catch (e) {} })();
  (function () { var st = document.createElement('style'); st.textContent = 'html body #aoRows td.lim .ao-dr{flex:none!important}html body #aoRows .ao-dt{display:block;min-width:0}html body #aoRows .ao-dt > small{display:inline;margin-inline-start:8px!important}html body #aoRows .ao-dlb{display:block;font:700 10.5px/1.2 system-ui,sans-serif;font-style:normal;letter-spacing:.02em;opacity:.65;margin-bottom:2px}html body #aoRows .ao-dt > .ao-stb{display:block!important;width:max-content;margin:5px 0 0!important}html[data-theme=day] body #aoRows .ao-stb.pause{background:#E3E7EB!important;color:#3A424C!important}'; (document.head || document.documentElement).appendChild(st); })();
  /* alertes : « Quand » = deux choix clairs, ⚡ Tout de suite (vérifié toutes les 10 min) ou 🕘 Aux heures (2026-11-02) */
  (function () { var st = document.createElement('style'), A = 'html:not(#z1):not(#z2):not(#z3) body ';
    st.textContent = A + '.al-qs{display:flex;flex-direction:column;gap:4px;align-self:center;min-width:0}'
      + A + '.al-q2{height:28px;border-radius:9px;padding:0 7px;font:800 11px/1 system-ui,-apple-system,sans-serif;white-space:nowrap;cursor:pointer;border:1px solid #C9CED6;background:linear-gradient(180deg,#fff,#E9ECEF);box-shadow:0 2px 0 #AEB5BF;color:#5B636D;text-align:start}'
      + A + '.al-cb.al-i.on{background:linear-gradient(180deg,#FF9A1A,#F68A00)!important;border:1px solid #D97400!important;box-shadow:0 3px 0 #B86200!important;color:#fff!important}' + A + '.al-q2.on{border-color:#167A4E;background:linear-gradient(180deg,#25B572,#1C9460);box-shadow:0 2px 0 #0F5C3A;color:#fff}'
      + A + '.al-q2:active{transform:translateY(1px);box-shadow:none}'
      + 'html:not([data-theme=day]) body .al-q2:not(.on){border-color:#262B31;background:linear-gradient(180deg,#4A525C,#353B43);box-shadow:0 2px 0 #1B1F24;color:#E3E7EC}';
    (document.head || document.documentElement).appendChild(st); })();
  /* loupe noire bien visible (champ mots-clés + Rechercher) (2026-11-02) */
  (function () { var st = document.createElement('style'); st.textContent = 'html body .d-qb i.d-mgi{color:#111!important;display:grid;place-items:center}html:not([data-theme=day]) body .d-qb i.d-mgi{color:#fff!important}html body .d-qb i.d-mgi .ds-mg{width:22px;height:22px}html body #dGo{display:inline-flex!important;flex-direction:row!important;align-items:center;justify-content:center;gap:8px}html body #dGo .ds-mg{flex:none;width:20px;height:20px}html[data-theme=day] body #dGo .ds-mg{color:#111}'; (document.head || document.documentElement).appendChild(st); })();
  document.addEventListener('wheel', function (e) { var o = e.target && e.target.closest && e.target.closest('.cty-ov'); if (!o) return; var l = o.querySelector('.cty-l'); if (!l) { e.preventDefault(); return; }
    var dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY; if (!l.contains(e.target)) { e.preventDefault(); l.scrollTop += dy; return; }
    if ((dy < 0 && l.scrollTop <= 0) || (dy > 0 && l.scrollTop + l.clientHeight >= l.scrollHeight - 1)) e.preventDefault(); }, { passive: false });
  (function () { var st = document.createElement('style'); st.textContent = '.cty-ov{overscroll-behavior:contain;touch-action:none}.cty-ov .cty-l{overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch}'; (document.head || document.documentElement).appendChild(st); })();
  document.addEventListener('mousedown', hit, true);
  document.addEventListener('touchend', hit, { capture: true, passive: false });
  document.addEventListener('keydown', function (e) { if (e.target && e.target.matches && e.target.matches('.d-crumb2 select, .d-annt select') && /^(Enter| |ArrowDown|ArrowUp)$/.test(e.key)) { e.preventDefault(); open(e.target); } }, true);
  try { var st = document.createElement('style'); st.textContent = '.ds-one .cty-i.ds-off{opacity:.5;cursor:default}.ds-one .cty-i input[type=radio]{width:18px;height:18px;accent-color:#F68A00}.ds-one .cty-bx{max-width:460px;height:auto!important;max-height:86vh!important}.ds-one .cty-l{flex:none!important;max-height:calc(86vh - 70px);overflow:auto}'; document.head.appendChild(st); } catch (e) {}
})();

/* Barre de recherche en 2 bandeaux 3D : lieu (gauche) + mots-clés (droite) (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = 'html body ', D = 'html[data-theme="day"] body ', N = 'html:not([data-theme="day"]) body ';
  st.textContent = A + '.d-qq{display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:1 1 100%;width:100%;min-width:0}@media(max-width:640px){' + A + '.d-qq{grid-template-columns:1fr}}'
    + A + '.d-qb{position:relative;display:flex;align-items:center;gap:10px;min-width:0;height:48px;padding:0 12px 0 6px;border-radius:14px;box-sizing:border-box;cursor:text}'
    + A + '.d-qb>i{flex:none;width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:18px}'
    + 'html body .d-qq .d-qb input,html body .d-qq .d-qb input:focus{flex:1;min-width:0;height:100%!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;outline:0!important;font-family:\'Space Grotesk\',system-ui,sans-serif!important;font-weight:600!important;font-size:14px!important;letter-spacing:0!important;padding:0!important;margin:0!important}'
    + A + '.d-qb:focus-within{border-color:#F68A00!important;box-shadow:0 3px 0 #C46A00,0 0 0 3px rgba(246,138,0,.18)!important}'
    + A + '.dPlL{position:absolute;left:0;right:0;top:calc(100% + 8px);z-index:60;padding:8px;border-radius:14px;display:flex;flex-direction:column;gap:7px;max-height:60vh;overflow:auto}'
    + A + '.dPlL[hidden]{display:none!important}'
    + A + '.dPlL,' + A + '.dPlL *{font-family:\'Space Grotesk\',system-ui,sans-serif!important}' + A + '.dPlI{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:7px 12px;border-radius:12px;cursor:pointer;font:inherit}'
    + A + '.dPlI i{font-style:normal;font-size:18px}' + A + '.dPlI span{flex:1;min-width:0;display:flex;flex-direction:column}' + A + '.dPlI b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' + A + '.dPlI small{font-size:11.5px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + A + '.dPlI em{font-style:normal;font-weight:800;font-size:12px;padding:2px 8px;border-radius:999px}' + A + '.dPlI:hover,' + A + '.dPlI:focus{border-color:#F68A00!important}' + A + '.dPlE{padding:10px;opacity:.7}'
    + D + '.d-qb,' + D + '.dPlI{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
    + D + '.d-qb input{color:#1E252C!important}' + D + '.d-qb>i{background:#fff;border:1px solid #D5DAE0;box-shadow:0 2px 0 #C9CED6}'
    + D + '.dPlL{background:#EEF1F4;border:1px solid #D5DAE0;box-shadow:0 4px 0 #C9CED6,0 16px 36px rgba(30,37,44,.22)}' + D + '.dPlI em{background:#E3E7EB;color:#3A424C}'
    + N + '.d-qb,' + N + '.dPlI{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}'
    + N + '.d-qb input{color:#fff!important}' + N + '.d-qb>i{background:#2E343B;border:1px solid #262B31;box-shadow:0 2px 0 #1B1F24}'
    + N + '.dPlL{background:#2E343B;border:1px solid #262B31;box-shadow:0 4px 0 #1B1F24,0 16px 36px rgba(0,0,0,.5)}' + N + '.dPlI em{background:rgba(255,255,255,.1);color:#E5E9EE}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Calendrier en 3D (champs « du / au » de la date limite) à la place du calendrier du navigateur — jour blanc, nuit graphite, jour choisi orange (2026-10-31) */
(function () {
  var MO = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], WD = ['lu', 'ma', 'me', 'je', 've', 'sa', 'di'];
  function p2(n) { return (n < 10 ? '0' : '') + n; } function iso(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function set(inp, v) { inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); }
  function open(inp) {
    var cur = inp.value ? new Date(inp.value + 'T12:00:00') : null, today = new Date(), view = new Date((cur || today).getFullYear(), (cur || today).getMonth(), 1);
    var lab = (inp.getAttribute('aria-label') || 'Date').replace('Date limite du', 'Date limite — du').replace('Date limite au', 'Date limite — au');
    var o = document.createElement('div'); o.className = 'cty-ov ds-cal'; document.body.appendChild(o);
    function draw() {
      var y = view.getFullYear(), m = view.getMonth(), first = (new Date(y, m, 1).getDay() + 6) % 7, start = new Date(y, m, 1 - first), cells = '';
      for (var i = 0; i < 42; i++) { var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), v = iso(d);
        cells += '<button type="button" class="dc-d' + (d.getMonth() !== m ? ' dc-out' : '') + (v === iso(today) ? ' dc-now' : '') + (cur && v === iso(cur) ? ' dc-on' : '') + '" data-v="' + v + '">' + d.getDate() + '</button>'; }
      var _pb = o.querySelector('.cty-bx'), _ps = _pb && _pb.getAttribute('style');
      o.innerHTML = '<div class="cty-bx dc-bx" role="dialog" aria-modal="true"><div class="cty-hd"><b>' + lab + '</b><button type="button" class="cty-x" aria-label="Fermer">✕</button></div>'
        + '<div class="dc-nav"><button type="button" class="dc-b" data-mv="-1" aria-label="Mois précédent">‹</button><b>' + MO[m] + ' ' + y + '</b><button type="button" class="dc-b" data-mv="1" aria-label="Mois suivant">›</button></div>'
        + '<div class="dc-g">' + WD.map(function (w) { return '<i>' + w + '</i>'; }).join('') + cells + '</div>'
        + '<div class="cty-ft"><button type="button" class="cty-clr dc-clr">Effacer</button><button type="button" class="cty-ok dc-today">Aujourd\'hui</button></div></div>'; if (_ps) o.querySelector('.cty-bx').setAttribute('style', _ps); }
    draw();
    o.addEventListener('click', function (e) { var t = e.target;
      if (t === o || t.closest('.cty-x')) { o.remove(); return; }
      var mv = t.closest('[data-mv]'); if (mv) { view = new Date(view.getFullYear(), view.getMonth() + (+mv.dataset.mv), 1); draw(); return; }
      var d = t.closest('.dc-d'); if (d) { o.remove(); set(inp, d.dataset.v); return; }
      if (t.closest('.dc-clr')) { o.remove(); set(inp, ''); return; }
      if (t.closest('.dc-today')) { o.remove(); set(inp, iso(today)); } }); }
  function hit(e) { var i = e.target && e.target.closest && e.target.closest('#aoDash input[type=date]'); if (!i) return; e.preventDefault(); e.stopPropagation(); open(i); }
  document.addEventListener('mousedown', hit, true); document.addEventListener('touchend', hit, { capture: true, passive: false });
  try { var st = document.createElement('style'), A = 'html body ', D = 'html[data-theme="day"] body ', N = 'html:not([data-theme="day"]) body ';
    st.textContent = A + '.ds-cal .dc-bx{max-width:380px!important;height:auto!important}'
      + A + '.dc-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:4px 0 10px}' + A + '.dc-nav b{font-size:15px;text-transform:capitalize}'
      + A + '.dc-b{width:40px;height:40px;border-radius:12px;font-size:22px;font-weight:800;cursor:pointer;line-height:1}'
      + A + '.dc-g{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-bottom:10px}' + A + '.dc-g i{font-style:normal;text-align:center;font-size:11.5px;font-weight:800;text-transform:uppercase;opacity:.65;padding:2px 0}'
      + A + '.dc-d{height:40px;border-radius:10px;font:700 14px/1 inherit;cursor:pointer;padding:0}' + A + '.dc-d.dc-out{opacity:.4}' + A + '.dc-d:active,' + A + '.dc-b:active{transform:translateY(2px)}'
      + A + '.dc-d.dc-now{outline:2px solid #F68A00;outline-offset:-2px}'
      + A + '.dc-d.dc-on{background:#F68A00!important;border-color:#F68A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important;opacity:1}'
      + D + '.dc-d,' + D + '.dc-b{background:linear-gradient(180deg,#fff,#E9ECEF);border:1px solid #C9CED6;box-shadow:0 3px 0 #AEB5BF;color:#1E252C}' + D + '.dc-nav b,' + D + '.dc-g i{color:#1E252C}'
      + N + '.dc-d,' + N + '.dc-b{background:linear-gradient(180deg,#4A525C,#353B43);border:1px solid #262B31;box-shadow:0 3px 0 #1B1F24;color:#fff}' + N + '.dc-nav b,' + N + '.dc-g i{color:#fff}';
    document.head.appendChild(st); } catch (e) {}
})();

/* Fenêtres de choix (régions, villes, communes, pays, annonce, procédure, tri, calendrier) : plus de voile ni de flou — la page reste visible ;
   sur PC la liste s'ouvre juste sous le bandeau cliqué (2026-10-31) */
(function () {
  var anc = null;
  document.addEventListener('mousedown', function (e) { var a = e.target && e.target.closest && e.target.closest('.d-sw, .d-pin, .d-pill, .d-tile, [data-dy]'); if (a) anc = a; }, true);
  function place(ov) { var bx = ov.querySelector('.cty-bx'); if (!bx) return;
    if (window.innerWidth < 760 || !anc || !document.body.contains(anc)) { anc = null; return; }
    var r0 = anc.getBoundingClientRect(); if (r0.top < 380 && window.innerHeight - r0.bottom < 380) window.scrollBy(0, r0.top - 110);
    var r = anc.getBoundingClientRect(), W = Math.max(360, Math.min(520, r.width)), L = Math.min(Math.max(10, r.left), window.innerWidth - W - 10), below = window.innerHeight - r.bottom - 20, above = r.top - 20, T, H;
    if (below >= 360 || below >= above) { T = r.bottom + 8; H = Math.min(600, below); } else { H = Math.min(600, above); T = r.top - 8 - H; bx.style.maxHeight = H + 'px'; requestAnimationFrame(function () { var h = bx.getBoundingClientRect().height; bx.style.top = Math.max(10, r.top - 8 - h) + 'px'; }); }
    ov.classList.add('ds-anch'); bx.style.position = 'fixed'; bx.style.left = L + 'px'; bx.style.top = T + 'px'; bx.style.width = W + 'px'; bx.style.maxHeight = Math.max(260, H) + 'px'; anc = null; }
  new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && n.classList.contains('cty-ov')) requestAnimationFrame(function () { place(n); }); }); }); }).observe(document.body, { childList: true });
  /* le calendrier redessine son contenu : garder la position */
  try { var st = document.createElement('style');
    st.textContent = 'html:root:root:not(#z1):not(#z2):not(#z3) body .cty-ov,html:root:root:not(#z1):not(#z2):not(#z3) .cty-ov{background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}'
      + '@media(max-width:759px){html:root:root:not(#z1):not(#z2):not(#z3) body .cty-ov{background:rgba(15,18,22,.18)!important}}'
      + 'html body .cty-ov.ds-anch{display:block!important}'
      + 'html body .cty-ov.ds-anch .cty-bx{height:auto!important;max-width:none!important;border-radius:16px!important;margin:0!important}'
      + 'html body .cty-ov.ds-anch .cty-l{flex:1 1 auto;min-height:0;overflow:auto}'
      + 'html[data-theme="day"] body .cty-ov .cty-bx{box-shadow:0 4px 0 #C9CED6,0 18px 44px rgba(30,37,44,.28)!important}';
    document.head.appendChild(st); } catch (e) {}
})();

/* Date limite : champs « du / au » sur la même ligne que ≤ 3 j · ≤ 7 j · ≤ 15 j · ≤ 30 j · Dates, à droite, en bandeaux 3D (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = 'html:not(#z1):not(#z2) body ', D = 'html[data-theme="day"]:not(#z1):not(#z2) body ', N = 'html:not([data-theme="day"]):not(#z1):not(#z2) body ';
  st.textContent = '@media (min-width:700px){' + A + '.d-pills:has(>.d-pin){flex-wrap:nowrap!important;align-items:center!important}'
    + A + '.d-box:has(>.d-pills) > .d-pills:has(>.d-pin){flex:0 0 100%!important;max-width:100%!important}'
    + A + '.d-pills>.d-pin{flex:1 1 auto!important;min-width:0!important;margin:0 0 0 12px!important;width:auto!important}'
    + A + '.d-pills>.d-pl{flex:none!important}}'
    + A + '.d-pin{display:flex!important;align-items:center!important;gap:8px!important}'
    + A + '.d-pin .d-hint{flex:none;font-weight:700}'
    + A + '.d-pin input[type=date]{flex:1 1 0!important;min-width:120px!important;height:40px!important;border-radius:12px!important;padding:0 12px!important;font:700 14px/1 inherit!important;cursor:pointer!important;box-sizing:border-box!important}'
    + D + '.d-pin input[type=date]{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
    + N + '.d-pin input[type=date]{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important;color-scheme:dark}'
    + A + '.d-pin input[type=date]:focus{border-color:#F68A00!important;outline:0!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* « Mes alertes » en bandeaux 3D : chaque alerte = un bandeau, cases, boutons, heures et jours en relief — jour blanc, nuit graphite (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = 'html:not(#z1):not(#z2) body ', D = 'html[data-theme="day"]:not(#z1):not(#z2) body ', N = 'html:not([data-theme="day"]):not(#z1):not(#z2) body ',
    W = ['linear-gradient(180deg,#fff,#E9ECEF)', '#C9CED6', '#AEB5BF', '#1E252C'], G = ['linear-gradient(180deg,#4A525C,#353B43)', '#262B31', '#1B1F24', '#fff'];
  function t3(R, c, sel) { return sel.map(function (s) { return R + s; }).join(',') + '{background:' + c[0] + '!important;border:1px solid ' + c[1] + '!important;box-shadow:0 3px 0 ' + c[2] + '!important;color:' + c[3] + '!important}'; }
  var TILE = ['.al-crit', '.al-lb', '.al-q:not(.on)', '.al-ch:not(.on)', '.al-ft .ao-btn:not(.pri)', '.al-crit .ao-btn', '.al-exit', '.al-add', '.al-dst input', '.al-plan'];
  var css = A + '.al-grid{row-gap:8px!important;align-items:stretch!important}'
    + A + '.al-lb{display:flex!important;flex-direction:column;justify-content:center;padding:6px 12px!important;border-radius:12px!important;min-height:44px;box-sizing:border-box}'
    + A + '.al-cb{width:40px!important;height:40px!important;border-radius:11px!important;align-self:center;justify-self:center;font-size:18px!important;font-weight:900!important}'
    + A + '.al-cb:not(.on){color:transparent!important}'
    + A + '.al-cb.al-m.on{background:linear-gradient(180deg,#5B8DEF,#3E6FD6)!important;border:1px solid #3560BD!important;box-shadow:0 3px 0 #2A4E9C!important;color:#fff!important}'
    + A + '.al-cb.al-w.on{background:linear-gradient(180deg,#34C76F,#22A957)!important;border:1px solid #1E9A4E!important;box-shadow:0 3px 0 #16793C!important;color:#fff!important}'
    + A + '.al-q,' + A + '.al-ch,' + A + '.al-ft .ao-btn,' + A + '.al-crit .ao-btn,' + A + '.al-exit,' + A + '.al-add{border-radius:12px!important}'
    + A + '.al-q{align-self:center;height:40px}'
    + A + '.al-q.on,' + A + '.al-ch.on,' + A + '.al-ft .ao-btn.pri{background:#F68A00!important;border:1px solid #F68A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important}'
    + A + '.al-ch{min-width:52px;height:36px}'
    + A + '.al-crit{border-radius:14px!important;padding:10px 12px!important}'
    + A + '.al-dst input{border-radius:12px!important;height:42px!important;box-shadow:inset 0 2px 4px rgba(30,37,44,.08)!important}'
    + A + '.al-plan{border-radius:14px!important}'
    + A + '.al-h{border-radius:12px!important;box-shadow:0 3px 0 rgba(0,0,0,.25)!important}'
    + A + '.al-cb:active,' + A + '.al-q:active,' + A + '.al-ch:active,' + A + '.al .ao-btn:active,' + A + '.al-add:active{transform:translateY(2px)}';
  css += t3(D, W, TILE) + t3(D, W, ['.al-cb:not(.on)']) + t3(N, G, TILE) + t3(N, G, ['.al-cb:not(.on)']);
  css += D + '.al-md,' + D + '.ao-md.al-md{background:#EEF1F4!important;border:1px solid #D5DAE0!important;box-shadow:0 4px 0 #C9CED6,0 20px 50px rgba(30,37,44,.3)!important}'
    + N + '.al-md,' + N + '.ao-md.al-md{background:#2E343B!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24,0 20px 50px rgba(0,0,0,.5)!important}'
    + D + '.al-exit,' + D + '.al-exit *{color:#1E252C!important;-webkit-text-fill-color:#1E252C!important;opacity:1!important}' + N + '.al-exit{color:#fff!important;-webkit-text-fill-color:#fff!important}' + D + '.al-dst input{background:#fff!important}' + N + '.al-dst input{background:#262B31!important}'
    + D + '.al-plan{background:#fff!important}' + D + '.al-lb small,' + D + '.al small{color:#5A636E!important}' + N + '.al-lb small{color:#C5CCD5!important}';
  st.textContent = css; (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Date limite : « du / au » toujours visibles, petits, sur la même ligne que ≤ 3 j … ≤ 30 j (le bouton « Dates » n'est plus utile) ;
   Montant 42 % · Date limite 58 % côte à côte sur PC (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = 'html:not(#z1):not(#z2):not(#z3) body ', B = A + '.d-box:has(>.d-pills)';
  st.textContent = A + '.d-pills [data-dy="x"]{display:none!important}'
    + '@media (min-width:1250px){' + B + '>.d-pills{flex:1 1 calc(42% - 8px)!important;max-width:calc(42% - 8px)!important}'
    + B + '>.d-pills:has(>.d-pin),' + B + '>.d-pills:has(>.d-pin)~.d-pills,' + B + '>.d-pills:nth-of-type(n){}'
    + B + '>.d-pills:has(>.d-pin){flex:1 1 calc(58% - 8px)!important;max-width:calc(58% - 8px)!important}}'
    + '@media (min-width:700px) and (max-width:1249px){' + B + '>.d-pills{flex:0 0 100%!important;max-width:100%!important}}'
    + '@media (min-width:700px){' + A + '.d-pills:has(>.d-pin){flex-wrap:nowrap!important}'
    + A + '.d-pills>.d-pin{flex:none!important;margin:0 0 0 10px!important;gap:6px!important}'
    + A + '.d-pin input[type=date]{flex:none!important;width:128px!important;min-width:0!important;height:34px!important;padding:0 8px!important;font-size:12.5px!important;border-radius:10px!important}'
    + A + '.d-pills>.d-l{margin-right:6px!important;text-align:left!important}}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Chiffres (Marchés, Ouverts…) : même hauteur que le bandeau « Appels d'offres Maroc », alignés haut et bas (PC) (2026-10-31) */
(function () { try { var st = document.createElement('style');
  st.textContent = '@media (min-width:900px){html body .ao-h{align-items:stretch!important}html body .ao-h>.ao-kpis{align-self:stretch!important;grid-template-rows:repeat(3,1fr)!important;align-content:stretch!important}html body .ao-h>.ao-kpis>.ao-k{height:auto!important;min-height:0!important}}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Fiche d'un marché : fenêtre, informations, boutons et encadré D-SLS en bandeaux 3D — jour blanc, nuit graphite, contour orange (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = 'html:not(#z1):not(#z2):not(#z3) body #aoOv ', D = 'html[data-theme="day"]:not(#z1):not(#z2):not(#z3) body #aoOv ', N = 'html:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body #aoOv ';
  st.textContent = A + '.ao-md:not(.al-md){border:2px solid #F68A00!important;border-radius:18px!important}'
    + D + '.ao-md:not(.al-md){background:#EEF1F4!important;box-shadow:0 5px 0 #C46A00,0 20px 50px rgba(30,37,44,.3)!important}'
    + N + '.ao-md:not(.al-md){background:#2E343B!important;box-shadow:0 5px 0 #8A4F00,0 20px 50px rgba(0,0,0,.5)!important}'
    + A + '.meta{gap:8px!important}' + A + '.meta>div{border-radius:12px!important;padding:8px 10px!important}'
    + D + '.meta>div{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
    + N + '.meta>div{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}'
    + A + '.ao-btn{border-radius:12px!important}' + A + '.ao-btn:active{transform:translateY(2px)}'
    + D + '.ao-btn:not(.pri){background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
    + N + '.ao-btn:not(.pri){background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}'
    + A + '.ao-btn.pri{background:#F68A00!important;border:1px solid #F68A00!important;box-shadow:0 3px 0 #C46A00!important;color:#111!important}'
    + A + '.ao-box{border-radius:14px!important}'
    + D + '.ao-box{background:#fff!important;border:1px solid #D5DAE0!important;box-shadow:0 4px 0 #C9CED6!important}'
    + N + '.ao-box{background:#353B43!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24!important}'
    + A + '.ao-box.ao-dsls{border:2px solid #F68A00!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* Secteurs (Filtrer par activité) : chaque activité en bouton 3D, mêmes dimensions — jour blanc, nuit graphite ; activité choisie verte en relief ; familles en cartes 3D (2026-10-31) */
(function () { try { var st = document.createElement('style'), A = 'html:not(#z1):not(#z2):not(#z3) body ', D = 'html[data-theme="day"]:not(#z1):not(#z2):not(#z3) body ', N = 'html:not([data-theme="day"]):not(#z1):not(#z2):not(#z3) body ';
  st.textContent = A + '.ao-fam{border-radius:14px!important}'
    + D + '.ao-fam{background:#fff!important;border:1px solid #D5DAE0!important;box-shadow:0 4px 0 #C9CED6!important}'
    + N + '.ao-fam{background:#353B43!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24!important}'
    + A + '.ao-sec-g{gap:7px!important}' + A + '.ao-sc{border-radius:10px!important;margin-bottom:2px}'
    + D + '.ao-sc:not(.on){background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
    + N + '.ao-sc:not(.on){background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}'
    + D + '.ao-sc.on{background:linear-gradient(180deg,#25B572,#1C9460)!important;border:1px solid #167A4E!important;box-shadow:0 4px 0 #0F5C3A!important;color:#fff!important;-webkit-text-fill-color:#fff!important}'
    + N + '.ao-sc.on{background:linear-gradient(180deg,#25B572,#1C9460)!important;border:1px solid #167A4E!important;box-shadow:0 4px 0 #0A3F28!important;color:#fff!important;-webkit-text-fill-color:#fff!important}'
    + A + '.ao-sc.on span,' + A + '.ao-sc.on em{color:#fff!important;-webkit-text-fill-color:#fff!important}' + A + '.ao-sc.on span{font-weight:700!important}'
    + A + '.ao-sc.on::after{content:"✓";flex:none;display:inline-grid;place-items:center;width:22px;height:22px;margin-left:8px;border-radius:50%;border:2px solid #fff;background:rgba(255,255,255,.22);color:#fff;font-size:13px;font-weight:800;line-height:1}'
    + A + '.ao-fam-h .ao-lnk{margin-left:auto;text-decoration:none!important;font:700 13.5px \'Space Grotesk\',system-ui,sans-serif!important;padding:7px 13px!important;border-radius:12px!important;cursor:pointer;white-space:nowrap}'
    + D + '.ao-fam-h .ao-lnk{background:linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important;-webkit-text-fill-color:#1E252C!important}'
    + N + '.ao-fam-h .ao-lnk{background:linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important;-webkit-text-fill-color:#fff!important}'
    + A + '.ao-fam-h .ao-lnk:active{transform:translateY(3px);box-shadow:none!important}'
    + A + '.ao-sc:active{transform:translateY(2px)}'
    + A + '.ao-pick{border-radius:999px!important}'
    + D + '.ao-pick{background:linear-gradient(180deg,#F0FAF4,#DDF1E5)!important;border:1px solid #1F9D63!important;box-shadow:0 3px 0 #16794A!important;color:#1E252C!important;-webkit-text-fill-color:#1E252C!important}'
    + D + '.ao-pick em{background:#1F9D63!important;color:#fff!important;-webkit-text-fill-color:#fff!important}' + D + '.ao-pick i{color:#B42318!important;-webkit-text-fill-color:#B42318!important}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* iPhone (≤ 760 px) : même travail que sur PC — dates « du / au » en 3D avec le calendrier D-SLS, Rechercher / Mon dépôt / Ma sélection sur une ligne,
   titre + « i » sur une seule ligne, pays et continents jamais coupés (2026-10-31) */
(function () {
  document.addEventListener('touchstart', function (e) { var i = e.target && e.target.closest && e.target.closest('#aoDash input[type=date]'); if (i) i.readOnly = true; }, { capture: true, passive: true });
  try { var st = document.createElement('style'), A = 'html:root body ', D = 'html[data-theme="day"]:root body ', N = 'html:not([data-theme="day"]):root body ',
      G = 'html:root:root:not(#z1):not(#z2):not(#z3) body ', I = '#aoDash .d-pin input[type=date]',
      ic = function (c) { return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>') + '")'; };
    st.textContent = '@media(max-width:760px){'
      + A + I + '{-webkit-appearance:none!important;appearance:none!important;height:44px!important;min-height:44px!important;padding:0 36px 0 12px!important;text-align:left!important;border-radius:12px!important;font:700 14px/44px system-ui,-apple-system,sans-serif!important;background-repeat:no-repeat!important;background-position:right 10px center,0 0!important;background-size:18px 18px,100% 100%!important}'
      + A + I + '::-webkit-date-and-time-value{text-align:left;line-height:44px}' + A + I + '::-webkit-calendar-picker-indicator{display:none}'
      + D + I + '{background-image:' + ic('#5A636E') + ',linear-gradient(180deg,#fff,#E9ECEF)!important;border:1px solid #C9CED6!important;box-shadow:0 3px 0 #AEB5BF!important;color:#1E252C!important}'
      + N + I + '{background-image:' + ic('#E5E9EE') + ',linear-gradient(180deg,#4A525C,#353B43)!important;border:1px solid #262B31!important;box-shadow:0 3px 0 #1B1F24!important;color:#fff!important}'
      + A + '#aoDash .d-go2{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}'
      + A + '#aoDash .d-go2 #dGo{order:1!important}' + A + '#aoDash .d-go2 #dDep{order:2!important;grid-column:auto!important;width:100%!important}' + A + '#aoDash .d-go2 #dSel{order:3!important}'
      + A + '#aoDash .d-go2 #dGo,' + A + '#aoDash .d-go2 #dDep,' + A + '#aoDash .d-go2 #dSel{white-space:normal!important;text-overflow:clip!important;font-size:13.5px!important;line-height:1.15!important;min-height:54px!important;padding:6px 4px!important;gap:4px!important;flex-wrap:wrap!important;text-align:center!important}'
      + A + '.aoh .aoh-bar{flex-wrap:nowrap!important;gap:8px!important;align-items:center!important}' + A + '.aoh .aoh-t{font-size:clamp(17px,5.4vw,22px)!important;white-space:nowrap!important;min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important;margin:0!important}'
      + A + '.aoh .aoh-free{flex:none!important;font-size:10px!important;padding:4px 7px!important}' + A + '.aoh .aoh-sp{flex:1 1 0!important;min-width:0!important}' + A + '.aoh .aoh-i{flex:0 0 38px!important;width:38px!important;min-width:38px!important;height:38px!important;margin:0!important;padding:0!important}' + A + '.aoh .aoh-fl{flex:none!important}'
      + G + '.d-geo .g-t:not(.gp-r){flex:0 0 auto!important;width:max-content!important;max-width:none!important}' + G + '.d-geo .g-t span{overflow:visible!important;text-overflow:clip!important;flex:none!important}'
      + A + I + '{min-width:0!important;flex:1 1 0!important;width:0!important}' + A + '#aoDash .d-pin{flex-wrap:nowrap!important;flex:1 1 100%!important;width:100%!important;max-width:100%!important;margin:8px 0 0!important;box-sizing:border-box!important}'
      + '}'
      + N + '#aoDash .d-go2 #dGo,' + N + '#aoDash .d-go2 #dSel:not(.v){background:linear-gradient(180deg,#4A525C,#353B43)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border:1px solid #262B31!important;box-shadow:0 4px 0 #1B1F24!important}';
    (document.head || document.documentElement).appendChild(st); } catch (e) {}
})();

/* 2026-11-02 — iPhone : la fiche d'un marché occupe toute la largeur de l'écran (plus de marge grise sur les côtés) */
(function () { try { var st = document.createElement('style'); var R = 'html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7) body ';
  st.textContent = '@media (max-width:760px){' + R + '#aoOv.ao-ov{padding:0!important;align-items:flex-start!important}' + R + '#aoOv .ao-md{width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;min-height:100%!important;margin:0!important;border-radius:0!important;border-left:0!important;border-right:0!important;box-shadow:none!important;padding-left:max(14px,env(safe-area-inset-left))!important;padding-right:max(14px,env(safe-area-inset-right))!important}}';
  (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* 2026-11-02 — Tri : une phrase simple explique l'ordre choisi, dans l'espace libre de la carte */
(function () { try {
  var LL = function () { try { var g = window.DSLS_I18N && DSLS_I18N.get && DSLS_I18N.get(); if (g) return g; } catch (e) {} return (document.documentElement.lang || 'fr').slice(0, 2); };
  var HH = { fr: { '': 'Les plus urgents d\'abord : date de dépôt la plus proche en haut', recent: 'Les nouvelles annonces d\'abord : dernières mises en ligne en haut', est_desc: 'Les plus gros marchés d\'abord', est_asc: 'Les plus petits marchés d\'abord' },
    it: { '': 'Prima i più urgenti: scadenza più vicina in alto', recent: 'Prima i nuovi bandi: ultimi pubblicati in alto', est_desc: 'Prima le gare più grandi', est_asc: 'Prima le gare più piccole' },
    en: { '': 'Most urgent first: nearest deadline at the top', recent: 'Newest first: latest published at the top', est_desc: 'Largest tenders first', est_asc: 'Smallest tenders first' },
    es: { '': 'Los más urgentes primero: fecha límite más próxima arriba', recent: 'Los más nuevos primero: últimos publicados arriba', est_desc: 'Primero las licitaciones más grandes', est_asc: 'Primero las licitaciones más pequeñas' },
    ar: { '': 'الأكثر استعجالاً أولاً: أقرب أجل في الأعلى', recent: 'الأحدث أولاً: آخر الصفقات المنشورة في الأعلى', est_desc: 'الصفقات الأكبر أولاً', est_asc: 'الصفقات الأصغر أولاً' } }, H = HH.fr;
  var st = document.createElement('style'); var R = 'html:not(#z1):not(#z2):not(#z3):not(#z4) body ';
  st.textContent = R + '.d-sw:has(.ds-trih) .d-tx{flex:0 1 auto!important;max-width:48%}' + R + '.d-sw .ds-trih{flex:1 1 0;min-width:0;margin-inline-start:6px;align-self:center;font:600 12px/1.3 system-ui,-apple-system,sans-serif;color:#5E6773;text-align:end;pointer-events:none;white-space:normal}html[data-theme=night]:not(#z1):not(#z2):not(#z3):not(#z4) body .d-sw .ds-trih,html:not([data-theme=day]):not(#z1):not(#z2):not(#z3):not(#z4) body .d-sw .ds-trih{color:#D5DAE0}';
  (document.head || document.documentElement).appendChild(st);
  function paint() { [].forEach.call(document.querySelectorAll('select.dSort'), function (s) { var w = s.parentElement; if (!w) return; var h = w.querySelector('.ds-trih'); if (!h) { h = document.createElement('span'); h.className = 'ds-trih'; var tx = w.querySelector('.d-tx'); if (tx && tx.nextSibling) w.insertBefore(h, tx.nextSibling); else w.appendChild(h); if (!s.__dsH) { s.__dsH = 1; s.addEventListener('change', paint); } } H = HH[LL()] || HH.fr; h.setAttribute('data-noi18n', ''); var t = H[s.value] || ''; if (h.textContent !== t) h.textContent = t; }); }
  try { window.addEventListener('dsls-lang', function () { paint(); }); } catch (e) {}
  paint(); new MutationObserver(function () { paint(); }).observe(document.documentElement, { childList: true, subtree: true });
} catch (e) {} })();

/* 2026-11-02 — Secteurs : « Toutes les activités » en premier, « Filtrer par activité » à côté */
(function () { try { var st = document.createElement('style'); st.textContent = 'html:not(#z1):not(#z2):not(#z3):not(#z4) body .sec-acts #secAll{order:-1!important}'; (document.head || document.documentElement).appendChild(st); } catch (e) {} })();

/* D-SLS — effet « papier découpé » (2026-11-25) : coins arrondis nets, liseré clair intérieur, fine épaisseur de feuille. Ne change que ombres et coins, pas les couleurs ni le fonctionnement. */
(function () {
  try {
    if (document.getElementById('aoPapier')) return;
    var P = 'html:root:root:not(#z1):not(#z2):not(#z3):not(#z4) body ', D = 'html:root:root[data-theme=day]:not(#z1):not(#z2):not(#z3):not(#z4) body ';
    var card = '.aoh,.ao-card,.r,.ao-k,.aoh-st,.g-t,.ao-tw,.lgh-panel', tile = '.d-pill,.d-sw,.d-tile,.d-qb,.ao-btn,.sg-t,.sg-al,.sg-all,.sg-cfg,.st-open,.st-closed,.st-all,.ao-selh', on = '.on,.pri,.primary,.d-tile.on,.sg-t.on';
    function sel(list, scope, suffix) { return list.split(',').map(function (s) { return scope + s + (suffix || ''); }).join(','); }
    var dayCard = 'box-shadow:inset 0 0 0 1px rgba(255,255,255,.92),0 0 0 1px rgba(120,98,60,.14),0 1px 1px rgba(80,60,20,.08),0 8px 14px -8px rgba(80,60,20,.28)!important',
        dayTile = 'box-shadow:inset 0 0 0 1px rgba(255,255,255,.92),0 0 0 1px rgba(120,98,60,.16),0 3px 6px -3px rgba(80,60,20,.26)!important',
        dayOn = 'box-shadow:inset 0 0 0 1px rgba(255,255,255,.38),0 4px 8px -4px rgba(30,70,50,.5)!important',
        nCard = 'box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),0 0 0 1px rgba(0,0,0,.28),0 9px 16px -9px rgba(0,0,0,.6)!important',
        nTile = 'box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),0 0 0 1px rgba(0,0,0,.26),0 3px 7px -3px rgba(0,0,0,.55)!important',
        nOn = 'box-shadow:inset 0 0 0 1px rgba(255,255,255,.28),0 4px 8px -4px rgba(0,0,0,.6)!important';
    var css = '';
    css += sel(card, P) + '{border-radius:20px!important;' + nCard + '}';
    css += sel(tile, P) + '{border-radius:16px!important;' + nTile + '}';
    css += sel(tile, P, on.split(',').length ? '' : '') + '{}';
    css += sel(card, D) + '{' + dayCard + '}';
    css += sel(tile, D) + '{' + dayTile + '}';
    /* états colorés : on garde la couleur, on pose seulement l'épaisseur de feuille */
    css += on.split(',').map(function (s) { return tile.split(',').map(function (t) { return P + t + s; }).join(','); }).join(',') + '{' + nOn + '}';
    css += on.split(',').map(function (s) { return tile.split(',').map(function (t) { return D + t + s; }).join(','); }).join(',') + '{' + dayOn + '}';
    css += sel('.d-pill', P) + '{border-radius:999px!important}';
    var st = document.createElement('style'); st.id = 'aoPapier'; st.textContent = css; document.head.appendChild(st);
  } catch (e) {}
})();

/* 2026-12-03 — fenêtres à cocher (Procédure, Tri, Annonce, régions, villes, communes, pays…) : seule la case réagit au doigt.
   Avant, toucher le texte de la ligne cochait aussi : en faisant défiler la liste, on cochait sans le vouloir.
   La case garde une petite marge autour d'elle (12 px) pour rester facile à toucher. */
(function () {
  if (window.__dsCaseSeule) return; window.__dsCaseSeule = 1;
  var M = 12;
  document.addEventListener('click', function (e) {
    var l = e.target && e.target.closest && e.target.closest('.cty-ov label.cty-i'); if (!l) return;
    var inp = l.querySelector('input[type=checkbox],input[type=radio]'); if (!inp) return;
    if (e.target === inp) return;
    var r = inp.getBoundingClientRect(), x = e.clientX, y = e.clientY;
    if (r.width && x >= r.left - M && x <= r.right + M && y >= r.top - M && y <= r.bottom + M) return;
    e.preventDefault(); e.stopPropagation();
  }, true);
  var st = document.createElement('style'); st.id = 'dsCaseSeuleCss';
  st.textContent = '.cty-ov label.cty-i{cursor:default!important;-webkit-tap-highlight-color:transparent}.cty-ov label.cty-i input{cursor:pointer!important}';
  (document.head || document.documentElement).appendChild(st);
})();

/* 2026-12-03 — Acheteur (Public / Semi-public / Privé) et Secteurs : seul le petit interrupteur rouge/vert réagit au doigt
   (marge autour : 12 px pour Acheteur, 5 px pour les petites tuiles des secteurs). Toucher le nom, le nombre ou l'icône ne fait plus rien : on peut faire défiler sans tout changer.
   Bandeaux « Acheteur » et « Secteurs » : orange D-SLS au lieu du vert (le vert reste réservé à « activé »). */
(function () {
  if (window.__dsSwSeul) return; window.__dsSwSeul = 1;
  var M = 3; /* juste l'interrupteur, sans grande marge (2026-12-03) */
  function zone(b) {
    if (b.matches('button.d-sw[role=switch]')) { var u = b.querySelector('.dsw'); return u ? u.getBoundingClientRect() : null; }
    /* interrupteur des secteurs : dessiné en haut, côté début de ligne (4 px du bord, 22 × 13 px) */
    var r = b.getBoundingClientRect(), rtl = getComputedStyle(b).direction === 'rtl', w = 22, h = 13, x = rtl ? r.right - 4 - w : r.left + 4;
    return { left: x, right: x + w, top: r.top + 4, bottom: r.top + 4 + h };
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('button.d-sw[role=switch], #aoSec .sg-t'); if (!b) return;
    if (!e.isTrusted || (e.clientX === 0 && e.clientY === 0)) return; /* clavier, lecteur d'écran : inchangé */
    var z = zone(b); if (!z) return;
    var m = M;
    if (e.clientX >= z.left - m && e.clientX <= z.right + m && e.clientY >= z.top - m && e.clientY <= z.bottom + m) return;
    e.preventDefault(); e.stopPropagation();
  }, true);
  var Q = 'html:root:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not(#z10):not(#z11) body ';
  var st = document.createElement('style'); st.id = 'dsSwSeulCss';
  st.textContent = Q + '.aoD-card [data-aok="mk"]::before,' + Q + '.aoD-card [data-aok="sec"]::before{background:#F68A00!important;color:#fff!important}'
    + 'button.d-sw[role=switch],#aoSec .sg-t{cursor:default!important;-webkit-tap-highlight-color:transparent}button.d-sw[role=switch] .dsw{cursor:pointer}';
  (document.head || document.documentElement).appendChild(st);
})();

/* Marchés publics : lignes à choix (Annonce, Région, Ville, Commune, Procédure, Tri…) — seule l'icône à gauche
   s'ouvre au doigt (la flèche et le texte sont verrouillés) ; toucher le texte (en faisant défiler) ne fait plus rien (2026-12-03) */
(function () { if (window.__dsLigneSeule) return; window.__dsLigneSeule = 1; var M = 3;
  function row(t) { var r = t && t.closest && t.closest('span.d-sw'); return r && r.querySelector('select') && r.closest('#aoDash, #aoMk, .aoD-card') ? r : null; }
  function ok(r, x, y) { var b = r.getBoundingClientRect(), rtl = getComputedStyle(r).direction === 'rtl', i = r.querySelector('.d-si');
    if (y < b.top - M || y > b.bottom + M) return true;
    if (i && i.offsetWidth) { var q = i.getBoundingClientRect(); if (x >= q.left - M && x <= q.right + M && y >= q.top - M && y <= q.bottom + M) return true; }
    return false; }
  function pt(e) { var t = e.changedTouches && e.changedTouches[0]; return t ? [t.clientX, t.clientY] : [e.clientX, e.clientY]; }
  function stop(e) { var r = row(e.target); if (!r || !e.isTrusted) return; var p = pt(e); if (!p[0] && !p[1]) return;
    if (ok(r, p[0], p[1])) return; e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
  window.addEventListener('touchend', stop, { capture: true, passive: false });
  window.addEventListener('mousedown', stop, true); window.addEventListener('click', stop, true);
  var st = document.createElement('style'); st.id = 'dsLigneSeuleCss';
  st.textContent = 'html body #aoDash span.d-sw:has(select){cursor:default!important}html body #aoDash span.d-sw:has(select) .d-si{cursor:pointer}';
  (document.head || document.documentElement).appendChild(st); })();

/* Marchés publics : carte « Alertes » des secteurs — seul l'interrupteur réagit ; « Régler mes alertes » s'ouvre
   seulement par l'icône ⚙ ; le texte est verrouillé (2026-12-03) */
(function () { if (window.__dsAlSeul) return; window.__dsAlSeul = 1; var M = 3;
  function zone(t) { var b = t && t.closest && t.closest('#secNt, #sgCfg'); if (!b) return null;
    var z = b.id === 'secNt' ? b.querySelector('.sg-sw') : b.querySelector('svg'); return { b: b, r: z && z.offsetWidth !== 0 ? z.getBoundingClientRect() : (z ? z.getBoundingClientRect() : null) }; }
  function stop(e) { var z = zone(e.target); if (!z || !z.r || !e.isTrusted) return;
    var t = e.changedTouches && e.changedTouches[0], x = t ? t.clientX : e.clientX, y = t ? t.clientY : e.clientY; if (!x && !y) return;
    var r = z.r; if (r.width && x >= r.left - M && x <= r.right + M && y >= r.top - M && y <= r.bottom + M) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
  window.addEventListener('touchend', stop, { capture: true, passive: false });
  window.addEventListener('mousedown', stop, true); window.addEventListener('click', stop, true);
  var st = document.createElement('style'); st.textContent = 'html body #secNt,html body #sgCfg{cursor:default!important}html body #secNt .sg-sw,html body #sgCfg svg{cursor:pointer}';
  (document.head || document.documentElement).appendChild(st); })();

/* « Mes alertes » : l'interrupteur général restait vert même désactivé (une couleur figée en ligne au premier affichage).
   Maintenant : vert = alertes actives, rouge = alertes suspendues (2026-12-03) */
(function () { if (window.__dsAlCouleur) return; window.__dsAlCouleur = 1;
  function paint(e) { var on = e.classList.contains('on');
    e.style.setProperty('background-image', 'none', 'important');
    e.style.setProperty('background-color', on ? '#1C9460' : '#D23B3B', 'important');
    e.setAttribute('aria-checked', on ? 'true' : 'false'); }
  function all() { [].forEach.call(document.querySelectorAll('.al-sw'), paint); }
  new MutationObserver(function (ms) { var go = false;
    for (var i = 0; i < ms.length; i++) { var m = ms[i];
      if (m.type === 'attributes' && m.target.classList && m.target.classList.contains('al-sw')) { paint(m.target); setTimeout(all, 350); }
      else if (m.type === 'childList' && m.addedNodes.length) go = true; }
    if (go) { all(); setTimeout(all, 350); setTimeout(all, 1200); } })
    .observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  all(); })();

/* Marchés publics : « Alertes » remonté dans la carte Acheteur, à droite de Public / Semi-public / Privé, pour être vu
   de tous sans ouvrir l'onglet Secteurs. Version compacte reliée aux vrais boutons (#secNt, #sgCfg) ; la carte
   d'origine dans Secteurs est masquée. Seuls l'interrupteur et ⚙ réagissent (2026-12-03) */
(function () { if (window.__dsAlMk) return; window.__dsAlMk = 1;
  function $(s) { return document.querySelector(s); }
  function txt(s, d) { var e = $(s); return e && e.textContent.trim() ? e.textContent.trim() : d; }
  function sync() { var w = $('#dsAlm'), n = $('#secNt'), st = $('#secNtS'); if (!w || !n) return;
    var on = n.getAttribute('aria-checked') === 'true', sw = w.querySelector('.ds-alm-sw'), s = w.querySelector('.ds-alm-s');
    function at(e, k, v) { if (e.getAttribute(k) !== v) e.setAttribute(k, v); }
    function tx(e, v) { if (e.textContent !== v) e.textContent = v; }
    at(sw, 'aria-checked', on ? 'true' : 'false'); if (sw.classList.contains('on') !== on) sw.classList.toggle('on', on);
    tx(s, st ? st.textContent.trim() : ''); var col = st ? getComputedStyle(st).color : ''; if (s.style.color !== col) s.style.color = col;
    tx(w.querySelector('.ds-alm-t b'), txt('#secNt .sg-tx b', 'Alertes'));
    var c = w.querySelector('.ds-alm-cfg'), lc = txt('#sgCfg b', 'Régler mes alertes'); at(c, 'aria-label', lc); at(c, 'title', lc);
    var LG = (document.documentElement.lang || 'fr').slice(0, 2), RG = { fr: 'Réglages', it: 'Impostazioni', en: 'Settings', es: 'Ajustes', ar: 'الإعدادات' };
    tx(c.querySelector('.ds-alm-cl'), RG[LG] || RG.fr);
    at(sw, 'aria-label', txt('#secNt .sg-tx b', 'Alertes')); }
  function grid(t) { var P = { display: 'grid', 'grid-template-columns': innerWidth <= 360 ? 'minmax(0,1fr)' : 'max-content minmax(0,1fr)', 'column-gap': '8px', 'row-gap': '6px', 'align-items': 'center', 'flex-direction': 'unset', 'flex-wrap': 'unset' };
    for (var k in P) if (t.style.getPropertyValue(k) !== P[k] || t.style.getPropertyPriority(k) !== 'important') t.style.setProperty(k, P[k], 'important'); }
  function place() { var t = $('#aoMk .d-sws'); if (!t || !$('#secNt')) return; var w = $('#dsAlm');
    if (w && w.parentNode === t) { grid(t); sync(); return; }
    if (w) w.remove();
    w = document.createElement('div'); w.id = 'dsAlm'; w.className = 'ds-alm';
    w.innerHTML = '<div class="ds-alm-t"><span aria-hidden="true">🔔</span><b>Alertes</b></div>'
      + '<div class="ds-alm-r"><button type="button" class="ds-alm-sw" role="switch" aria-checked="false"></button>'
      + '<button type="button" class="ds-alm-cfg"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M12 2.5v2.6M12 18.9v2.6M4.6 4.6l1.9 1.9M17.5 17.5l1.9 1.9M2.5 12h2.6M18.9 12h2.6M4.6 19.4l1.9-1.9M17.5 6.5l1.9-1.9"></path></svg><span class="ds-alm-cl"></span></button></div>'
      + '<small class="ds-alm-s"></small>';
    w.querySelector('.ds-alm-sw').onclick = function (e) { e.preventDefault(); var n = $('#secNt'); if (n) n.click(); setTimeout(sync, 60); setTimeout(sync, 600); };
    w.querySelector('.ds-alm-cfg').onclick = function (e) { e.preventDefault(); var c = $('#sgCfg'); if (c) c.click(); };
    var a = t.querySelector(':scope > .d-annt'); t.insertBefore(w, a || null); grid(t); sync(); }
  new MutationObserver(function () { place(); })
    .observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-checked', 'class'] });
  setInterval(function () { place(); }, 1500); addEventListener('resize', function () { var t = $('#aoMk .d-sws'); if (t && $('#dsAlm')) grid(t); }); place();
  var Q = 'html:root:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8) body ';
  var N = 'html:root:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8):not(#z9):not([data-theme=day]) body ';
  var st = document.createElement('style'); st.id = 'dsAlmCss';
  st.textContent = Q + '#aoMk .d-sws:has(#dsAlm){display:grid!important;grid-template-columns:max-content minmax(0,1fr)!important;column-gap:8px!important;row-gap:6px!important;align-items:center!important}'
    + Q + '#aoMk .d-sws:has(#dsAlm) > .d-sw[role=switch]{grid-column:1!important;margin:0!important}'
    + Q + '#aoMk .d-sws:has(#dsAlm) > .d-pub{grid-row:1!important}' + Q + '#aoMk .d-sws:has(#dsAlm) > .d-pri{grid-row:2!important}' + Q + '#aoMk .d-sws:has(#dsAlm) > .d-prv{grid-row:3!important}'
    + Q + '#aoMk .d-sws:has(#dsAlm) > .d-annt{grid-row:4!important}'
    + Q + '#aoMk .d-sws:has(#dsAlm) > .d-annt{grid-column:1/-1!important}'
    + Q + '#dsAlm{grid-column:2!important;grid-row:1/4!important;align-self:stretch!important;justify-self:stretch!important;width:auto!important;max-width:none!important;margin:0!important;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:8px;border:1.5px solid #F68A00;border-radius:14px;background:#FFF7EC;box-sizing:border-box}'
    + Q + '#dsAlm .ds-alm-t{display:flex;align-items:center;gap:5px;font:800 14px/1.1 system-ui,-apple-system,sans-serif;color:#1B1F24;min-width:0}'
    + Q + '#dsAlm .ds-alm-t b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + Q + '#dsAlm .ds-alm-r{display:flex;align-items:center;justify-content:space-between;gap:6px}'
    + Q + '#dsAlm .ds-alm-sw{position:relative;flex:none;width:46px;height:27px;border-radius:999px;border:0;padding:0;cursor:pointer;background:#D23B3B!important;background-image:none!important;box-shadow:inset 0 2px 3px rgba(0,0,0,.25)!important}'
    + Q + '#dsAlm .ds-alm-sw::after{content:"";position:absolute;top:3px;left:3px;width:21px;height:21px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.35);transition:left .2s}'
    + Q + '#dsAlm .ds-alm-sw.on{background:#1C9460!important}' + Q + '#dsAlm .ds-alm-sw.on::after{left:22px}'
    + Q + '#dsAlm .ds-alm-cfg{flex:none;min-width:34px;width:auto!important;height:auto!important;border-radius:10px;border:1.5px solid #1B1F24;background:#fff!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:4px 5px;cursor:pointer;color:#1B1F24}'
    + Q + '#dsAlm .ds-alm-cl{font:800 10px/1.1 system-ui,-apple-system,sans-serif;white-space:nowrap;color:inherit}'
    + N + '#dsAlm .ds-alm-cfg{color:#FFFFFF!important}'
    + Q + '#dsAlm .ds-alm-cfg svg{width:18px;height:18px;flex:none;fill:none;stroke:#1B1F24;stroke-width:2;stroke-linecap:round}'
    + Q + '#dsAlm .ds-alm-s{font:600 11px/1.2 system-ui,-apple-system,sans-serif;color:#5E6773;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + Q + '#dsAlm .ds-alm-sw:focus-visible,' + Q + '#dsAlm .ds-alm-cfg:focus-visible{outline:3px solid #F68A00;outline-offset:2px}'
    + N + '#dsAlm{background:#3A414B!important;border-color:#F68A00!important}'
    + N + '#dsAlm .ds-alm-t{color:#ECEFF2!important}' + N + '#dsAlm .ds-alm-s{color:#C9D1DC}'
    + N + '#dsAlm .ds-alm-cfg{background:#4A525C!important;background-image:none!important;border-color:#ECEFF2!important}'
    + N + '#dsAlm .ds-alm-cfg svg{stroke:#FFFFFF!important}'
    + '@media (max-width:360px){' + Q + '#aoMk .d-sws:has(#dsAlm) > .d-sw[role=switch]{grid-column:1/-1!important}'
    +   Q + '#dsAlm{grid-column:1/-1!important;grid-row:4!important;flex-direction:row!important;flex-wrap:wrap!important;align-items:center!important;justify-content:flex-start!important;gap:6px 10px!important}'
    +   Q + '#dsAlm .ds-alm-r{gap:10px}' + Q + '#aoMk .d-sws:has(#dsAlm) > .d-annt{grid-row:5!important}}'
    + Q + '#aoSec .sg-al{display:none!important}';
  (document.head || document.documentElement).appendChild(st); })();

/* 2026-12-03 — Date limite : « du → au » dans un seul bandeau plat (sans relief) ; date affichée en clair, « jj/mm » quand vide ; ✕ efface les deux dates.
   Le vrai champ date reste dessous, transparent : le calendrier du site s'ouvre comme avant. */
(function () { if (window.__dsDBar) return; window.__dsDBar = 1;
  var Q = 'html:root:root:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7):not(#z8) body ', P = Q + '.d-pin.dsb', PH = { fr: 'jj/mm', it: 'gg/mm', en: 'dd/mm', es: 'dd/mm', ar: 'يوم/شهر' };
  function lang() { var l = (document.documentElement.lang || 'fr').slice(0, 2); return PH[l] ? l : 'fr'; }
  function txt(v) { if (!v) return PH[lang()]; try { return new Date(v + 'T12:00:00').toLocaleDateString(lang() === 'ar' ? 'ar-MA' : lang(), { day: 'numeric', month: 'short' }); } catch (e) { return v; } }
  function css() { if (document.getElementById('dsDBarCss')) return; var st = document.createElement('style'); st.id = 'dsDBarCss';
    st.textContent = P + '{display:grid!important;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto!important;align-items:center!important;gap:4px!important;padding:3px 6px 3px 10px!important;min-height:46px!important;border:1.5px solid currentColor!important;border-radius:12px!important;background:transparent!important;box-shadow:none!important;box-sizing:border-box!important;flex-wrap:nowrap!important}'
      + '@media (max-width:760px){' + P + '{width:100%!important;max-width:100%!important;flex:1 1 100%!important;margin:8px 0 0!important}}'
      + '@media (min-width:761px){' + P + '{width:300px!important;max-width:300px!important;flex:none!important;margin:0 0 0 10px!important}}'
      + P + ' .dsb-f{position:relative!important;display:flex!important;align-items:baseline!important;gap:6px!important;min-width:0!important;padding:8px 4px!important;cursor:pointer!important}'
      + P + ' .dsb-f .d-hint{flex:none!important;font-size:12px!important;font-weight:700!important;opacity:.7!important;pointer-events:none!important;margin:0!important;padding:0!important}'
      + P + ' .dsb-v{font-size:15px!important;font-weight:700!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;pointer-events:none!important;min-width:0!important}'
      + P + ' .dsb-v.ph{opacity:.5!important;font-weight:600!important}'
      + P + ' .dsb-f input[type=date]{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;max-width:none!important;flex:none!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;background:none!important;opacity:0!important;cursor:pointer!important;z-index:1!important}'
      + P + ' .dsb-ar{color:#F68A00!important;font-size:18px!important;font-weight:800!important;line-height:1!important;pointer-events:none!important}'
      + P + ' .dsb-x{width:28px!important;height:28px!important;min-width:0!important;min-height:0!important;padding:0!important;margin:0!important;border-radius:50%!important;border:0!important;box-shadow:none!important;background:rgba(127,127,127,.2)!important;color:inherit!important;font-size:13px!important;font-weight:800!important;line-height:28px!important;cursor:pointer!important}'
      + P + ':not(.dsb-has) .dsb-x{visibility:hidden!important}';
    (document.head || document.documentElement).appendChild(st); }
  function fill(pin) { var has = false; [].forEach.call(pin.querySelectorAll('.dsb-f'), function (f) { var i = f.querySelector('input'), v = f.querySelector('.dsb-v'), t = txt(i.value);
      if (i.value) has = true; if (v.textContent !== t) v.textContent = t; if (v.classList.contains('ph') === !!i.value) v.classList.toggle('ph', !i.value);
      if (i.style.getPropertyValue('opacity') !== '0') i.style.setProperty('opacity', '0', 'important'); });
    if (pin.classList.contains('dsb-has') !== has) pin.classList.toggle('dsb-has', has);
    var ar = pin.querySelector('.dsb-ar'), a = document.documentElement.dir === 'rtl' ? '←' : '→'; if (ar && ar.textContent !== a) ar.textContent = a; }
  function build(pin) { var i1 = pin.querySelector('.dD1'), i2 = pin.querySelector('.dD2'); if (!i1 || !i2) return; var h = pin.querySelectorAll(':scope > .d-hint');
    function f(hint, inp) { var s = document.createElement('span'); s.className = 'dsb-f'; if (hint) s.appendChild(hint); var v = document.createElement('span'); v.className = 'dsb-v'; s.appendChild(v); s.appendChild(inp); return s; }
    var f1 = f(h[0], i1), f2 = f(h[1], i2), ar = document.createElement('span'); ar.className = 'dsb-ar'; ar.setAttribute('aria-hidden', 'true');
    var x = document.createElement('button'); x.type = 'button'; x.className = 'dsb-x'; x.textContent = '✕'; x.setAttribute('aria-label', { fr: 'Effacer les dates', it: 'Cancella le date', en: 'Clear dates', es: 'Borrar fechas', ar: 'مسح التواريخ' }[lang()]);
    x.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); clear(); });
    pin.textContent = ''; pin.appendChild(f1); pin.appendChild(ar); pin.appendChild(f2); pin.appendChild(x); pin.classList.add('dsb');
    [i1, i2].forEach(function (i) { i.addEventListener('input', function () { fill(pin); }); }); fill(pin); }
  function clear() { var n = 0; (function step() { var i = document.querySelector('.d-pin.dsb .dD1:not([value=""])') || null, a = document.querySelector('.d-pin.dsb .dD1'), b = document.querySelector('.d-pin.dsb .dD2');
      var t = a && a.value ? a : (b && b.value ? b : null); if (!t || n++ > 3) return; t.value = ''; t.dispatchEvent(new Event('change', { bubbles: true })); setTimeout(step, 60); })(); }
  var q = 0; function scan() { q = 0; css(); [].forEach.call(document.querySelectorAll('.d-pin'), function (pin) { if (!pin.classList.contains('dsb')) build(pin); else fill(pin); }); }
  function later() { if (!q) q = setTimeout(scan, 0); }
  try { new MutationObserver(function (m) { for (var k = 0; k < m.length; k++) { var t = m[k].target; if (t.closest && t.closest('.d-pin.dsb')) continue; later(); return; } }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan(); setInterval(scan, 1500);
})();
