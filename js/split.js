// Diviser un PDF / extraire des pages (tout dans le navigateur).
import { $, readBytes, download, showMessage, friendlyPdfError, setupDropzone, baseName } from './common.js?v=9';
import { makeZip } from './zip.js?v=10';

const root = $('#tool'), drop = $('#drop'), input = $('#file'), ws = $('#workspace');
let bytes = null, fileName = 'document.pdf', total = 0;

setupDropzone(drop, input, (f) => openFile(f[0]));
$('#reset').addEventListener('click', () => location.reload());
document.querySelectorAll('input[name=mode]').forEach((r) => r.addEventListener('change', sync));
function sync() {
  const m = document.querySelector('input[name=mode]:checked').value;
  $('#p-range').classList.toggle('hidden', m !== 'extract');
  $('#p-every').classList.toggle('hidden', m !== 'every');
}

async function openFile(file) {
  showMessage(root, '');
  try {
    bytes = await readBytes(file); fileName = file.name;
    total = (await PDFLib.PDFDocument.load(bytes.slice())).getPageCount();
    drop.classList.add('hidden'); ws.classList.remove('hidden');
    $('#file-name').textContent = `${file.name} · ${total} page${total > 1 ? 's' : ''}`;
    $('#range').placeholder = `ex. 1-3, 5, ${Math.max(total, 6)}`;
    sync();
  } catch (e) { showMessage(root, friendlyPdfError(e)); }
}

// "1-3, 5, 8-" -> [0,1,2,4,7,...] (indices, dans l'ordre saisi)
function parseRanges(txt) {
  const out = [];
  for (const part of txt.split(/[,;]+/).map((s) => s.trim()).filter(Boolean)) {
    const m = part.match(/^(\d*)\s*-\s*(\d*)$/) || part.match(/^(\d+)$/);
    if (!m) throw new Error(`« ${part} » n'est pas valide. Exemple : 1-3, 5, 8-10`);
    let a = Number(m[1]), b = m[2] === undefined ? a : (m[2] === '' ? total : Number(m[2]));
    if (m[1] === '') a = 1;
    if (a < 1 || b > total || a > b) throw new Error(`« ${part} » sort du document (il a ${total} page${total > 1 ? 's' : ''}).`);
    for (let i = a; i <= b; i++) out.push(i - 1);
  }
  if (!out.length) throw new Error('Indiquez au moins une page.');
  return out;
}

async function build(src, idx) {
  const out = await PDFLib.PDFDocument.create();
  (await out.copyPages(src, idx)).forEach((p) => out.addPage(p));
  out.setProducer('PDF Gratuit');
  return out.save();
}

$('#go').addEventListener('click', async () => {
  showMessage(root, '');
  const btn = $('#go'), old = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Traitement…';
  try {
    const src = await PDFLib.PDFDocument.load(bytes.slice());
    const base = baseName(fileName);
    const mode = document.querySelector('input[name=mode]:checked').value;
    if (mode === 'extract') {
      const idx = parseRanges($('#range').value);
      download(await build(src, idx), `${base}-extrait.pdf`);
      showMessage(root, `Terminé ! ${idx.length} page${idx.length > 1 ? 's' : ''} extraite${idx.length > 1 ? 's' : ''}.`, 'success');
    } else {
      const n = mode === 'each' ? 1 : Math.max(1, parseInt($('#every').value, 10) || 1);
      const files = [];
      for (let s = 0, k = 1; s < total; s += n, k++) {
        const idx = []; for (let i = s; i < Math.min(total, s + n); i++) idx.push(i);
        files.push({ name: `${base}-partie-${String(k).padStart(2, '0')}.pdf`, data: await build(src, idx) });
      }
      if (files.length === 1) download(files[0].data, files[0].name);
      else download(makeZip(files), `${base}-pages.zip`, 'application/zip');
      showMessage(root, `Terminé ! ${files.length} fichier${files.length > 1 ? 's' : ''} créé${files.length > 1 ? 's' : ''}.`, 'success');
    }
  } catch (e) { showMessage(root, e.message && /valide|sort du|Indiquez/.test(e.message) ? e.message : friendlyPdfError(e)); }
  finally { btn.disabled = false; btn.innerHTML = old; }
});
