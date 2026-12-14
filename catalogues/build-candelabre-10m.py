import base64, sys, os
D = sys.argv[1]  # folder with images
OUT = sys.argv[2]

def b64(f, mime):
    return 'data:%s;base64,%s' % (mime, base64.b64encode(open(os.path.join(D, f), 'rb').read()).decode())

IMG = {
    'pole': b64('pole.jpg', 'image/jpeg'), 'head': b64('head.jpg', 'image/jpeg'), 'base': b64('base.jpg', 'image/jpeg'),
    'cote': b64('cote.jpg', 'image/jpeg'), 'city': b64('city.jpg', 'image/jpeg'), 'logo': b64('logo.png', 'image/png'),
    'qr': b64('qr.svg', 'image/svg+xml'),
}
REF = 'CAT-CANDELABRE-23-10M-FR'
NP = 7
TABS = ['Produit', 'Dimensions', 'Lanterne', 'Personnalisation', 'Technique', 'Commande']

def head(n):
    return ('<div class="hd"><img class="lg" src="@logo@" alt="D-SLS"><div class="hr">%s · Catalogue 2026 · Rév. 12/2026'
            '<b>Réf : Candélabre D-SLS-23 · 10 m · %d / %d</b></div></div>') % (REF, n, NP)

def foot(active):
    t = ''.join('<span class="%s">%s</span>' % ('on' if x == active else '', x) for x in TABS)
    return ('<div class="ft"><div class="fl">www.d-sls.it · WhatsApp +39 333 765 0586 · sa@d-sls.it</div>'
            '<div class="tb">%s</div></div>') % t

def kpi(v, l):
    return '<div class="k"><b>%s</b><span>%s</span></div>' % (v, l)

CSS = '''
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
:root{--nv:#13213A;--or:#F28C1B;--tx:#1D2433;--mu:#6B7280;--ln:#E3E6EB;--bg:#F3F4F6}
html{background:#d9dde3}
body{font-family:Inter,system-ui,sans-serif;color:var(--tx);-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,.mont{font-family:Montserrat,Inter,sans-serif}
.pg{width:210mm;height:297mm;margin:0 auto 10mm;background:#fff;position:relative;overflow:hidden;page-break-after:always}
@media print{html{background:#fff}.pg{margin:0}}
.in{position:absolute;inset:0;padding:12mm 13mm 0}
.hd{display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:4mm}
.lg{height:7mm}
.hr{font-size:7.2pt;color:var(--mu);text-align:right;line-height:1.5}.hr b{display:block;color:var(--tx)}
.ti{display:flex;align-items:baseline;gap:3mm;border-bottom:.3mm solid var(--ln);padding-bottom:3mm;margin-bottom:4mm}
.ti h2{font-size:19pt;font-weight:800}.ti span{font-size:9pt;color:var(--mu)}
.sub{font-size:8.5pt;color:var(--mu);margin-bottom:4mm}
.ft{position:absolute;left:13mm;right:13mm;bottom:9mm}
.fl{font-size:7pt;color:var(--mu);text-align:center;border-top:.3mm solid var(--ln);padding-top:2.5mm;margin-bottom:3mm}
.tb{display:flex;justify-content:space-between;font-size:7.5pt;font-weight:700;color:var(--tx)}
.tb span{padding:1.6mm 4mm;border-radius:5mm}.tb .on{background:var(--or);color:#fff}
.card{background:var(--bg);border-radius:4mm}
.ks{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm 4mm}
.k b{display:block;font-family:Montserrat,sans-serif;font-size:16pt;font-weight:800;border-bottom:.8mm solid var(--or);padding-bottom:1mm;width:fit-content;margin:0 auto}
.k span{display:block;font-size:7.5pt;color:var(--mu);margin-top:1.2mm;text-align:center}
.k{text-align:center}
table{width:100%;border-collapse:collapse;font-size:8.6pt}
td,th{padding:2mm 2.5mm;border-bottom:.25mm solid var(--ln);text-align:left;vertical-align:top}
th{font-size:7.5pt;color:var(--mu);font-weight:600;text-transform:uppercase;letter-spacing:.3pt}
td:first-child{font-weight:700;width:38%}
.st{font-size:10pt;font-weight:800;margin:5mm 0 2mm}
.nt{font-size:7pt;color:var(--mu);margin-top:2mm;line-height:1.45}
sup{color:var(--or);font-weight:800}
/* couverture */
.cv{background:#fff}
.cv .band{position:absolute;left:0;top:0;bottom:0;width:26mm;background:var(--nv)}
.cv .band2{position:absolute;right:0;top:0;bottom:0;width:0}
.cv .cat{position:absolute;left:5mm;top:10mm;color:#c9d1dc;font-size:6.5pt;letter-spacing:1.2pt;line-height:1.6}
.cv .yr{position:absolute;left:4mm;bottom:28mm;color:#fff;font-family:Montserrat,sans-serif;font-weight:900;font-size:30pt;line-height:.95}
.cv .sq{position:absolute;left:6mm;bottom:12mm;width:9mm;height:9mm;background:#fff}
.cv h1{position:absolute;left:38mm;top:13mm;right:12mm;font-size:30pt;line-height:1.05;font-weight:800;color:var(--nv)}
.cv .tag{position:absolute;left:38mm;top:52mm;font-size:8pt;letter-spacing:2pt;color:var(--mu)}
.cv .circ{position:absolute;left:40mm;top:66mm;width:118mm;height:118mm;border-radius:50%;overflow:hidden}
.cv .circ img{width:100%;height:100%;object-fit:cover}
.cv .pole{position:absolute;right:10mm;top:46mm;height:205mm;mix-blend-mode:multiply}
.cv .sc{position:absolute;left:38mm;top:196mm;width:110mm}
.cv .sc h3{font-size:17pt;font-weight:900;color:var(--nv)}
.cv .sc p{font-size:7.5pt;letter-spacing:2pt;color:var(--mu);margin:1mm 0 4mm}
.cv .sc b{font-size:10pt;color:var(--tx)}
.cv .lg2{position:absolute;left:62mm;bottom:20mm;height:15mm}
/* vue d'ensemble */
.ov{display:grid;grid-template-columns:62mm 1fr;gap:6mm;height:176mm}
.ov .im{position:relative;background:var(--bg);border-radius:4mm;display:flex;justify-content:center;align-items:center;overflow:hidden}
.ov .im img{height:168mm;mix-blend-mode:multiply}
.ov .n{position:absolute;width:6mm;height:6mm;border-radius:50%;background:var(--nv);color:#fff;font-size:7.5pt;font-weight:800;display:flex;align-items:center;justify-content:center}
.it{display:flex;gap:3mm;margin-bottom:4mm}
.it i{flex:none;width:6.5mm;height:6.5mm;border-radius:50%;background:var(--nv);color:#fff;font-style:normal;font-size:8pt;font-weight:800;display:flex;align-items:center;justify-content:center}
.it b{display:block;font-size:10pt;font-family:Montserrat,sans-serif}
.it span{font-size:8pt;color:var(--mu)}
/* dimensions */
.dm{display:grid;grid-template-columns:86mm 1fr;gap:6mm}
.dm .im{background:#fff;border:.3mm solid var(--ln);border-radius:4mm;padding:3mm;text-align:center}
.dm .im img{height:186mm}
/* lanterne */
.ln{display:grid;grid-template-columns:70mm 1fr;gap:6mm;margin-bottom:5mm}
.ln .im{background:var(--bg);border-radius:4mm;display:flex;align-items:center;justify-content:center;height:86mm}
.ln .im img{height:80mm;mix-blend-mode:multiply}
.pills{display:flex;flex-wrap:wrap;gap:2mm;margin-top:3mm}
.pills span{font-size:7.5pt;font-weight:700;border:.3mm solid var(--nv);border-radius:4mm;padding:1mm 3mm}
/* personnalisation */
.ps{display:grid;grid-template-columns:62mm 1fr;gap:6mm;margin-bottom:5mm}
.ps .im{background:var(--bg);border-radius:4mm;display:flex;align-items:center;justify-content:center;height:104mm}
.ps .im img{height:98mm;mix-blend-mode:multiply}
.sw{display:flex;gap:3mm;align-items:center;margin:2mm 0}
.sw i{width:9mm;height:9mm;border-radius:2mm;border:.3mm solid var(--ln)}
.sw b{font-size:9pt}.sw span{font-size:8pt;color:var(--mu);display:block}
/* commande */
.cd{display:flex;gap:2mm;margin:3mm 0 2mm}
.cd span{flex:1;text-align:center;border-radius:2mm;padding:2.5mm 1mm;color:#fff;font-weight:800;font-size:9pt}
.cdl{display:flex;gap:2mm;font-size:7pt;color:var(--mu)}.cdl span{flex:1;text-align:center}
.steps{display:grid;grid-template-columns:repeat(5,1fr);gap:2mm;margin-top:3mm}
.steps div{background:var(--bg);border-radius:3mm;padding:3mm;font-size:7.5pt;color:var(--mu)}
.steps b{display:block;font-size:9pt;color:var(--tx);margin-bottom:1mm}
/* dos */
.bk .band{position:absolute;right:0;top:0;bottom:0;width:26mm;background:var(--nv)}
.bk .ed{position:absolute;right:4mm;top:10mm;color:#c9d1dc;font-size:6.5pt;letter-spacing:1.2pt;text-align:right;line-height:1.6}
.bk .yr{position:absolute;right:4mm;bottom:28mm;color:#fff;font-family:Montserrat,sans-serif;font-weight:900;font-size:30pt;line-height:.95;text-align:right}
.bk .lgc{position:absolute;left:30mm;right:40mm;top:95mm;text-align:center}
.bk .lgc img{height:24mm}
.bk .pill{display:inline-block;margin-top:5mm;background:var(--nv);color:#fff;border-radius:5mm;padding:2.5mm 8mm;font-size:10pt}
.bk .ct{position:absolute;left:18mm;right:40mm;top:182mm;font-size:9pt;line-height:1.6}
.bk .ct h3{font-size:12pt;font-weight:900;color:var(--nv)}
.bk .ct .s{font-size:7.5pt;letter-spacing:1.5pt;color:var(--mu);margin-bottom:3mm}
.bk .qr{display:flex;gap:5mm;align-items:center;margin-top:5mm}
.bk .qr img{width:30mm;height:30mm}
.bk .qr b{display:block;font-size:10pt}.bk .qr small{display:block;color:var(--mu);font-size:7.5pt}
.bk .qr em{display:block;color:var(--or);font-style:normal;font-size:7pt;font-weight:800;letter-spacing:1pt}
.bk .le{position:absolute;left:18mm;right:40mm;bottom:14mm;font-size:7.5pt;color:var(--mu);line-height:1.5}
'''

P = []
# 1 — couverture
P.append('''<section class="pg cv"><div class="band"></div><div class="cat">CATALOGUE<br>CANDÉLABRE<br>D-SLS-23</div>
<div class="yr">20<br>26</div><div class="sq"></div>
<h1>La lumière<br>façonne la ville<br>de demain.</h1><div class="tag">ÉCLAIRAGE PUBLIC · PATRIMOINE · CONNECTÉ</div>
<div class="circ"><img src="@city@" alt=""></div>
<img class="pole" src="@pole@" alt="Candélabre décoratif 10 m">
<div class="sc"><h3>CANDÉLABRE DÉCORATIF</h3><p>SIMPLE CROSSE · 10 M HORS TOUT</p><b>Candélabre D-SLS-23 · 10 m · lanterne couronne à vasque</b></div>
<img class="lg2" src="@logo@" alt="D-SLS"></section>''')

# 2 — vue d'ensemble
items = [
    ('Pointe décorative', 'couronnement du mât en tête de fût, finition or'),
    ('Crosse ornementale dorée', 'crosse à volutes et rosace, finition or'),
    ('Lanterne couronne D-SLS-23', '20 – 150 W · 187 lm/W · réflecteur indirect ρ ≥ 99 % · vasque ogivale'),
    ('Bague décorative dorée', 'à 7 m du sol, jonction des sections du fût'),
    ('Fût noir', '9 m au-dessus de la jupe, finition noir satiné'),
    ('Jupe décorative personnalisée', 'hauteur 1,02 m · armes de la commune · frise d\'étoiles'),
]
nums = [(20, 2.5), (74, 3.5), (74, 12), (20, 35), (20, 60), (12, 88)]  # % positions on image (left, top)
nb = ''.join('<span class="n" style="left:%d%%;top:%d%%">%d</span>' % (x, y, i + 1) for i, (x, y) in enumerate(nums))
it = ''.join('<div class="it"><i>%d</i><div><b>%s</b><span>%s</span></div></div>' % (i + 1, a, b) for i, (a, b) in enumerate(items))
P.append('''<section class="pg"><div class="in">%s<div class="ti"><h2>Vue d'ensemble</h2><span>candélabre simple crosse · 10 m</span></div>
<p class="sub">Un candélabre de prestige pour avenues, places et entrées de ville : fût noir, ornements or, jupe aux couleurs de la commune.</p>
<div class="ov"><div class="im"><img src="@pole@" alt="">%s</div><div>%s
<div class="ks" style="margin-top:6mm">%s</div></div></div></div>%s</section>''' % (
    head(2), nb, it,
    kpi('10 m', 'hauteur hors tout') + kpi('7 m', 'bague décorative') + kpi('1,02 m', 'jupe décorative')
    + kpi('20 – 150 W', 'lanterne D-SLS-23') + kpi('187 lm/W', 'efficacité appareil') + kpi('IP66 · IK08', 'bloc optique · chocs'),
    foot('Produit')))

# 3 — dimensions
P.append('''<section class="pg"><div class="in">%s<div class="ti"><h2>Dimensions</h2><span>plan coté</span></div>
<div class="dm"><div class="im"><img src="@cote@" alt="Plan coté du candélabre"></div><div>
<div class="st" style="margin-top:0">Cotes principales</div><table>
<tr><td>Hauteur hors tout</td><td>10 000 mm (sol → pointe)</td></tr>
<tr><td>Hauteur du fût</td><td>9 000 mm, au-dessus de la jupe</td></tr>
<tr><td>Jupe décorative</td><td>hauteur 1 020 mm</td></tr>
<tr><td>Bague décorative</td><td>à 7 000 mm du sol</td></tr>
<tr><td>Crosse</td><td>simple, côté rue · 1 lanterne</td></tr>
<tr><td>Hauteur de feu</td><td>env. 9,2 m<sup>*</sup></td></tr>
</table>
<div class="st">Fût &amp; fixation</div><table>
<tr><td>Fût bas</td><td>Ø160 × 4 mm<sup>*</sup></td></tr>
<tr><td>Fût haut</td><td>Ø90 × 4 mm<sup>*</sup></td></tr>
<tr><td>Semelle</td><td>Ø500 · ép. 12 mm<sup>*</sup></td></tr>
<tr><td>Fixation</td><td>4 tiges d'ancrage · entraxe 300 × 300 mm<sup>*</sup></td></tr>
<tr><td>Massif béton</td><td>selon étude de sol et zone de vent</td></tr>
</table>
<p class="nt"><sup>*</sup> valeurs de la gamme de candélabres D-SLS-23, confirmées sur la note de calcul à la commande (vent, sol, hauteur de feu).</p>
</div></div></div>%s</section>''' % (head(3), foot('Dimensions')))

# 4 — lanterne
P.append('''<section class="pg"><div class="in">%s<div class="ti"><h2>Lanterne couronne D-SLS-23</h2><span>la source lumineuse du candélabre</span></div>
<div class="ln"><div class="im"><img src="@head@" alt="Lanterne et crosse"></div><div>
<p style="font-size:9pt;line-height:1.55">Couronne royale dorée et vasque ogivale : la signature lumineuse des centres historiques. La LED n'est jamais vue directement : la lumière est renvoyée par un réflecteur indirect en aluminium (ρ ≥ 99 %%), sans éblouissement et sans lumière vers le ciel (ULOR 0 %%).</p>
<div class="ks" style="margin-top:6mm">%s</div>
<div class="pills"><span>DALI-2</span><span>D4i</span><span>Zhaga Book 18</span><span>Wi-SUN IPv6</span><span>TALQ 2.7.1</span><span>LiDAR</span></div>
</div></div>
<div class="st">Caractéristiques de la lanterne</div><table>
<tr><td>Puissances</td><td>20 – 150 W</td></tr>
<tr><td>Flux appareil maximal</td><td>28 050 lm · 150 W · 4000 K</td></tr>
<tr><td>Efficacité appareil</td><td>187 lm/W · IRC 70</td></tr>
<tr><td>Durée de vie</td><td>100 000 h · L90B10</td></tr>
<tr><td>Étanchéité · chocs</td><td>IP66 · IK08 · soupape d'équilibrage inox</td></tr>
<tr><td>Classe électrique</td><td>Classe I (standard) · classe II en option</td></tr>
<tr><td>Températures</td><td>−30 °C / +50 °C en fonctionnement</td></tr>
<tr><td>Alimentation</td><td>220 – 240 V · 50/60 Hz</td></tr>
<tr><td>Pilotage</td><td>gradation programmable · télégestion Touch-Free CMS</td></tr>
</table></div>%s</section>''' % (head(4),
    kpi('28 050 lm', 'flux maximal') + kpi('187 lm/W', 'efficacité') + kpi('100 000 h', 'L90B10'),
    foot('Lanterne')))

# 5 — personnalisation
P.append('''<section class="pg"><div class="in">%s<div class="ti"><h2>Personnalisation</h2><span>aux couleurs de la commune</span></div>
<div class="ps"><div class="im"><img src="@base@" alt="Jupe décorative personnalisée"></div><div>
<div class="it"><i>1</i><div><b>Armes de la commune</b><span>blason, nom de la commune en arabe et en français, moulés et peints sur la jupe</span></div></div>
<div class="it"><i>2</i><div><b>Frise d'étoiles</b><span>couronne d'étoiles dorées sur le socle</span></div></div>
<div class="it"><i>3</i><div><b>Motif losangé</b><span>relief décoratif sur le galbe de la jupe</span></div></div>
<div class="it"><i>4</i><div><b>Couleurs au choix</b><span>teintes RAL au choix pour la jupe, le fût et les ornements</span></div></div>
<div class="st">Finitions de l'exemple présenté</div>
<div class="sw"><i style="background:#1F5C40"></i><div><b>Jupe : vert</b><span>teinte RAL au choix</span></div></div>
<div class="sw"><i style="background:#111"></i><div><b>Fût et crosse : noir satiné</b><span>teinte RAL au choix</span></div></div>
<div class="sw"><i style="background:linear-gradient(135deg,#F7D774,#C8961E)"></i><div><b>Ornements : or</b><span>pointe, rosace, bague, couronne de la lanterne</span></div></div>
</div></div>
<div class="st">Comment personnaliser</div>
<div class="steps"><div><b>1 · Blason</b>la commune envoie son logo ou ses armes</div><div><b>2 · Maquette</b>D-SLS prépare l'image du candélabre personnalisé</div><div><b>3 · Validation</b>accord écrit sur les couleurs et le texte</div><div><b>4 · Fabrication</b>moulage et peinture de la série</div><div><b>5 · Livraison</b>contrôle et pose sur site</div></div>
</div>%s</section>''' % (head(5), foot('Personnalisation')))

# 6 — technique & commande
P.append('''<section class="pg"><div class="in">%s<div class="ti"><h2>Caractéristiques &amp; commande</h2><span>fiche technique</span></div>
<table>
<tr><th>Élément</th><th>Caractéristique</th></tr>
<tr><td>Type</td><td>Candélabre décoratif simple crosse · 1 lanterne</td></tr>
<tr><td>Hauteur hors tout</td><td>10 m</td></tr>
<tr><td>Fût</td><td>acier galvanisé à chaud, thermolaqué<sup>*</sup> · 2 sections<sup>*</sup></td></tr>
<tr><td>Jupe, bague, crosse</td><td>fonte d'aluminium<sup>*</sup>, peinture poudre polyester</td></tr>
<tr><td>Porte de visite</td><td>dans la jupe, fermeture par vis inviolable<sup>*</sup></td></tr>
<tr><td>Lanterne</td><td>D-SLS-23 · 20 – 150 W · 187 lm/W · IP66 · IK08</td></tr>
<tr><td>Connecté</td><td>nœud LiDAR · DALI-2 · D4i · Wi-SUN IPv6 · TALQ 2.7.1</td></tr>
<tr><td>Fixation</td><td>platine et tiges d'ancrage, massif béton selon étude</td></tr>
<tr><td>Calcul</td><td>note de calcul vent / sol fournie à la commande</td></tr>
</table>
<p class="nt"><sup>*</sup> valeurs de la gamme de candélabres D-SLS-23, confirmées à la commande.</p>
<div class="st">Codification</div>
<div class="cd"><span style="background:var(--nv)">CND-23</span><span style="background:#2F6FB0">10M</span><span style="background:#1F5C40">S1</span><span style="background:var(--or)">100W</span><span style="background:#7A5BB5">4000K</span><span style="background:#C0392B">RAL</span></div>
<div class="cdl"><span>gamme</span><span>hauteur</span><span>simple crosse</span><span>puissance</span><span>couleur de lumière</span><span>couleurs</span></div>
<p class="nt">Les valeurs ci-dessus servent à lire la codification ; elles se choisissent à la commande.</p>
<div class="st">Garantie &amp; services</div>
<div class="ks" style="grid-template-columns:repeat(4,1fr)">%s</div>
</div>%s</section>''' % (head(6),
    kpi('7 ans', 'garantie lanterne') + kpi('Étude', 'photométrique sur demande') + kpi('Maquette', 'personnalisée') + kpi('Suivi', 'jusqu\'à la pose'),
    foot('Commande')))

# 7 — dos
P.append('''<section class="pg bk"><div class="band"></div><div class="ed">ÉDITION HARMONISÉE<br>RÉV. 12/2026</div><div class="yr">20<br>26</div>
<div class="lgc"><img src="@logo@" alt="D-SLS"><br><span class="pill">Candélabre D-SLS-23 · 10 m</span></div>
<div class="ct"><h3>D-SLS SRL</h3><div class="s">DIGITAL SMART LIGHTING SOLUTIONS</div>
Via Bocchetto 6 · 20123 Milano (MI) · Italia · P.IVA IT14260650966<br>sa@d-sls.it · WhatsApp +39 333 765 0586 · www.d-sls.it
<div class="qr"><img src="@qr@" alt="QR www.d-sls.it"><div><em>UN SEUL QR</em><b>Scannez pour découvrir la gamme</b><small>et contacter D-SLS (site, WhatsApp, e-mail).</small><small>%s</small></div></div></div>
<div class="le">Catalogue Candélabre D-SLS-23 · 10 m · 2026 · Rév. 12/2026 · Document non contractuel : D-SLS se réserve le droit de modifier les caractéristiques sans préavis.</div></section>''' % REF)

html = '''<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Catalogue candélabre 10 m</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Montserrat:wght@700;800;900&display=swap" rel="stylesheet">
<style>%s
</style></head><body>%s<script>(function(){function f(){var w=document.documentElement.clientWidth;document.body.style.zoom=w<820?(w/820):'';}f();addEventListener('resize',f);})();</script></body></html>''' % (CSS, '\n'.join(P))
for k, v in IMG.items():
    html = html.replace('@%s@' % k, v)
open(OUT, 'w').write(html)
print('ok', len(html))
