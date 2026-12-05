// Fenêtre de création de signature (dessiner / taper / importer) + utilitaires image.

const SCRIPT_FONTS = [
  { label: 'Classique', css: "'Snell Roundhand','Brush Script MT','Segoe Script',cursive" },
  { label: 'Manuscrit', css: "'Segoe Script','Bradley Hand','Marker Felt','Comic Sans MS',cursive" },
  { label: 'Élégant', css: "'Apple Chancery','Lucida Handwriting','URW Chancery L','Brush Script MT',cursive" },
];

// Recadre un canvas sur la zone non transparente et renvoie { src, ratio } (PNG).
export function trimToPng(canvas) {
  const ctx = canvas.getContext('2d');
  const { width: w, height: h } = canvas;
  const data = ctx.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (data[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return null;
  const pad = 6;
  x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad);
  x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad);
  const out = document.createElement('canvas');
  out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
  out.getContext('2d').drawImage(canvas, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
  return { src: out.toDataURL('image/png'), ratio: out.height / out.width };
}

// Fichier image -> PNG (taille limitée), fond blanc optionnellement rendu transparent.
export async function fileToPng(file, { removeWhite = false, maxSide = 1600 } = {}) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  if (removeWhite) {
    const img = ctx.getImageData(0, 0, c.width, c.height);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      if (lum > 235) d[i + 3] = 0;
      else if (lum > 170) d[i + 3] = Math.round(d[i + 3] * (235 - lum) / 65);
    }
    ctx.putImageData(img, 0, 0);
    return trimToPng(c);
  }
  return { src: c.toDataURL('image/png'), ratio: c.height / c.width };
}

export function openSignatureModal(prevSig = null) {
  return new Promise((resolve) => {
    const bg = document.createElement('div');
    bg.className = 'modal-bg';
    bg.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="sig-title">
        <h2 id="sig-title">Créer votre signature</h2>
        ${prevSig ? `<button type="button" class="btn secondary" data-reuse style="width:100%;justify-content:center;margin-bottom:14px;gap:12px">Réutiliser ma dernière signature <img src="${prevSig.src}" alt="" style="height:30px"></button>` : ''}
        <div class="tabs" role="tablist">
          <button role="tab" data-tab="draw" aria-selected="true">Dessiner</button>
          <button role="tab" data-tab="type" aria-selected="false">Taper</button>
          <button role="tab" data-tab="upload" aria-selected="false">Importer</button>
        </div>
        <div data-pane="draw">
          <canvas class="sig-canvas" aria-label="Zone de dessin de la signature"></canvas>
          <div class="row">
            <span>Couleur :</span>
            <label><input type="radio" name="sigc" value="#111111" checked> Noir</label>
            <label><input type="radio" name="sigc" value="#1a3cff"> Bleu</label>
            <button type="button" class="btn secondary small" data-clear style="margin-left:auto">Effacer</button>
          </div>
        </div>
        <div data-pane="type" class="hidden">
          <input type="text" placeholder="Tapez votre nom" maxlength="40" aria-label="Votre nom">
          <div class="row"><label>Style : <select data-font></select></label>
          <label><input type="radio" name="tsc" value="#111111" checked> Noir</label>
          <label><input type="radio" name="tsc" value="#1a3cff"> Bleu</label></div>
          <div class="sig-preview" style="margin-top:12px"></div>
        </div>
        <div data-pane="upload" class="hidden">
          <p style="margin-top:0">Importez une photo de votre signature (sur papier blanc).</p>
          <input type="file" accept="image/png,image/jpeg,image/webp">
          <div class="row"><label><input type="checkbox" data-white checked> Rendre le fond blanc transparent</label></div>
          <div class="sig-preview" style="margin-top:12px;font-size:1rem;color:#9aa1bd"><span>Aperçu</span></div>
        </div>
        <p class="notice" style="text-align:left">Votre signature reste sur votre appareil et n'est jamais envoyée.</p>
        <div class="foot"><button type="button" class="btn secondary" data-cancel>Annuler</button><button type="button" class="btn" data-ok disabled>Utiliser</button></div>
      </div>`;
    document.body.appendChild(bg);

    const $q = (s) => bg.querySelector(s);
    const okBtn = $q('[data-ok]');
    let tab = 'draw', result = null;

    // --- Dessin
    const cv = $q('.sig-canvas');
    const dpr = 2;
    const resize = () => { const r = cv.getBoundingClientRect(); cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); };
    resize();
    const ctx = cv.getContext('2d');
    let drawing = false, drawn = false, last = null;
    const drawColor = () => bg.querySelector('input[name=sigc]:checked').value;
    const pt = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
    cv.addEventListener('pointerdown', (e) => { drawing = true; last = pt(e); cv.setPointerCapture(e.pointerId); ctx.strokeStyle = drawColor(); ctx.lineWidth = 3.2 * dpr; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(last[0] + .1, last[1]); ctx.stroke(); drawn = true; update(); });
    cv.addEventListener('pointermove', (e) => { if (!drawing) return; const p = pt(e); const mid = [(last[0] + p[0]) / 2, (last[1] + p[1]) / 2]; ctx.beginPath(); ctx.moveTo(...last); ctx.quadraticCurveTo(last[0], last[1], mid[0], mid[1]); ctx.stroke(); last = p; });
    const endDraw = () => { drawing = false; };
    cv.addEventListener('pointerup', endDraw); cv.addEventListener('pointercancel', endDraw);
    $q('[data-clear]').onclick = () => { ctx.clearRect(0, 0, cv.width, cv.height); drawn = false; update(); };

    // --- Texte
    const txt = $q('[data-pane=type] input[type=text]');
    const sel = $q('[data-font]');
    SCRIPT_FONTS.forEach((f, i) => sel.add(new Option(f.label, i)));
    const prev = $q('[data-pane=type] .sig-preview');
    const typeColor = () => bg.querySelector('input[name=tsc]:checked').value;
    const renderType = () => {
      prev.style.fontFamily = SCRIPT_FONTS[sel.value].css;
      prev.style.color = typeColor();
      prev.textContent = txt.value;
      update();
    };
    txt.addEventListener('input', renderType); sel.addEventListener('change', renderType);
    bg.querySelectorAll('input[name=tsc]').forEach((r) => r.addEventListener('change', renderType));

    // --- Import
    const fileIn = $q('[data-pane=upload] input[type=file]');
    const white = $q('[data-white]');
    const upPrev = $q('[data-pane=upload] .sig-preview');
    let uploaded = null;
    const doUpload = async () => {
      if (!fileIn.files[0]) return;
      try { uploaded = await fileToPng(fileIn.files[0], { removeWhite: white.checked, maxSide: 900 }); } catch { uploaded = null; }
      upPrev.innerHTML = uploaded ? `<img alt="Aperçu" src="${uploaded.src}">` : '<span>Image illisible</span>';
      update();
    };
    fileIn.addEventListener('change', doUpload); white.addEventListener('change', doUpload);

    function build() {
      if (tab === 'draw') return drawn ? trimToPng(cv) : null;
      if (tab === 'upload') return uploaded;
      if (!txt.value.trim()) return null;
      const c = document.createElement('canvas');
      const size = 140;
      const f = SCRIPT_FONTS[sel.value].css;
      const m = document.createElement('canvas').getContext('2d');
      m.font = `${size}px ${f}`;
      c.width = Math.ceil(m.measureText(txt.value).width) + 80; c.height = size * 2;
      const x = c.getContext('2d');
      x.font = `${size}px ${f}`; x.fillStyle = typeColor(); x.textBaseline = 'middle';
      x.fillText(txt.value, 40, size);
      return trimToPng(c);
    }
    function update() { okBtn.disabled = !(tab === 'draw' ? drawn : tab === 'upload' ? uploaded : txt.value.trim()); }

    bg.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => {
      tab = b.dataset.tab;
      bg.querySelectorAll('.tabs button').forEach((x) => x.setAttribute('aria-selected', x === b));
      bg.querySelectorAll('[data-pane]').forEach((p) => p.classList.toggle('hidden', p.dataset.pane !== tab));
      update();
    }));

    const close = (val) => { document.removeEventListener('keydown', onKey); bg.remove(); resolve(val); };
    const onKey = (e) => { if (e.key === 'Escape') close(null); };
    document.addEventListener('keydown', onKey);
    $q('[data-cancel]').onclick = () => close(null);
    bg.addEventListener('pointerdown', (e) => { if (e.target === bg) close(null); });
    okBtn.onclick = () => { result = build(); close(result); };
    const reuse = $q('[data-reuse]'); if (reuse) reuse.onclick = () => close(prevSig);
    renderType();
  });
}
