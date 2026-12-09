# PDF Gratuit — pdfgratuit.com

Site statique (HTML/CSS/JS, aucun serveur nécessaire) : **fusionner**, **signer** et **modifier** des PDF.
Tout est traité dans le navigateur avec [pdf-lib](https://pdf-lib.js.org) et [PDF.js](https://mozilla.github.io/pdf.js/) (copies locales dans `vendor/`).

## Lancer en local
Les modules JS exigent un serveur HTTP (pas `file://`) :

    cd pdf-outils && python3 -m http.server 8000   # puis http://localhost:8000

## Mise en ligne
Déposez le dossier tel quel sur Cloudflare Pages, Netlify, Vercel ou GitHub Pages (gratuit).

## À faire avant de publier
1. Domaine : https://pdfgratuit.com (déjà renseigné dans canonical, sitemap.xml, robots.txt).
2. Compléter `mentions-legales.html` et `confidentialite.html` (marqueurs entre crochets).

## Publicité
Les emplacements sont les `<aside class="ad-slot">` (jamais dans la zone de travail).
1. Une fois le site en ligne avec du contenu, demandez l'approbation AdSense.
2. Collez le script de la régie dans le `<head>` (commentaire « PUBLICITÉ ») et remplacez chaque `ad-slot` par votre bloc d'annonce.
3. En Europe, un bandeau de consentement (CMP certifiée IAB/Google) est obligatoire pour afficher des annonces personnalisées.

## Structure
- `js/merge.js` — fusion (PDF + images JPG/PNG), tri par glisser-déposer
- `js/editor.js` — éditeur partagé : `signer-pdf.html` (mode sign) et `modifier-pdf.html` (mode edit)
- `js/sigpad.js` — création de signature (dessiner / taper / importer)
- Logo : `img/logo-mark.svg` et `img/favicon.svg`.
- Les pages HTML sont éditables à la main.

## Générateur
Les pages HTML sont générées : ne les éditez pas à la main. Pour ajouter un guide : ajouter une entrée dans `generator/guides-data.mjs`, puis `node generator/gen.mjs` à la racine du dépôt.

## Adresses et SEO

- Cloudflare sert les pages **sans `.html`** (`/fusionner-pdf`) et redirige `x.html` vers `x`. Le générateur réécrit donc
  automatiquement les liens internes, `canonical`, `og:url`, le sitemap et les données structurées vers l'adresse sans `.html`.
  Dans `guides-data.mjs`, continuez d'écrire les liens avec `.html` (ex. `signer-pdf.html`) : c'est normal.
  Pour vérifier un lien interne `x` dans les pages générées, le fichier correspondant est `x.html`.
- `generator/guide-dates.json` garde la date de publication de chaque guide (ajoutée automatiquement, à committer).
  Pour signaler une vraie révision d'un guide, ajoutez `updated: 'AAAA-MM-JJ'` à son entrée.
- `404.html` (non indexée) et `_headers` (cache navigateur) sont générés aussi.
