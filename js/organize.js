// Pivoter, réorganiser et supprimer les pages d'un PDF (tout dans le navigateur).
import { $, loadPdfjs, withTimeout, readBytes, download, showMessage, friendlyPdfError, setupDropzone, baseName } from './common.js?v=9';

const root = $('#tool'), drop = $('#drop'), input = $('#file'), ws = $('#workspace');
const grid = $('#grid'), saveBtn = $('#save');
let bytes = null, fileName = 'document.pdf', pdfDoc = null;
let cards = []; // { idx, rot, removed, thumb }

setupDropzone(drop, input, (files) => openFile(files[0]));
$('#reset').addEventListener('click', () => location.reload());
$('#rot-all').addEventListener('click', () => { cards.forEach((c) => { c.rot = (c.rot + 90) % 360; }); render(); });
$('#reverse').addEventListener('click', () => { cards.reverse(); render(); });
$('#restore').addEventListener('click', () => { cards.forEach((c) => { c.removed = false; }); render(); });

async function openFile(file) {
  showMessage(root, '');
  try {
    bytes = await readBytes(file);
    fileName = file.name;
    const pdfjs = await loadPdfjs();
    pdfDoc = await withTimeout(pdfjs.getDocument({ data: bytes.slice() }).promise, 20000, "Impossible d'ouvrir ce PDF. Rechargez la page avec Cmd+Maj+R (ou Ctrl+Maj+R).");
    drop.classList.add('hidden');
    ws.classList.remove('hidden');
    $('#file-name').textContent = file.name;
    cards = Array.from({ length: pdfDoc.numPages }, (_, i) => ({ idx: i, rot: 0, removed: false, thumb: null }));
    render();
    makeThumbs();
  } catch (e) {
    showMessage(root, friendlyPdfError(e));
  }
}

async function makeThumbs() {
  for (const c of [...cards]) {
    try {
      const pg = await pdfDoc.getPage(c.idx + 1);
      const vp0 = pg.getViewport({ scale: 1 });
      const vp = pg.getViewport({ scale: 260 / Math.max(vp0.width, vp0.height) });
      const cv = document.createElement('canvas');
      cv.width = vp.width; cv.height = vp.height;
      await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
      c.thumb = cv.toDataURL('image/jpeg', 0.8);
      const img = grid.querySelector(`[data-idx="${c.idx}"] img`);
      if (img) img.src = c.thumb;
    } catch { /* vignette facultative */ }
  }
}

function render() {
  grid.innerHTML = '';
  cards.forEach((c, pos) => grid.appendChild(cardEl(c, pos)));
  const kept = cards.filter((c) => !c.removed).length;
  saveBtn.disabled = kept === 0;
  $('#count').textContent = `${kept} page${kept > 1 ? 's' : ''} conservée${kept > 1 ? 's' : ''} sur ${cards.length}`;
}

function cardEl(c, pos) {
  const el = document.createElement('div');
  el.className = 'pcard' + (c.removed ? ' removed' : '');
  el.dataset.idx = c.idx;
  el.draggable = true;
  const box = document.createElement('div');
  box.className = 'pbox';
  const img = document.createElement('img');
  img.alt = `Page ${c.idx + 1}`;
  if (c.thumb) img.src = c.thumb; else img.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  img.style.transform = `rotate(${c.rot}deg)`;
  img.draggable = false;
  box.appendChild(img);
  const num = document.createElement('div');
  num.className = 'pnum';
  num.textContent = `Page ${c.idx + 1}`;
  const row = document.createElement('div');
  row.className = 'pbtns';
  const mk = (label, txt, fn, dis) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'icon-btn'; b.title = label; b.setAttribute('aria-label', label); b.textContent = txt;
    if (dis) { b.disabled = true; b.style.opacity = .35; }
    b.onclick = fn; return b;
  };
  row.append(
    mk('Déplacer vers la gauche', '◀', () => move(pos, pos - 1), pos === 0),
    mk('Pivoter à gauche', '↺', () => { c.rot = (c.rot + 270) % 360; render(); }),
    mk('Pivoter à droite', '↻', () => { c.rot = (c.rot + 90) % 360; render(); }),
    mk(c.removed ? 'Restaurer' : 'Supprimer', c.removed ? '↩' : '🗑', () => { c.removed = !c.removed; render(); }),
    mk('Déplacer vers la droite', '▶', () => move(pos, pos + 1), pos === cards.length - 1)
  );
  el.append(box, num, row);
  el.addEventListener('dragstart', (e) => { el.classList.add('dragging'); e.dataTransfer.setData('text/plain', String(pos)); e.dataTransfer.effectAllowed = 'move'; });
  el.addEventListener('dragend', () => el.classList.remove('dragging'));
  el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('drop-target'); });
  el.addEventListener('dragleave', () => el.classList.remove('drop-target'));
  el.addEventListener('drop', (e) => {
    e.preventDefault(); el.classList.remove('drop-target');
    const from = Number(e.dataTransfer.getData('text/plain'));
    if (!Number.isNaN(from)) move(from, pos);
  });
  return el;
}

function move(from, to) {
  if (to < 0 || to >= cards.length || from === to) return;
  cards.splice(to, 0, cards.splice(from, 1)[0]);
  render();
}

saveBtn.addEventListener('click', async () => {
  showMessage(root, '');
  const old = saveBtn.innerHTML;
  saveBtn.disabled = true; saveBtn.innerHTML = '<span class="spinner"></span> Préparation…';
  try {
    const { PDFDocument, degrees } = PDFLib;
    const src = await PDFDocument.load(bytes.slice());
    const out = await PDFDocument.create();
    const keep = cards.filter((c) => !c.removed);
    const pages = await out.copyPages(src, keep.map((c) => c.idx));
    pages.forEach((p, i) => {
      const base = p.getRotation().angle;
      p.setRotation(degrees((((base + keep[i].rot) % 360) + 360) % 360));
      out.addPage(p);
    });
    out.setProducer('PDF Gratuit');
    download(await out.save(), baseName(fileName) + '-modifie.pdf');
    showMessage(root, `Terminé ! Votre PDF de ${keep.length} page${keep.length > 1 ? 's' : ''} a été téléchargé.`, 'success');
  } catch (e) {
    showMessage(root, friendlyPdfError(e));
  } finally {
    saveBtn.innerHTML = old; saveBtn.disabled = false;
  }
});
