// Ajouter un filigrane texte sur toutes les pages d'un PDF (tout dans le navigateur).
import { $, readBytes, download, showMessage, friendlyPdfError, setupDropzone, baseName } from './common.js?v=9';

const root = $('#tool'), drop = $('#drop'), input = $('#file'), ws = $('#workspace');
let bytes = null, fileName = 'document.pdf';
setupDropzone(drop, input, (f) => openFile(f[0]));
$('#reset').addEventListener('click', () => location.reload());
const COLORS = { gris: [0.45, 0.45, 0.45], rouge: [0.85, 0.1, 0.1], bleu: [0.1, 0.25, 0.85], noir: [0, 0, 0] };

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
  const text = $('#wm-text').value.trim();
  if (!text) { showMessage(root, 'Saisissez le texte du filigrane.'); return; }
  const btn = $('#go'), old = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Traitement…';
  try {
    const { PDFDocument, StandardFonts, rgb, degrees } = PDFLib;
    const doc = await PDFDocument.load(bytes.slice());
    const font = await doc.embedFont(StandardFonts.HelveticaBold);
    const set = font.getCharacterSet();
    const safe = [...text].filter((c) => set.includes(c.codePointAt(0))).join('') || 'CONFIDENTIEL';
    const [r, g, b] = COLORS[$('#wm-color').value];
    const opacity = Number($('#wm-opacity').value) / 100;
    const ang = Number(document.querySelector('input[name=ang]:checked').value);
    for (const p of doc.getPages()) {
      const { width: W, height: H } = p.getSize();
      const rot = ((p.getRotation().angle % 360) + 360) % 360;
      const vw = rot % 180 ? H : W, vh = rot % 180 ? W : H;
      // taille adaptée à la page : le texte occupe ~70 % de la largeur (ou de la diagonale)
      const target = (ang ? Math.hypot(vw, vh) : vw) * 0.7;
      const size = Math.min(140, target / font.widthOfTextAtSize(safe, 1));
      const w = font.widthOfTextAtSize(safe, size), h = size * 0.35;
      const a = ((ang + rot) % 360) * Math.PI / 180;
      const cx = W / 2, cy = H / 2;
      const x = cx - (w / 2) * Math.cos(a) + h * Math.sin(a);
      const y = cy - (w / 2) * Math.sin(a) - h * Math.cos(a);
      p.drawText(safe, { x, y, size, font, color: rgb(r, g, b), opacity, rotate: degrees((ang + rot) % 360) });
    }
    doc.setProducer('PDF Gratuit');
    download(await doc.save(), baseName(fileName) + '-filigrane.pdf');
    showMessage(root, 'Terminé ! Votre PDF avec filigrane a été téléchargé.', 'success');
  } catch (e) { showMessage(root, friendlyPdfError(e)); }
  finally { btn.disabled = false; btn.innerHTML = old; }
});
