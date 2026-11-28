// Angka Nusantara — router & boot. Satu halaman, rute hash: #/ , #/penduduk, #/ekonomi,
// #/kerja, #/pendidikan, #/kesehatan, #/penjelajah, #/cari, #/sumber.
import { renderHome, renderPenduduk, renderEkonomi, renderKerja, renderPendidikan, renderKesehatan, renderPenjelajah, renderCari, renderSumber } from './views.js';

const app = document.getElementById('app');
const ROUTES = {
  '': renderHome,
  penduduk: renderPenduduk,
  ekonomi: renderEkonomi,
  kerja: renderKerja,
  pendidikan: renderPendidikan,
  kesehatan: renderKesehatan,
  penjelajah: renderPenjelajah,
  cari: renderCari,
  sumber: renderSumber,
};

export function fmt(n, decimals = 1) {
  return Number(n).toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function kpiCard(k) {
  return `<div class="card kpi">
    <div class="kpi-label">${esc(k.label)}</div>
    <div class="kpi-value">${fmt(k.value, k.value % 1 === 0 ? 0 : 2)} <span class="kpi-unit">${esc(k.unit).replace(/ /g, '&nbsp;')}</span></div>
    <div class="kpi-note">${esc(k.note)} · ${esc(String(k.year))}</div>
    ${k.delta ? `<span class="kpi-delta ${k.deltaKind || 'flat'}">${esc(k.delta)}</span>` : ''}
    <div class="src">Sumber: ${esc(k.source)}</div>
  </div>`;
}

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [path, query] = hash.split('?');
  const render = ROUTES[path] || ROUTES[''];
  const params = new URLSearchParams(query || '');
  app.innerHTML = render(params);
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-nav') === (path === '' ? 'home' : path));
  });
  window.scrollTo(0, 0);
  if (typeof render.after === 'function') render.after(params);
}

window.addEventListener('hashchange', route);
route();

// Pencarian di header: kirim ke #/cari?q=...
document.querySelector('.topsearch').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = document.getElementById('q').value.trim();
  location.hash = '#/cari' + (q ? '?q=' + encodeURIComponent(q) : '');
});
