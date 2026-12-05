import { $, loadPdfjs, formatSize, readBytes, download, showMessage, friendlyPdfError, setupDropzone, baseName } from './common.js?v=6';

const zone = $('#drop'), input = $('#file'), list = $('#list'), bar = $('#bar'), root = $('#tool');
const mergeBtn = $('#merge'), addMore = $('#add-more'), clearBtn = $('#clear'), moreInput = $('#file-more');

/** @type {{id:number,name:string,bytes:Uint8Array,kind:'pdf'|'img',pages:number,size:number}[]} */
let files = [];
let nextId = 1;

const isImage = (f) => /^image\/(png|jpe?g)$/.test(f.type);
const isPdf = (f) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
const accept = (f) => isPdf(f) || isImage(f);

async function addFiles(newFiles) {
  showMessage(root, '');
  for (const f of newFiles) {
    try {
      const bytes = await readBytes(f);
      let pages = 1, kind = 'img';
      if (isPdf(f)) {
        kind = 'pdf';
        const { PDFDocument } = PDFLib;
        pages = (await PDFDocument.load(bytes.slice())).getPageCount();
      }
      files.push({ id: nextId++, name: f.name, bytes, kind, pages, size: f.size });
    } catch (e) {
      showMessage(root, `« ${f.name} » : ` + friendlyPdfError(e));
    }
  }
  render();
}

function render() {
  const has = files.length > 0;
  zone.classList.toggle('hidden', has);
  bar.classList.toggle('hidden', !has);
  list.innerHTML = '';
  files.forEach((f, i) => list.appendChild(row(f, i)));
  mergeBtn.disabled = files.length < 1;
  mergeBtn.textContent = files.length === 1 ? 'Créer le PDF' : `Fusionner ${files.length} fichiers`;
}

function row(f, i) {
  const li = document.createElement('li');
  li.className = 'file-item';
  li.draggable = true;
  li.dataset.id = f.id;
  const ph = document.createElement('div');
  ph.className = 'thumb-ph';
  li.innerHTML = `<span class="grip" aria-hidden="true">⋮⋮</span>`;
  li.appendChild(ph);
  const meta = document.createElement('div');
  meta.className = 'meta';
  const name = document.createElement('div');
  name.className = 'name';
  name.textContent = f.name;
  const info = document.createElement('div');
  info.className = 'info';
  info.textContent = `${f.kind === 'pdf' ? f.pages + (f.pages > 1 ? ' pages' : ' page') : 'Image'} · ${formatSize(f.size)}`;
  meta.append(name, info);
  const acts = document.createElement('div');
  acts.className = 'acts';
  const mk = (label, txt, fn, dis) => {
    const b = document.createElement('button');
    b.className = 'icon-btn'; b.type = 'button'; b.title = label; b.setAttribute('aria-label', label); b.textContent = txt;
    b.disabled = !!dis; if (dis) b.style.opacity = .35;
    b.onclick = fn; return b;
  };
  acts.append(
    mk('Monter', '↑', () => move(i, i - 1), i === 0),
    mk('Descendre', '↓', () => move(i, i + 1), i === files.length - 1),
    mk('Retirer', '✕', () => { files.splice(i, 1); render(); })
  );
  li.append(meta, acts);
  thumbnail(f, ph);

  li.addEventListener('dragstart', (e) => { li.classList.add('dragging'); e.dataTransfer.setData('text/plain', f.id); e.dataTransfer.effectAllowed = 'move'; });
  li.addEventListener('dragend', () => li.classList.remove('dragging'));
  li.addEventListener('dragover', (e) => { e.preventDefault(); li.classList.add('drop-target'); });
  li.addEventListener('dragleave', () => li.classList.remove('drop-target'));
  li.addEventListener('drop', (e) => {
    e.preventDefault(); e.stopPropagation(); li.classList.remove('drop-target');
    const fromId = Number(e.dataTransfer.getData('text/plain'));
    const from = files.findIndex((x) => x.id === fromId);
    if (from >= 0) move(from, i);
  });
  return li;
}

function move(from, to) {
  if (to < 0 || to >= files.length) return;
  files.splice(to, 0, files.splice(from, 1)[0]);
  render();
}

async function thumbnail(f, ph) {
  try {
    let canvas = document.createElement('canvas');
    if (f.kind === 'img') {
      const bmp = await createImageBitmap(new Blob([f.bytes]));
      const k = 128 / Math.max(bmp.width, bmp.height);
      canvas.width = bmp.width * k; canvas.height = bmp.height * k;
      canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
    } else {
      const pdfjs = await loadPdfjs();
      const doc = await pdfjs.getDocument({ data: f.bytes.slice() }).promise;
      const page = await doc.getPage(1);
      const vp0 = page.getViewport({ scale: 1 });
      const vp = page.getViewport({ scale: 128 / Math.max(vp0.width, vp0.height) });
      canvas.width = vp.width; canvas.height = vp.height;
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      doc.destroy();
    }
    ph.replaceWith(canvas);
  } catch { /* la vignette est facultative */ }
}

async function merge() {
  showMessage(root, '');
  mergeBtn.disabled = true;
  const old = mergeBtn.textContent;
  mergeBtn.innerHTML = '<span class="spinner"></span> Fusion en cours…';
  try {
    const { PDFDocument } = PDFLib;
    const out = await PDFDocument.create();
    for (const f of files) {
      if (f.kind === 'pdf') {
        const src = await PDFDocument.load(f.bytes.slice());
        const pages = await out.copyPages(src, src.getPageIndices());
        pages.forEach((p) => out.addPage(p));
      } else {
        const bmp = await createImageBitmap(new Blob([f.bytes]));
        const c = document.createElement('canvas');
        c.width = bmp.width; c.height = bmp.height;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(bmp, 0, 0);
        const jpg = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.92));
        const img = await out.embedJpg(new Uint8Array(await jpg.arrayBuffer()));
        // page A4 portrait/paysage selon l'image, image ajustée avec marge
        const land = img.width > img.height;
        const [pw, ph] = land ? [841.89, 595.28] : [595.28, 841.89];
        const page = out.addPage([pw, ph]);
        const m = 24, s = Math.min((pw - 2 * m) / img.width, (ph - 2 * m) / img.height);
        const w = img.width * s, h = img.height * s;
        page.drawImage(img, { x: (pw - w) / 2, y: (ph - h) / 2, width: w, height: h });
      }
    }
    out.setProducer('PDF Gratuit');
    const bytes = await out.save();
    download(bytes, files.length ? baseName(files[0].name) + (files.length > 1 ? '-fusionne.pdf' : '.pdf') : 'fusion.pdf');
    showMessage(root, `Terminé ! Votre PDF de ${out.getPageCount()} page${out.getPageCount() > 1 ? 's' : ''} a été téléchargé.`, 'success');
  } catch (e) {
    showMessage(root, friendlyPdfError(e));
  } finally {
    mergeBtn.disabled = false;
    mergeBtn.textContent = old;
    render();
  }
}

setupDropzone(zone, input, addFiles, accept);
setupDropzone(addMore, moreInput, addFiles, accept);
addMore.addEventListener('click', (e) => { e.stopPropagation(); moreInput.click(); });
clearBtn.addEventListener('click', () => { files = []; showMessage(root, ''); render(); });
mergeBtn.addEventListener('click', merge);
render();
