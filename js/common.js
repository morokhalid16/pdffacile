// Utilitaires partagés. Tout se passe dans le navigateur : aucun fichier n'est envoyé à un serveur.

export const $ = (sel, root = document) => root.querySelector(sel);

// PDF.js (version 3, script classique chargé dans la page : window.pdfjsLib)
export function loadPdfjs() {
  const lib = window.pdfjsLib;
  if (!lib) return Promise.reject(new Error('Le lecteur PDF n’a pas pu être chargé. Rechargez la page avec Ctrl+Maj+R.'));
  lib.GlobalWorkerOptions.workerSrc = new URL('vendor/pdf.worker.min.js', document.baseURI).href;
  return Promise.resolve(lib);
}

export function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' o';
  if (bytes < 1048576) return (bytes / 1024).toFixed(0) + ' Ko';
  return (bytes / 1048576).toFixed(1).replace('.', ',') + ' Mo';
}

export async function readBytes(file) {
  return new Uint8Array(await file.arrayBuffer());
}

export function download(bytes, filename, type = 'application/pdf') {
  const url = URL.createObjectURL(new Blob([bytes], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export function showMessage(container, text, kind = 'error') {
  container.querySelectorAll('.error,.success').forEach((n) => n.remove());
  if (!text) return;
  const d = document.createElement('div');
  d.className = kind;
  d.setAttribute('role', kind === 'error' ? 'alert' : 'status');
  d.textContent = text;
  container.prepend(d);
}

export function friendlyPdfError(err) {
  const m = String(err && err.message || err);
  if (/encrypt|password|mot de passe/i.test(m)) return 'Ce PDF est protégé par un mot de passe. Retirez la protection puis réessayez.';
  if (/invalid pdf|no pdf header|failed to parse|Invalid/i.test(m)) return "Ce fichier n'est pas un PDF valide ou il est endommagé.";
  return 'Une erreur est survenue : ' + m;
}

// Branche une zone de dépôt + un <input type=file>.
export function setupDropzone(zone, input, onFiles, accept = (f) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name)) {
  const handle = (list) => {
    const files = [...list].filter(accept);
    if (files.length) onFiles(files);
  };
  zone.addEventListener('click', (e) => { if (!e.target.closest('button')) input.click(); });
  zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('over'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('over'));
  zone.addEventListener('drop', (e) => { e.preventDefault(); zone.classList.remove('over'); handle(e.dataTransfer.files); });
  input.addEventListener('change', () => { handle(input.files); input.value = ''; });
}

export function baseName(name) {
  return name.replace(/\.[^.]+$/, '');
}

// Évite un chargement infini si la bibliothèque ou son worker ne peut pas démarrer.
export function withTimeout(promise, ms, message) {
  let t;
  return Promise.race([promise, new Promise((_, rej) => { t = setTimeout(() => rej(new Error(message)), ms); })]).finally(() => clearTimeout(t));
}
