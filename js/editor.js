// Moteur d'édition PDF partagé par « Signer » (body[data-mode=sign]) et « Modifier » (body[data-mode=edit]).
// Les éléments sont stockés en points PDF (origine en haut à gauche de la page affichée) et dessinés à l'export avec pdf-lib.
import { $, withTimeout, loadPdfjs, readBytes, download, showMessage, friendlyPdfError, setupDropzone, baseName } from './common.js?v=9';
import { openSignatureModal, fileToPng } from './sigpad.js?v=9';

const MODE = document.body.dataset.mode === 'edit' ? 'edit' : 'sign';
const root = $('#tool'), drop = $('#drop'), fileIn = $('#file'), ws = $('#workspace');
const bar = $('#toolbar'), pagesEl = $('#pages'), hintEl = $('#hint'), saveBtn = $('#save');

const FONTS = {
  helv: { label: 'Sans-serif', css: 'Helvetica, Arial, sans-serif', std: ['Helvetica', 'HelveticaBold', 'HelveticaOblique', 'HelveticaBoldOblique'] },
  times: { label: 'Serif', css: '"Times New Roman", Times, serif', std: ['TimesRoman', 'TimesRomanBold', 'TimesRomanItalic', 'TimesRomanBoldItalic'] },
  courier: { label: 'Machine', css: '"Courier New", Courier, monospace', std: ['Courier', 'CourierBold', 'CourierOblique', 'CourierBoldOblique'] },
};
const TOOLS = {
  select: { label: 'Sélection', icon: '↖', hint: 'Cliquez sur un élément pour le déplacer ; tirez le point bleu pour le redimensionner. Cliquez sur un texte pour le modifier.' },
  edittext: { label: 'Modifier le texte', icon: '✎', hint: 'Cliquez sur un texte du PDF pour le modifier directement (les zones modifiables s’affichent au survol).' },
  text: { label: 'Texte', icon: 'T', color: '#111111', hint: 'Cliquez sur la page pour ajouter du texte.' },
  date: { label: 'Date', icon: '📅', color: '#111111', hint: "Cliquez sur la page pour insérer la date du jour." },
  signature: { label: 'Signature', icon: '✍️', hint: 'Cliquez sur la page pour placer votre signature. Échap pour terminer.' },
  image: { label: 'Image', icon: '🖼️', hint: 'Cliquez sur la page pour placer l’image. Échap pour terminer.' },
  whiteout: { label: 'Effacer', icon: '⬜', color: '#ffffff', hint: 'Tracez un rectangle blanc pour masquer un passage existant, puis ajoutez votre texte par-dessus.' },
  highlight: { label: 'Surligner', icon: '🖍️', color: '#ffe600', hint: 'Tracez un rectangle sur le passage à surligner.' },
  rect: { label: 'Rectangle', icon: '■', color: '#111111', hint: 'Tracez un rectangle plein (par exemple pour caviarder une information).' },
  pen: { label: 'Dessin', icon: '✏️', color: '#1a3cff', hint: 'Dessinez à main levée sur la page.' },
};
const LAYOUT = {
  sign: ['select', 'signature', 'date', 'text'],
  edit: ['select', 'edittext', 'text', 'whiteout', 'highlight', 'rect', 'pen', 'image', 'signature', 'date'],
}[MODE];

let srcBytes = null, srcName = 'document.pdf';
let pdfDoc = null;
const pages = [];       // { i, box, canvas, overlay, W, H, k, removed, rendered }
const items = [];       // éléments ajoutés
let tool = 'select';
let pdfjsLib = null;    // select | text | date | whiteout | highlight | rect | pen | place
let activeKey = 'select';
let pending = null;
let lastSig = null;     // image à placer { src, ratio, w }
let selected = null;
let nextId = 1;
const props = { color: '#111111', fs: 16, sw: 3, font: 'helv', bold: false, italic: false };

// ---------- Historique (annuler / rétablir) ----------
const hist = []; let hi = -1;
const keyOf = (list) => JSON.stringify(list, (k, v) => (k === 'page' ? v.i : k === 'line' ? (v ? v.n : null) : k === 'orig' ? (v ? v.id : null) : v));
function serialize() {
  const list = items.map((it) => { const { el, ed, editing, _start, ...c } = it; if (c.points) c.points = c.points.map((p) => [...p]); if (c.runs) c.runs = c.runs.map((r) => ({ ...r })); return c; });
  return { list, key: keyOf(list) };
}
function commit() {
  const s = serialize();
  if (hi >= 0 && hist[hi].key === s.key) return;
  hist.length = hi + 1; hist.push(s); hi++;
  if (hist.length > 100) { hist.shift(); hi--; }
  syncHistory();
}
function syncHistory() { pUndo.disabled = hi <= 0; pRedo.disabled = hi >= hist.length - 1; }
function restore(n) {
  if (n < 0 || n >= hist.length) return;
  const ae = document.activeElement;
  if (ae && ae.isContentEditable) ae.blur();
  if (n === hi) return;
  hi = Math.max(0, Math.min(hist.length - 1, n));
  selected = null;
  items.splice(0).forEach((it) => it.el && it.el.remove());
  pages.forEach((p) => (p.lines || []).forEach((l) => { l.used = false; }));
  hist[hi].list.forEach((c) => {
    const it = { ...c, el: null }; if (c.points) it.points = c.points.map((p) => [...p]); if (c.runs) it.runs = c.runs.map((r) => ({ ...r }));
    addItem(it);
    if (it.line) it.line.used = true;
  });
  pages.forEach(layoutLines);
  syncProps(); syncHistory();
}
const undo = () => restore(hi - 1), redo = () => restore(hi + 1);
hist.push({ list: [], key: '[]' }); hi = 0;

// ---------- Barre d'outils ----------
const btns = {};
LAYOUT.forEach((key) => {
  const t = TOOLS[key];
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'tool'; b.setAttribute('aria-pressed', 'false');
  b.innerHTML = `<span aria-hidden="true">${t.icon}</span> ${t.label}`;
  b.addEventListener('click', () => chooseTool(key));
  bar.appendChild(b); btns[key] = b;
});
bar.insertAdjacentHTML('beforeend', `
  <span class="sep"></span>
  <button type="button" class="tool" id="p-undo" title="Annuler (Ctrl+Z)" disabled>↶ Annuler</button>
  <button type="button" class="tool" id="p-redo" title="Rétablir (Ctrl+Maj+Z)" disabled>↷ Rétablir</button>
  <span class="sep"></span>
  <label>Couleur <input type="color" id="p-color" value="#111111"></label>
  <label id="p-size-l">Taille <input type="number" id="p-size" min="4" max="200" value="16"></label>
  <button type="button" class="tool" id="p-b" aria-pressed="false" title="Gras"><b>G</b></button>
  <button type="button" class="tool" id="p-i" aria-pressed="false" title="Italique"><i>I</i></button>
  <label id="p-font-l">Police <select id="p-font"><option value="orig" hidden>Police d'origine</option>${Object.entries(FONTS).map(([k, f]) => `<option value="${k}">${f.label}</option>`).join('')}</select></label>
  <button type="button" class="tool" id="p-del" disabled>🗑 Supprimer</button>`);
const pB = $('#p-b'), pI = $('#p-i');
const pUndo = $('#p-undo'), pRedo = $('#p-redo');
const pColor = $('#p-color'), pSize = $('#p-size'), pFont = $('#p-font'), pDel = $('#p-del');
pFont.value = 'helv';
const imgPicker = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/png,image/jpeg,image/webp' });

function chooseTool(key) {
  if (key === 'signature') {
    openSignatureModal(lastSig).then((sig) => {
      if (!sig) return;
      lastSig = sig;
      placeCentered(sig, 170);
    });
    return;
  }
  if (key === 'image') { imgPicker.click(); return; }
  setTool(key, key);
}
imgPicker.addEventListener('change', async () => {
  const f = imgPicker.files[0]; imgPicker.value = '';
  if (!f) return;
  try {
    const png = await fileToPng(f);
    placeCentered(png, 220);
  } catch { showMessage(root, "Impossible de lire cette image."); }
});

// Place l'image au centre de la zone visible de la page la plus visible, déjà sélectionnée (déplaçable / redimensionnable).
function placeCentered(img, width) {
  const vh = window.innerHeight;
  let best = pages[0], bestVis = -1, span = null;
  for (const p of pages) {
    if (p.removed) continue;
    const r = p.box.getBoundingClientRect();
    const top = Math.max(r.top, 120), bottom = Math.min(r.bottom, vh);
    const vis = bottom - top;
    if (vis > bestVis) { bestVis = vis; best = p; span = { r, top, bottom }; }
  }
  if (!span) { const r = best.box.getBoundingClientRect(); span = { r, top: r.top, bottom: r.bottom }; }
  const page = best, k = page.k;
  const w = Math.min(width, page.W * 0.6), h = w * img.ratio;
  const cy = bestVis > 0 ? (span.top + span.bottom) / 2 : span.r.top + span.r.height / 2;
  const x = Math.max(0, Math.min(page.W - w, page.W / 2 - w / 2));
  const y = Math.max(0, Math.min(page.H - h, (cy - span.r.top) / k - h / 2));
  setTool('select', 'select');
  const it = addItem({ type: 'image', page, src: img.src, ratio: img.ratio, x, y, w, h });
  select(it); commit();
  hintEl.textContent = 'Faites glisser l’élément pour le placer où vous voulez ; tirez le point bleu pour le redimensionner.';
}

function setTool(t, key) {
  tool = t; activeKey = key;
  if (t !== 'place') pending = null;
  Object.entries(btns).forEach(([k, b]) => b.setAttribute('aria-pressed', String(k === key)));
  pages.forEach((p) => p.box.classList.toggle('tool-active', t !== 'select' && t !== 'edittext'));
  pages.forEach((p) => p.box.classList.toggle('edit-text', t === 'edittext'));
  const drawing = ['pen', 'whiteout', 'highlight', 'rect'].includes(t);
  pages.forEach((p) => p.box.classList.toggle('drawing', drawing));
  setHint();
  const def = TOOLS[key].color;
  if (def) { props.color = def; pColor.value = def; }
  if (t !== 'select') select(null);
  syncProps();
}
function syncProps() {
  const type = selected ? selected.type : (tool === 'text' || tool === 'date' || tool === 'edittext') ? 'text' : tool === 'pen' ? 'pen' : null;
  $('#p-size-l').classList.toggle('hidden', !(type === 'text' || type === 'pen'));
  $('#p-font-l').classList.toggle('hidden', type !== 'text');
  pB.classList.toggle('hidden', type !== 'text'); pI.classList.toggle('hidden', type !== 'text');
  const src = selected && selected.type === 'text' ? selected : props;
  pB.setAttribute('aria-pressed', String(!!src.bold)); pI.setAttribute('aria-pressed', String(!!src.italic));
  pColor.parentElement.classList.toggle('hidden', selected && selected.type === 'image' || tool === 'place');
  pDel.disabled = !selected;
  pSize.value = Math.round(selected ? (selected.type === 'pen' ? selected.sw : selected.fs) : tool === 'pen' ? props.sw : props.fs);
}
pColor.addEventListener('change', commit); pSize.addEventListener('change', commit);
pColor.addEventListener('input', () => { props.color = pColor.value; if (selected && selected.type !== 'image') { selected.color = props.color; if (selected.runs) { selected.runs.forEach((r) => { r.color = props.color; }); if (!selected.editing) renderRuns(selected); } refresh(selected); } });
pSize.addEventListener('input', () => {
  const v = Math.max(1, Number(pSize.value) || 1);
  if (selected && selected.type === 'pen') { selected.sw = v; props.sw = v; refresh(selected); }
  else if (selected && selected.type === 'text') { selected.fs = v; props.fs = v; refresh(selected); }
  else if (tool === 'pen') props.sw = v;
  else props.fs = v;
});
const toggleStyle = (key) => () => {
  const tgt = selected && selected.type === 'text' ? selected : null;
  const v = !(tgt ? tgt[key] : props[key]);
  props[key] = v; if (tgt) { tgt[key] = v; if (tgt.useOrig) { tgt.useOrig = false; pFont.value = tgt.font; } flatten(tgt); layout(tgt); }
  syncProps(); commit();
};
pB.addEventListener('click', toggleStyle('bold')); pI.addEventListener('click', toggleStyle('italic'));
pFont.addEventListener('change', () => {
  if (pFont.value === 'orig') { if (selected && selected.orig && !selected.runs) { selected.useOrig = true; refresh(selected); commit(); } return; }
  props.font = pFont.value;
  if (selected && selected.type === 'text') { selected.font = props.font; selected.useOrig = false; flatten(selected); refresh(selected); commit(); }
});
pDel.addEventListener('click', () => selected && removeItem(selected));
pUndo.addEventListener('click', undo); pRedo.addEventListener('click', redo);
document.addEventListener('pointerdown', (e) => {
  if (!selected) return;
  if (e.target.closest('.item, .tline, .editor-bar, .modal-bg, .handle, svg')) return;
  if (tool === 'select' || tool === 'edittext') select(null);
}, true);
document.addEventListener('keydown', (e) => {
  const ae = document.activeElement;
  const typing = ae && (ae.isContentEditable || /INPUT|SELECT|TEXTAREA/.test(ae.tagName));
  if ((e.ctrlKey || e.metaKey) && !e.altKey && /^[zy]$/i.test(e.key)) {
    if (ae && ae.isContentEditable) {
      // en cours de saisie : annulation native tant qu'il reste des frappes à annuler, sinon annulation de l'action
      const cur = items.find((i) => i.ed === ae);
      const isRedo = e.key.toLowerCase() === 'y' || e.shiftKey;
      if (!cur || isRedo || ae.textContent !== cur._start) return;
      e.preventDefault(); ae.blur(); undo(); return;
    }
    if (ae && /INPUT|SELECT|TEXTAREA/.test(ae.tagName) && ae.type !== 'color' && ae.type !== 'range') return;
    e.preventDefault();
    if (e.key.toLowerCase() === 'y' || e.shiftKey) redo(); else undo();
    return;
  }
  if (e.key === 'Escape') {
    if (typing && ae.isContentEditable) { ae.blur(); return; }   // fin de saisie : on garde l'outil actif
    setTool(MODE === 'edit' ? 'edittext' : 'select', MODE === 'edit' ? 'edittext' : 'select'); select(null);
  }
  if ((e.key === 'Delete' || e.key === 'Backspace') && selected && !typing) { e.preventDefault(); removeItem(selected); }
});

// ---------- Chargement et affichage ----------
setupDropzone(drop, fileIn, (files) => openFile(files[0]));
$('#reset').addEventListener('click', () => { if (!items.length || confirm('Abandonner les modifications et changer de fichier ?')) location.reload(); });
window.addEventListener('beforeunload', (e) => { if (items.length) { e.preventDefault(); e.returnValue = ''; } });

async function openFile(file) {
  showMessage(root, '');
  try {
    srcBytes = await readBytes(file);
    srcName = file.name;
    const pdfjs = pdfjsLib = await withTimeout(loadPdfjs(), 20000, 'Le lecteur PDF n’a pas pu être chargé. Rechargez la page avec Ctrl+Maj+R.');
    pdfDoc = await withTimeout(pdfjs.getDocument({ data: srcBytes.slice(), fontExtraProperties: MODE === 'edit' }).promise, 20000, "Impossible d'ouvrir ce PDF (le lecteur n'a pas démarré). Rechargez la page avec Ctrl+Maj+R ; si le problème persiste, votre serveur doit servir les fichiers .js correctement.");
    drop.classList.add('hidden');
    ws.classList.remove('hidden');
    $('#file-name').textContent = file.name;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { io.unobserve(en.target); renderPage(en.target._page); } });
    }, { rootMargin: '900px 0px' });
    for (let n = 1; n <= pdfDoc.numPages; n++) {
      const pg = await pdfDoc.getPage(n);
      const vp = pg.getViewport({ scale: 1 });
      const page = { i: n - 1, W: vp.width, H: vp.height, k: 1, removed: false, rendered: false };
      const box = document.createElement('div');
      box.className = 'page-box'; box.style.aspectRatio = `${vp.width} / ${vp.height}`; box._page = page;
      box.setAttribute('aria-label', `Page ${n}`);
      const canvas = document.createElement('canvas');
      const overlay = document.createElement('div'); overlay.className = 'overlay';
      box.append(canvas, overlay);
      const num = document.createElement('span'); num.className = 'page-num'; num.textContent = `${n} / ${pdfDoc.numPages}`;
      box.appendChild(num);
      if (MODE === 'edit' && pdfDoc.numPages > 1) {
        const tools = document.createElement('div'); tools.className = 'page-tools';
        const del = document.createElement('button');
        del.type = 'button'; del.className = 'btn small secondary'; del.textContent = '🗑 Supprimer cette page';
        del.onclick = () => { page.removed = !page.removed; box.classList.toggle('removed', page.removed); del.textContent = page.removed ? '↺ Restaurer cette page' : '🗑 Supprimer cette page'; };
        tools.appendChild(del); box.appendChild(tools);
      }
      Object.assign(page, { box, canvas, overlay });
      pages.push(page);
      pagesEl.appendChild(box);
      new ResizeObserver(() => { page.k = box.clientWidth / page.W; items.filter((it) => it.page === page).forEach(layout); layoutLines(page); }).observe(box);
      bindOverlay(page);
      io.observe(box);
    }
    if (MODE === 'sign') { setTool('select', 'select'); chooseTool('signature'); } else setTool('edittext', 'edittext');
  } catch (e) {
    showMessage(root, friendlyPdfError(e));
  }
}

async function renderPage(page) {
  const pg = await pdfDoc.getPage(page.i + 1);
  const scale = Math.min(3, 1700 / page.W);
  const vp = pg.getViewport({ scale });
  page.canvas.width = Math.round(vp.width); page.canvas.height = Math.round(vp.height);
  await pg.render({ canvasContext: page.canvas.getContext('2d'), viewport: vp }).promise;
  page.rendered = true;
  if (MODE === 'edit') {
    try { await detectLines(page, pg); } catch { /* texte non détectable */ }
    if (page.i === 0 && !page.lines.length) hintEl.dataset.note = ' Aucun texte modifiable détecté sur cette page (PDF scanné ?) : utilisez « Effacer » puis « Texte ».';
    setHint();
  }
}
function setHint() { hintEl.textContent = TOOLS[activeKey].hint + (activeKey === 'edittext' ? (hintEl.dataset.note || '') : ''); }

const fontReg = {}; let fontSeq = 0;
// ----- Détection des lignes de texte existantes (comme Sejda) -----
async function detectLines(page, pg) {
  const vp = pg.getViewport({ scale: 1 });
  const tc = await pg.getTextContent();
  const infoCache = {};
  // Style d'une police du PDF : famille de repli, gras/italique, et police embarquée réutilisable
  const fontInfo = (fontName) => infoCache[fontName] || (infoCache[fontName] = (() => {
    const stl = tc.styles[fontName] || {};
    let bold = false, italic = false, fam = stl.fontFamily || '', orig = null;
    try {
      if (pg.commonObjs.has(fontName)) {
        const f = pg.commonObjs.get(fontName);
        const name = String(f.name || '');
        if (f.data && f.data.length && !f.missingFile && !f.isType3Font && f.loadedName) {
          const a = Number(stl.ascent), d = Number(stl.descent);
          const key = f.loadedName + '|' + page.i;
          orig = fontReg[key] || (fontReg[key] = { id: ++fontSeq, css: f.loadedName, data: f.data, base: a > 0 && d <= 0 ? (1.2 - (a - d)) / 2 + a : 0.947 });
        }
        bold = !!f.bold || /bold|black|heavy|semibold/i.test(name);
        italic = !!f.italic || /italic|oblique/i.test(name);
        if (/courier|mono|consolas/i.test(name)) fam = 'monospace';
        else if (/times|georgia|garamond|serif|minion|cambria|palatino|book/i.test(name) && !/sans/i.test(name)) fam = 'serif';
      }
    } catch { /* police introuvable */ }
    const font = /mono|courier/i.test(fam) ? 'courier' : /serif/i.test(fam) && !/sans/i.test(fam) ? 'times' : 'helv';
    return { font, bold, italic, orig };
  })());
  const raw = [];
  for (const t of tc.items) {
    if (!('str' in t) || t.str === '') continue;
    const m = pdfjsLib.Util.transform(vp.transform, t.transform);
    if (Math.abs(m[1]) > 0.01 || Math.abs(m[2]) > 0.01) continue;   // texte tourné : non géré
    const fs = Math.hypot(m[0], m[1]);
    if (fs < 3) continue;
    raw.push({ str: t.str, x: m[4], base: m[5], w: t.width, fs, fontName: t.fontName });
  }
  const lines = [];
  let cur = null;
  for (const r of raw) {
    const run = { text: r.str, fontName: r.fontName, fs: r.fs, x0: r.x, x1: r.x + r.w };
    if (cur && Math.abs(r.base - cur.base) < 0.35 * cur.fs && r.x >= cur.x1 - 0.5 * cur.fs && r.x - cur.x1 < 1.2 * cur.fs) {
      const gap = r.x - cur.x1, last = cur.runs[cur.runs.length - 1];
      if (gap > 0.18 * cur.fs && !/\s$/.test(last.text) && !/^\s/.test(r.str)) last.text += ' ';
      cur.runs.push(run); cur.x1 = r.x + r.w;
    } else {
      if (cur) lines.push(cur);
      cur = { x: r.x, x1: r.x + r.w, base: r.base, fs: r.fs, runs: [run] };
    }
  }
  if (cur) lines.push(cur);
  page.lines = lines.filter((l) => l.runs.some((r) => r.text.trim())).map((l, idx) => {
    const last = l.runs[l.runs.length - 1]; last.text = last.text.replace(/\s+$/, '');
    const runs = l.runs.filter((r) => r.text !== '');
    const dom = runs.reduce((a, r) => (r.text.trim().length > a.text.trim().length ? r : a), runs[0]);
    const di = fontInfo(dom.fontName);
    return { n: page.i * 100000 + idx, x: l.x, w: l.x1 - l.x, base: l.base, fs: dom.fs, text: runs.map((r) => r.text).join(''),
      font: di.font, bold: di.bold, italic: di.italic, orig: di.orig, used: false,
      runs: runs.map((r) => ({ t: r.text, x0: r.x0, x1: r.x1, rel: r.fs / dom.fs, info: fontInfo(r.fontName) })) };
  });
  page.lines.forEach((ln) => {
    const el = document.createElement('div');
    el.className = 'tline'; el.title = 'Cliquer pour modifier ce texte';
    el.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); editLine(page, ln); });
    page.overlay.appendChild(el); ln.el = el;
  });
  layoutLines(page);
}
const lineBox = (ln) => ({ x: ln.x - 1, y: ln.base - 0.82 * ln.fs, w: ln.w + 2, h: 1.04 * ln.fs });
function layoutLines(page) {
  (page.lines || []).forEach((ln) => {
    const b = lineBox(ln), k = page.k, s = ln.el.style;
    s.left = b.x * k + 'px'; s.top = b.y * k + 'px'; s.width = b.w * k + 'px'; s.height = b.h * k + 'px';
    s.display = ln.used ? 'none' : '';
  });
}
// Couleurs d'origine : fond autour du texte et pixel le plus contrasté pour la couleur du texte.
function sampleColors(page, ln) {
  const cv = page.canvas, cs = cv.width / page.W, ctx = cv.getContext('2d', { willReadFrequently: true });
  const b = lineBox(ln);
  const x0 = Math.max(0, Math.floor(b.x * cs)), y0 = Math.max(0, Math.floor(b.y * cs));
  const w = Math.max(1, Math.min(cv.width - x0, Math.ceil(b.w * cs))), h = Math.max(1, Math.min(cv.height - y0, Math.ceil(b.h * cs)));
  const px = (x, y) => ctx.getImageData(Math.min(cv.width - 1, Math.max(0, x)), Math.min(cv.height - 1, Math.max(0, y)), 1, 1).data;
  const pts = [px(x0 - 2, y0), px(x0 - 2, y0 + h - 1), px(x0 + w + 2, y0), px(x0 + w + 2, y0 + h - 1)];
  const bg = [0, 1, 2].map((c) => Math.round(pts.reduce((a, p) => a + p[c], 0) / pts.length));
  const lum = (r, g, b2) => 0.299 * r + 0.587 * g + 0.114 * b2;
  const bl = lum(...bg);
  const d = ctx.getImageData(x0, y0, w, h).data;
  let best = null, bd = 0;
  for (let i = 0; i < d.length; i += 4) { const df = Math.abs(lum(d[i], d[i + 1], d[i + 2]) - bl); if (df > bd) { bd = df; best = [d[i], d[i + 1], d[i + 2]]; } }
  const hx = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
  return { bg: hx(bg), fg: best && bd > 60 ? hx(best) : '#000000' };
}
// Couleur du texte dans une portion de ligne (pixel le plus contrasté par rapport au fond)
function sampleFg(page, ln, xa, xb, bgHex, pad = 1) {
  const cv = page.canvas, cs = cv.width / page.W, ctx = cv.getContext('2d', { willReadFrequently: true });
  const b = lineBox(ln);
  const x0 = Math.max(0, Math.floor((xa - pad) * cs)), y0 = Math.max(0, Math.floor(b.y * cs));
  const w = Math.max(1, Math.min(cv.width - x0, Math.ceil((xb - xa + 2 * pad) * cs))), h = Math.max(1, Math.min(cv.height - y0, Math.ceil(b.h * cs)));
  const n = parseInt(bgHex.slice(1), 16), bl = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  const d = ctx.getImageData(x0, y0, w, h).data;
  let best = null, bd = 0;
  for (let i = 0; i < d.length; i += 4) { const df = Math.abs(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2] - bl); if (df > bd) { bd = df; best = [d[i], d[i + 1], d[i + 2]]; } }
  return best && bd > 60 ? '#' + best.map((v) => v.toString(16).padStart(2, '0')).join('') : null;
}
const colDist = (a, b) => { const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16); return Math.abs(((x >> 16) & 255) - ((y >> 16) & 255)) + Math.abs(((x >> 8) & 255) - ((y >> 8) & 255)) + Math.abs((x & 255) - (y & 255)); };
// Découpe une portion de texte en sous-portions de couleurs différentes (PDF.js ne fournit pas la couleur)
const mctx = document.createElement('canvas').getContext('2d');
function splitByColor(page, ln, r, bg) {
  const inf = r.info, t = r.t;
  const base = { font: inf.font, bold: inf.bold, italic: inf.italic, orig: inf.orig, rel: Math.round(r.rel * 1000) / 1000 };
  if (!t.trim()) return [{ ...base, t, color: null, w: Math.max(0, r.x1 - r.x0) }];   // espace large : on garde sa largeur exacte
  if (t.trim().length < 2) return [{ ...base, t, color: sampleFg(page, ln, r.x0, r.x1, bg) }];
  mctx.font = `${inf.bold && !inf.orig ? 'bold ' : ''}100px ${inf.orig ? `"${inf.orig.css}", ` : ''}${FONTS[inf.font].css}`;
  const pre = [0]; for (let i = 1; i <= t.length; i++) pre.push(mctx.measureText(t.slice(0, i)).width);
  const sc = (r.x1 - r.x0) / (pre[t.length] || 1);
  const cols = [...t].map((ch, i) => {
    if (!ch.trim()) return null;
    const xs = r.x0 + pre[i] * sc, w = (pre[i + 1] - pre[i]) * sc;
    return sampleFg(page, ln, xs + 0.2 * w, xs + 0.8 * w, bg, 0);
  });
  let last = cols.find((c) => c);
  for (let i = 0; i < cols.length; i++) { if (cols[i]) last = cols[i]; else cols[i] = last || null; }
  const out = [];
  for (let i = 0; i < t.length; i++) {
    const o = out[out.length - 1];
    if (o && ((!o.color && !cols[i]) || (o.color && cols[i] && colDist(o.color, cols[i]) < 130))) o.t += t[i];
    else out.push({ ...base, t: t[i], color: cols[i] });
  }
  return out;
}
function editLine(page, ln) {
  if (ln.used || page.removed) return;
  ln.used = true; layoutLines(page);
  const { bg, fg } = sampleColors(page, ln);
  const b = lineBox(ln);
  addItem({ type: 'rect', page, x: b.x, y: b.y, w: b.w, h: b.h, color: bg, blend: false, cover: true, line: ln });
  // un « run » par portion de texte de style différent (police, taille, couleur)
  const runs = ln.runs.flatMap((r) => splitByColor(page, ln, r, bg));
  runs.forEach((r, i) => { if (!r.color) r.color = (runs.slice(0, i).reverse().find((x) => x.color) || runs.find((x) => x.color) || { color: fg }).color; });
  const merged = [];
  for (const r of runs) {
    const l = merged[merged.length - 1];
    if (l && !l.w && !r.w && l.font === r.font && l.bold === r.bold && l.italic === r.italic && (l.orig && l.orig.id) === (r.orig && r.orig.id) && l.rel === r.rel && colDist(l.color, r.color) < 130) l.t += r.t;
    else merged.push({ ...r });
  }
  const dom = merged.reduce((a, r) => (r.t.trim().length > a.t.trim().length ? r : a), merged[0]);
  const spec = { type: 'text', page, x: ln.x, y: ln.base - 0.947 * ln.fs, text: ln.text, fs: ln.fs, color: dom.color, font: dom.font, bold: dom.bold, italic: dom.italic, orig: dom.orig, useOrig: !!dom.orig, line: ln };
  if (merged.length > 1) spec.runs = merged;
  const it = addItem(spec);
  commit(); select(it); startEdit(it);
}

// ---------- Éléments ----------
function addItem(it) { it.id = nextId++; items.push(it); build(it); layout(it); return it; }
function removeItem(it, record = true) {
  const n = items.indexOf(it); if (n >= 0) items.splice(n, 1);
  it.el.remove(); if (selected === it) select(null);
  if (record) commit();
}
function select(it) {
  const prev = selected;
  if (prev && prev.el) prev.el.classList.remove('sel');
  selected = it;
  if (it) {
    it.el.classList.add('sel');
    if (it.type !== 'image') { pColor.value = it.color; props.color = it.color; }
    if (it.type === 'text') { pFont.querySelector('[value=orig]').hidden = !it.orig; pFont.value = it.useOrig ? 'orig' : it.font; }
  }
  if (prev && prev.type === 'pen' && prev.el) layout(prev);
  if (it && it.type === 'pen') layout(it);
  syncProps();
}
function refresh(it) { layout(it); }

function build(it) {
  const page = it.page;
  let el;
  if (it.type === 'pen') {
    el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    el.setAttribute('viewBox', `0 0 ${page.W} ${page.H}`);
    el.setAttribute('preserveAspectRatio', 'none');
    el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible';
    el.innerHTML = '<polyline class="vis" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polyline class="hit" fill="none" stroke="transparent" stroke-linecap="round" style="pointer-events:stroke;cursor:pointer"/>';
    el.querySelector('.hit').addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); select(it); });
  } else {
    el = document.createElement('div');
    el.className = 'item'; el.dataset.type = it.type;
    if (it.type === 'image') { const im = new Image(); im.src = it.src; im.alt = ''; el.appendChild(im); }
    if (it.type === 'text') {
      const ed = document.createElement('span');
      ed.className = 'txt'; ed.spellcheck = false;
      if (it.runs) { it.ed = ed; renderRuns(it); } else ed.textContent = it.text;
      ed.addEventListener('paste', (e) => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); });
      ed.addEventListener('blur', () => {
        if (!items.includes(it)) return;
        it.editing = false; ed.contentEditable = 'false';
        if (it.runs) { it.runs = parseRuns(it); it.text = it.runs.map((r) => r.t).join(''); renderRuns(it); }
        else it.text = ed.innerText.replace(/\n+$/, '');
        if (!it.text.trim()) removeItem(it, false);
        commit();
      });
      el.appendChild(ed); it.ed = ed;
    }
    const h = document.createElement('div'); h.className = 'handle'; h.setAttribute('aria-hidden', 'true');
    el.appendChild(h);
    h.addEventListener('pointerdown', (e) => startResize(e, it, h));
    el.addEventListener('pointerdown', (e) => startDrag(e, it));
  }
  it.el = el;
  page.overlay.appendChild(el);
}

// Texte à plusieurs styles : un <span> par portion (police, gras, couleur, taille relative)
function styleRun(sp, r, fs) {
  const og = !!r.orig;
  sp.style.fontFamily = (og ? `"${r.orig.css}", ` : '') + FONTS[r.font].css;
  sp.style.fontWeight = !og && r.bold ? '700' : '400'; sp.style.fontStyle = !og && r.italic ? 'italic' : 'normal';
  sp.style.color = r.color; sp.style.fontSize = (r.rel || 1) + 'em'; sp.style.lineHeight = '0';
  if (r.w && !r.t.trim()) { sp.style.display = 'inline-block'; sp.style.width = r.w / (fs * (r.rel || 1)) + 'em'; }
}
function renderRuns(it) {
  const ed = it.ed; if (!ed) return;
  ed.textContent = '';
  it.runs.forEach((r, i) => { const sp = document.createElement('span'); sp.dataset.r = i; sp.textContent = r.t; styleRun(sp, r, it.fs); ed.appendChild(sp); });
}
function parseRuns(it) {
  const out = [], w = document.createTreeWalker(it.ed, NodeFilter.SHOW_TEXT);
  let idx = 0, n;
  while ((n = w.nextNode())) {
    const sp = n.parentElement && n.parentElement.closest('[data-r]');
    if (sp && it.ed.contains(sp)) idx = Number(sp.dataset.r);
    const last = out[out.length - 1];
    if (last && last.src === idx) last.t += n.nodeValue;
    else out.push({ ...it.runs[Math.min(idx, it.runs.length - 1)], t: n.nodeValue, src: idx });
  }
  if (out.length) out[out.length - 1].t = out[out.length - 1].t.replace(/\n+$/, '');
  return out.filter((r) => r.t !== '').map(({ src, ...r }) => r);
}
function flatten(it) { if (!it.runs) return; it.runs = null; if (it.ed) it.ed.textContent = it.text; }

function layout(it) {
  const k = it.page.k, el = it.el;
  if (!el) return;
  if (it.type === 'pen') {
    const pts = it.points.map((p) => p.join(',')).join(' ');
    el.querySelectorAll('polyline').forEach((pl) => pl.setAttribute('points', pts));
    const vis = el.querySelector('.vis'), hit = el.querySelector('.hit');
    vis.setAttribute('stroke', it.color); vis.setAttribute('stroke-width', it.sw);
    hit.setAttribute('stroke-width', Math.max(it.sw, 12));
    el.style.opacity = it === selected ? .6 : 1;
    return;
  }
  el.style.left = it.x * k + 'px'; el.style.top = it.y * k + 'px';
  if (it.type === 'text') {
    const og = it.useOrig && it.orig;
    el.style.fontSize = it.fs * k + 'px'; el.style.color = it.color;
    el.style.fontFamily = (og ? `"${it.orig.css}", ` : '') + FONTS[it.font].css;
    el.style.fontWeight = !og && it.bold ? '700' : '400'; el.style.fontStyle = !og && it.italic ? 'italic' : 'normal';
    if (og) el.style.top = (it.y - (it.orig.base - 0.947) * it.fs) * k + 'px';
  } else {
    el.style.width = it.w * k + 'px'; el.style.height = it.h * k + 'px';
    if (it.type === 'rect') {
      el.style.background = it.color;
      el.style.mixBlendMode = it.blend ? 'multiply' : 'normal';
      el.style.outline = '';
    }
  }
}

function startDrag(e, it) {
  if (it.editing) return;
  if (e.target.classList.contains('handle')) return;
  e.stopPropagation(); e.preventDefault();
  select(it);
  const el = it.el, s = { x: e.clientX, y: e.clientY, ix: it.x, iy: it.y };
  let moved = false;
  el.setPointerCapture(e.pointerId);
  const mv = (ev) => {
    const dx = ev.clientX - s.x, dy = ev.clientY - s.y;
    if (!moved && Math.hypot(dx, dy) < 4) return;
    moved = true;
    it.x = s.ix + dx / it.page.k; it.y = s.iy + dy / it.page.k; layout(it);
  };
  const up = () => {
    el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
    if (moved) commit();
    if (!moved && it.type === 'text') startEdit(it);
  };
  el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}

function startResize(e, it, h) {
  e.stopPropagation(); e.preventDefault();
  select(it);
  const s = { x: e.clientX, y: e.clientY, w: it.w, h: it.h, fs: it.fs };
  h.setPointerCapture(e.pointerId);
  const mv = (ev) => {
    const dx = (ev.clientX - s.x) / it.page.k, dy = (ev.clientY - s.y) / it.page.k;
    if (it.type === 'image') { it.w = Math.max(20, s.w + dx); it.h = it.w * it.ratio; }
    else if (it.type === 'rect') { it.w = Math.max(4, s.w + dx); it.h = Math.max(4, s.h + dy); }
    else if (it.type === 'text') { it.fs = Math.max(6, Math.min(200, s.fs + dx * 0.25)); pSize.value = Math.round(it.fs); }
    layout(it);
  };
  const up = () => { h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up); commit(); };
  h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
}

function startEdit(it) {
  it.editing = true;
  const ed = it.ed;
  it._start = ed.textContent;
  try { ed.contentEditable = 'plaintext-only'; } catch { /* ignoré */ }
  if (ed.contentEditable !== 'plaintext-only') ed.contentEditable = 'true';
  ed.focus();
  const r = document.createRange(); r.selectNodeContents(ed); r.collapse(false);
  const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
}

// ---------- Interactions sur les pages ----------
function toPts(e, page) {
  const r = page.overlay.getBoundingClientRect();
  return [(e.clientX - r.left) / page.k, (e.clientY - r.top) / page.k];
}

function bindOverlay(page) {
  const ov = page.overlay;
  ov.addEventListener('pointerdown', (e) => {
    if (e.target !== ov || page.removed) return;
    const [x, y] = toPts(e, page);
    if (tool === 'select' || tool === 'edittext') { select(null); return; }
    if (tool === 'text' || tool === 'date') {
      e.preventDefault();
      const text = tool === 'date' ? new Date().toLocaleDateString('fr-FR') : '';
      const fs = Math.max(props.fs, 6);
      const it = addItem({ type: 'text', page, x, y: y - fs * 0.6, text, fs, color: props.color, font: props.font, bold: props.bold, italic: props.italic });
      if (tool === 'date') { setTool('select', 'select'); select(it); commit(); } else { select(it); startEdit(it); }
      return;
    }
    if (tool === 'whiteout' || tool === 'highlight' || tool === 'rect') {
      e.preventDefault();
      const it = addItem({ type: 'rect', page, x, y, w: 0, h: 0, color: props.color, blend: tool === 'highlight' });
      ov.setPointerCapture(e.pointerId);
      const mv = (ev) => { const [px, py] = toPts(ev, page); it.x = Math.min(x, px); it.y = Math.min(y, py); it.w = Math.abs(px - x); it.h = Math.abs(py - y); layout(it); };
      const up = () => {
        ov.removeEventListener('pointermove', mv); ov.removeEventListener('pointerup', up); ov.removeEventListener('pointercancel', up);
        if (it.w < 4 || it.h < 4) removeItem(it, false); else { select(it); commit(); }
      };
      ov.addEventListener('pointermove', mv); ov.addEventListener('pointerup', up); ov.addEventListener('pointercancel', up);
      return;
    }
    if (tool === 'pen') {
      e.preventDefault();
      const it = addItem({ type: 'pen', page, points: [[x, y], [x + 0.01, y]], color: props.color, sw: props.sw });
      ov.setPointerCapture(e.pointerId);
      const mv = (ev) => { it.points.push(toPts(ev, page)); layout(it); };
      const up = () => { ov.removeEventListener('pointermove', mv); ov.removeEventListener('pointerup', up); ov.removeEventListener('pointercancel', up); commit(); };
      ov.addEventListener('pointermove', mv); ov.addEventListener('pointerup', up); ov.addEventListener('pointercancel', up);
    }
  });
}

// ---------- Export ----------
const hex = (c) => { const { rgb } = PDFLib; const n = parseInt(c.slice(1), 16); return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };

// Remplace page par une version « normalisée » (sans rotation, origine en 0,0) pour pouvoir dessiner dessus sans calcul de rotation.
async function normalizePage(doc, index) {
  const { degrees } = PDFLib;
  const page = doc.getPage(index);
  const rot = ((page.getRotation().angle % 360) + 360) % 360;
  const cb = page.getCropBox();
  if (rot === 0 && cb.x === 0 && cb.y === 0) return page;
  const [emb] = await doc.embedPages([page], [{ left: cb.x, bottom: cb.y, right: cb.x + cb.width, top: cb.y + cb.height }]);
  const w = cb.width, h = cb.height;
  const swap = rot === 90 || rot === 270;
  const np = doc.insertPage(index, swap ? [h, w] : [w, h]);
  const opt = { 0: { x: 0, y: 0 }, 90: { x: 0, y: w, rotate: degrees(-90) }, 180: { x: w, y: h, rotate: degrees(180) }, 270: { x: h, y: 0, rotate: degrees(90) } }[rot];
  np.drawPage(emb, opt);
  doc.removePage(index + 1);
  return np;
}

function loadFontkit() {
  if (window.fontkit) return Promise.resolve();
  return new Promise((res, rej) => {
    const sc = document.createElement('script'); sc.src = 'vendor/fontkit.umd.min.js';
    sc.onload = res; sc.onerror = () => rej(new Error('fontkit')); document.head.appendChild(sc);
  });
}
function safeText(font, s) {
  const set = new Set(font.getCharacterSet());
  return [...s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/ /g, ' ')].map((ch) => (set.has(ch.codePointAt(0)) ? ch : '?')).join('');
}

async function exportPdf() {
  const { PDFDocument, StandardFonts, LineCapStyle, BlendMode } = PDFLib;
  const doc = await PDFDocument.load(srcBytes.slice());
  const keep = pages.filter((p) => !p.removed);
  if (!keep.length) throw new Error('Gardez au moins une page.');
  const fontCache = {}, origCache = {};
  let needOrig = items.some((it) => it.type === 'text' && (it.runs ? it.runs.some((r) => r.orig) : it.useOrig && it.orig));
  if (needOrig) { try { await loadFontkit(); doc.registerFontkit(window.fontkit); } catch { needOrig = false; } }
  const getOrig = async (o) => {
    if (!needOrig || !o) return null;
    if (!(o.id in origCache)) {
      try { origCache[o.id] = { font: await doc.embedFont(o.data, { subset: true }), fk: window.fontkit.create(o.data) }; } catch { origCache[o.id] = null; }
    }
    return origCache[o.id];
  };
  const getFont = async (it) => { const key = it.font + (it.bold ? 'b' : '') + (it.italic ? 'i' : ''); return fontCache[key] || (fontCache[key] = await doc.embedFont(StandardFonts[FONTS[it.font].std[(it.bold ? 1 : 0) + (it.italic ? 2 : 0)]])); };

  for (const p of pages) {
    const mine = items.filter((it) => it.page === p);
    if (!mine.length || p.removed) continue;
    const page = await normalizePage(doc, p.i);
    const { width: pw, height: ph } = page.getSize();
    const sx = pw / p.W, sy = ph / p.H;   // normalement 1
    for (const it of mine) {
      if (it.type === 'rect') {
        page.drawRectangle({ x: it.x * sx, y: ph - (it.y + it.h) * sy, width: it.w * sx, height: it.h * sy, color: hex(it.color), blendMode: it.blend ? BlendMode.Multiply : BlendMode.Normal });
      } else if (it.type === 'image') {
        const bytes = Uint8Array.from(atob(it.src.split(',')[1]), (c) => c.charCodeAt(0));
        const img = await doc.embedPng(bytes);
        page.drawImage(img, { x: it.x * sx, y: ph - (it.y + it.h) * sy, width: it.w * sx, height: it.h * sy });
      } else if (it.type === 'pen') {
        for (let n = 1; n < it.points.length; n++) {
          const a = it.points[n - 1], b = it.points[n];
          page.drawLine({ start: { x: a[0] * sx, y: ph - a[1] * sy }, end: { x: b[0] * sx, y: ph - b[1] * sy }, thickness: it.sw * sx, color: hex(it.color), lineCap: LineCapStyle.Round });
        }
      } else if (it.type === 'text') {
        // lignes de segments : [{ t, s: style }]
        const lines = [[]];
        const flat = { font: it.font, bold: it.bold, italic: it.italic, orig: it.useOrig ? it.orig : null, color: it.color, rel: 1 };
        for (const r of (it.runs || [{ ...flat, t: it.text }])) {
          const st = it.runs ? r : flat;
          r.t.split('\n').forEach((part, i) => { if (i > 0) lines.push([]); if (part) lines[lines.length - 1].push({ t: part, s: st }); });
        }
        for (let n = 0; n < lines.length; n++) {
          const y = ph - (it.y + 0.947 * it.fs + n * 1.2 * it.fs) * sy;
          let x = it.x * sx;
          for (const { t, s: st } of lines[n]) {
            if (st.w && !t.trim()) { x += st.w * sx; continue; }
            const font = await getFont(st), og = await getOrig(st.orig), size = it.fs * (st.rel || 1) * sy, color = hex(st.color);
            if (!og) { const txt = safeText(font, t); page.drawText(txt, { x, y, size, font, color }); x += font.widthOfTextAtSize(txt, size); continue; }
            // police d'origine : mot par mot, avec repli sur une police standard pour les caractères absents du PDF
            const spaceW = og.fk.hasGlyphForCodePoint(32) ? og.font.widthOfTextAtSize(' ', size) : font.widthOfTextAtSize(' ', size);
            const words = t.split(' ');
            words.forEach((word, wi) => {
              if (word) {
                const ok = [...word].every((ch) => og.fk.hasGlyphForCodePoint(ch.codePointAt(0)));
                const f = ok ? og.font : font, txt = ok ? word : safeText(font, word);
                page.drawText(txt, { x, y, size, font: f, color });
                x += f.widthOfTextAtSize(txt, size);
              }
              if (wi < words.length - 1) x += spaceW;
            });
          }
        }
      }
    }
  }
  // supprimer les pages retirées (de la fin vers le début)
  [...pages].reverse().forEach((p) => { if (p.removed) doc.removePage(p.i); });
  doc.setProducer('PDF Gratuit');
  return doc.save();
}

saveBtn.addEventListener('click', async () => {
  showMessage(root, '');
  if (document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
  const old = saveBtn.innerHTML;
  saveBtn.disabled = true; saveBtn.innerHTML = '<span class="spinner"></span> Préparation…';
  try {
    const bytes = await exportPdf();
    download(bytes, baseName(srcName) + (MODE === 'sign' ? '-signe.pdf' : '-modifie.pdf'));
    showMessage(root, 'Terminé ! Votre PDF a été téléchargé.', 'success');
  } catch (e) {
    showMessage(root, friendlyPdfError(e));
  } finally {
    saveBtn.disabled = false; saveBtn.innerHTML = old;
  }
});
