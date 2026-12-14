# Fichiers prêts à publier (non publiés)

Faits à partir des fichiers EN LIGNE du 01/12/2026.

| Fichier | Base en ligne | Changement |
|---|---|---|
| `assets/app.js` | `?v=202612010100` | Bloc 3 seulement : barre « Catalogue PDF · Photométrie LDT/IES · Devis » blanche, sans icônes, « Devis » en onglet orange |
| `assets/dial2050.js` | `?v=11` | Cadran de l'accueil, modèle **B** : grande photo du luminaire dans le disque blanc, nom + chiffres sur une ligne dessous, sans étoiles ni texte sur les arcs, réglage auto pour rester dans le disque |
| `assets/dial2050.css` | `?v=10p` | Styles ajoutés en fin de fichier : disque blanc, bouton « Voir la fiche » plat à contour fin (modèle 1), cadre foncé arrondi autour du tableau de bord (comme les pages catalogue), mise en page B |

Mise en ligne (méthode du relais `api/deploy.php`) :
1. Revérifier que les fichiers en ligne n'ont pas changé depuis.
2. Envoyer les 3 fichiers `assets`.
3. Changer le `?v=` : `app.js` sur toutes les pages qui l'appellent ; `dial2050.js` et `dial2050.css` sur les pages d'accueil des 5 langues.
4. Relire en ligne et refaire les essais (iPhone + PC, jour/nuit, 5 langues).

## Gestion : impression du devis / facture (non publié)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/app.js` | `?v=15.9.157` | Modèle d'en-tête « page complète » : seuls le bandeau du haut et le pied de page sont gardés, la zone du document est blanchie avant d'écrire (impression navigateur + PDF direct). Impression : `@page{size:A4;margin:0}` (plus de date / about:blank / 1/2, une seule page), prix sur une ligne. |

Puis `app.js?v=15.9.157` → `?v=15.9.158` dans `gestion/index.html`, et une phrase dans `gestion/manuel.html`.

## Zoom à deux doigts du catalogue « Feuilleter » (non publié)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `assets/app.js` (dossier `site-pret/zoom/`) | `?v=202612011910` | `window.__dsPinch2` ne s'installe plus pour le catalogue intégré à la page (`#flip`) : seul le zoom de toute la page (en-tête compris) agit. Avant, les pages du catalogue étaient zoomées deux fois et glissaient sous l'en-tête. Le lecteur PDF plein écran (`#dsPdfView`) ne change pas. |

Puis `app.js?v=202612011910` → nouvelle version sur toutes les pages qui l'appellent.

## Gestion : nouvelle fenêtre d'envoi (exemple 1 choisi) — même fichier `gestion/app.js`

`openSendDialog` : aperçu du document en haut (rendu par `generateDocFromView` dans un cadre), « Avec cachet / Sans cachet », 5 icônes (Email, WhatsApp, Signature/Portail, WeChat, Imprimer), un seul bouton orange. Les anciens boutons restent cachés et sont déclenchés par le bouton orange (mêmes fonctions d'envoi). `window._sendMode` est maintenant bien renseigné.

## Vitesse de la Gestion (dossier `site-pret/vitesse/`)

| Fichier | Changement |
|---|---|
| `fr|it|en|es|ar/gestion-dslsg.html` (page en ligne `/xx/gestion-dslsg`) | L'iframe intégrée ne charge plus `/gestion/` d'office (`src="about:blank" data-src="/gestion/"`) : le script du site l'ouvrait de toute façon dans son propre cadre → double chargement supprimé. Secours : si le script du site ne démarre pas, l'iframe se charge seule après 4 s. Seule cette ligne change dans chaque page. |
| `gestion/guard.js` (base `?v=2`) | Un fichier externe (CDN) qui ne répond pas ne relance plus toute la Gestion. Puis `guard.js?v=2` → `?v=3` dans `gestion/index.html`. |

Mesure (iPhone simulé) : Gestion chargée 3 fois → 1 fois, prête 6,4 s → 4,8 s, 1 972 Ko → 1 315 Ko.

## Gestion : devis hors taxes — exemple 3 choisi (dossier `site-pret/devis-ht/`)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/app.js` | `?v=15.9.158` | Devis : réglage `ht_only` (TVA 0, « Total hors taxes (HT) », impression / PDF / envoi sans TVA, « Arrêté … HT »). Liste cachée `#ndHt` pilotée par l'interrupteur. |
| `gestion/montant-client.js` | `?v=1` | Devis : interrupteur « Devis hors taxes », case « Montant demandé » repliée derrière « ＋ Le client impose un montant », TTC grisé en HT seul, étiquette « HORS TAXES » dans le titre. Facture inchangée. |
| `gestion/devis-mobile.js` | `?v=2` | Téléphone : interrupteur et lien visibles à l'étape « Client », barre du bas « Total HT » en mode hors taxes. |

Versions dans `gestion/index.html` : `app.js?v=15.9.158` → `15.9.159`, `montant-client.js?v=1` → `2`, `devis-mobile.js?v=2` → `3`. Phrase pour `gestion/manuel.html` : « Devis hors taxes : activez l'interrupteur “Devis hors taxes” à l'étape Client ; le devis n'a pas de TVA et le total est en HT. Si le client impose un montant, touchez “Le client impose un montant”. »

## Gestion : devis propre sur téléphone (dossier `site-pret/devis-defauts/`)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/app.js` | `?v=15.9.160` | Aperçu / impression : page A4 `#dsA4` réduite à la largeur du téléphone (plus de page coupée) ; message d'envoi « HT » pour un devis hors taxes. |
| `gestion/qr-docs.js` | `?v=2` | QR signé en bas à gauche par défaut ; choix « En bas à gauche / En bas à droite / Place 5 » dans Paramètres. |
| `gestion/fix-mobile.js` | `?v=9` | Bouton PDF de l'aperçu téléphone : **une seule page** (avant : 2 pages, la 2e vide, avec les boutons Imprimer / Fermer dans le PDF). Et : Gestion dans la page du site (bandeau D-SLS au-dessus), menu ouvert = le doigt fait défiler le menu seulement (le bandeau ne bouge plus), menu accroché sous le bandeau et arrêté au bas de l'écran. |
| `gestion/cat-picker.js` | `?v=1` | « Puissance (W) » : plus de liste de boutons 20 W…120 W, une case libre pleine largeur « Tapez la puissance (ex. 60) ». |
| `gestion/ui2026-gestion.css` | `?v=10` | Téléphone : menu compact (188 px au lieu de 240, boutons 34 px, texte 13,5 px), la page derrière ne défile plus quand le menu est ouvert ; tableau de bord « CA réel vs pipeline » sur une colonne, « Par devise » dans le cadre. |
| `gestion/index.html` | en ligne | `app.js?v=15.9.161`, `qr-docs.js?v=3`, `fix-mobile.js?v=10`, `cat-picker.js?v=2`, `ui2026-gestion.css?v=11` (seules ces 5 lignes changent). |
| `gestion/manuel.html` | en ligne (`/gestion/manuel`) | Chapitre 06, « Remplir le devis » : phrase sur la case puissance libre et le PDF d'une page. Chapitre 02, « Utiliser le menu » : phrase sur le menu stable au téléphone. |

Ordre : les 4 scripts et la feuille de style d'abord, les vérifier en ligne, PUIS `index.html`, puis `manuel.html`.
Après la mise en ligne : Paramètres → QR signé → choisir « En bas à gauche » (le compte a encore l'ancienne « place »).

## Gestion : zoom à deux doigts accroché en haut (dossier `site-pret/zoom-haut/`)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/fix-mobile.js` | `?v=10` | Dans la page du site, le zoom à deux doigts (code du site, `assets/app.js`) grossissait seulement la Gestion, qui passait sous le bandeau. Maintenant le bandeau D-SLS et la Gestion grossissent ensemble (le conteneur `#dsSc` du site est agrandi, haut de l'écran fixe) ; au relâchement tout revient en place. Et : téléphone, bouton « Envoyer / Imprimer » — la visionneuse ne s'ouvre plus par-dessus la fenêtre d'envoi (son aperçu `#sv2Frame` est dessiné normalement), donc le choix Email / WhatsApp / Signature / Imprimer est de nouveau visible ; « Imprimer » ouvre toujours la visionneuse. |
| `gestion/index.html` | en ligne | `fix-mobile.js?v=10` → `?v=11` (seule ligne qui change). |
| `gestion/manuel.html` | en ligne | Chapitre 02, « Jour / nuit et plein écran » : une phrase sur le zoom. |

Ordre : `fix-mobile.js`, le vérifier en ligne, PUIS `index.html`, puis `manuel.html`.

## Gestion : menu « exemple 3 » (dossier `site-pret/menu-ex3/`)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/ui2026-gestion.css` | `?v=11` | Menu de gauche comme le menu du site (exemple 3) : une colonne, rond orange + pastille, titre + petite ligne (français ; masquée dans les autres langues), flèche ronde, nombre orange (ex. Devis), rubriques groupées dans un cadre arrondi. Téléphone (menu 330 px max) et ordinateur (236 px, inchangé), jour et nuit. CSS seulement, ajouté en fin de fichier. |
| `gestion/index.html` | en ligne | `ui2026-gestion.css?v=11` → `?v=12` (seule ligne qui change). |
| `gestion/manuel.html` | en ligne | Chapitre 02, « Utiliser le menu » : description du nouveau menu. |

Ordre : `ui2026-gestion.css`, le vérifier en ligne, PUIS `index.html`, puis `manuel.html`.

## Gestion : devis téléphone « exemple 1 » (dossier `site-pret/devis-ex1/`)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/devis-mobile.js` | `?v=4` | Téléphone (devis et facture) : 5 étapes Client / Articles / Totaux / Enregistrer / Envoyer ; bouton « ‹ Retour » ; HT et montant imposé passent à l'étape Totaux ; aperçu du PDF à l'étape Enregistrer ; après l'enregistrement la fenêtre d'envoi (WhatsApp, e-mail, signature, imprimer) s'ouvre seule ; case manquante en rouge + message qui reste ; « Suivant » bloqué si un article tapé n'est pas ajouté ou s'il n'y a aucun article ; confirmation avant « Retirer » (aussi sur PC) ; unités en plus (ml, m², m³, kg, litre, heure, jour, forfait, ensemble). PC inchangé sinon. |
| `gestion/index.html` | en ligne | `devis-mobile.js?v=4` → `?v=5` (seule ligne qui change). |
| `gestion/manuel.html` | en ligne | Chapitre 06, « Remplir le devis » : description des 5 étapes. |

Ordre : `devis-mobile.js`, le vérifier en ligne, PUIS `index.html`, puis `manuel.html`.

## Gestion : hors catalogue, Modifier, Coller (dossier `site-pret/devis-ex1b/`)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/devis-mobile.js` | `?v=5` | Étape Articles (téléphone) : boutons « 📦 Catalogue / ✏️ Hors catalogue » (hors catalogue : pas d'ajout au catalogue produits), case « Description » (ajoutée à la désignation : « désignation — description ») ; bouton « ✎ Modifier » sur chaque ligne (remet tout dans le formulaire, « ✓ » remplace la ligne à sa place) ; « 📋 Coller les coordonnées » dans « Nouveau client » (téléphone et PC) : nom, ICE, téléphone, e-mail, adresse remplis depuis un texte copié ; l'unité d'une ligne (ex. ml) reste affichée. |
| `gestion/index.html` | en ligne | `devis-mobile.js?v=5` → `?v=6` (seule ligne qui change). |
| `gestion/manuel.html` | en ligne | Chapitre 06 : une phrase sur ces 3 ajouts. |

Ordre : `devis-mobile.js`, le vérifier en ligne, PUIS `index.html`, puis `manuel.html`.

## Gestion : QR signé en bas à gauche (dossier `site-pret/qr-bas-gauche/`)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/qr-docs.js` | `?v=3` | L'ancienne place enregistrée en haut à droite (x 170.5, y 14 — sur l'adresse de l'en-tête) n'est plus suivie d'office : QR signé en bas à gauche. Elle ne revient que si « Place 5 » est choisie de nouveau dans Paramètres (marque `qr_place_ok`). Aucune donnée modifiée. |
| `gestion/index.html` | en ligne | `qr-docs.js?v=3` → `?v=4` (seule ligne qui change). |

Ordre : `qr-docs.js`, le vérifier en ligne, PUIS `index.html`.

## Gestion : « Avec cachet / Sans cachet » (dossier `site-pret/cachet/`)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/devis-mobile.js` | `?v=6` | Fenêtre « Envoyer » : le choix « Sans cachet » marchait (mode simple) mais la peinture des boutons gardait « Avec cachet » en orange — on croyait que rien ne changeait. Les deux boutons sont repeints à chaque choix. Ajout en fin de fichier seulement. |
| `gestion/index.html` | en ligne | `devis-mobile.js?v=6` → `?v=7` (seule ligne qui change). |

Ordre : `devis-mobile.js`, le vérifier en ligne, PUIS `index.html`.

## Gestion : zoom élastique sur toute la page (dossier `site-pret/zoom-page/`)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/fix-mobile.js` | `?v=12` | Le « zoom élastique » (v12) n'agrandissait que la Gestion dans son cadre : bandeau du site non agrandi, Gestion coupée à droite. v13 : même geste (deux doigts, suit les doigts, revient au relâché), mais c'est le bloc `#dsSc` du site (bandeau + Gestion) qui grossit ; marche aussi si le geste commence sur le bandeau. Hors page du site (`/gestion/` seule) : comme v12. Seul ce bloc change. |
| `gestion/index.html` | en ligne | `fix-mobile.js?v=12` → `?v=13` (seule ligne qui change). |

Ordre : `fix-mobile.js`, le vérifier en ligne, PUIS `index.html`.

## Gestion : aperçu encadré comme les boutons (dossier `site-pret/apercu-cadre/`)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/ui2026-gestion.css` | `?v=12` | Aperçu du document (fenêtre « Envoyer », étape « Enregistrer », grand aperçu) : contour foncé fin + coins arrondis 12 px, comme les boutons. CSS ajouté en fin de fichier. |
| `gestion/index.html` | en ligne | `ui2026-gestion.css?v=12` → `?v=13` (seule ligne qui change). |

Ordre : `ui2026-gestion.css`, le vérifier en ligne, PUIS `index.html`.

## Site entier : zoom élastique comme la Gestion (dossier `site-pret/zoom-site/`)

| Fichier | Base en ligne | Changement |
|---|---|---|
| `assets/app.js` | `?v=202612012300` | Seul le bloc « 2026-11-07 — téléphone : zoom en pinçant » (M15) est remplacé. Avant : il n'agrandissait que `#page`, sans pouvoir se déplacer, et ne se déclenchait pas sur l'accueil (l'animation 3D gardait les doigts). Maintenant (téléphone ≤ 1024 px) : deux doigts agrandissent TOUTE la page — bandeau `.topbar` + `#page` + pied ensemble, ou `#dsSc` (bandeau + plateforme) quand une plateforme est ouverte (Marchés publics, Calcul photométrique, CMS TALQ…) ; tant qu'un doigt touche l'écran la page suit les doigts (lecture du catalogue « Feuilleter ») ; retour en place au relâché. Écouteurs sur `window` en capture. Le lecteur PDF `#dsPdfView` garde son zoom à lui. La Gestion garde le sien (`fix-mobile.js?v=13`, même principe). |

Mise en ligne : envoyer `assets/app.js`, le relire en ligne, PUIS changer `app.js?v=202612012300` → `app.js?v=202612021900` sur toutes les pages qui l'appellent (5 langues), puis vérifier une page par langue.

## Verrou de défilement (Gestion : `site-pret/verrou-defilement/` ; site : ajouté à `site-pret/zoom-site/assets/app.js`)

Téléphone : quand on fait défiler, toucher une option n'ouvre plus rien. Un clic est annulé si la page défilait dans les 220 ms avant le toucher (le toucher qui arrête un défilement lancé), si le doigt a bougé de plus de 10 px, ou pendant un geste à deux doigts. Les cases de saisie restent utilisables. Bloc ajouté en fin de fichier.

| Fichier | Base en ligne | Changement |
|---|---|---|
| `gestion/fix-mobile.js` | `?v=13` | + verrou de défilement. |
| `gestion/index.html` | en ligne | `fix-mobile.js?v=13` → `?v=14` (seule ligne qui change). |
| `assets/app.js` (site) | `?v=202612012300` | Le fichier de `site-pret/zoom-site/` contient maintenant aussi le verrou (zoom élastique + verrou, une seule publication). |

## Site : « Télécharger le PDF » montrait l'ancienne version du catalogue (ajouté à `site-pret/zoom-site/assets/app.js`)

Cause : la visionneuse affiche les images de pages `/assets/img/pages/<CATALOGUE…>/p-NN.webp` (faites le 29/10/2026) au lieu du PDF (mis à jour le 29/11/2026) ; WhatsApp et e-mail envoient le PDF, donc la nouvelle version.
Correction (bloc `view()` de la visionneuse) : comparaison de la date du PDF et de `p-01.webp` (requêtes HEAD) ; si le PDF est plus récent, la visionneuse affiche le PDF lui-même (pdf.js) ; sinon les images, comme avant.
À faire plus tard (côté serveur, sur accord) : régénérer les images de pages des catalogues mis à jour pour retrouver l'affichage rapide — et changer `?hq=3` en `?hq=4` dans ce bloc, car ces images sont en cache 30 jours.

## Zoom de l'iPhone qui restait agrandi (dossier `site-pret/zoom-retour/`)

Le zoom élastique du site (app.js?v=202612030030) marche sur toutes les pages. Mais le zoom propre à l'iPhone (double-touche, ou geste non capté) laissait la page agrandie et coupée.
Ajout en fin de fichier (même bloc dans les deux, il ne s'exécute qu'une fois, dans la page du haut) : `touch-action: manipulation` sur la page (plus de zoom à la double-touche) et, quand plus aucun doigt ne touche l'écran et que `visualViewport.scale` > 1, la balise viewport est changée un instant (initial-scale/maximum-scale 1.0001) puis remise : l'iPhone revient à la taille normale.

| Fichier | Base en ligne | Changement |
|---|---|---|
| `assets/app.js` | `?v=202612030030` | + bloc ci-dessus. Puis `app.js?v=202612030030` → `?v=202612031200` sur toutes les pages (5 langues). |
| `gestion/fix-mobile.js` | `?v=14` | + même bloc (Gestion ouverte seule, `/gestion/`). |
| `gestion/index.html` | en ligne | `fix-mobile.js?v=14` → `?v=15` (seule ligne qui change). |

Ordre : les deux scripts, les relire en ligne, PUIS les pages / index.html.

## Zoom élastique : plus de blocage (dossier `site-pret/zoom-colle/`)

Cause du blocage : pincer avec un doigt sur une case de saisie (la recherche de l'en-tête, les champs de la Gestion) faisait s'effacer le zoom élastique ; le zoom de l'iPhone prenait la main et la page restait agrandie, en-tête décollé.
- Les cases de saisie ne font plus partie des zones exclues (restent exclues : cartes, lecteur PDF, menu du site, assistant).
- Filet de sécurité : si aucun mouvement de doigt pendant 4 s alors que la page est agrandie (relâché perdu), elle revient seule.

| Fichier | Base en ligne | Changement |
|---|---|---|
| `assets/app.js` | `?v=202612031200` | bloc zoom élastique (M15) : liste OFF + filet. Puis `app.js?v=202612031200` → `?v=202612031800` sur toutes les pages (5 langues). |
| `gestion/fix-mobile.js` | `?v=15` | même correction dans le zoom de la Gestion. |
| `gestion/index.html` | en ligne | `fix-mobile.js?v=15` → `?v=16`. |

## Zoom élastique : doigts comptés sur tout l'écran (dossier `site-pret/zoom-doigts/`)

Sur iPhone, un doigt sur le bandeau du site et l'autre dans la plateforme (Marchés publics, Gestion…) : chaque document ne voyait qu'un doigt, aucun zoom ne partait et le zoom de l'iPhone prenait la main (page agrandie sans le bandeau, ou bloquée).
- `assets/app.js` (base `?v=202612031800`) : le zoom élastique du site garde la position de tous les doigts posés, quel que soit le document (page du haut ou cadre de plateforme), et part dès qu'il y en a deux. Puis `app.js?v=202612031800` → `?v=202612032100` sur toutes les pages (5 langues).
- Ajout 03/12 (même fichier `assets/app.js`) : le bandeau du haut (logo, menu, recherche) avait une ancienne règle « transform:none !important » dans `style.css` : il ne grossissait pas et la page passait par-dessus. Le zoom est maintenant imposé sur le bandeau, la page et le pied : tout grossit en un seul bloc. Rien d'autre ne change.
- `gestion/fix-mobile.js` (base `?v=16`) : dans la page du site, la Gestion laisse le zoom du site tout gérer (il s'installe aussi dans le cadre de la Gestion). Gestion ouverte seule (`/gestion/`) : inchangé.
- `gestion/index.html` : `fix-mobile.js?v=16` → `?v=17`.

## Devis / facture : « Modifier » garde tout (dossier `site-pret/devis-modifier/`)

Sur iPhone, « Modifier » sur un devis rouvrait l'assistant à l'étape 1 avec la date du jour (et le client vide quand la fiche n'avait que le nom) : on croyait repartir de zéro.
- `gestion/devis-mobile.js` (base `?v=7`, en ligne) : en modification, la date et le client enregistrés sont remis (téléphone et PC) ; sur téléphone, un encadré « ✏️ Modification — tout est gardé » résume client, date, articles, total (chaque ligne mène à son étape) et « 💾 Enregistrer les modifications » est possible à chaque étape. Même devis mis à jour (aucun nouveau numéro). Nouveau devis : inchangé.
- `gestion/index.html` (base : en ligne) : `devis-mobile.js?v=7` → `?v=8`. Rien d'autre.
- `gestion/manuel.html` (base : en ligne) : une phrase ajoutée au chapitre 06 (Du devis à la facture).
Ordre : `devis-mobile.js` d'abord (vérifier en ligne), puis `index.html`, puis `manuel.html`. Aucune donnée touchée.

## Flèche orange « haut de page » retirée (dossier `site-pret/fleche-haut/`)

L'utilisateur a demandé de supprimer la flèche orange en bas à droite (bouton `#dsTop`), visible par-dessus la Gestion et les autres plateformes.
- `assets/app.js` (base `?v=202612032230`, en ligne) : une seule règle CSS ajoutée, qui cache `#dsTop` partout (site et plateformes). Rien d'autre ne change.
- Puis `app.js?v=202612032230` → `?v=202612032330` sur toutes les pages (5 langues).

## Marchés publics : seule la case à cocher réagit au doigt (dossier `site-pret/case-seule/`)

Dans les fenêtres à cocher (Procédure, Tri, Annonce, régions, villes, communes, pays…), toucher le texte de la ligne cochait aussi : en faisant défiler, on cochait sans le vouloir. Maintenant seule la case (avec 12 px de marge autour) coche ; le texte ne fait rien.
Même règle pour les interrupteurs : sur **Acheteur** (Public / Semi-public / Privé) seul le petit interrupteur rouge/vert réagit (12 px de marge) ; sur chaque tuile **Secteurs**, seul l'interrupteur en haut de la tuile réagit (5 px de marge, les tuiles sont petites). Toucher le nom, l'icône ou le nombre ne fait plus rien.
Les bandeaux **ACHETEUR** et **SECTEURS** passent du vert à l'orange D-SLS `#F68A00`. Aperçu : `apercu-interrupteurs.png`.
- `assets/ao-public.js` (base `?v=173`, en ligne) : deux blocs ajoutés à la fin (cases, puis interrupteurs + couleur). Rien d'autre ne change.
- Puis `ao-public.js?v=173` → `?v=174` sur les 5 pages `/{fr,it,en,es,ar}/appels-offres`.

## Marchés publics : lignes à choix, seuls l'icône et la flèche s'ouvrent (dossier `site-pret/ligne-seule/`)

Les paquets case-seule, devis-modifier et fleche-haut sont déjà en ligne (ao-public.js v175 identique au paquet).
Sur les lignes Annonce, Région, Ville, Commune (et les autres listes du tableau de bord : Procédure, Tri…), toucher le texte en faisant défiler ouvrait la liste. Maintenant seule l'icône à gauche (3 px de marge) l'ouvre ; le texte et la flèche sont verrouillés. Le clavier (Entrée, flèches) ouvre toujours la liste.
Aussi : la zone des interrupteurs Acheteur et Secteurs est resserrée à 3 px autour de l'interrupteur (bloc `__dsSwSeul`, avant 12 px / 5 px).
Carte « Alertes » (onglet Secteurs) : seul l'interrupteur (`#secNt .sg-sw`) réagit, « Régler mes alertes » (`#sgCfg`) s'ouvre seulement par l'icône ⚙ ; le texte est verrouillé.
- `assets/ao-public.js` (base `?v=175`, en ligne) : deux blocs ajoutés à la fin (`__dsLigneSeule`, `__dsAlSeul`) et marges des interrupteurs (`__dsSwSeul`) réduites à 3 px. Rien d'autre ne change.
- Publier le fichier, vérifier qu'il est identique, puis `ao-public.js?v=175` → `?v=176` sur les 5 pages `/{fr,it,en,es,ar}/appels-offres`.
- Page d'essai pour l'utilisateur : `essai-zones.html` (à ne pas mettre en ligne).

## Marchés publics : flèche verrouillée, carte Alertes, interrupteur « Mes alertes » rouge/vert (dossier `site-pret/alertes-rouge/`)

MISE À JOUR : en ligne maintenant, `ao-public.js?v=177` = ligne-seule au commit 9eb35ce (flèche verrouillée et carte Alertes verrouillée déjà en ligne). Ce paquet = cette v177 en ligne + deux blocs à la fin (`__dsAlCouleur`, `__dsAlMk`). À publier en **v178**. Contenu complet :
1. Lignes à choix : seule l'icône ouvre ; la flèche est verrouillée aussi.
2. Carte « Alertes » des secteurs : seuls l'interrupteur et l'icône ⚙ de « Régler mes alertes » réagissent (`__dsAlSeul`).
3. « Mes alertes » : l'interrupteur général restait vert une fois désactivé, car un script du site fige la couleur en style en ligne au premier affichage. Maintenant il est vert quand c'est actif et rouge quand c'est suspendu ; `aria-checked` est aussi mis à jour (`__dsAlCouleur`).
4. « Alertes » remonte dans la carte Acheteur, à droite de Public / Semi-public / Privé, en version compacte : 🔔 Alertes, interrupteur vert/rouge, bouton ⚙ et état. Elle est reliée aux vrais boutons `#secNt` / `#sgCfg`, et la carte d'origine dans Secteurs est masquée (`__dsAlMk`). Aperçu : `apercu-alertes-acheteur.png`.
- `assets/ao-public.js` : publier le fichier, vérifier qu'il est identique, puis `ao-public.js?v=177` → `?v=178` sur les 5 pages `/{fr,it,en,es,ar}/appels-offres`.
- `essai-zones.html` : page d'essai pour l'utilisateur, à ne pas mettre en ligne.

## Marchés publics : finition du cadre Alertes de la carte Acheteur (dossier `site-pret/alertes-finition/`)

En ligne : `ao-public.js?v=178` = paquet alertes-rouge (Alertes dans la carte Acheteur + interrupteur rouge/vert). Ce paquet = cette v178 avec quatre retouches dans le bloc `__dsAlMk` :
- mode nuit : le bouton ⚙ n'est plus un carré blanc illisible (fond gris foncé, icône blanche), et le texte d'état est lisible ;
- téléphones de 360 px ou moins : Alertes passe sous Privé, sur toute la largeur, au lieu d'être écrasé ;
- recalcul de la grille quand on tourne l’écran ;
- le bouton ⚙ porte le mot « Réglages » (fr Réglages, it Impostazioni, en Settings, es Ajustes, ar الإعدادات, selon la langue de la page).
Publier `assets/ao-public.js`, vérifier qu'il est identique, puis `ao-public.js?v=178` → `?v=179` sur les 5 pages `/{fr,it,en,es,ar}/appels-offres`. Ne pas publier `alertes-valider.html` ni les `apercu-*.png`.

## Marchés publics : Date limite « du → au » en bandeau plat (dossier `site-pret/dates-bandeau/`)

En ligne : `ao-public.js?v=179` (paquet alertes-finition). Ce paquet = cette v179 + un bloc ajouté à la fin (`__dsDBar`) :
- les champs « du / au » de la Date limite deviennent un seul bandeau plat (sans relief) : « du 10 déc. → au 25 déc. », « jj/mm » quand vide ;
- le vrai champ date reste dessous, transparent : le calendrier du site s'ouvre comme avant ;
- une croix ✕ efface les deux dates ; 5 langues, flèche inversée en arabe.
Publier `assets/ao-public.js`, vérifier qu'il est identique, puis `ao-public.js?v=179` → `?v=180` sur les 5 pages `/{fr,it,en,es,ar}/appels-offres`. Ne pas publier `dates-valider.html` ni les `apercu-*.png`.

## Calcul photométrique : barre de recherche sous le titre (dossier `site-pret/calcul-barre/`)

Constat (iPhone, Calcul ouvert dans le cadre des plateformes) : la loupe et le bouton « Calcul » de la barre placée sous « Étude photométrique » ne faisaient rien (seule la touche Entrée du clavier lançait la recherche), et les exemples défilaient sans arrêt (écran qui bouge).
En ligne : `etude2050.js?v=179`. Ce paquet = ce fichier + un bloc à la fin (`__dsEtuQx`) :
- loupe et « Calcul » lancent la recherche comme Entrée ; champ vide : le clavier s'ouvre ;
- les exemples restent immobiles.
Publier `assets/etude2050.js`, vérifier qu'il est identique, puis `etude2050.js?v=179` → `?v=180` sur les 5 pages `/{fr,it,en,es,ar}/etude-photometrique`. Ne pas publier les `apercu-*.png`.

## Gestion : plus d'alertes à chaque ouverture + colonne du menu stable (dossier `site-pret/gestion-alertes/`)

Constat (iPhone) : à chaque ouverture, deux alertes : « ✨ Gestion mise à jour (v15.9.64) » et « ⛔ Document validé F-2026-0062 : le champ « devise » ne peut plus être modifié ».
Causes :
- `gestion/version.json` dit `15.9.64`, mais l'application est `15.9.139` (app.js `?v=15.9.163`). `guard.js` comparait « différent » et non « plus récent » : à chaque retour dans l'appli (plus de 10 min), il rechargeait la page et affichait « mise à jour v15.9.64 ».
- La facture validée F-2026-0062 : au démarrage, une modification du champ devise est renvoyée, le serveur la refuse (c'est normal, il protège le document) et remet sa version ; l'alerte ⛔ s'affiche à chaque fois. **Pas trouvé** quel code modifie ce champ : à vérifier côté serveur (journal des refus de `/api/records` pour F-2026-0062 : quelle valeur de devise est envoyée).
En ligne : `guard.js?v=3`. Ce paquet = ce fichier + 3 changements :
- mise à jour seulement si la version du serveur est **plus récente** (plus de rechargement vers 15.9.64) ;
- après une vraie mise à jour : pas de message, une ligne dans le journal (`dsls_guard_log`) ;
- refus « ⛔ Document validé … » : pas d'alerte, la version validée du serveur est gardée (comme avant), une ligne dans le journal. Les autres alertes ne changent pas.
- colonne du menu (`#sidebar`, iPhone) : elle glissait à gauche / à droite au doigt (1 px de trop en largeur + rebond iOS). Elle reste immobile de côté ; le défilement haut / bas marche toujours (style `dsGuardSb` ajouté par guard.js).
Aucune donnée touchée. Publier `gestion/guard.js` (identique à `gestion-alertes/guard.js`), vérifier qu'il est identique, puis dans `gestion/index.html` seulement `guard.js?v=3` → `?v=4`. Ne **pas** toucher `gestion/version.json` : une valeur plus grande que `APP_VERSION` (15.9.139) ferait recharger la page en boucle.
Phrase pour `gestion/manuel.html`, chapitre 01, après « Si l'écran se bloque » : « <b>Alertes à l'ouverture</b> : Gestion se met à jour seule, sans message, seulement quand une version plus récente existe. Un document validé reste protégé : si une modification arrive dessus, Gestion garde la version validée sans afficher d'alerte. La colonne du menu reste immobile de côté ; elle défile seulement de haut en bas. »
Ne pas publier `gestion-valider.html`.

## Zoom élastique : plus de page bloquée agrandie (dossier `site-pret/zoom-souple/`)

Constat (iPhone, accueil, animation rue / LiDAR) : après un pincement, la page restait agrandie et coupée (« pas élastique, ça bloque »).
En simulation, le zoom élastique marche sur l'animation ; blocage pas reproduit tel quel. Causes probables corrigées :
- relâché des doigts perdu par le téléphone : la page attendait 4 s avant de revenir → 1,5 s ;
- doigt « fantôme » gardé 4 s : le pincement suivant comptait 3 doigts, le zoom de l'iPhone prenait la main et restait bloqué → oublié après 1,5 s ;
- zoom de l'iPhone lui-même : s'il reste agrandi sans aucun doigt depuis 1,5 s, retour automatique (avant : seulement au relâché, jamais si le relâché était perdu) ;
- pendant le zoom, les animations de la page s'arrêtent (accueil très chargé), elles repartent au relâché.
En ligne : `assets/app.js?v=202612032330`. Ce paquet = ce fichier avec ces 4 retouches (bloc M15 et bloc « zoom de l'iPhone »), rien d'autre.
Publier `assets/app.js`, vérifier qu'il est identique, puis `app.js?v=202612032330` → `?v=202612040100` sur toutes les pages qui l'appellent (5 langues), vérifier une page par langue. Ne pas publier `zoom-valider.html`.
La Gestion ouverte seule (`/gestion/`) a sa propre copie du zoom (`gestion/fix-mobile.js`) : non modifiée ici.

## Accueil : cadre fin comme l'aperçu du devis (dossier `site-pret/cadre-fin/`)

Demande : sur PC et iPhone, les blocs encadrés de l'accueil (grande image avec les luminaires, LiDAR, et les autres sections `c50`, `hx`, `ld`, `pz`) doivent avoir le même cadre que l'aperçu du devis, sans gros bord noir.
En ligne : `assets/dial2050.css?v=12p`. Seules 2 règles changent (lignes `section.c50` et `section.hx, .ld, .pz`) :
- bord `clamp(7px,1vw,12px) solid #2A2E35` → `3px solid #2A2E35` ;
- coins `clamp(22px,3vw,36px)` → `clamp(20px,2.6vw,30px)` ;
- ombre : anneau gris + liseré blanc + ombre forte → une ombre douce `0 10px 26px rgba(20,28,40,.16)`.
Publier `assets/dial2050.css`, vérifier qu'il est identique, puis `dial2050.css?v=12p` → `?v=13p` sur toutes les pages qui l'appellent (au moins `/{fr,it,en,es,ar}/`), vérifier une page par langue. Ne pas publier `cadre-valider.html`.

## Catalogues PDF verrouillés (dossier `site-pret/catalogues-verrou/`)

Demande : tous les catalogues verrouillés pour que personne ne puisse les modifier.
Verrou PDF : ouverture et impression libres, sans mot de passe ; modification, copie du texte, extraction / assemblage de pages et annotations interdites. Mot de passe propriétaire tiré au hasard pour chaque fichier, jamais écrit ni affiché (aucun secret dans le code). Pour modifier un catalogue plus tard : repartir de l'original gardé.
1. **Catalogues du site (`/docs/*.pdf`, environ 50 fichiers)** : sur le serveur, `python3 verrouiller.py <dossier docs>` (besoin de `pikepdf`). Le script garde d'abord une copie de chaque original dans `docs/_originaux-AAAAMMJJ/` (rien n'est supprimé), laisse tel quel un PDF déjà verrouillé (certains le sont déjà, ex. D-SLS-4), vérifie le nombre de pages avant de remplacer. Les liens ne changent pas. Bloquer l'accès web à `docs/_originaux-*` (ou les ranger hors du dossier public).
2. **Catalogue digital (PDF fabriqué dans le navigateur)** : `assets/catpdf.js` = en ligne `?v=4` + verrou jsPDF (`encryption`, permission « print » seule). Publier, vérifier identique, puis `catpdf.js?v=4` → `?v=5` sur toutes les pages qui l'appellent.
Testé ici : script sur 2 catalogues du site (rendu OK, déjà-verrouillé détecté), générateur jsPDF 4.2.1 → PDF chiffré, s'ouvre et s'imprime.
Limite à dire au client : le verrou PDF est respecté par les lecteurs (Acrobat, Aperçu, navigateurs), mais un outil spécialisé peut le retirer ; il empêche la modification courante, pas un pirate.

## catalogue-modes (propositions, rien à publier)
Page de choix : `catalogue-modes/catalogue-modes-options.html`, avec 4 présentations des deux modes du Catalogue digital (Puissance exacte / Conforme au CPS) : A deux cartes, B interrupteur, C assistant 4 étapes, D formulaire unique. Aucun fichier du site n'est modifié. Le paquet sera préparé après le choix de l'utilisateur.

## catalogue-v6 (Générateur LOTUS : catalogue nouvelle génération V6 selon la puissance)
Le Générateur utilisait l'ancien catalogue LOTUS V1 (13/11, 28 pages). Le paquet le remplace par les catalogues V6 du 30/11 (un par modèle, 27 pages, `docs/CATALOGUE_LOTUS_<1|2|3>_D-SLS-14_V6_<LANG>_WEB.pdf`).
Le modèle est choisi selon la puissance : ≤ 50 W → LOTUS 3, ≤ 100 W → LOTUS 2, > 100 W → LOTUS 1.
Validation : `catalogue-v6/catalogue-v6-valider.html`.

Contenu :
- `assets/cat/v6/<lang>/L<1|2|3>/p-01…27.webp` (environ 65 Mo) : pages V6 où seuls les textes variables sont effacés et l'ancienne ligne orange des tables est retirée. Ce sont de nouveaux fichiers : aucune image existante n'est remplacée ni supprimée.
- `assets/cat/lotus-v6.json` : par langue, `{lo, hi, mod:{1,2,3}}`. Chaque modèle contient `{n, w, pages, it, rows}`, au même format que catfull. Les jetons utilisés sont {PW} {FL} {CCT} {CCTS} {CCTV} {IRCN} {DIMA}.
- `assets/catprint.js` : live `?v=10`, avec les changements suivants :
  - choix du modèle si `full.mod` ;
  - image de rustine facultative (`it.pi`) ;
  - nouveaux jetons {CCTS}, {CCTV}, {DIMA}.
- `assets/pwr.js` : copie de la version publique, avec 2 lignes en plus :
  - `if(FF&&FF.mod)FF=FF.mod[...]` dans catOpts ;
  - `LMv` aussi avec `C.full.mod`.
- `build_v6.py` : outil qui refait tout à partir des PDF V6.

À faire côté serveur :
1. Copier `assets/cat/v6/` et `assets/cat/lotus-v6.json`. Ne rien supprimer : les fichiers V1 restent.
2. Remplacer `assets/catprint.js`, puis `catprint.js?v=10` → `?v=11` partout où il est appelé (pages produit et Générateur de l'espace privé).
3. Générateur privé, produit D-SLS-14 LOTUS : mettre `full` = `lotus-v6.json[langue]` dans sa configuration.
   - Les chemins `../assets/cat/v6/...` sont relatifs à une page placée dans `/fr/`, `/it/`… : les adapter si le Générateur est ailleurs.
   - Appliquer dans son pwr.js les 2 lignes ci-dessus. Ne prendre le fichier `assets/pwr.js` du paquet que s'il est identique à celui du Générateur.
   - Augmenter la version de pwr.js.
4. Essai : générer le PDF à 30, 80 et 150 W, en fr et en ar. Résultat attendu : 27 pages, le bon modèle et la ligne orange sur la bonne puissance.
5. Mettre à jour `gestion/manuel.html` seulement si le Générateur y est décrit.

Non vérifié : le Générateur de l'espace privé, qui demande une connexion. Le rendu a été testé avec le catprint.js du site sur la page publique LOTUS.

## Plateformes : les cartes « fonctions » ne s'ouvraient pas (`site-pret/fonctions-cliquables/`)

Défaut : dans la présentation d'une plateforme (Marchés publics, Calcul photométrique, Gestion, CMS TALQ), les cartes « Ce que vous pouvez faire » et « Toutes les fonctions de la plateforme » avaient l'air de boutons, mais ne faisaient rien quand on les touchait (simples `<div>` sans action).

Correction (3 remplacements dans `assets/app.js`) :
- chaque carte porte `data-v="feat" role="button" tabindex="0"` et un curseur main ;
- toucher une carte fait comme « Voir la démo » : Marchés publics et Calcul ouvrent la plateforme ; Gestion ouvre la démo ; CMS TALQ (sans démo) ouvre la connexion ;
- clavier : Entrée ou Espace sur une carte l'ouvre.

| Fichier | Base | Contenu |
|---|---|---|
| `assets/app.js` | en ligne `?v=202612041200` | fichier corrigé, prêt à envoyer |
| `patch_app.py` | — | refait la correction sur le fichier en ligne s'il a changé entre-temps : `python3 patch_app.py app.js-en-ligne app.js-corrigé` (il s'arrête si un motif manque) |

Mise en ligne : récupérer `assets/app.js` en ligne. S'il n'est plus identique à la base, relancer `patch_app.py` dessus. Envoyer le fichier, le relire en ligne, PUIS changer `app.js?v=202612041200` → `app.js?v=202612041600` sur toutes les pages qui l'appellent (5 langues). Vérifier une page par langue : ouvrir Marchés publics, toucher une carte de fonction, la plateforme doit s'ouvrir.

Attention : `zoom-souple` modifie aussi `assets/app.js`. Si les deux sont lancés, appliquer `patch_app.py` sur le fichier issu de l'autre paquet.

## catalogue-digital-A (zone privée : option A choisie — aperçu, rien à publier pour l'instant)
L'utilisateur a choisi l'option A (deux cartes « Puissance exacte » / « Conforme au CPS ») et le mode CPS.
- `catalogue-digital-A/catalogue-digital-A.html` : aperçu qui marche avec le vrai moteur `catprint.js` (V6) et 4 pages françaises par modèle. Mode CPS : import PDF / Word / texte, lecture des exigences (puissance, flux, efficacité, CCT ou plage, IRC, IP, IK, gradation, durée de vie, garantie), comparaison avec le LOTUS (IP67, IK09, 187 lm/W, L90B10 ≥ 100 000 h, garantie 7 ans / 10 ans option W10), puis choix automatique de la puissance (flux ÷ 187, plafonné par la puissance max).
- `build_apercu.py` + `apercu.tpl.html` : refont l'aperçu.
- Intégration dans la vraie zone privée : en attente du code source du générateur privé (demandé à la session serveur, à copier sans aucun secret dans `site-pret/prive-source/`).

## cms-talq-modele (aperçu seulement, rien à publier)
Écran principal de la plateforme CMS TALQ (Télégestion D-SLS) refait dans le style « carte + liste des appareils + chiffres clés + données en direct », aux couleurs D-SLS (orange #F68A00, gris jour / bleu ardoise nuit). Données fictives, aucun nom de fournisseur. Fichier : `cms-talq-modele/cms-talq-apercu.html`. Non vérifié : l'écran réel derrière la connexion (non visible), les 5 langues (à faire après validation).

## Marchés publics : la ligne des continents ne sort plus de l'écran (dossier `site-pret/ao-lieu-centre/`)
En ligne : `ao-public.js?v=180` (paquet dates-bandeau). Sur téléphone (≤ 760 px), la ligne « Afrique · Europe · Amériques… » du bloc LIEU défilait de côté et « Amér… » était coupé. Maintenant les continents sont rangés sur 2 colonnes, tous visibles, rien ne dépasse.
- `assets/ao-public.js` : la v180 en ligne avec UNE seule règle changée (`.g-conts` : `display:grid` 2 colonnes au lieu de `display:flex;overflow-x:auto`). Rien d'autre ne change.
- Publier le fichier, vérifier qu'il est identique, puis `ao-public.js?v=180` → `?v=181` sur les 5 pages `/{fr,it,en,es,ar}/appels-offres`.
- Ne pas publier `apercu-avant-apres.png`.
- Vérifié : iPhone 393 px, page en direct avec ce fichier à la place de la v180 (page sans glissement latéral). Non vérifié : mode Jour/Nuit, arabe (droite à gauche), PC.

## Gestion : « Date limite du devis » (dossier `site-pret/devis-date-limite/`, aperçu seulement)
Demande : une date limite sur le devis (ex. D-2026-001 : 15/12/2026). Aperçu à valider : `devis-date-limite-valider.html` (champ facultatif sous « Avance client », boutons +15 / +30 / +60 jours / Effacer, calendrier, contrôle de saisie ; ligne « Date limite de validité du devis : JJ/MM/AAAA » imprimée sous les conditions de paiement, rien d'imprimé si le champ est vide).
En plus (à valider) : la phrase « … % d'avance … » suit le champ « Avance client » (sur D-2026-001 l'avance en orange disait 30 % et les conditions 50 %).
Non intégré à la Gestion : à faire après validation (formulaire devis, PDF `jsPDF`, aperçu d'envoi, copie Excel, `gestion/manuel.html`, 5 langues, `?v=` du `app.js`).
