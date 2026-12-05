// Compression d'un PDF dans le navigateur.
//  - « Légère » : réécriture optimisée du fichier (le texte reste sélectionnable).
//  - « Forte »  : chaque page est convertie en image JPEG de qualité réduite (texte non sélectionnable).
import { $, loadPdfjs, withTimeout, formatSize, readBytes, download, showMessage, friendlyPdfError, setupDropzone, baseName } from './common.js?v=9';

const root = $('#tool'), drop = $('#drop'), input = $('#file'), ws = $('#workspace');
const goBtn = $('#go'), prog = $('#prog'), bar = $('#prog-bar'), result = $('#result');
let bytes = null, fileName = 'document.pdf';

setupDropzone(drop, input, (files) => openFile(files[0]));
document.querySelectorAll('input[name=mode]').forEach((r) => r.addEventListener('change', () => $('#levels').classList.toggle('hidden', document.querySelector('input[name=mode]:checked').value !== 'strong')));
$('#levels').classList.add('hidden');
$('#reset').addEventListener('click', () => location.reload());

async function openFile(file) {
  showMessage(root, '');
  try {
    bytes = await readBytes(file);
    fileName = file.name;
    await PDFLib.PDFDocument.load(bytes.slice());   // vérifie que le PDF est lisible
    drop.classList.add('hidden');
    ws.classList.remove('hidden');
    $('#file-name').textContent = file.name;
    $('#file-size').textContent = formatSize(bytes.length);
  } catch (e) {
    showMessage(root, friendlyPdfError(e));
  }
}

const PRESETS = { haute: { dpi: 150, q: 0.78 }, moyenne: { dpi: 110, q: 0.62 }, basse: { dpi: 80, q: 0.5 } };

goBtn.addEventListener('click', async () => {
  showMessage(root, '');
  result.classList.add('hidden');
  const mode = document.querySelector('input[name=mode]:checked').value;
  const level = document.querySelector('input[name=level]:checked').value;
  goBtn.disabled = true;
  const old = goBtn.innerHTML;
  goBtn.innerHTML = '<span class="spinner"></span> Compression…';
  try {
    const out = mode === 'light' ? await compressLight() : await compressStrong(PRESETS[level]);
    showResult(out, mode);
  } catch (e) {
    showMessage(root, friendlyPdfError(e));
  } finally {
    goBtn.disabled = false; goBtn.innerHTML = old; prog.classList.add('hidden');
  }
});

async function compressLight() {
  const { PDFDocument } = PDFLib;
  const doc = await PDFDocument.load(bytes.slice());
  doc.setTitle(''); doc.setAuthor(''); doc.setSubject(''); doc.setKeywords([]); doc.setProducer('PDF Gratuit'); doc.setCreator('');
  return doc.save({ useObjectStreams: true });
}

async function compressStrong({ dpi, q }) {
  const { PDFDocument } = PDFLib;
  const pdfjs = await loadPdfjs();
  const src = await withTimeout(pdfjs.getDocument({ data: bytes.slice() }).promise, 20000, "Impossible d'ouvrir ce PDF. Rechargez la page avec Cmd+Maj+R.");
  const out = await PDFDocument.create();
  prog.classList.remove('hidden');
  for (let n = 1; n <= src.numPages; n++) {
    const pg = await src.getPage(n);
    const vp1 = pg.getViewport({ scale: 1 });
    const vp = pg.getViewport({ scale: dpi / 72 });
    const cv = document.createElement('canvas');
    cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
    await pg.render({ canvasContext: ctx, viewport: vp }).promise;
    const blob = await new Promise((r) => cv.toBlob(r, 'image/jpeg', q));
    const img = await out.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    const page = out.addPage([vp1.width, vp1.height]);
    page.drawImage(img, { x: 0, y: 0, width: vp1.width, height: vp1.height });
    bar.style.width = Math.round((n / src.numPages) * 100) + '%';
    pg.cleanup();
  }
  out.setProducer('PDF Gratuit');
  return out.save({ useObjectStreams: true });
}

function showResult(out, mode) {
  const before = bytes.length, after = out.length;
  const smaller = after < before;
  const pct = Math.round((1 - after / before) * 100);
  result.classList.remove('hidden');
  $('#res-before').textContent = formatSize(before);
  $('#res-after').textContent = formatSize(after);
  const note = $('#res-note');
  if (smaller) {
    note.className = 'success';
    note.textContent = `Votre PDF est ${pct} % plus léger.`;
  } else {
    note.className = 'notice';
    note.textContent = mode === 'light'
      ? "Ce PDF est déjà bien optimisé : la compression légère n'a presque rien changé. Essayez la compression forte."
      : "Le fichier obtenu n'est pas plus léger que l'original (il contient probablement surtout du texte). Gardez l'original.";
  }
  const dl = $('#download');
  dl.disabled = false;
  dl.onclick = () => download(out, baseName(fileName) + '-compresse.pdf');
  result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
