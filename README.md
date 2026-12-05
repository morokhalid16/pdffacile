# PDF Facile — outils PDF gratuits en français

Site statique (HTML/CSS/JS, aucun serveur nécessaire) : **fusionner**, **signer** et **modifier** des PDF.
Tout est traité dans le navigateur avec [pdf-lib](https://pdf-lib.js.org) et [PDF.js](https://mozilla.github.io/pdf.js/) (copies locales dans `vendor/`).

## Lancer en local
Les modules JS exigent un serveur HTTP (pas `file://`) :

    cd pdf-outils && python3 -m http.server 8000   # puis http://localhost:8000

## Mise en ligne
Déposez le dossier tel quel sur Cloudflare Pages, Netlify, Vercel ou GitHub Pages (gratuit).

## À faire avant de publier
1. Remplacer `https://www.example.com` (canonical, sitemap.xml, robots.txt) par votre domaine.
2. Compléter `mentions-legales.html` et `confidentialite.html` (marqueurs entre crochets).
3. Choisir un nom/logo définitif (« PDF Facile » est provisoire).

## Publicité
Les emplacements sont les `<aside class="ad-slot">` (jamais dans la zone de travail).
1. Une fois le site en ligne avec du contenu, demandez l'approbation AdSense.
2. Collez le script de la régie dans le `<head>` (commentaire « PUBLICITÉ ») et remplacez chaque `ad-slot` par votre bloc d'annonce.
3. En Europe, un bandeau de consentement (CMP certifiée IAB/Google) est obligatoire pour afficher des annonces personnalisées.

## Structure
- `js/merge.js` — fusion (PDF + images JPG/PNG), tri par glisser-déposer
- `js/editor.js` — éditeur partagé : `signer-pdf.html` (mode sign) et `modifier-pdf.html` (mode edit)
- `js/sigpad.js` — création de signature (dessiner / taper / importer)
- Les pages HTML ont été générées puis sont éditables à la main.
