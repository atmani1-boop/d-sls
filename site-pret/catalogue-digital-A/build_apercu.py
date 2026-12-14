"""Construit l'aperçu de l'option A (catalogue-digital-A.html) avec le vrai moteur catprint.js et les pages V6 (FR).
Usage : python3 build_apercu.py"""
import json, base64, io, os
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__))
V6 = os.path.join(H, "..", "catalogue-v6", "assets")
KEEP = [0, 1, 7, 21]                      # couverture, vue d'ensemble, fiche technique, table photométrique
NAMES = ["Couverture", "Vue d'ensemble", "Fiche technique", "Table photométrique"]
d = json.load(open(os.path.join(V6, "cat", "lotus-v6.json"), encoding="utf-8"))["fr"]
out = {"lo": d["lo"], "hi": d["hi"], "mod": {}}
for m, md in d["mod"].items():
    pages = []
    for pi in KEEP:
        im = Image.open(os.path.join(V6, "cat", "v6", "fr", "L" + m, "p-%02d.webp" % (pi + 1))).convert("RGB")
        im = im.resize((820, round(im.height * 820 / im.width)), Image.LANCZOS)
        b = io.BytesIO(); im.save(b, "WEBP", quality=62)
        pages.append("data:image/webp;base64," + base64.b64encode(b.getvalue()).decode())
    mp = {pi: k for k, pi in enumerate(KEEP)}
    it = [dict(x, p=mp[x["p"]]) for x in md["it"] if x["p"] in mp]
    rows = [dict(r, p=mp[r["p"]]) for r in md["rows"] if r["p"] in mp]
    out["mod"][m] = dict(md, n=len(KEEP), pages=pages, it=it, rows=rows)
cat = open(os.path.join(V6, "catprint.js"), encoding="utf-8").read()
tpl = open(os.path.join(H, "apercu.tpl.html"), encoding="utf-8").read()
html = tpl.replace("/*CATPRINT*/", cat.replace("</script", "<\\/script")).replace("/*DATA*/", json.dumps(out, ensure_ascii=False)).replace("/*NAMES*/", json.dumps(NAMES, ensure_ascii=False))
open(os.path.join(H, "catalogue-digital-A.html"), "w", encoding="utf-8").write(html)
print(len(html))
