// Numéroter les pages d'un PDF (tout dans le navigateur).
import { $, readBytes, download, showMessage, friendlyPdfError, setupDropzone, baseName } from './common.js?v=9';

const root = $('#tool'), drop = $('#drop'), input = $('#file'), ws = $('#workspace');
let bytes = null, fileName = 'document.pdf';
setupDropzone(drop, input, (f) => openFile(f[0]));
$('#reset').addEventListener('click', () => location.reload());

async function openFile(file) {
  showMessage(root, '');
  try {
    bytes = await readBytes(file); fileName = file.name;
    const n = (await PDFLib.PDFDocument.load(bytes.slice())).getPageCount();
    drop.classList.add('hidden'); ws.classList.remove('hidden');
    $('#file-name').textContent = `${file.name} · ${n} page${n > 1 ? 's' : ''}`;
  } catch (e) { showMessage(root, friendlyPdfError(e)); }
}

$('#go').addEventListener('click', async () => {
  showMessage(root, '');
  const btn = $('#go'), old = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Traitement…';
  try {
    const { PDFDocument, StandardFonts, rgb, degrees } = PDFLib;
    const doc = await PDFDocument.load(bytes.slice());
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const pos = $('#pos').value, fmt = $('#fmt').value, size = Number($('#size').value) || 11;
    const start = parseInt($('#start').value, 10) || 1;
    const skip = $('#skip').checked ? 1 : 0;
    const pages = doc.getPages(), N = pages.length;
    pages.forEach((p, i) => {
      if (i < skip) return;
      const num = i - skip + start, last = N - skip + start - 1;
      const txt = fmt === 'page' ? `Page ${num}` : fmt === 'of' ? `${num} / ${last}` : fmt === 'pageof' ? `Page ${num} sur ${last}` : String(num);
      const rot = ((p.getRotation().angle % 360) + 360) % 360;
      const { width: W, height: H } = p.getSize();
      // dimensions « visibles » (après rotation)
      const vw = rot % 180 ? H : W, vh = rot % 180 ? W : H;
      const tw = font.widthOfTextAtSize(txt, size), m = 28;
      const vx = pos.endsWith('left') ? m : pos.endsWith('right') ? vw - m - tw : (vw - tw) / 2;
      const vy = pos.startsWith('top') ? vh - m - size * 0.75 : m - size * 0.25;
      // conversion repère visible -> repère de la page
      let x = vx, y = vy, angle = 0;
      if (rot === 90) { x = vh - vy; y = vx; angle = 90; }
      else if (rot === 180) { x = W - vx; y = H - vy; angle = 180; }
      else if (rot === 270) { x = vy; y = vw - vx; angle = 270; }
      p.drawText(txt, { x, y, size, font, color: rgb(0.2, 0.2, 0.2), rotate: degrees(angle) });
    });
    doc.setProducer('PDF Gratuit');
    download(await doc.save(), baseName(fileName) + '-numerote.pdf');
    showMessage(root, 'Terminé ! Votre PDF numéroté a été téléchargé.', 'success');
  } catch (e) { showMessage(root, friendlyPdfError(e)); }
  finally { btn.disabled = false; btn.innerHTML = old; }
});
