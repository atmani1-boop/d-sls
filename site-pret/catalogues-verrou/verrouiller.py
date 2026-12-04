"""Verrouille des catalogues PDF : ouverture et impression permises, modification / copie / extraction / assemblage interdites.
Usage : python3 verrouiller.py <dossier_ou_fichier.pdf> [...]
- Une copie de chaque original est gardée dans <dossier>/_originaux-AAAAMMJJ/ (rien n'est supprimé).
- Mot de passe propriétaire : tiré au hasard pour chaque fichier, jamais écrit ni affiché.
  Pour modifier un catalogue plus tard : repartir de l'original gardé.
- Un PDF déjà verrouillé est laissé tel quel.
"""
import sys, os, secrets, shutil, datetime, pikepdf

PERM = pikepdf.Permissions(accessibility=True, extract=False, modify_annotation=False, modify_assembly=False,
                           modify_form=False, modify_other=False, print_lowres=True, print_highres=True)

def lock(path):
    with pikepdf.open(path) as p:
        if p.is_encrypted:
            print('déjà verrouillé :', path); return
    d = os.path.dirname(os.path.abspath(path))
    bk = os.path.join(d, '_originaux-' + datetime.date.today().strftime('%Y%m%d'))
    os.makedirs(bk, exist_ok=True)
    dst = os.path.join(bk, os.path.basename(path))
    if not os.path.exists(dst): shutil.copy2(path, dst)
    tmp = path + '.verrou.tmp'
    with pikepdf.open(dst) as p:
        p.save(tmp, encryption=pikepdf.Encryption(owner=secrets.token_urlsafe(24), user='', R=6, allow=PERM))
    with pikepdf.open(tmp) as q:  # contrôle : s'ouvre sans mot de passe, même nombre de pages
        with pikepdf.open(dst) as o: assert len(q.pages) == len(o.pages)
    os.replace(tmp, path)
    print('verrouillé :', path)

for a in sys.argv[1:]:
    if os.path.isdir(a):
        for f in sorted(os.listdir(a)):
            if f.lower().endswith('.pdf'): lock(os.path.join(a, f))
    else: lock(a)
