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
