import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { GUIDES } from './guides-data.mjs';
const OUT = new URL('../', import.meta.url).pathname;
const SITE = 'https://pdfgratuit.com';
const CONTACT_EMAIL = 'contact@pdfgratuit.com';
const PUBLISHER = 'JD Software Corporation';
const DIRECTOR = 'JD';
const NAME = 'PDF Gratuit';
const MARK = `<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c6cff"/><stop offset="1" stop-color="#4338ca"/></linearGradient></defs><rect width="40" height="40" rx="11" fill="url(#lg)"/><path d="M12.5 8h10.2l6.8 6.8V30a2.5 2.5 0 0 1-2.5 2.5h-14.5A2.5 2.5 0 0 1 10 30V10.5A2.5 2.5 0 0 1 12.5 8z" fill="#fff"/><path d="M22.7 8v4.3a2.5 2.5 0 0 0 2.5 2.5h4.3" fill="#c7c2ff"/><path d="M15.2 24.3l3.4 3.4 6.4-7.2" fill="none" stroke="#4f46e5" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const LOGO = (href) => `<a class="logo" href="${href}" aria-label="${NAME} – accueil">${MARK}<b>PDF<span>Gratuit</span></b></a>`;
const IC = {
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  sign: '<path d="M3 16c2.5-5 4.5-8 6.5-8s.5 7 3 7 2.5-4.5 4.5-4.5 2 2 4 2"/><path d="M3 21h18"/>',
  merge: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17.5l9 5 9-5" opacity=".5"/>',
  upload: '<path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8"/><path d="M7.5 8a2.5 2.5 0 1 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 1 1 0 5"/>',
  zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  rotate: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>',
  compress: '<path d="M4 14h6v6"/><path d="M20 10h-6V4"/><path d="M14 10l7-7"/><path d="M3 21l7-7"/>',
  split: '<path d="M12 3v18"/><path d="M5 7l-2 5 2 5"/><path d="M19 7l2 5-2 5"/><rect x="3" y="3" width="0" height="0"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-9 9"/>',
  hash: '<path d="M5 9h14"/><path d="M5 15h14"/><path d="M10 4L8 20"/><path d="M16 4l-2 16"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
};
const svg = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const heroTool = (kind, icon, h1, p) => `<section class="hero"><span class="tool-ico t-${kind}">${svg(icon)}</span><h1>${h1}</h1><p>${p}</p><ul class="badges"><li>${svg('lock')}100 % privé</li><li>${svg('gift')}Gratuit, sans inscription</li><li>${svg('zap')}Sans limite de tâches</li></ul></section>`;
const dropIco = `<div class="drop-ico">${svg('upload')}</div>`;

const nav = (cur) => `<header class="site-header"><div class="wrap">
  ${LOGO('index.html')}
  <nav class="nav" aria-label="Outils">
    <a href="modifier-pdf.html"${cur === 'edit' ? ' aria-current="page"' : ''}>Modifier</a>
    <a href="signer-pdf.html"${cur === 'sign' ? ' aria-current="page"' : ''}>Signer</a>
    <a href="fusionner-pdf.html"${cur === 'merge' ? ' aria-current="page"' : ''}>Fusionner</a>
    <a href="guides.html"${cur === 'guides' ? ' aria-current="page"' : ''}>Guides</a>
  </nav></div></header>`;

const footer = `<footer class="site-footer"><div class="wrap">
  <div class="foot-brand">${LOGO('index.html')}<small>© ${new Date().getFullYear()} · Outils PDF gratuits, traités sur votre appareil.</small></div>
  <div class="foot-links"><strong>Outils</strong><a href="modifier-pdf.html">Modifier un PDF</a><a href="signer-pdf.html">Signer un PDF</a><a href="fusionner-pdf.html">Fusionner des PDF</a><a href="organiser-pdf.html">Pivoter et réorganiser</a><a href="compresser-pdf.html">Compresser un PDF</a><a href="diviser-pdf.html">Diviser un PDF</a><a href="pdf-en-jpg.html">PDF en JPG</a><a href="numeroter-pages-pdf.html">Numéroter les pages</a><a href="filigrane-pdf.html">Filigrane PDF</a><a href="jpg-en-pdf.html">JPG en PDF</a><a href="supprimer-page-pdf.html">Supprimer une page</a><a href="remplir-formulaire-pdf.html">Remplir un formulaire</a><a href="signer-pdf-telephone.html">Signer sur téléphone</a></div>
  <div class="foot-links"><strong>Informations</strong><a href="guides.html">Guides pratiques</a><a href="contact.html">Contact</a><a href="confidentialite.html">Confidentialité</a><a href="mentions-legales.html">Mentions légales</a><a href="#" id="manage-cookies">Gérer les cookies</a></div>
</div></footer>
<script>document.getElementById('manage-cookies').addEventListener('click',function(e){e.preventDefault();window.googlefc=window.googlefc||{};googlefc.callbackQueue=googlefc.callbackQueue||[];googlefc.callbackQueue.push({CONSENT_DATA_READY:function(){googlefc.showRevocationMessage();}});});</script>`;

// Données structurées : celles de la page + application web et fil d'Ariane pour les outils
const crumbLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })) });
function jsonLd(file, title, desc, ld) {
  const list = [].concat(ld || []);
  const tool = RELATED.find((r) => r[0] === file);
  if (tool) {
    list.push({ '@context': 'https://schema.org', '@type': 'WebApplication', name: tool[1], url: `${SITE}/${file}`, description: desc, inLanguage: 'fr', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Tous (navigateur web)', browserRequirements: 'Nécessite JavaScript', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: { '@type': 'Organization', name: NAME, url: SITE + '/' } });
    list.push(crumbLd([['Accueil', SITE + '/'], [tool[1], `${SITE}/${file}`]]));
  }
  return list.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');
}

const AD_CLIENT = 'ca-pub-6967798764079911';
const AD_SLOT = '3001119035';   // bloc « pdfgratuit-principal »
const ad = (id) => `<aside class="ad-slot" data-slot="${id}" aria-label="Publicité"><ins class="adsbygoogle" style="display:block" data-ad-client="${AD_CLIENT}" data-ad-slot="${AD_SLOT}" data-ad-format="auto" data-full-width-responsive="true"></ins><script>(adsbygoogle = window.adsbygoogle || []).push({});</script></aside>`;

// Cloudflare sert les pages sans « .html » (et redirige x.html -> x) : liens, canonical et sitemap utilisent l'adresse finale.
const cleanUrls = (html) => html
  .replace(/(href=")index\.html(#[^"]*)?"/g, (m, a, h) => `${a}/${h || ''}"`)
  .replace(/(href=")([a-z0-9-]+)\.html(#[^"]*)?"/g, '$1$2$3"')
  .replace(new RegExp(SITE.replace(/[.]/g, '\\.') + '/index\\.html', 'g'), SITE + '/')
  .replace(new RegExp('(' + SITE.replace(/[.]/g, '\\.') + '/[a-z0-9-]+)\\.html', 'g'), '$1');
const page = ({ file, title, desc, cur, body, mode, script, ld }) => {
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">${file === '404.html' ? '\n<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${SITE}/${file === 'index.html' ? '' : file}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:locale" content="fr_FR"><meta property="og:site_name" content="${NAME}"><meta property="og:url" content="${SITE}/${file === 'index.html' ? '' : file}"><meta property="og:image" content="${SITE}/img/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${SITE}/img/og.png">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/style.css?v=13">
${jsonLd(file, title, desc, ld)}
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6967798764079911" crossorigin="anonymous"></script>
</head>
<body${mode ? ` data-mode="${mode}"` : ''}>
${nav(cur)}
${body}
${footer}
${script ? script : ''}
</body>
</html>
`;
  writeFileSync(OUT + file, cleanUrls(html));
};

const RELATED = [
  ['modifier-pdf.html', 'Modifier un PDF', 'Réécrire un texte, ajouter des images, surligner'],
  ['signer-pdf.html', 'Signer un PDF', 'Dessiner, taper ou importer votre signature'],
  ['fusionner-pdf.html', 'Fusionner des PDF', 'Assembler plusieurs fichiers en un seul'],
  ['organiser-pdf.html', 'Pivoter et réorganiser', 'Faire pivoter, déplacer et supprimer des pages'],
  ['compresser-pdf.html', 'Compresser un PDF', 'Réduire le poids pour l’envoyer par e-mail'],
  ['diviser-pdf.html', 'Diviser un PDF', 'Extraire des pages ou couper un PDF en plusieurs'],
  ['pdf-en-jpg.html', 'PDF en JPG', 'Convertir chaque page en image'],
  ['numeroter-pages-pdf.html', 'Numéroter les pages', 'Ajouter une numérotation à un PDF'],
  ['filigrane-pdf.html', 'Filigrane PDF', 'Ajouter un texte en filigrane sur chaque page'],
  ['jpg-en-pdf.html', 'JPG en PDF', 'Convertir vos photos et images en PDF'],
  ['supprimer-page-pdf.html', 'Supprimer une page', 'Retirer des pages d’un PDF'],
  ['remplir-formulaire-pdf.html', 'Remplir un formulaire', 'Compléter et signer un document'],
  ['signer-pdf-telephone.html', 'Signer sur téléphone', 'iPhone et Android, sans application'],
];
const toolGuides = (self) => { const gs = GUIDES.filter((g) => g.tool[0] === self || (g.also || []).includes(self)); return gs.length ? `<section class="content"><h2>Guides pratiques</h2><div class="related">${gs.map((g) => `<a href="${g.file}"><b>${g.short}</b><span>Lire le guide</span></a>`).join('')}</div></section>` : ''; };
const related = (self) => toolGuides(self) + `<section class="content"><h2>Nos autres outils PDF</h2><div class="related">${RELATED.filter((r) => r[0] !== self).map(([h, t, d]) => `<a href="${h}"><b>${t}</b><span>${d}</span></a>`).join('')}</div></section>`;
const faq = (items) => `<section class="content"><h2>Questions fréquentes</h2>${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`;
const faqLd = (items) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const privacyFaq = ['Mes fichiers sont-ils envoyés sur un serveur ?', "Non. Le traitement se fait entièrement dans votre navigateur. Votre document ne quitte jamais votre ordinateur ou votre téléphone : il n'est ni envoyé, ni stocké, ni consulté par nous."];

// Date de publication de chaque guide, conservée dans guide-dates.json (un nouveau guide reçoit la date du jour)
const TODAY = new Date().toISOString().slice(0, 10);
const DATES_FILE = OUT + 'generator/guide-dates.json';
const DATES = existsSync(DATES_FILE) ? JSON.parse(readFileSync(DATES_FILE, 'utf8')) : {};
for (const g of GUIDES) if (!DATES[g.file]) DATES[g.file] = TODAY;
writeFileSync(DATES_FILE, JSON.stringify(DATES, null, 1) + '\n');
const pub = (g) => DATES[g.file];
// Catégories des guides (g.cat ; à défaut, déduite de l'outil lié)
const CATS = { demarches: 'Démarches et dossiers', signature: 'Signature', pages: 'Pages et mise en forme', convertir: 'Compresser et convertir' };
const TOOL_CAT = { 'signer-pdf.html': 'signature', 'signer-pdf-telephone.html': 'signature', 'remplir-formulaire-pdf.html': 'demarches', 'compresser-pdf.html': 'convertir', 'pdf-en-jpg.html': 'convertir', 'jpg-en-pdf.html': 'convertir' };
const catOf = (g) => (CATS[g.cat] ? g.cat : TOOL_CAT[g.tool[0]] || 'pages');
const fmtDate = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const BY_DATE = GUIDES.map((g, i) => [g, i]).sort((a, b) => (pub(b[0]) > pub(a[0]) ? 1 : pub(b[0]) < pub(a[0]) ? -1 : b[1] - a[1])).map((x) => x[0]);

// ---------------- Accueil ----------------
page({
  file: 'index.html', cur: '',
  title: `${NAME} – Fusionner, signer et modifier un PDF gratuitement en ligne`,
  desc: 'Outils PDF gratuits en français : fusionnez plusieurs PDF en un seul, signez un document et modifiez un PDF directement dans votre navigateur. Sans inscription, vos fichiers restent privés.',
  body: `<main class="wrap">
  <section class="hero">
    <h1>Vos PDF, <mark>sans prise de tête</mark></h1>
    <p>Modifiez, signez, fusionnez. Rien à installer, rien à envoyer.</p>
    <ul class="badges"><li>${svg('lock')}100 % privé</li><li>${svg('gift')}Gratuit, sans inscription</li><li>${svg('zap')}Sans limite de tâches</li></ul>
  </section>
  <div class="grid">
    <a class="card tool-card" href="modifier-pdf.html"><span class="tile t-edit">${svg('edit')}</span><h2>Modifier un PDF</h2><p>Cliquez sur un texte pour le réécrire, ajoutez des images, surlignez, masquez et supprimez des pages.</p><span class="go">Modifier ${svg('arrow','ico-svg')}</span></a>
    <a class="card tool-card" href="signer-pdf.html"><span class="tile t-sign">${svg('sign')}</span><h2>Signer un PDF</h2><p>Dessinez, tapez ou importez votre signature et placez-la où vous voulez.</p><span class="go">Signer ${svg('arrow','ico-svg')}</span></a>
    <a class="card tool-card" href="fusionner-pdf.html"><span class="tile t-merge">${svg('merge')}</span><h2>Fusionner des PDF</h2><p>Assemblez plusieurs PDF et images en un seul document, dans l'ordre de votre choix.</p><span class="go">Fusionner ${svg('arrow','ico-svg')}</span></a>
    <a class="card tool-card" href="organiser-pdf.html"><span class="tile t-org">${svg('rotate')}</span><h2>Pivoter et réorganiser</h2><p>Faites pivoter, déplacez et supprimez les pages d'un PDF.</p><span class="go">Organiser ${svg('arrow','ico-svg')}</span></a>
    <a class="card tool-card" href="compresser-pdf.html"><span class="tile t-comp">${svg('compress')}</span><h2>Compresser un PDF</h2><p>Allégez un PDF trop lourd pour l'envoyer par e-mail.</p><span class="go">Compresser ${svg('arrow','ico-svg')}</span></a>
    <a class="card tool-card" href="diviser-pdf.html"><span class="tile t-split">${svg('split')}</span><h2>Diviser un PDF</h2><p>Extrayez des pages ou coupez un PDF en plusieurs fichiers.</p><span class="go">Diviser ${svg('arrow','ico-svg')}</span></a>
    <a class="card tool-card" href="pdf-en-jpg.html"><span class="tile t-img">${svg('image')}</span><h2>PDF en JPG</h2><p>Transformez chaque page en image JPG ou PNG.</p><span class="go">Convertir ${svg('arrow','ico-svg')}</span></a>
    <a class="card tool-card" href="numeroter-pages-pdf.html"><span class="tile t-num">${svg('hash')}</span><h2>Numéroter les pages</h2><p>Ajoutez une numérotation en bas ou en haut de chaque page.</p><span class="go">Numéroter ${svg('arrow','ico-svg')}</span></a>
    <a class="card tool-card" href="filigrane-pdf.html"><span class="tile t-wm">${svg('drop')}</span><h2>Filigrane PDF</h2><p>Ajoutez un texte en filigrane sur toutes les pages.</p><span class="go">Ajouter ${svg('arrow','ico-svg')}</span></a>
  </div>
  ${ad('home-1')}
  <section class="content">
    <h2>Simple comme 1, 2, 3</h2>
    <ol class="steps"><li><b>Ouvrez</b><span>Choisissez l'outil et déposez votre fichier.</span></li><li><b>Faites vos modifications</b><span>Cliquez, écrivez, signez, réorganisez.</span></li><li><b>Téléchargez</b><span>Votre PDF est prêt, sans filigrane.</span></li></ol>
  </section>
  <section class="content">
    <h2>Pourquoi ${NAME} ?</h2>
    <div class="features">
      <div class="feature"><span class="fi">${svg('lock')}</span><h3>Vos fichiers restent chez vous</h3><p>Tout est traité dans votre navigateur. Aucun document n'est envoyé sur un serveur.</p></div>
      <div class="feature"><span class="fi">${svg('gift')}</span><h3>Vraiment gratuit</h3><p>Pas de filigrane, pas de limite de tâches, pas de période d'essai.</p></div>
      <div class="feature"><span class="fi">${svg('user')}</span><h3>Aucune inscription</h3><p>Pas de compte à créer ni d'e-mail à donner : vous ouvrez, vous modifiez, c'est fini.</p></div>
      <div class="feature"><span class="fi">${svg('zap')}</span><h3>Rapide et en français</h3><p>Pas d'envoi ni d'attente, sur ordinateur, tablette et mobile.</p></div>
    </div>
  </section>
  <section class="content">
    <h2>Guides pratiques</h2>
    <div class="related">${BY_DATE.slice(0, 4).map((g) => `<a href="${g.file}"><b>${g.short}</b><span>Lire le guide</span></a>`).join('')}</div>
    <p style="margin-bottom:0"><a href="guides.html">Voir tous les guides ${svg('arrow','ico-svg')}</a></p>
  </section>
</main>`,
  ld: [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: NAME, url: SITE + '/', inLanguage: 'fr' },
    { '@context': 'https://schema.org', '@type': 'Organization', name: NAME, url: SITE + '/', logo: SITE + '/img/logo-512.png' },
  ],
});

// ---------------- Fusionner ----------------
const mergeFaq = [
  privacyFaq,
  ['Comment changer l\'ordre des fichiers ?', "Faites glisser les fichiers dans la liste, ou utilisez les flèches ↑ et ↓ à droite de chaque fichier."],
  ['Puis-je ajouter des images (JPG, PNG) ?', 'Oui. Chaque image devient une page du PDF final, ajustée au format A4.'],
  ['Y a-t-il une limite de taille ou de nombre de fichiers ?', "Aucune limite imposée par le site. La seule limite est la mémoire de votre appareil : pour de très gros documents, privilégiez un ordinateur."],
];
page({
  file: 'fusionner-pdf.html', cur: 'merge',
  title: `Fusionner des PDF en ligne gratuitement – ${NAME}`,
  desc: "Fusionnez plusieurs fichiers PDF en un seul document, gratuitement et sans inscription. Réorganisez l'ordre par glisser-déposer. Vos fichiers restent sur votre appareil.",
  ld: faqLd(mergeFaq),
  body: `<main class="wrap">
  ${heroTool('merge','merge','Fusionner des PDF',"Assemblez plusieurs PDF en un seul fichier, dans l'ordre que vous voulez.")}
  <div id="tool">
    <div id="drop" class="drop" tabindex="0">
      ${dropIco}
      <h2>Déposez vos PDF ici</h2><p>ou sélectionnez-les depuis votre appareil (PDF, JPG, PNG)</p>
      <button class="btn big" type="button" onclick="document.getElementById('file').click()">Choisir des fichiers</button>
      <input id="file" type="file" accept="application/pdf,.pdf,image/png,image/jpeg" multiple hidden>
    </div>
    <div id="bar" class="hidden">
      <p class="hint">Glissez les fichiers pour modifier l'ordre. Le PDF final suivra cet ordre, de haut en bas.</p>
      <ul id="list" class="file-list"></ul>
      <div class="actions-row">
        <button id="add-more" class="btn secondary" type="button">＋ Ajouter des fichiers</button>
        <input id="file-more" type="file" accept="application/pdf,.pdf,image/png,image/jpeg" multiple hidden>
        <button id="clear" class="btn secondary" type="button">Tout effacer</button>
        <button id="merge" class="btn big" type="button" disabled>Fusionner</button>
      </div>
    </div>
  </div>
  <p class="notice">${svg('lock','ico-svg')} Vos fichiers ne quittent jamais votre appareil.</p>
  ${ad('merge-1')}
  <section class="content">
    <h2>Comment fusionner des PDF en ligne ?</h2>
    <ol><li>Ajoutez vos fichiers PDF (ou images).</li><li>Réorganisez-les par glisser-déposer.</li><li>Cliquez sur « Fusionner » : le PDF final se télécharge aussitôt.</li></ol>
    <p>Cet outil gratuit combine vos documents sans perte de qualité : le texte, les images et la mise en page de chaque page sont conservés tels quels.</p>
  </section>
  ${faq(mergeFaq)}
  ${related('fusionner-pdf.html')}
  ${ad('merge-2')}
</main>`,
  script: `<script src="vendor/pdf-lib.min.js"></script>\n<script src="vendor/pdf.min.js"></script>\n<script type="module" src="js/merge.js?v=9"></script>`,
});

// ---------------- Éditeur (signer / modifier) ----------------
const editorShell = (dropTitle, dropSub, saveLabel) => `<div id="tool">
    <div id="drop" class="drop" tabindex="0">
      ${dropIco}
      <h2>${dropTitle}</h2><p>${dropSub}</p>
      <button class="btn big" type="button" onclick="document.getElementById('file').click()">Choisir un PDF</button>
      <input id="file" type="file" accept="application/pdf,.pdf" hidden>
    </div>
    <div id="workspace" class="hidden">
      <div class="actions-row" style="justify-content:space-between;margin:0">
        <div><strong id="file-name"></strong> <button id="reset" class="btn secondary small" type="button">Changer de fichier</button></div>
        <button id="save" class="btn" type="button">${saveLabel}</button>
      </div>
      <div id="toolbar" class="editor-bar" role="toolbar" aria-label="Outils d'édition"></div>
      <p id="hint" class="hint" aria-live="polite"></p>
      <div id="pages" class="pages"></div>
    </div>
  </div>
  <p class="notice">${svg('lock','ico-svg')} Vos fichiers ne quittent jamais votre appareil.</p>`;
const editorScripts = `<script src="vendor/pdf-lib.min.js"></script>\n<script src="vendor/pdf.min.js"></script>\n<script type="module" src="js/editor.js?v=11"></script>`;

const signFaq = [
  ['Cette signature a-t-elle une valeur légale ?', "Une signature manuscrite insérée sur un PDF est une signature électronique « simple ». Elle convient pour la plupart des documents courants (devis, formulaires, lettres, accords entre particuliers). Pour les actes exigeant une signature électronique avancée ou qualifiée (eIDAS), il faut passer par un prestataire de confiance certifié."],
  privacyFaq,
  ['Comment créer ma signature ?', "Trois options : la dessiner à la souris ou au doigt, la taper avec une police manuscrite, ou importer une photo de votre signature sur papier blanc (le fond est automatiquement rendu transparent)."],
  ['Puis-je signer plusieurs pages ?', "Oui. Après avoir créé votre signature, cliquez autant de fois que nécessaire sur les pages : vous pouvez ensuite déplacer et redimensionner chaque signature."],
];
page({
  file: 'signer-pdf.html', cur: 'sign', mode: 'sign',
  title: `Signer un PDF en ligne gratuitement – ${NAME}`,
  desc: 'Signez un PDF en ligne gratuitement : dessinez, tapez ou importez votre signature, placez-la où vous voulez, ajoutez la date, puis téléchargez. Sans inscription, 100 % privé.',
  ld: faqLd(signFaq),
  body: `<main class="wrap">
  ${heroTool('sign','sign','Signer un PDF','Ajoutez votre signature et la date à un document en quelques secondes.')}
  ${editorShell('Déposez votre PDF à signer ici', 'ou sélectionnez-le depuis votre appareil', 'Télécharger le PDF signé')}
  ${ad('sign-1')}
  <section class="content">
    <h2>Comment signer un PDF en ligne ?</h2>
    <ol><li>Ouvrez votre document PDF.</li><li>Créez votre signature : dessinez-la, tapez-la ou importez-la.</li><li>Cliquez sur la page pour la placer, puis ajustez sa position et sa taille.</li><li>Ajoutez la date ou du texte si besoin, puis téléchargez le PDF signé.</li></ol>
  </section>
  ${faq(signFaq)}
  ${related('signer-pdf.html')}
  ${ad('sign-2')}
</main>`,
  script: editorScripts,
});

const editFaq = [
  ['Puis-je modifier le texte déjà présent dans le PDF ?', "Oui : avec l'outil « Modifier le texte », cliquez sur une ligne du document et réécrivez-la. Le texte d'origine est remplacé par le nouveau, dans la police standard la plus proche (sans-serif, serif ou machine), avec la même taille et la même couleur. Si la police d'origine est très particulière, le rendu peut légèrement différer. Les PDF scannés (images) n'ont pas de texte : utilisez « Effacer » puis « Texte »."],
  privacyFaq,
  ['Quelles modifications puis-je faire ?', "Modifier le texte existant, ajouter du texte (police, gras, italique, taille, couleur), insérer des images, surligner, dessiner, ajouter des rectangles, masquer des passages, insérer la date et supprimer des pages."],
  ['Que faire si mon PDF est protégé par un mot de passe ?', "Retirez d'abord la protection avec le mot de passe depuis votre lecteur PDF (Imprimer en PDF), puis rouvrez le fichier ici."],
];
page({
  file: 'modifier-pdf.html', cur: 'edit', mode: 'edit',
  title: `Modifier un PDF en ligne gratuitement – ${NAME}`,
  desc: 'Modifiez un PDF en ligne gratuitement : ajoutez du texte, des images et une signature, surlignez, masquez des passages et supprimez des pages. Sans inscription, vos fichiers restent privés.',
  ld: faqLd(editFaq),
  body: `<main class="wrap">
  ${heroTool('edit','edit','Modifier un PDF','Cliquez sur un texte pour le modifier, ajoutez des images ou une signature, surlignez et supprimez des pages.')}
  ${editorShell('Déposez votre PDF à modifier ici', 'ou sélectionnez-le depuis votre appareil', 'Télécharger le PDF modifié')}
  ${ad('edit-1')}
  <section class="content">
    <h2>Comment modifier un PDF en ligne ?</h2>
    <ol><li>Ouvrez votre PDF.</li><li>Cliquez directement sur un texte du document pour le modifier, ou choisissez un autre outil : texte, effacer, surligner, dessin, image, signature…</li><li>Cliquez ou tracez sur la page. Sélectionnez un élément pour le déplacer, le redimensionner ou le supprimer.</li><li>Cliquez sur « Télécharger le PDF modifié ».</li></ol>
  </section>
  ${faq(editFaq)}
  ${related('modifier-pdf.html')}
  ${ad('edit-2')}
</main>`,
  script: editorScripts,
});

// ---------------- Pages complémentaires (SEO) ----------------
const mergeShell = (dropTitle, dropSub, btn) => `<div id="tool">
    <div id="drop" class="drop" tabindex="0">
      ${dropIco}
      <h2>${dropTitle}</h2><p>${dropSub}</p>
      <button class="btn big" type="button" onclick="document.getElementById('file').click()">${btn}</button>
      <input id="file" type="file" accept="application/pdf,.pdf,image/png,image/jpeg" multiple hidden>
    </div>
    <div id="bar" class="hidden">
      <p class="hint">Glissez les fichiers pour modifier l'ordre. Le PDF final suivra cet ordre, de haut en bas.</p>
      <ul id="list" class="file-list"></ul>
      <div class="actions-row">
        <button id="add-more" class="btn secondary" type="button">＋ Ajouter des fichiers</button>
        <input id="file-more" type="file" accept="application/pdf,.pdf,image/png,image/jpeg" multiple hidden>
        <button id="clear" class="btn secondary" type="button">Tout effacer</button>
        <button id="merge" class="btn big" type="button" disabled>Créer le PDF</button>
      </div>
    </div>
  </div>
  <p class="notice">${svg('lock', 'ico-svg')} Vos fichiers ne quittent jamais votre appareil.</p>`;
const mergeScripts = `<script src="vendor/pdf-lib.min.js"></script>\n<script src="vendor/pdf.min.js"></script>\n<script type="module" src="js/merge.js?v=9"></script>`;
const tip = (t) => `<div class="tip">💡 ${t}</div>`;

// JPG en PDF
const jpgFaq = [
  ['Puis-je convertir plusieurs images en un seul PDF ?', "Oui. Ajoutez toutes vos images, réorganisez-les par glisser-déposer : chaque image devient une page du PDF, dans l'ordre de la liste."],
  ['Quels formats d’image sont acceptés ?', "Les formats JPG (JPEG) et PNG. Vous pouvez même mélanger des images et des PDF existants dans le même document."],
  ['La qualité des images est-elle conservée ?', "Chaque image est placée sur une page A4 (portrait ou paysage selon sa forme), sans être déformée, avec une petite marge. Elle n'est pas rognée."],
  privacyFaq,
];
page({
  file: 'jpg-en-pdf.html', cur: 'merge',
  title: `Convertir JPG en PDF gratuitement en ligne – ${NAME}`,
  desc: "Convertissez vos photos JPG ou PNG en PDF, une image par page, gratuitement et sans inscription. Réorganisez, fusionnez plusieurs images en un seul PDF. 100 % privé.",
  ld: faqLd(jpgFaq),
  body: `<main class="wrap">
  ${heroTool('merge', 'merge', 'Convertir des images en PDF', "Transformez vos photos JPG et PNG en un document PDF, une image par page.")}
  ${mergeShell('Déposez vos images ici', 'JPG, PNG, ou même des PDF à joindre', 'Choisir des images')}
  ${ad('jpg-1')}
  <section class="content">
    <h2>Comment convertir une image en PDF ?</h2>
    <ol><li>Ajoutez une ou plusieurs images (JPG ou PNG).</li><li>Glissez-les pour choisir l'ordre des pages.</li><li>Cliquez sur « Créer le PDF » : le fichier se télécharge immédiatement.</li></ol>
    <h3>Pour quels usages ?</h3>
    <p>Envoyer un justificatif, une carte d'identité ou un RIB scanné avec votre téléphone, regrouper des photos de factures, créer un dossier unique à partir de captures d'écran… Un seul PDF est plus simple à envoyer, à imprimer et à classer que dix images.</p>
    <p>La conversion se fait <strong>sur votre appareil</strong> : vos images, souvent sensibles (pièces d'identité, documents bancaires), ne sont jamais envoyées sur Internet.</p>
  </section>
  ${faq(jpgFaq)}
  ${related('jpg-en-pdf.html')}
  ${ad('jpg-2')}
</main>`,
  script: mergeScripts,
});

// Supprimer une page
const delFaq = [
  ['Comment supprimer une page d’un PDF ?', "Ouvrez votre PDF, passez la souris sur la page à retirer (ou touchez-la sur mobile) et cliquez sur « Supprimer cette page ». Elle est grisée ; vous pouvez la restaurer d'un clic. Téléchargez ensuite le PDF : les pages grisées n'y figurent plus."],
  ['Puis-je supprimer plusieurs pages à la fois ?', "Oui, marquez autant de pages que nécessaire avant de télécharger. Il faut en garder au moins une."],
  ['Le reste du document est-il modifié ?', "Non. Les autres pages restent identiques, avec la même mise en page et la même qualité."],
  privacyFaq,
];
page({
  file: 'supprimer-page-pdf.html', cur: 'edit', mode: 'edit',
  title: `Supprimer une page d'un PDF en ligne gratuitement – ${NAME}`,
  desc: "Supprimez une ou plusieurs pages d'un PDF en deux clics, gratuitement et sans inscription. Vos fichiers restent sur votre appareil.",
  ld: faqLd(delFaq),
  body: `<main class="wrap">
  ${heroTool('edit', 'edit', "Supprimer des pages d'un PDF", "Retirez les pages inutiles de votre document en un clic, puis téléchargez le résultat.")}
  ${editorShell('Déposez votre PDF ici', 'ou sélectionnez-le depuis votre appareil', 'Télécharger le PDF')}
  ${ad('del-1')}
  <section class="content">
    <h2>Supprimer une page d'un PDF : mode d'emploi</h2>
    <ol><li>Ouvrez votre PDF.</li><li>Survolez la page à retirer, puis cliquez sur « Supprimer cette page ».</li><li>Répétez pour les autres pages, puis cliquez sur « Télécharger le PDF ».</li></ol>
    <p>Utile pour retirer une page blanche, une page de garde, des annexes inutiles ou des informations que vous ne souhaitez pas partager. Vous pouvez en profiter pour corriger un texte, ajouter une signature ou masquer une information avant l'envoi.</p>
    ${tip("Pour regrouper les pages restantes avec d'autres documents, utilisez ensuite l'outil <a href='fusionner-pdf.html'>Fusionner des PDF</a>.")}
  </section>
  ${faq(delFaq)}
  ${related('supprimer-page-pdf.html')}
  ${ad('del-2')}
</main>`,
  script: editorScripts,
});

// Remplir un formulaire
const formFaq = [
  ['Comment remplir un formulaire PDF en ligne ?', "Ouvrez le PDF, choisissez l'outil « Texte », cliquez à l'endroit à compléter et tapez. Ajoutez la date avec l'outil « Date » et votre signature avec « Signature », puis téléchargez."],
  ['Fonctionne-t-il avec les formulaires non interactifs ?', "Oui, c'est justement l'intérêt : même si le PDF n'a pas de champs à remplir (un scan, par exemple), vous pouvez écrire n'importe où sur la page."],
  ['Puis-je cocher des cases ?', "Oui : tapez un « X » dans la case avec l'outil Texte, ou dessinez une coche avec l'outil Dessin."],
  privacyFaq,
];
page({
  file: 'remplir-formulaire-pdf.html', cur: 'edit', mode: 'edit',
  title: `Remplir un formulaire PDF en ligne gratuitement – ${NAME}`,
  desc: "Remplissez un formulaire PDF en ligne : écrivez dans les cases, cochez, ajoutez la date et votre signature, puis téléchargez. Gratuit, sans inscription, 100 % privé.",
  ld: faqLd(formFaq),
  body: `<main class="wrap">
  ${heroTool('edit', 'edit', 'Remplir un formulaire PDF', "Complétez, datez et signez un formulaire directement dans votre navigateur, sans l'imprimer.")}
  ${editorShell('Déposez votre formulaire PDF ici', 'ou sélectionnez-le depuis votre appareil', 'Télécharger le PDF rempli')}
  ${ad('form-1')}
  <section class="content">
    <h2>Remplir un PDF sans l'imprimer</h2>
    <ol><li>Ouvrez le formulaire (demande, attestation, contrat, dossier…).</li><li>Avec l'outil « Texte », cliquez dans chaque case ou ligne à compléter.</li><li>Ajoutez la date, cochez les cases avec un « X », puis insérez votre signature.</li><li>Téléchargez le PDF rempli et envoyez-le.</li></ol>
    <p>Ça évite d'imprimer, de remplir à la main puis de scanner. Le texte garde la taille, la police et la couleur de votre choix, et peut être déplacé ou corrigé avant l'export.</p>
    <p>Vos documents contiennent souvent des données personnelles : ici, ils restent <strong>dans votre navigateur</strong> et ne sont jamais envoyés à un serveur.</p>
  </section>
  ${faq(formFaq)}
  ${related('remplir-formulaire-pdf.html')}
  ${ad('form-2')}
</main>`,
  script: editorScripts,
});

// Signer sur téléphone
const phoneFaq = [
  ['Peut-on signer un PDF sur iPhone ou Android ?', "Oui, directement depuis le navigateur (Safari, Chrome…), sans installer d'application. Ouvrez cette page, choisissez votre PDF et dessinez votre signature avec le doigt."],
  ['Comment placer la signature avec le doigt ?', "Après l'avoir créée, la signature apparaît sur la page : faites-la glisser pour la placer et tirez le point bleu pour l'agrandir ou la réduire."],
  ['Où trouver mon PDF sur le téléphone ?', "Le bouton « Choisir un PDF » ouvre vos fichiers (Fichiers sur iPhone, Téléchargements sur Android), ou un document reçu par e-mail ou messagerie que vous avez enregistré."],
  privacyFaq,
];
page({
  file: 'signer-pdf-telephone.html', cur: 'sign', mode: 'sign',
  title: `Signer un PDF sur téléphone (iPhone, Android) – ${NAME}`,
  desc: "Signez un PDF depuis votre iPhone ou votre téléphone Android, sans application : dessinez votre signature avec le doigt, placez-la et téléchargez. Gratuit et privé.",
  ld: faqLd(phoneFaq),
  body: `<main class="wrap">
  ${heroTool('sign', 'sign', 'Signer un PDF sur téléphone', "Signez avec votre doigt, depuis le navigateur de votre iPhone ou Android. Aucune application à installer.")}
  ${editorShell('Choisissez le PDF à signer', 'depuis les fichiers de votre téléphone', 'Télécharger le PDF signé')}
  ${ad('phone-1')}
  <section class="content">
    <h2>Signer un document depuis votre mobile</h2>
    <ol><li>Ouvrez cette page dans Safari ou Chrome et choisissez votre PDF.</li><li>Dessinez votre signature avec le doigt (ou tapez-la).</li><li>Faites-la glisser à l'endroit voulu, ajustez sa taille.</li><li>Téléchargez : le PDF signé est enregistré dans vos fichiers, prêt à envoyer.</li></ol>
    <p>Pratique quand on vous envoie un devis, un contrat de location ou une attestation à signer rapidement et que vous n'avez pas d'imprimante ni de scanner sous la main. Votre signature n'est jamais envoyée sur Internet.</p>
  </section>
  ${faq(phoneFaq)}
  ${related('signer-pdf-telephone.html')}
  ${ad('phone-2')}
</main>`,
  script: editorScripts,
});

// ---------------- Organiser (pivoter / réordonner) ----------------
const orgFaq = [
  ['Comment faire pivoter une page d’un PDF ?', "Ouvrez le PDF : chaque page s'affiche en miniature. Cliquez sur ↻ (pivoter à droite) ou ↺ (à gauche), ou sur « Tout pivoter » pour tourner tout le document. Téléchargez ensuite le résultat."],
  ['Comment changer l’ordre des pages ?', "Faites glisser une miniature à sa nouvelle place, ou utilisez les flèches ◀ ▶ (pratique sur téléphone). Le bouton « Inverser l'ordre » retourne tout le document."],
  ['Puis-je supprimer des pages en même temps ?', "Oui : cliquez sur 🗑 sous une page. Elle est grisée et ne figurera pas dans le PDF final. Vous pouvez la restaurer d'un clic avant de télécharger."],
  privacyFaq,
];
page({
  file: 'organiser-pdf.html', cur: 'edit',
  title: `Pivoter et réorganiser les pages d'un PDF gratuitement – ${NAME}`,
  desc: "Faites pivoter, déplacez et supprimez les pages d'un PDF en ligne, gratuitement et sans inscription. Glissez-déposez les miniatures. Vos fichiers restent sur votre appareil.",
  ld: faqLd(orgFaq),
  body: `<main class="wrap">
  ${heroTool('org', 'rotate', 'Pivoter et réorganiser un PDF', "Tournez, déplacez et supprimez les pages de votre document.")}
  <div id="tool">
    <div id="drop" class="drop" tabindex="0">
      ${dropIco}
      <h2>Déposez votre PDF ici</h2><p>ou sélectionnez-le depuis votre appareil</p>
      <button class="btn big" type="button" onclick="document.getElementById('file').click()">Choisir un PDF</button>
      <input id="file" type="file" accept="application/pdf,.pdf" hidden>
    </div>
    <div id="workspace" class="hidden">
      <div class="actions-row" style="justify-content:space-between;margin:0 0 14px">
        <div><strong id="file-name"></strong> <button id="reset" class="btn secondary small" type="button">Changer de fichier</button></div>
        <button id="save" class="btn" type="button">Télécharger le PDF</button>
      </div>
      <div class="editor-bar" role="toolbar" aria-label="Actions sur les pages">
        <button id="rot-all" class="tool" type="button">↻ Tout pivoter</button>
        <button id="reverse" class="tool" type="button">⇄ Inverser l'ordre</button>
        <button id="restore" class="tool" type="button">↩ Restaurer les pages supprimées</button>
        <span id="count" class="hint" style="margin:0 0 0 auto"></span>
      </div>
      <p class="hint">Glissez une page pour la déplacer, ou utilisez les flèches. ↺ ↻ pivotent, 🗑 supprime.</p>
      <div id="grid" class="pgrid"></div>
    </div>
  </div>
  <p class="notice">${svg('lock', 'ico-svg')} Vos fichiers ne quittent jamais votre appareil.</p>
  ${ad('org-1')}
  <section class="content">
    <h2>Comment réorganiser les pages d'un PDF ?</h2>
    <ol><li>Ouvrez votre PDF : les pages apparaissent en miniatures.</li><li>Faites pivoter, glissez ou supprimez les pages voulues.</li><li>Cliquez sur « Télécharger le PDF ».</li></ol>
    <p>Idéal pour redresser un document scanné à l'envers, remettre des pages dans le bon ordre ou retirer une page blanche. Le contenu des pages n'est pas modifié : texte et images restent identiques.</p>
  </section>
  ${faq(orgFaq)}
  ${related('organiser-pdf.html')}
  ${ad('org-2')}
</main>`,
  script: `<script src="vendor/pdf-lib.min.js"></script>\n<script src="vendor/pdf.min.js"></script>\n<script type="module" src="js/organize.js?v=10"></script>`,
});

// ---------------- Compresser ----------------
const compFaq = [
  ['Comment compresser un PDF sans perdre trop de qualité ?', "Choisissez d'abord la compression légère : elle garde le texte sélectionnable et ne dégrade rien, mais le gain est parfois faible. Si le fichier est trop lourd (photos, scans), utilisez la compression forte avec une qualité « Haute » ou « Moyenne »."],
  ['Quelle différence entre compression légère et forte ?', "La légère réécrit le fichier de façon optimisée, sans toucher au contenu. La forte convertit chaque page en image JPEG de qualité réduite : le gain est important, mais le texte n'est plus sélectionnable ni recherchable."],
  ['Pourquoi mon PDF ne diminue-t-il pas ?', "Un PDF qui contient surtout du texte est déjà léger. Les gros fichiers sont généralement des documents scannés ou pleins de photos : la compression forte y est très efficace."],
  ['Mon fichier est-il envoyé quelque part ?', "Non. La compression se fait entièrement dans votre navigateur. Votre document ne quitte jamais votre appareil."],
];
page({
  file: 'compresser-pdf.html', cur: 'edit',
  title: `Compresser un PDF en ligne gratuitement – ${NAME}`,
  desc: "Réduisez le poids d'un PDF pour l'envoyer par e-mail : compression légère ou forte, gratuite et sans inscription. Vos fichiers restent sur votre appareil.",
  ld: faqLd(compFaq),
  body: `<main class="wrap">
  ${heroTool('comp', 'compress', 'Compresser un PDF', "Allégez un document trop lourd pour l'envoyer par e-mail.")}
  <div id="tool">
    <div id="drop" class="drop" tabindex="0">
      ${dropIco}
      <h2>Déposez votre PDF ici</h2><p>ou sélectionnez-le depuis votre appareil</p>
      <button class="btn big" type="button" onclick="document.getElementById('file').click()">Choisir un PDF</button>
      <input id="file" type="file" accept="application/pdf,.pdf" hidden>
    </div>
    <div id="workspace" class="hidden">
      <div class="card" style="max-width:640px;margin:0 auto">
        <p style="margin:0 0 4px"><strong id="file-name"></strong> · <span id="file-size"></span> <button id="reset" class="btn secondary small" type="button" style="margin-left:8px">Changer de fichier</button></p>
        <h3 style="margin:18px 0 8px">Type de compression</h3>
        <label class="opt"><input type="radio" name="mode" value="light" checked><span><b>Légère</b><small>Garde le texte sélectionnable. Gain souvent modeste.</small></span></label>
        <label class="opt"><input type="radio" name="mode" value="strong"><span><b>Forte</b><small>Pages converties en images : très efficace, mais le texte n'est plus sélectionnable.</small></span></label>
        <div id="levels" style="margin:12px 0 0 4px">
          <h3 style="margin:0 0 8px;font-size:1rem">Qualité (compression forte)</h3>
          <label class="opt s"><input type="radio" name="level" value="haute"><span><b>Haute</b><small>Net, poids réduit</small></span></label>
          <label class="opt s"><input type="radio" name="level" value="moyenne" checked><span><b>Moyenne</b><small>Bon compromis</small></span></label>
          <label class="opt s"><input type="radio" name="level" value="basse"><span><b>Basse</b><small>Poids minimum</small></span></label>
        </div>
        <div class="actions-row" style="margin-bottom:0"><button id="go" class="btn big" type="button">Compresser</button></div>
        <div id="prog" class="progress hidden"><div id="prog-bar"></div></div>
        <div id="result" class="hidden" style="margin-top:18px">
          <div class="sizes"><div><small>Avant</small><b id="res-before"></b></div><span>→</span><div><small>Après</small><b id="res-after"></b></div></div>
          <div id="res-note"></div>
          <div class="actions-row"><button id="download" class="btn big" type="button">Télécharger le PDF compressé</button></div>
        </div>
      </div>
    </div>
  </div>
  <p class="notice">${svg('lock', 'ico-svg')} Vos fichiers ne quittent jamais votre appareil.</p>
  ${ad('comp-1')}
  <section class="content">
    <h2>Comment réduire la taille d'un PDF ?</h2>
    <ol><li>Ouvrez votre PDF.</li><li>Choisissez la compression légère ou forte, puis la qualité.</li><li>Cliquez sur « Compresser » et comparez les tailles avant et après.</li><li>Téléchargez le fichier si le résultat vous convient.</li></ol>
    <p>Utile pour respecter la limite d'une pièce jointe (souvent 10 à 25 Mo), déposer un document sur un site administratif ou libérer de la place. Gardez toujours l'original : la compression forte est irréversible.</p>
  </section>
  ${faq(compFaq)}
  ${related('compresser-pdf.html')}
  ${ad('comp-2')}
</main>`,
  script: `<script src="vendor/pdf-lib.min.js"></script>\n<script src="vendor/pdf.min.js"></script>\n<script type="module" src="js/compress.js?v=10"></script>`,
});


// ---------------- diviser-pdf.html ----------------
const splitFaq = [
  ["Comment extraire certaines pages d'un PDF ?", "Ouvrez votre PDF, choisissez « Extraire des pages » et saisissez les pages voulues, par exemple 1-3, 5, 8-10. Vous obtenez un nouveau PDF qui ne contient que ces pages. L'original n'est pas modifié."],
  ["Comment séparer un PDF en plusieurs fichiers ?", "Choisissez « Séparer en plusieurs fichiers », puis indiquez le nombre de pages par fichier (1 pour une page par fichier). Les fichiers sont téléchargés ensemble dans une archive ZIP."],
  ["Puis-je réordonner les pages en les extrayant ?", "Oui : les pages sont reprises dans l'ordre que vous saisissez. « 5, 1-3 » donne un PDF qui commence par la page 5. Pour déplacer ou pivoter les pages visuellement, utilisez l'outil « Pivoter et réorganiser »."],
  ["Mes fichiers sont-ils envoyés sur un serveur ?", "Non. Tout se fait dans votre navigateur : votre document ne quitte jamais votre ordinateur ou votre téléphone."]
];
page({
  file: 'diviser-pdf.html', cur: 'edit',
  title: `Diviser un PDF et extraire des pages gratuitement – ${NAME}`,
  desc: "Divisez un PDF en ligne : extrayez certaines pages (1-3, 5…) ou séparez chaque page en fichiers distincts. Gratuit, sans inscription, fichiers privés.",
  ld: faqLd(splitFaq),
  body: `<main class="wrap">
  ${heroTool('split', 'split', "Diviser un PDF", "Extrayez des pages ou coupez votre document en plusieurs fichiers.")}
  <div id="tool">
    <div id="drop" class="drop" tabindex="0">
      ${dropIco}
      <h2>Déposez votre PDF ici</h2><p>ou sélectionnez-le depuis votre appareil</p>
      <button class="btn big" type="button" onclick="document.getElementById('file').click()">Choisir un PDF</button>
      <input id="file" type="file" accept="application/pdf,.pdf" hidden>
    </div>
    <div id="workspace" class="hidden">
      <div class="card" style="max-width:640px;margin:0 auto">
        <p style="margin:0 0 6px"><strong id="file-name"></strong> <button id="reset" class="btn secondary small" type="button" style="margin-left:8px">Changer de fichier</button></p>
        <h3 style="margin:16px 0 8px">Que voulez-vous faire ?</h3>
        <label class="opt"><input type="radio" name="mode" value="extract" checked><span><b>Extraire des pages</b><small>Garder seulement certaines pages dans un nouveau PDF.</small></span></label>
        <div id="p-range" style="margin:0 0 10px 4px"><label>Pages à garder<br><input id="range" type="text" placeholder="ex. 1-3, 5" style="width:100%;margin-top:6px" aria-label="Pages à extraire"></label></div>
        <label class="opt"><input type="radio" name="mode" value="every"><span><b>Séparer en plusieurs fichiers</b><small>Découper le document en parties égales (archive ZIP).</small></span></label>
        <div id="p-every" class="hidden" style="margin:0 0 10px 4px"><label>Pages par fichier <input id="every" type="number" min="1" value="1" style="width:90px;margin-left:8px"></label></div>
        <div class="actions-row" style="margin-bottom:0"><button id="go" class="btn big" type="button">Diviser le PDF</button></div>
      </div>
    </div>
  </div>
  <p class="notice">${svg('lock', 'ico-svg')} Vos fichiers ne quittent jamais votre appareil.</p>
  ${ad('split-1')}
  <section class="content">
    <h2>Comment diviser un PDF ?</h2>
    <ol><li>Ouvrez votre PDF.</li><li>Indiquez les pages à extraire (par exemple 1-3, 5) ou le nombre de pages par fichier.</li><li>Cliquez sur « Diviser le PDF » et téléchargez le résultat.</li></ol>
    <p>Pratique pour envoyer uniquement les pages utiles d'un long document, isoler une facture dans un relevé, ou découper un scan de plusieurs documents. Le texte et les images des pages sont conservés tels quels.</p>
  </section>
  ${faq(splitFaq)}
  ${related('diviser-pdf.html')}
  ${ad('split-2')}
</main>`,
  script: `<script src="vendor/pdf-lib.min.js"></script>\n<script type="module" src="js/split.js?v=10"></script>`,
});

// ---------------- pdf-en-jpg.html ----------------
const p2jFaq = [
  ["Comment convertir un PDF en JPG ?", "Ouvrez votre PDF, choisissez le format (JPG ou PNG) et la qualité, puis cliquez sur « Convertir ». Chaque page devient une image que vous pouvez télécharger individuellement ou toutes ensemble dans une archive ZIP."],
  ["JPG ou PNG : que choisir ?", "Le JPG est plus léger et convient aux photos et à l'envoi par e-mail. Le PNG est sans perte et plus net pour le texte et les schémas, mais les fichiers sont plus gros."],
  ["Quelle qualité choisir ?", "150 dpi suffit pour un affichage à l'écran ou un partage. 300 dpi est préférable pour imprimer ou zoomer sur de petits détails ; les images sont alors beaucoup plus lourdes."],
  ["Mes fichiers sont-ils envoyés sur un serveur ?", "Non. Tout se fait dans votre navigateur : votre document ne quitte jamais votre ordinateur ou votre téléphone."]
];
page({
  file: 'pdf-en-jpg.html', cur: 'edit',
  title: `Convertir un PDF en JPG ou PNG gratuitement – ${NAME}`,
  desc: "Convertissez les pages d'un PDF en images JPG ou PNG, gratuitement et sans inscription. Téléchargez page par page ou tout en ZIP. Vos fichiers restent sur votre appareil.",
  ld: faqLd(p2jFaq),
  body: `<main class="wrap">
  ${heroTool('img', 'image', "PDF en JPG", "Transformez chaque page de votre PDF en image.")}
  <div id="tool">
    <div id="drop" class="drop" tabindex="0">
      ${dropIco}
      <h2>Déposez votre PDF ici</h2><p>ou sélectionnez-le depuis votre appareil</p>
      <button class="btn big" type="button" onclick="document.getElementById('file').click()">Choisir un PDF</button>
      <input id="file" type="file" accept="application/pdf,.pdf" hidden>
    </div>
    <div id="workspace" class="hidden">
      <div class="card" style="max-width:640px;margin:0 auto">
        <p style="margin:0 0 6px"><strong id="file-name"></strong> <button id="reset" class="btn secondary small" type="button" style="margin-left:8px">Changer de fichier</button></p>
        <h3 style="margin:16px 0 8px">Format</h3>
        <label class="opt s"><input type="radio" name="fmt" value="jpeg" checked><span><b>JPG</b><small>Léger</small></span></label>
        <label class="opt s"><input type="radio" name="fmt" value="png"><span><b>PNG</b><small>Sans perte</small></span></label>
        <h3 style="margin:16px 0 8px">Qualité</h3>
        <label class="opt s"><input type="radio" name="dpi" value="100"><span><b>100 dpi</b><small>Léger</small></span></label>
        <label class="opt s"><input type="radio" name="dpi" value="150" checked><span><b>150 dpi</b><small>Standard</small></span></label>
        <label class="opt s"><input type="radio" name="dpi" value="300"><span><b>300 dpi</b><small>Impression</small></span></label>
        <div class="actions-row" style="margin-bottom:0"><button id="go" class="btn big" type="button">Convertir en images</button></div>
        <div id="prog" class="progress hidden"><div id="prog-bar"></div></div>
        <div class="actions-row"><button id="all" class="btn big hidden" type="button"></button></div>
        <div id="grid" class="pgrid" style="margin-top:12px"></div>
      </div>
    </div>
  </div>
  <p class="notice">${svg('lock', 'ico-svg')} Vos fichiers ne quittent jamais votre appareil.</p>
  ${ad('p2j-1')}
  <section class="content">
    <h2>Comment transformer un PDF en images ?</h2>
    <ol><li>Ouvrez votre PDF.</li><li>Choisissez le format et la qualité.</li><li>Cliquez sur « Convertir en images », puis téléchargez les pages.</li></ol>
    <p>Pratique pour publier une page de document sur un site ou un réseau social, l'insérer dans une présentation, ou envoyer une capture lisible sur une messagerie qui n'accepte pas les PDF.</p>
  </section>
  ${faq(p2jFaq)}
  ${related('pdf-en-jpg.html')}
  ${ad('p2j-2')}
</main>`,
  script: `<script src="vendor/pdf-lib.min.js"></script>\n<script src="vendor/pdf.min.js"></script>\n<script type="module" src="js/pdf2jpg.js?v=10"></script>`,
});

// ---------------- numeroter-pages-pdf.html ----------------
const numFaq = [
  ["Comment numéroter les pages d'un PDF ?", "Ouvrez votre PDF, choisissez la position (en bas à droite, au centre, en haut…), le format et la taille, puis cliquez sur « Numéroter ». Le numéro est ajouté sur chaque page."],
  ["Puis-je commencer à un autre numéro, ou ignorer la page de garde ?", "Oui. Indiquez le numéro de départ et cochez « Ne pas numéroter la première page » : la page de garde reste sans numéro et la suivante porte le numéro choisi."],
  ["Quels formats de numérotation existent ?", "1, Page 1, 1 / 10 et Page 1 sur 10. Le total est calculé automatiquement."],
  ["Mes fichiers sont-ils envoyés sur un serveur ?", "Non. Tout se fait dans votre navigateur : votre document ne quitte jamais votre ordinateur ou votre téléphone."]
];
page({
  file: 'numeroter-pages-pdf.html', cur: 'edit',
  title: `Numéroter les pages d'un PDF gratuitement – ${NAME}`,
  desc: "Ajoutez des numéros de page à un PDF en ligne : position, format (1, Page 1 sur 10…), page de départ. Gratuit, sans inscription, fichiers privés.",
  ld: faqLd(numFaq),
  body: `<main class="wrap">
  ${heroTool('num', 'hash', "Numéroter les pages d'un PDF", "Ajoutez une numérotation propre sur toutes les pages.")}
  <div id="tool">
    <div id="drop" class="drop" tabindex="0">
      ${dropIco}
      <h2>Déposez votre PDF ici</h2><p>ou sélectionnez-le depuis votre appareil</p>
      <button class="btn big" type="button" onclick="document.getElementById('file').click()">Choisir un PDF</button>
      <input id="file" type="file" accept="application/pdf,.pdf" hidden>
    </div>
    <div id="workspace" class="hidden">
      <div class="card" style="max-width:640px;margin:0 auto">
        <p style="margin:0 0 6px"><strong id="file-name"></strong> <button id="reset" class="btn secondary small" type="button" style="margin-left:8px">Changer de fichier</button></p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px">
          <label>Position<br><select id="pos" style="width:100%;margin-top:6px"><option value="bottom-center">Bas, centré</option><option value="bottom-right" selected>Bas, à droite</option><option value="bottom-left">Bas, à gauche</option><option value="top-center">Haut, centré</option><option value="top-right">Haut, à droite</option><option value="top-left">Haut, à gauche</option></select></label>
          <label>Format<br><select id="fmt" style="width:100%;margin-top:6px"><option value="n">1</option><option value="page">Page 1</option><option value="of" selected>1 / 10</option><option value="pageof">Page 1 sur 10</option></select></label>
          <label>Taille<br><input id="size" type="number" min="6" max="36" value="11" style="width:100%;margin-top:6px"></label>
          <label>Numéro de départ<br><input id="start" type="number" min="0" value="1" style="width:100%;margin-top:6px"></label>
        </div>
        <label style="display:block;margin-top:12px"><input id="skip" type="checkbox"> Ne pas numéroter la première page (page de garde)</label>
        <div class="actions-row" style="margin-bottom:0"><button id="go" class="btn big" type="button">Numéroter le PDF</button></div>
      </div>
    </div>
  </div>
  <p class="notice">${svg('lock', 'ico-svg')} Vos fichiers ne quittent jamais votre appareil.</p>
  ${ad('num-1')}
  <section class="content">
    <h2>Comment ajouter des numéros de page à un PDF ?</h2>
    <ol><li>Ouvrez votre PDF.</li><li>Choisissez la position, le format et le numéro de départ.</li><li>Cliquez sur « Numéroter le PDF » et téléchargez le résultat.</li></ol>
    <p>Utile pour un mémoire, un dossier de candidature, un contrat ou un document fusionné à partir de plusieurs fichiers : la numérotation permet de s'y référer facilement. Les pages pivotées sont gérées automatiquement.</p>
  </section>
  ${faq(numFaq)}
  ${related('numeroter-pages-pdf.html')}
  ${ad('num-2')}
</main>`,
  script: `<script src="vendor/pdf-lib.min.js"></script>\n<script type="module" src="js/pagenum.js?v=10"></script>`,
});

// ---------------- filigrane-pdf.html ----------------
const wmFaq = [
  ["Comment ajouter un filigrane à un PDF ?", "Ouvrez votre PDF, saisissez le texte (par exemple CONFIDENTIEL), choisissez la couleur, la transparence et l'orientation, puis cliquez sur « Ajouter le filigrane ». Il est appliqué à toutes les pages."],
  ["À quoi sert un filigrane ?", "À indiquer le statut d'un document (brouillon, copie, confidentiel) ou à décourager sa réutilisation, par exemple en écrivant « Copie destinée à la banque » sur une pièce d'identité."],
  ["Peut-on retirer un filigrane ensuite ?", "Il est incrusté dans la page : gardez donc votre fichier original. Un filigrane ajouté ne se retire pas simplement."],
  ["Mes fichiers sont-ils envoyés sur un serveur ?", "Non. Tout se fait dans votre navigateur : votre document ne quitte jamais votre ordinateur ou votre téléphone."]
];
page({
  file: 'filigrane-pdf.html', cur: 'edit',
  title: `Ajouter un filigrane à un PDF gratuitement – ${NAME}`,
  desc: "Ajoutez un filigrane texte (CONFIDENTIEL, COPIE, BROUILLON…) sur toutes les pages d'un PDF. Gratuit, sans inscription, vos fichiers restent privés.",
  ld: faqLd(wmFaq),
  body: `<main class="wrap">
  ${heroTool('wm', 'drop', "Ajouter un filigrane à un PDF", "Écrivez « CONFIDENTIEL », « COPIE » ou votre texte sur chaque page.")}
  <div id="tool">
    <div id="drop" class="drop" tabindex="0">
      ${dropIco}
      <h2>Déposez votre PDF ici</h2><p>ou sélectionnez-le depuis votre appareil</p>
      <button class="btn big" type="button" onclick="document.getElementById('file').click()">Choisir un PDF</button>
      <input id="file" type="file" accept="application/pdf,.pdf" hidden>
    </div>
    <div id="workspace" class="hidden">
      <div class="card" style="max-width:640px;margin:0 auto">
        <p style="margin:0 0 6px"><strong id="file-name"></strong> <button id="reset" class="btn secondary small" type="button" style="margin-left:8px">Changer de fichier</button></p>
        <label style="display:block;margin-top:14px">Texte du filigrane<br><input id="wm-text" type="text" maxlength="40" value="CONFIDENTIEL" style="width:100%;margin-top:6px"></label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px">
          <label>Couleur<br><select id="wm-color" style="width:100%;margin-top:6px"><option value="gris">Gris</option><option value="rouge">Rouge</option><option value="bleu">Bleu</option><option value="noir">Noir</option></select></label>
          <label>Opacité<br><input id="wm-opacity" type="range" min="10" max="80" value="30" style="width:100%;margin-top:10px"></label>
        </div>
        <h3 style="margin:16px 0 8px;font-size:1rem">Orientation</h3>
        <label class="opt s"><input type="radio" name="ang" value="45" checked><span><b>En diagonale</b></span></label>
        <label class="opt s"><input type="radio" name="ang" value="0"><span><b>Horizontale</b></span></label>
        <div class="actions-row" style="margin-bottom:0"><button id="go" class="btn big" type="button">Ajouter le filigrane</button></div>
      </div>
    </div>
  </div>
  <p class="notice">${svg('lock', 'ico-svg')} Vos fichiers ne quittent jamais votre appareil.</p>
  ${ad('wm-1')}
  <section class="content">
    <h2>Comment mettre un filigrane sur un PDF ?</h2>
    <ol><li>Ouvrez votre PDF.</li><li>Saisissez le texte et réglez la couleur, l'opacité et l'orientation.</li><li>Cliquez sur « Ajouter le filigrane » et téléchargez le fichier.</li></ol>
    <p>Un filigrane en diagonale est difficile à ignorer sans gêner la lecture. Si le document contient des informations sensibles, prenez un texte précis (destinataire, date, motif) plutôt qu'un simple « COPIE ».</p>
  </section>
  ${faq(wmFaq)}
  ${related('filigrane-pdf.html')}
  ${ad('wm-2')}
</main>`,
  script: `<script src="vendor/pdf-lib.min.js"></script>\n<script type="module" src="js/watermark.js?v=10"></script>`,
});

// ---------------- Guides ----------------
const mod = (g) => (g.updated && g.updated > pub(g) ? g.updated : pub(g));   // g.updated : 'AAAA-MM-JJ' si le guide est réellement révisé
const readMin = (g) => Math.max(2, Math.round((g.sections.map((x) => x.html).join(' ').replace(/<[^>]+>/g, ' ').split(/\s+/).length + g.lead.split(/\s+/).length) / 200));
for (const g of GUIDES) {
  const rel = g.related.map((f) => GUIDES.find((x) => x.file === f)).filter(Boolean);
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.desc, inLanguage: 'fr', datePublished: pub(g), dateModified: mod(g), author: { '@type': 'Organization', name: NAME }, publisher: { '@type': 'Organization', name: NAME, logo: { '@type': 'ImageObject', url: SITE + '/img/logo-512.png' } }, mainEntityOfPage: SITE + '/' + g.file },
    faqLd(g.faq),
    crumbLd([['Accueil', SITE + '/'], ['Guides', SITE + '/guides.html'], [g.short, `${SITE}/${g.file}`]]),
  ];
  page({
    file: g.file, cur: 'guides',
    title: `${g.title} – ${NAME}`,
    desc: g.desc,
    ld,
    body: `<main class="wrap article-wrap">
  <nav class="crumbs" aria-label="Fil d'Ariane"><a href="index.html">Accueil</a> › <a href="guides.html">Guides</a> › <span>${g.short}</span></nav>
  <article class="article">
    <h1>${g.h1}</h1>
    <p class="meta"><a href="guides.html#${catOf(g)}">${CATS[catOf(g)]}</a> · ${readMin(g)} min de lecture · Mis à jour le ${fmtDate(mod(g))}</p>
    <p class="lead">${g.lead}</p>
    <div class="cta-box"><div><b>Prêt à le faire ?</b><span>Gratuit, sans inscription. Vos fichiers restent sur votre appareil.</span></div><a class="btn" href="${g.tool[0]}">${g.tool[1]}</a></div>
    <nav class="toc" aria-label="Sommaire"><b>Sommaire</b><ol>${g.sections.map((s) => `<li><a href="#${s.id}">${s.h2}</a></li>`).join('')}<li><a href="#faq">Questions fréquentes</a></li></ol></nav>
    ${g.sections.map((s) => `<h2 id="${s.id}">${s.h2}</h2>${s.html}`).join('\n    ')}
    <div class="cta-box"><div><b>À vous de jouer</b><span>Utilisez l'outil directement dans votre navigateur.</span></div><a class="btn" href="${g.tool[0]}">${g.tool[1]}</a></div>
    <h2 id="faq">Questions fréquentes</h2>
    ${g.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
  </article>
  ${ad('guide-' + g.file.replace(/\W/g, '').slice(5, 15))}
  <section class="content"><h2>À lire aussi</h2><div class="related">${rel.map((r) => `<a href="${r.file}"><b>${r.short}</b><span>Lire le guide</span></a>`).join('')}</div></section>
  ${related('')}
</main>`,
  });
}
page({
  file: 'guides.html', cur: 'guides',
  title: `Guides PDF et démarches : signer, fusionner, compresser – ${NAME}`,
  desc: "Guides pratiques en français, du plus récent au plus ancien : démarches et dossiers, signature, mise en forme des pages, compression et conversion de PDF.",
  ld: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Guides pratiques', url: SITE + '/guides.html', inLanguage: 'fr', hasPart: BY_DATE.map((g) => ({ '@type': 'Article', headline: g.h1, url: `${SITE}/${g.file}`, datePublished: pub(g) })) },
  body: `<main class="wrap">
  <section class="hero"><h1>Guides pratiques</h1><p>Des réponses claires pour vos PDF et vos démarches du quotidien. Un nouveau guide régulièrement.</p></section>
  <nav class="chips" aria-label="Catégories">
    <a href="#tous" data-cat="" aria-current="true">Tous <span>${GUIDES.length}</span></a>
    ${Object.entries(CATS).filter(([k]) => GUIDES.some((g) => catOf(g) === k)).map(([k, label]) => `<a href="#${k}" data-cat="${k}">${label} <span>${GUIDES.filter((g) => catOf(g) === k).length}</span></a>`).join('\n    ')}
  </nav>
  <div class="grid blog-list">${BY_DATE.map((g, i) => `<a class="card tool-card post" href="${g.file}" data-cat="${catOf(g)}">
    <span class="post-cat">${CATS[catOf(g)]}${(Date.parse(TODAY) - Date.parse(pub(g))) / 864e5 <= 7 && i < 3 ? ' <em>Nouveau</em>' : ''}</span>
    <h2>${g.short}</h2><p>${g.desc}</p>
    <span class="post-meta">${fmtDate(pub(g))} · ${readMin(g)} min de lecture</span></a>`).join('')}</div>
  ${ad('guides-1')}
</main>`,
  script: `<script>(function(){var chips=document.querySelectorAll('.chips a'),posts=document.querySelectorAll('.post');
function show(c){chips.forEach(function(a){a.setAttribute('aria-current',a.dataset.cat===c?'true':'false')});posts.forEach(function(p){p.hidden=!!c&&p.dataset.cat!==c})}
function fromHash(){var h=location.hash.slice(1);show(h==='tous'?'':(document.querySelector('.chips a[data-cat="'+h+'"]')?h:''))}
chips.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();history.replaceState(null,'','#'+(a.dataset.cat||'tous'));show(a.dataset.cat)})});
window.addEventListener('hashchange',fromHash);fromHash();})();</script>`,
});

// ---------------- Pages légales ----------------
page({
  file: 'confidentialite.html', cur: '',
  title: `Politique de confidentialité – ${NAME}`,
  desc: `Comment ${NAME} protège vos données : traitement local des fichiers, publicité et cookies.`,
  body: `<main class="wrap"><section class="content legal">
  <h1>Politique de confidentialité</h1>
  <p><em>Dernière mise à jour : 05/12/2026</em></p>
  <h2>1. Vos fichiers ne quittent pas votre appareil</h2>
  <p>La fusion, la signature et la modification des PDF sont réalisées <strong>directement dans votre navigateur</strong>. Vos documents, images et signatures ne sont ni envoyés, ni stockés, ni consultés par ${NAME}. Fermer la page efface tout.</p>
  <h2>2. Données collectées</h2>
  <p>Le site ne vous demande aucun compte et ne collecte aucune donnée personnelle via ses outils. Comme tout site web, l'hébergeur (Cloudflare) peut traiter des données techniques (adresse IP, type de navigateur) pour assurer la sécurité et le fonctionnement du service.</p>
  <h2>3. Publicité et cookies</h2>
  <p>${NAME} est financé par la publicité. Nos partenaires publicitaires, notamment Google AdSense, peuvent utiliser des cookies ou des identifiants pour afficher des annonces, personnalisées ou non. En France et dans l'Union européenne, ces cookies ne sont déposés qu'<strong>après votre consentement</strong>, que vous pouvez modifier ou retirer à tout moment avec le lien « Gérer les cookies » en bas de chaque page. Vous pouvez aussi paramétrer votre navigateur pour refuser les cookies. Pour en savoir plus : <a href="https://policies.google.com/technologies/ads?hl=fr" rel="noopener">règles de Google sur la publicité</a>.</p>
  <h2>4. Mesure d'audience</h2>
  <p>Le site peut utiliser un outil de mesure d'audience respectueux de la vie privée pour compter les visites. Aucune information permettant de vous identifier n'est liée à vos fichiers.</p>
  <h2>5. Vos droits (RGPD)</h2>
  <p>Vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de portabilité de vos données personnelles. Pour l'exercer, écrivez à : ${CONTACT_EMAIL}. Vous pouvez aussi introduire une réclamation auprès de la <a href="https://www.cnil.fr" rel="noopener">CNIL</a>.</p>
</section></main>`,
});
page({
  file: 'mentions-legales.html', cur: '',
  title: `Mentions légales – ${NAME}`,
  desc: `Mentions légales du site ${NAME} (pdfgratuit.com).`,
  body: `<main class="wrap"><section class="content legal">
  <h1>Mentions légales</h1>
  <h2>Éditeur du site</h2>
  <p>${PUBLISHER}<br>Contact : ${CONTACT_EMAIL}<br>Site : pdfgratuit.com</p>
  <p><strong>Directeur de la publication :</strong> ${DIRECTOR}</p>
  <h2>Hébergeur</h2>
  <p>Cloudflare, Inc.<br>101 Townsend Street, San Francisco, CA 94107, États-Unis<br><a href="https://www.cloudflare.com" rel="noopener">www.cloudflare.com</a></p>
  <h2>Propriété intellectuelle</h2>
  <p>Le design, les textes et le logo du site sont la propriété de l'éditeur. Les bibliothèques logicielles libres utilisées (pdf-lib, PDF.js) restent soumises à leurs licences respectives (MIT et Apache 2.0).</p>
  <h2>Responsabilité</h2>
  <p>Les outils sont fournis « en l'état », sans garantie. Vérifiez toujours le document final avant de l'utiliser ou de l'envoyer. Une signature insérée avec ${NAME} est une signature électronique <strong>simple</strong> ; elle ne remplace pas une signature électronique avancée ou qualifiée lorsque la loi l'exige. Le texte « modifié » d'un PDF est recouvert et remplacé visuellement : l'ancien contenu peut rester présent dans le fichier ; n'utilisez pas cette fonction pour supprimer des informations confidentielles.</p>
  <h2>Données personnelles</h2>
  <p>Voir la <a href="confidentialite.html">politique de confidentialité</a>.</p>
</section></main>`,
});
page({
  file: 'contact.html', cur: '',
  title: `Contact – ${NAME}`,
  desc: `Contactez l'équipe de ${NAME} : questions, suggestions, signalement d'un problème.`,
  body: `<main class="wrap"><section class="content legal">
  <h1>Contact</h1>
  <p>Une question, une suggestion, un problème avec un outil ? Écrivez-nous : <strong>${CONTACT_EMAIL}</strong>.</p>
  <p>Pour nous aider à répondre vite, précisez l'outil utilisé, votre navigateur (Chrome, Safari, Firefox…) et ce qui s'est passé. N'envoyez pas vos documents par e-mail.</p>
  <h2>À propos</h2>
  <p>${NAME} propose des outils PDF gratuits en français : modifier, signer et fusionner des documents, directement dans le navigateur, sans inscription. Les fichiers ne quittent jamais votre appareil.</p>
</section></main>`,
});

// ---------------- Page 404 ----------------
page({
  file: '404.html', cur: '',
  title: `Page introuvable – ${NAME}`,
  desc: "Cette page n'existe pas ou a été déplacée. Retrouvez tous nos outils PDF gratuits.",
  body: `<main class="wrap"><section class="content legal">
  <h1>Page introuvable</h1>
  <p>Cette page n'existe pas ou a été déplacée. Voici nos outils PDF gratuits :</p>
  <div class="related">${RELATED.map(([h, t, d]) => `<a href="${h}"><b>${t}</b><span>${d}</span></a>`).join('')}</div>
  <p><a href="index.html">Retour à l'accueil</a> · <a href="guides.html">Guides pratiques</a></p>
</section></main>`,
});

// ---------------- SEO ----------------
const urls = ['', 'modifier-pdf.html', 'signer-pdf.html', 'fusionner-pdf.html', 'organiser-pdf.html', 'compresser-pdf.html', 'diviser-pdf.html', 'pdf-en-jpg.html', 'numeroter-pages-pdf.html', 'filigrane-pdf.html', 'jpg-en-pdf.html', 'supprimer-page-pdf.html', 'remplir-formulaire-pdf.html', 'signer-pdf-telephone.html', 'guides.html', ...GUIDES.map((g) => g.file), 'contact.html', 'confidentialite.html', 'mentions-legales.html'];
const lastmod = (u) => { const g = GUIDES.find((x) => x.file === u); if (g) return mod(g); if (u === 'guides.html' || u === '') return GUIDES.map(mod).sort().at(-1); return ''; };
writeFileSync(OUT + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}/${u.replace(/\.html$/, '')}</loc>${lastmod(u) ? `<lastmod>${lastmod(u)}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);

// Cache navigateur : polices et images versionnées à long terme, CSS/JS (paramètre ?v=) une journée
writeFileSync(OUT + '_headers', `/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/img/*\n  Cache-Control: public, max-age=604800\n/vendor/*\n  Cache-Control: public, max-age=2592000\n/css/*\n  Cache-Control: public, max-age=86400\n/js/*\n  Cache-Control: public, max-age=3600, stale-while-revalidate=86400\n`);
writeFileSync(OUT + 'ads.txt', 'google.com, pub-6967798764079911, DIRECT, f08c47fec0942fa0\n');
writeFileSync(OUT + 'robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('ok');
