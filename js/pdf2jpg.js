// Convertir les pages d'un PDF en images JPG ou PNG (tout dans le navigateur).
import { $, loadPdfjs, withTimeout, readBytes, download, showMessage, friendlyPdfError, setupDropzone, baseName } from './common.js?v=9';
import { makeZip } from './zip.js?v=10';

const root = $('#tool'), drop = $('#drop'), input = $('#file'), ws = $('#workspace'), grid = $('#grid');
let bytes = null, fileName = 'document.pdf', doc = null, results = [];
setupDropzone(drop, input, (f) => openFile(f[0]));
$('#reset').addEventListener('click', () => location.reload());

async function openFile(file) {
  showMessage(root, '');
  try {
    bytes = await readBytes(file); fileName = file.name;
    const pdfjs = await loadPdfjs();
    doc = await withTimeout(pdfjs.getDocument({ data: bytes.slice() }).promise, 20000, "Impossible d'ouvrir ce PDF. Rechargez la page avec Cmd+Maj+R (ou Ctrl+Maj+R).");
    drop.classList.add('hidden'); ws.classList.remove('hidden');
    $('#file-name').textContent = `${file.name} · ${doc.numPages} page${doc.numPages > 1 ? 's' : ''}`;
  } catch (e) { showMessage(root, friendlyPdfError(e)); }
}

$('#go').addEventListener('click', async () => {
  showMessage(root, '');
  const btn = $('#go'), old = btn.innerHTML, prog = $('#prog'), bar = $('#prog-bar');
  const fmt = document.querySelector('input[name=fmt]:checked').value;       // jpeg | png
  const dpi = Number(document.querySelector('input[name=dpi]:checked').value);
  const ext = fmt === 'png' ? 'png' : 'jpg';
  btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Conversion…';
  prog.classList.remove('hidden'); grid.innerHTML = ''; results = [];
  try {
    for (let n = 1; n <= doc.numPages; n++) {
      const pg = await doc.getPage(n);
      const vp = pg.getViewport({ scale: dpi / 72 });
      const cv = document.createElement('canvas');
      cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
      await pg.render({ canvasContext: ctx, viewport: vp }).promise;
      const blob = await new Promise((r) => cv.toBlob(r, `image/${fmt}`, 0.92));
      const data = new Uint8Array(await blob.arrayBuffer());
      const name = `${baseName(fileName)}-page-${String(n).padStart(2, '0')}.${ext}`;
      results.push({ name, data });
      const card = document.createElement('div'); card.className = 'pcard';
      const box = document.createElement('div'); box.className = 'pbox';
      const img = document.createElement('img'); img.alt = `Page ${n}`; img.src = URL.createObjectURL(blob);
      box.appendChild(img);
      const dl = document.createElement('button'); dl.type = 'button'; dl.className = 'btn secondary small'; dl.textContent = `Page ${n} ↓`;
      dl.onclick = () => download(data, name, `image/${fmt}`);
      card.append(box, dl); grid.appendChild(card);
      bar.style.width = Math.round(n / doc.numPages * 100) + '%';
      pg.cleanup();
    }
    const all = $('#all');
    all.classList.remove('hidden');
    all.onclick = () => results.length === 1 ? download(results[0].data, results[0].name, `image/${fmt}`) : download(makeZip(results), baseName(fileName) + '-images.zip', 'application/zip');
    all.textContent = results.length === 1 ? 'Télécharger l’image' : `Tout télécharger (ZIP, ${results.length} images)`;
  } catch (e) { showMessage(root, friendlyPdfError(e)); }
  finally { btn.disabled = false; btn.innerHTML = old; prog.classList.add('hidden'); }
});
