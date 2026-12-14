"""Cartes « fonctions » de la vitrine des plateformes (#dsVit) : les rendre actives.
Usage : python3 patch_app.py <app.js en ligne> <app.js corrigé>"""
import sys
s = open(sys.argv[1], encoding="utf-8").read()
R = [
    ('<div class="v-feat v-card">', '<div class="v-feat v-card" data-v="feat" role="button" tabindex="0">', 2),
    ("#dsVit .v-feat{display:flex!important;", "#dsVit .v-feat[data-v]{cursor:pointer}#dsVit .v-feat[data-v]:active{transform:translateY(2px)}#dsVit .v-feat{display:flex!important;", 1),
    ("V.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; var w = b.getAttribute('data-v'), k2 = curK, a2 = curA;",
     "V.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.v-feat[data-v]')) { e.preventDefault(); e.target.click(); } });\n"
     "      V.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; var w = b.getAttribute('data-v'), k2 = curK, a2 = curA;\n"
     "        if (w === 'feat') w = k2 === 'tg' ? 'enter' : 'demo'; /* 2026-12-04 : une carte « fonction » ouvre la plateforme */", 1),
]
for a, b, n in R:
    c = s.count(a)
    if c != n:
        sys.exit("motif trouvé %d fois au lieu de %d : %s" % (c, n, a[:60]))
    s = s.replace(a, b)
open(sys.argv[2], "w", encoding="utf-8").write(s)
print("ok")
