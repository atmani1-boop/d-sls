#!/usr/bin/env python3
"""Catalogue digital LOTUS D-SLS-14 : préparation des catalogues V6 (un par modèle).

Pour chaque langue et chaque modèle (LOTUS 1 / 2 / 3) :
- rend les 27 pages du PDF V6 en .webp, avec les seuls textes variables effacés
  (puissance, flux, CCT, IRC, gradation) et la ligne orange des tables photométriques retirée ;
- note la position et le style de chaque texte effacé, avec des jetons
  {PW} {FL} {CCT} {CCTS} {IRCN} {DIMA}, que catprint.js remplace par les valeurs choisies ;
- note les lignes des tables photométriques (pour surligner la puissance choisie).

Usage : python3 build_v6.py <dossier des PDF V6> <dossier de sortie> [fr it en es ar]
Les PDF attendus : CATALOGUE_LOTUS_<m>_D-SLS-14_V6_<LANG>_WEB.pdf
"""
import json, os, re, sys
import pymupdf as fitz
from PIL import Image
import numpy as np

SRC, OUT = sys.argv[1], sys.argv[2]
LANGS = sys.argv[3:] or ["fr", "it", "en", "es", "ar"]
RANGE = {1: (100, 250), 2: (50, 100), 3: (10, 50)}
ZOOM = 1600 / 595.2756          # largeur des pages rendues : 1600 px
CCT_PAGES = {3, 5, 8}           # pages (1..27) où CCT / IRC décrivent le produit choisi
TABLE_PAGES = {22, 23, 24}
DIMW = {"fr": "logarithmique", "it": "logaritmica", "en": "logarithmic", "es": "logarítmica"}
NUM = r"\d{1,3}(?:[   ]\d{3})*"


def rules(lang, m):
    lo, hi = RANGE[m]
    r = [
        (re.compile(rf"(?<![\d.,]){lo}[–-]{hi}\s?W"), "{PW}"),
        (re.compile(rf"{NUM}[–-]{NUM}\s?lm"), "{FL}"),
    ]
    return r


def cct_rules(lang, line_text):
    r = [(re.compile(r"(?<![\d.,])4000\s?K"), "{CCT}"),
         (re.compile(r"\b(IRC|CRI|Ra)\s?70\b"), r"\1 {IRCN}")]
    if lang == "ar":
        r.append((re.compile(r"(?<![\d.,])4000(?!\s?K)"), "{CCTV}"))
    if re.fullmatch(r"\s*70\s*", line_text):
        r.append((re.compile(r"70"), "{IRCN}"))
    return r


PUA = {"\ue089": "–", "\ue0a1": "±"}
ARAB = re.compile(r"[\u0600-\u06ff\ufb50-\ufdff\ufe70-\ufeff\u01c0-\u01cc\x00]")


def style(s):
    w = 700 if (s["flags"] & 16 and "Bold" in s["font"]) else 600 if s["flags"] & 16 else (500 if "Medium" in s["font"] else 400)
    return (w, "#%06x" % s["color"], round(s["size"], 2))


def hexcol(c):
    return "#%06x" % c


def segs_of(line):
    """Regroupe les morceaux de même style (graisse, couleur, taille)."""
    out = []
    for s in line["spans"]:
        if not s["text"]:
            continue
        w = 700 if (s["flags"] & 16 and "Bold" in s["font"]) else 600 if s["flags"] & 16 else (500 if "Medium" in s["font"] else 400)
        st = (w, hexcol(s["color"]), round(s["size"], 2))
        if out and out[-1][0] == st:
            out[-1][1] += s["text"]
        else:
            out.append([st, s["text"]])
    return out


def unhighlight(im, rects, prow):
    """Retire la ligne orange d'origine : fond orangé → blanc, cadre effacé, filets du tableau recopiés."""
    a = np.asarray(im).astype(np.float32).copy()
    Z = ZOOM
    ys = sorted((r["r"][1] + r["r"][3]) / 2 for r in prow)
    pitch = min(b - a_ for a_, b in zip(ys, ys[1:]) if b - a_ > 5) if len(ys) > 1 else 19.5
    for r in rects:
        r = fitz.Rect(r.x0 + 1.5, r.y0 + 1.5, r.x1 - 1.5, r.y1 - 1.5)      # rectangle orange réel
        X0, Y0, X1, Y1 = [int(round(v * Z)) for v in (r.x0, r.y0, r.x1, r.y1)]
        g = int(round(3.2 * Z))                                           # cadre + halo
        T = np.median(a[(Y0 + Y1) // 2 - 2:(Y0 + Y1) // 2 + 2, X1 - int(8 * Z):X1 - int(4 * Z)].reshape(-1, 3), axis=0)
        ink = np.array([27, 34, 48], np.float32)
        box = a[Y0 - g:Y1 + g, X0 - g:X1 + g]
        al = np.clip(((T - box) / np.maximum(T - ink, 1)).mean(axis=2, keepdims=True), 0, 1)
        box[:] = 255 - al * (255 - ink)
        box[:g + int(1.5 * Z)], box[-g - int(1.5 * Z):] = 255, 255
        box[:, :g + int(1.5 * Z)], box[:, -g - int(1.5 * Z):] = 255, 255
        # filets du tableau : copiés depuis la ligne au-dessus (même géométrie)
        dy = int(round(pitch * Z))
        for yy in list(range(Y0 - g, Y0 + g + int(1.5 * Z))) + list(range(Y1 - g - int(1.5 * Z), Y1 + g)):
            if 0 <= yy - dy:
                a[yy, X0 - g:X1 + g] = a[yy - dy, X0 - g:X1 + g] if not (Y0 - g <= yy - dy < Y1 + g) else 255
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def build(lang, m):
    path = os.path.join(SRC, f"CATALOGUE_LOTUS_{m}_D-SLS-14_V6_{lang.upper()}_WEB.pdf")
    doc = fitz.open(path)
    rtl = lang == "ar"
    items, rows, kill_text, kill_hl = [], [], {}, {}
    for pi, page in enumerate(doc):
        pn = pi + 1
        for b in page.get_text("rawdict")["blocks"]:
            for ln in b.get("lines", []):
                chars = [(PUA.get(c["c"], c["c"]), c["bbox"], c["origin"], style(sp)) for sp in ln["spans"] for c in sp["chars"]]
                text = "".join(c[0] for c in chars)
                if not text.strip():
                    continue
                rs = rules(lang, m)
                if pn in CCT_PAGES:
                    rs += cct_rules(lang, text)
                    if "C C T" in text and re.sub(r"\s", "", text) == "CCT4000K":
                        rs = [(re.compile(r".+"), "C C T     {CCTS}")]
                    else:
                        rs.insert(0, (re.compile(r"(?<![\d.,])4000\s?K\s?·\s?[^\d·]+$"), "{CCT}"))
                if pn == 8 and lang in DIMW:
                    rs.append((re.compile(re.escape(DIMW[lang])), "{DIMA}"))
                new = text
                for rx, rep in rs:
                    new = rx.sub(rep, new)
                if new == text:
                    continue
                k = 0
                while k < min(len(text), len(new)) and text[k] == new[k]:
                    k += 1
                ltr = not any(ARAB.match(c[0]) for c in chars)
                if not ltr:            # ligne avec de l'arabe : réécrire depuis la 1re différence si la fin est latine
                    tail = chars[k:]
                    if not any(ARAB.match(c[0]) for c in tail) and all(tail[q + 1][1][0] >= tail[q][1][0] - .5 for q in range(len(tail) - 1)):
                        ltr, chars_k, new_k = True, k, new[k:]
                else:
                    chars_k, new_k = 0, new
                parts = [(chars_k, len(chars), new_k)] if ltr else []
                if not ltr:            # arabe : on ne remplace que les valeurs, sur place
                    for rx, rep in rs:
                        for mt in rx.finditer(text):
                            parts.append((mt.start(), mt.end(), rx.sub(rep, mt.group(0))))
                for a0, a1, t_new in parts:
                    cs = chars[a0:a1]
                    if not cs:
                        continue
                    segs = []
                    for c in cs:
                        if segs and segs[-1][0] == c[3]:
                            segs[-1][1] += c[0]
                        else:
                            segs.append([c[3], c[0]])
                    for sg in segs:
                        for rx, rep in rs:
                            sg[1] = rx.sub(rep, sg[1])
                    if "".join(t for _, t in segs) != t_new:
                        segs = [[cs[0][3], t_new]]
                    x0 = min(c[1][0] for c in cs); x1 = max(c[1][2] for c in cs)
                    y0 = min(c[1][1] for c in cs); y1 = max(c[1][3] for c in cs)
                    sz = max(c[3][2] for c in cs)
                    items.append({"k": "txt", "p": pi, "x0": round(x0, 2), "x1": round(x1, 2), "bl": round(cs[0][2][1], 2),
                                  "sz": round(sz, 2), "ra": 0,
                                  "segs": [{"t": t, "f": "in", "w": st[0], "col": st[1], "sz": st[2]} for st, t in segs]})
                    kill_text.setdefault(pi, []).append(fitz.Rect(x0 - .3, y0 + .6, x1 + .3, y1 - .6))
        if pn in TABLE_PAGES:
            for dr in page.get_drawings():
                f, r = dr.get("fill"), dr["rect"]
                if f and f[0] > .85 and .45 < f[1] < .65 and f[2] < .35 and r.width > 300 and 12 < r.height < 25:
                    kill_hl.setdefault(pi, []).append(fitz.Rect(r.x0 - 1.5, r.y0 - 1.5, r.x1 + 1.5, r.y1 + 1.5))
                    hl = r
            for b in page.get_text("dict")["blocks"]:
                for ln in b.get("lines", []):
                    t = "".join(s["text"] for s in ln["spans"])
                    mm = re.match(r"\s*(D-SLS-14-\d+-(\d+)A)", t)
                    if mm and pi in kill_hl:
                        cy = (ln["bbox"][1] + ln["bbox"][3]) / 2
                        h = hl.height
                        rows.append({"p": pi, "w": int(mm.group(2)), "code": mm.group(1),
                                     "r": [round(hl.x0, 2), round(cy - h / 2, 2), round(hl.x1, 2), round(cy + h / 2, 2)]})
    # rendu des pages propres
    for pi, rects in kill_text.items():
        for r in rects:
            doc[pi].add_redact_annot(r)
        doc[pi].apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=fitz.PDF_REDACT_LINE_ART_NONE,
                                 text=fitz.PDF_REDACT_TEXT_REMOVE)
    od = os.path.join(OUT, "assets", "cat", "v6", lang, f"L{m}")
    os.makedirs(od, exist_ok=True)
    pages = []
    for pi, page in enumerate(doc):
        pix = page.get_pixmap(matrix=fitz.Matrix(ZOOM, ZOOM), alpha=False)
        im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        if pi in kill_hl:
            im = unhighlight(im, kill_hl[pi], [x for x in rows if x["p"] == pi])
        im.save(
            os.path.join(od, f"p-{pi + 1:02d}.webp"), "WEBP", quality=82, method=6)
        pages.append(f"../assets/cat/v6/{lang}/L{m}/p-{pi + 1:02d}.webp")
    return {"n": len(doc), "w": round(doc[0].rect.width, 4), "pages": pages, "it": items, "rows": rows, "rtl": 1 if rtl else 0}


if __name__ == "__main__":
    js = os.path.join(OUT, "assets", "cat", "lotus-v6.json")
    data = json.load(open(js)) if os.path.exists(js) else {}
    for lang in LANGS:
        data[lang] = {"lo": 10, "hi": 250, "mod": {}}
        for m in (1, 2, 3):
            data[lang]["mod"][str(m)] = build(lang, m)
            d = data[lang]["mod"][str(m)]
            print(lang, f"LOTUS {m}", d["n"], "pages,", len(d["it"]), "textes,", len(d["rows"]), "lignes de table")
    os.makedirs(os.path.dirname(js), exist_ok=True)
    json.dump(data, open(js, "w"), ensure_ascii=False, separators=(",", ":"))
