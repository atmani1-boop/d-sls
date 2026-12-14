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


PUA = {"\ue089": "–", "\ue0a1": "±", "\x00": ","}
ARAB = re.compile(r"[\u0600-\u06ff\ufb50-\ufdff\ufe70-\ufeff\u01c0-\u01cc]")


FRW = {}  # (modèle, page, ligne) -> graisse dans le catalogue français
REF = {}
FW = {}   # police -> graisse, calculée par document (polices Type3 sans nom)
KNOWN = {"Inter Regular": 400, "Inter Medium": 500, "Inter SemiBold": 600, "Inter Bold": 700}


def font_weights(doc):
    """Graisse des polices Type3 : largeur des lettres comparée à celle des polices Inter connues du même PDF."""
    import statistics as st
    from collections import defaultdict
    W = defaultdict(lambda: defaultdict(list))
    for p in doc:
        for b in p.get_text("rawdict")["blocks"]:
            for l in b.get("lines", []):
                for sp in l["spans"]:
                    for c in sp["chars"]:
                        if c["c"].isalnum() and sp["size"] > 0:
                            W[sp["font"]][c["c"]].append((c["bbox"][2] - c["bbox"][0]) / sp["size"])
    ref = {f: {ch: st.median(v) for ch, v in W[f].items()} for f in KNOWN if f in W}
    if ref:
        REF.clear(); REF.update(ref)
    else:
        ref = dict(REF)      # PDF sans police Inter nommée (arabe) : référence du dernier PDF calibré
    FW.clear()
    for f in W:
        if f in KNOWN:
            FW[f] = KNOWN[f]
            continue
        best = []
        for k, r in ref.items():
            com = [ch for ch in W[f] if ch in r]
            if len(com) >= 2:
                best.append((st.median([abs(st.median(W[f][ch]) / r[ch] - 1) for ch in com]), KNOWN[k]))
        if best:
            FW[f] = min(best)[1]


def style(s):
    w = 700 if "Bold" in s["font"] and "Semi" not in s["font"] else FW.get(s["font"])   # nom de police explicite d'abord
    if w is None:
        w = 700 if (s["flags"] & 16 and "Bold" in s["font"]) else 600 if s["flags"] & 16 else (500 if "Medium" in s["font"] else 400)
    return (w, "#%06x" % s["color"], round(s["size"], 2))


def align(pills, x0, y0, x1, y1, pw):
    """0 = gauche, 1 = droite (calé sur la marge droite)."""
    if x1 >= pw - 56:
        return 1
    return 0                  # (dos : texte de la pastille aligné à gauche dans les 3 PDF d'origine)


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
    font_weights(doc)
    rtl = lang == "ar"
    items, rows, kill_text, kill_hl = [], [], {}, {}
    for pi, page in enumerate(doc):
        pn = pi + 1
        pills = [d["rect"] for d in page.get_drawings()
                 if d.get("fill") and sum(d["fill"][:3]) < 1.2 and d["rect"].height < 40 and d["rect"].width < page.rect.width * .9]
        for b in page.get_text("rawdict")["blocks"]:
            lines_ = []          # lignes de même ligne de base réunies (l'arabe découpe « 50 » « –100 » « W · LOTUS 2 »)
            for ln in b.get("lines", []):
                cc = [(PUA.get(c["c"], c["c"]), c["bbox"], c["origin"], style(sp)) for sp in ln["spans"] for c in sp["chars"]]
                pv = lines_[-1] if lines_ else None
                if cc and pv and rtl and abs(pv[0][2][1] - cc[0][2][1]) < .5 and \
                        min(abs(min(c[1][0] for c in pv) - max(c[1][2] for c in cc)), abs(min(c[1][0] for c in cc) - max(c[1][2] for c in pv))) < 2 * cc[0][3][2]:
                    lines_[-1] += cc
                elif cc:
                    lines_.append(cc)
            for chars in lines_:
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
                ltr = lang != "ar" and not any(ARAB.match(c[0]) for c in chars)
                chars_k, new_k = 0, new
                if not ltr:            # ligne avec de l'arabe : réécrire depuis la 1re différence si la fin est latine
                    tail = chars[k:]
                    k0 = k                 # début du passage latin qui contient la valeur
                    while k0 > 0 and not ARAB.match(chars[k0 - 1][0]) and chars[k0 - 1][1][0] <= chars[k0][1][0] + .5:
                        k0 -= 1
                    while k0 < k and chars[k0][0] in " :":
                        k0 += 1
                    rest = text[k0:]
                    head_ok = re.match(r"\s*LOTUS D-SLS", rest) or re.search(r"/ ?27\s*$", rest.split(":")[0]) or re.match(r"\s*\d+[–-]\d+\s?W —", rest)
                    if head_ok and not any(ARAB.match(c[0]) for c in tail) and all(tail[q + 1][1][0] >= tail[q][1][0] - .5 for q in range(len(tail) - 1)):
                        ltr, chars_k, new_k = True, k0, new[k0:]
                else:
                    chars_k, new_k = 0, new
                parts = [(chars_k, len(chars), new_k)] if ltr else []
                scr = set()
                if not ltr:            # arabe : on ne remplace que les valeurs, sur place (valeurs voisines fusionnées)
                    spans_ = sorted((mt.start(), mt.end()) for rx, rep in rs for mt in rx.finditer(text))
                    merged, scr = [], set()
                    for a0, a1 in spans_:
                        if merged and not any(ARAB.match(c[0]) for c in chars[merged[-1][1]:a0]) and a0 - merged[-1][1] < 8:
                            merged[-1][1] = max(merged[-1][1], a1)
                        else:
                            merged.append([a0, a1])
                    for a0, a1 in merged:
                        if any(chars[q + 1][1][0] < chars[q][1][0] - .5 for q in range(a0, a1 - 1)):
                            # ordre visuel brouillé (bidi) : on réécrit tout le passage latin, de gauche à droite
                            while a0 > 0 and not ARAB.match(chars[a0 - 1][0]) and chars[a0 - 1][0] not in " ":
                                a0 -= 1
                            while a1 < len(chars) and not ARAB.match(chars[a1][0]) and chars[a1][0] not in "،":
                                a1 += 1
                            while a1 > a0 and chars[a1 - 1][0] == " ":
                                a1 -= 1
                            scr.add(a0)
                        else:              # garder la ponctuation collée à la valeur
                            if a0 > 0 and chars[a0 - 1][0] in "(":
                                a0 -= 1
                            if a1 < len(chars) and chars[a1][0] in ",)":
                                a1 += 1
                        seg = text[a0:a1]
                        for rx, rep in rs:
                            seg = rx.sub(rep, seg)
                        parts.append((a0, a1, seg))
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
                        segs = [[max((c[3] for c in cs if c[0].strip()), key=lambda st: st[0], default=cs[0][3]), t_new]]
                    x0 = min(c[1][0] for c in cs); x1 = max(c[1][2] for c in cs)
                    y0 = min(c[1][1] for c in cs); y1 = max(c[1][3] for c in cs)
                    sz = max(c[3][2] for c in cs)
                    if lang == "ar" and (m, pi, round(cs[0][2][1])) in FRW and len(segs) == 1 and segs[0][0][0] == 400:
                        segs = [[(FRW[(m, pi, round(cs[0][2][1]))], st[1], st[2]), t] for st, t in segs]
                    if lang == "fr" and len(segs) == 1:
                        FRW[(m, pi, round(cs[0][2][1]))] = segs[0][0][0]
                    al = align(pills, x0, y0, x1, y1, page.rect.width) if chars_k == 0 and ltr else (1 if ltr or a0 in scr else 0)
                    if al == 1 and chars_k and lang == "ar":
                        al = 1            # arabe : la valeur reste collée au mot arabe à sa droite
                    items.append({"k": "txt", "p": pi, "x0": round(x0, 2), "x1": round(x1, 2), "bl": round(cs[0][2][1], 2),
                                  "sz": round(sz, 2), "ra": 1 if al == 1 else 0, "c": 1 if al == 2 else 0,
                                  "fit": round(x1 - x0, 2) if not ltr and a0 not in scr else 0,
                                  "cx": round((x0 + x1) / 2, 2),
                                  "segs": [{"t": re.sub(r",(?=[A-Za-z]|$)", ",\u00a0", t) if rtl else t, "f": "in", "w": st[0], "col": st[1], "sz": st[2]} for st, t in segs]})
                    if lang == "ar":   # bande étroite autour de la ligne : les lettres arabes voisines débordent
                        blv = cs[0][2][1]
                        pad = -.3 if ltr or a0 in scr else 1.2
                        kill_text.setdefault(pi, []).append(fitz.Rect(x0 - pad, blv - .62 * sz, x1 + pad, blv - .12 * sz))
                    else:
                        kill_text.setdefault(pi, []).append(fitz.Rect(x0 + .3, y0 + .6, x1 - .3, y1 - .6) if False else fitz.Rect(x0 - .3, y0 + .6, x1 + .3, y1 - .6))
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
