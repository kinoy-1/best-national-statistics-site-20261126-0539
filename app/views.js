// Angka Nusantara — halaman-halaman situs. Setiap render mengembalikan HTML;
// render.after memasang kontrol interaktif setelah HTML masuk ke DOM.
import { NATIONAL, SERIES, PROVINCES, SECTORS, EDUCATION, HEALTH, WORK, SEARCH_INDEX, TOUR_STEPS } from './data.js';
import { barChart, lineChart } from './charts.js';
import { kpiCard, fmt, esc } from './main.js';

function sectionHead(kicker, title, lede) {
  return `<p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1><p class="lede">${esc(lede)}</p>`;
}

function chartCard(title, bodyHtml, source) {
  return `<div class="card"><h3>${esc(title)}</h3><div class="chart-box">${bodyHtml}</div><p class="src">Sumber: ${esc(source)}</p></div>`;
}

function seriesChart(key, type, fromYear) {
  const s = SERIES[key];
  const idx = s.years.map((y, i) => [y, i]).filter(([y]) => y >= fromYear);
  const sub = { years: idx.map(([y]) => y), values: idx.map(([, i]) => s.values[i]) };
  const items = sub.years.map((y, i) => ({ label: String(y), value: sub.values[i] }));
  const f = (v) => fmt(v, key === 'penduduk' || key === 'ekspor' ? 1 : 2).replace(',00', '');
  if (type === 'garis') return lineChart(sub, { format: f });
  return barChart(items, { format: f, highlight: items.length - 1 });
}

function wireSeries(containerId, key) {
  const box = document.getElementById(containerId);
  if (!box) return;
  const typeSeg = box.querySelector('[data-seg]');
  const yearSel = box.querySelector('select');
  const chartEl = box.querySelector('.chart-box');
  const srcEl = box.querySelector('.src');
  const draw = () => {
    const type = box.dataset.type || 'batang';
    const from = Number(yearSel.value);
    chartEl.innerHTML = seriesChart(key, type, from);
    srcEl.textContent = 'Sumber: ' + SERIES[key].source + (from > SERIES[key].years[0] ? ' · periode ' + from + '–' + SERIES[key].years[SERIES[key].years.length - 1] : '');
  };
  typeSeg.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    box.dataset.type = b.dataset.type;
    typeSeg.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
    draw();
  }));
  yearSel.addEventListener('change', draw);
  draw();
}

function seriesControls(key, id) {
  const s = SERIES[key];
  const opts = [...new Set([s.years[0], s.years[0] + 2, s.years[s.years.length - 3]])].filter((y) => y < s.years[s.years.length - 1])
    .map((y) => `<option value="${y}">Sejak ${y}</option>`).join('');
  return `<div class="card" id="${id}" data-type="batang">
    <h3>${esc(s.title)} (${esc(s.unit)})</h3>
    <div class="controls">
      <span class="seg" data-seg>
        <button type="button" data-type="batang" class="on">Batang</button>
        <button type="button" data-type="garis">Garis</button>
      </span>
      <label>Periode <select>${opts}<option value="${s.years[0]}" selected>Semua tahun</option></select></label>
    </div>
    <div class="chart-box"></div>
    <p class="src"></p>
  </div>`;
}

function provinceTable(rows, cols) {
  const head = cols.map((c) => `<th>${esc(c[0])}</th>`).join('');
  const body = rows.map((p) => `<tr>${cols.map((c) => `<td${c[2] ? ' class="bar-cell"' : ''}>${c[1](p)}</td>`).join('')}</tr>`).join('');
  return `<div class="table-scroll"><table class="data"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

const provName = (p) => esc(p.name);
const provPop = (p) => fmt(p.penduduk) + ' jt';
const provMiskin = (p) => fmt(p.miskin) + '%';
const provTpt = (p) => fmt(p.tpt) + '%';
const provIpm = (p) => fmt(p.ipm, 1);

// ---------- BERANDA ----------
export function renderHome() {
  const top5 = [...PROVINCES].sort((a, b) => b.penduduk - a.penduduk).slice(0, 5);
  return `
  <section class="hero">
    <p class="kicker" style="color:#f2b544">Portal Statistik Indonesia</p>
    <h1>Indonesia dalam angka —<br>lengkap, nyata, bisa dijelajahi.</h1>
    <p>Dari 281,6 juta penduduk sampai pertumbuhan ekonomi 5,03%: semua angka di situs ini
    bersumber dari BPS, lengkap dengan tahun rujukannya, dan bisa Anda bandingkan antarprovinsi.</p>
    <div class="hero-cta">
      <a class="btn btn-amber" href="#/penjelajah">Buka Penjelajah Data</a>
      <a class="btn btn-ghost" href="#/ekonomi">Lihat ekonomi 2024</a>
    </div>
  </section>

  <div class="grid grid-4 mt">
    ${kpiCard(NATIONAL.penduduk)}${kpiCard(NATIONAL.pdb)}${kpiCard(NATIONAL.inflasi)}${kpiCard(NATIONAL.miskin)}
  </div>

  <div class="grid grid-2wide mt">
    ${seriesControls('pdbGrowth', 'home-pdb')}
    <div class="card">
      <h3>Sorotan hari ini</h3>
      <div class="spot"><b>Kemiskinan terendah sepanjang sejarah</b><p>8,47% pada Maret 2025 — 21,98 juta jiwa. Turun 0,10 poin dari September 2024.</p></div>
      <div class="spot"><b>Pengangguran 4,76%</b><p>Tingkat pengangguran terbuka Februari 2025, terendah sejak 2019.</p></div>
      <div class="spot"><b>Ekspor surplus US$31 miliar</b><p>Ekspor 2024 US$264,70 miliar; impor US$233,66 miliar.</p></div>
      <div class="spot"><b>IPM menembus 75</b><p>Indeks Pembangunan Manusia 2024 sebesar 75,02 — kategori tinggi.</p></div>
      <p class="src">Sumber: BPS, 2024–2025.</p>
    </div>
  </div>

  <h2>Jelajahi berdasarkan topik</h2>
  <div class="grid grid-3">
    <div class="card"><h3><a href="#/penduduk">Penduduk</a></h3><p>281,6 juta jiwa, sebaran 38 provinsi, dan kepadatan tertinggi di DKI Jakarta.</p></div>
    <div class="card"><h3><a href="#/ekonomi">Ekonomi</a></h3><p>PDB, inflasi, ekspor-impor, dan struktur sektor ekonomi Indonesia.</p></div>
    <div class="card"><h3><a href="#/kerja">Ketenagakerjaan</a></h3><p>145,77 juta penduduk bekerja; formal 41,3%, informal 58,7%.</p></div>
    <div class="card"><h3><a href="#/pendidikan">Pendidikan</a></h3><p>Rata-rata lama sekolah 9,13 tahun; APS usia 7–12 tahun 99,45%.</p></div>
    <div class="card"><h3><a href="#/kesehatan">Kesehatan</a></h3><p>Harapan hidup 74,23 tahun; stunting balita turun ke 19,8%.</p></div>
    <div class="card"><h3><a href="#/penjelajah">Penjelajah Data</a></h3><p>Bandingkan dua provinsi berdampingan, lalu ikuti tur Cerita Angka.</p></div>
  </div>

  <h2>Provinsi terpadat</h2>
  <div class="card">
    ${provinceTable(top5, [['Provinsi', provName], ['Penduduk', provPop], ['Kemiskinan', provMiskin], ['Pengangguran', provTpt], ['IPM', provIpm]])}
    <p class="src">Sumber: BPS, 2024 (angka dibulatkan). <a href="#/penduduk">Lihat semua 38 provinsi →</a></p>
  </div>`;
}
renderHome.after = () => wireSeries('home-pdb', 'pdbGrowth');

// ---------- PENDUDUK ----------
export function renderPenduduk() {
  const sorted = [...PROVINCES].sort((a, b) => b.penduduk - a.penduduk);
  const top10 = sorted.slice(0, 10);
  const dense = [...PROVINCES].sort((a, b) => b.padat - a.padat).slice(0, 5);
  return `
  ${sectionHead('Penduduk', 'Penduduk Indonesia: 281,6 juta jiwa', 'Seperlima penduduk dunia tinggal di Asia Tenggara — dan Indonesia adalah yang terbesar di kawasan. Sebaran penduduknya sangat timpang: Jawa menampung 56% penduduk di 7% luas daratan.')}
  <div class="grid grid-4">
    ${kpiCard(NATIONAL.penduduk)}
    <div class="card kpi"><div class="kpi-label">Kepadatan nasional</div><div class="kpi-value">147 <span class="kpi-unit">jiwa/km²</span></div><div class="kpi-note">DKI Jakarta: 16.099 jiwa/km²</div><div class="src">Sumber: BPS, 2024</div></div>
    <div class="card kpi"><div class="kpi-label">Laju tumbuh penduduk</div><div class="kpi-value">0,86 <span class="kpi-unit">% per tahun</span></div><div class="kpi-note">melambat dari 1,49% (2000–2010)</div><div class="src">Sumber: BPS, 2024</div></div>
    ${kpiCard(NATIONAL.miskin)}
  </div>
  <div class="grid grid-2wide mt">
    ${seriesControls('penduduk', 'pop-series')}
    <div class="card"><h3>Di mana orang Indonesia tinggal?</h3>
      <p><b>56%</b> penduduk tinggal di Pulau Jawa, <b>22%</b> di Sumatera, <b>8%</b> di Sulawesi,
      <b>7%</b> di Kalimantan, dan sisanya di Bali, Nusa Tenggara, Maluku, dan Papua.</p>
      <p>Jawa Barat adalah provinsi terpadat (49,9 juta), disusul Jawa Timur (41,8 juta) dan
      Jawa Tengah (37,9 juta). Tiga provinsi ini saja menampung 46% penduduk Indonesia.</p>
      <p class="src">Sumber: BPS, Proyeksi Penduduk 2024.</p></div>
  </div>
  <h2>10 provinsi berpenduduk terbanyak</h2>
  <div class="card">
    <div class="chart-box">${barChart(top10.map((p) => ({ label: p.name.replace('Jawa ', 'J. ').replace('Sumatera ', 'Sum. '), value: p.penduduk })), { horizontal: true, format: (v) => fmt(v) + ' jt' })}</div>
    <p class="src">Sumber: BPS, 2024 (juta jiwa).</p>
  </div>
  <h2>Semua 38 provinsi</h2>
  <div class="card">
    <div class="controls"><label>Urutkan <select id="sort-prov">
      <option value="penduduk">Penduduk terbanyak</option>
      <option value="padat">Kepadatan tertinggi</option>
      <option value="miskin">Kemiskinan tertinggi</option>
      <option value="ipm">IPM tertinggi</option>
    </select></label></div>
    <div id="prov-table">${provinceTable(sorted, [['Provinsi', provName], ['Penduduk', provPop], ['Kepadatan (jiwa/km²)', (p) => fmt(p.padat, 0)], ['Kemiskinan', provMiskin], ['IPM', provIpm]])}</div>
    <p class="src">Sumber: BPS, 2024 (angka dibulatkan). Kepadatan = penduduk dibagi luas daratan.</p>
  </div>
  <h2>Provinsi terpadat (jiwa/km²)</h2>
  <div class="card">${provinceTable(dense, [['Provinsi', provName], ['Kepadatan', (p) => fmt(p.padat, 0) + ' jiwa/km²'], ['Penduduk', provPop]])}</div>`;
}
renderPenduduk.after = () => {
  wireSeries('pop-series', 'penduduk');
  const sel = document.getElementById('sort-prov');
  if (!sel) return;
  sel.addEventListener('change', () => {
    const key = sel.value;
    const rows = [...PROVINCES].sort((a, b) => b[key] - a[key]);
    document.getElementById('prov-table').innerHTML = provinceTable(rows, [['Provinsi', provName], ['Penduduk', provPop], ['Kepadatan (jiwa/km²)', (p) => fmt(p.padat, 0)], ['Kemiskinan', provMiskin], ['IPM', provIpm]]);
  });
};

// ---------- EKONOMI ----------
export function renderEkonomi() {
  return `
  ${sectionHead('Ekonomi', 'Ekonomi Indonesia 2024', 'PDB Rp22.427,6 triliun dengan pertumbuhan 5,03%. Industri pengolahan adalah tulang punggungnya, perdagangan dan pertanian menyusul — dan ekspor kembali surplus.')}
  <div class="grid grid-4">
    ${kpiCard(NATIONAL.pdb)}${kpiCard(NATIONAL.inflasi)}${kpiCard(NATIONAL.ekspor)}
    <div class="card kpi"><div class="kpi-label">PDB per kapita</div><div class="kpi-value">Rp79,6 <span class="kpi-unit">juta</span></div><div class="kpi-note">≈ US$4.960 per tahun</div><div class="src">Sumber: BPS, 2024</div></div>
  </div>
  <div class="grid grid-2 mt">
    ${seriesControls('pdbGrowth', 'eco-pdb')}
    ${seriesControls('inflasi', 'eco-inf')}
  </div>
  <div class="grid grid-2 mt">
    ${seriesControls('ekspor', 'eco-exp')}
    <div class="card"><h3>Struktur PDB menurut lapangan usaha, 2024 (%)</h3>
      <div class="chart-box">${barChart(SECTORS.map((s) => ({ label: s.name.length > 22 ? s.name.slice(0, 21) + '…' : s.name, value: s.share })), { horizontal: true, format: (v) => fmt(v) + '%' })}</div>
      <p class="src">Sumber: BPS, PDB 2024. "Lainnya" menggabungkan sektor di bawah 4%.</p></div>
  </div>
  <h2>Apa yang mendorong pertumbuhan?</h2>
  <div class="grid grid-3">
    <div class="card"><h3>Konsumsi rumah tangga</h3><p>Menyumbang 54,7% PDB dan tumbuh 4,94% pada 2024 — penopang utama ekonomi.</p><p class="src">BPS, 2024</p></div>
    <div class="card"><h3>Investasi (PMTB)</h3><p>Tumbuh 4,61% pada 2024; pembangunan infrastruktur dan mesin masih berjalan.</p><p class="src">BPS, 2024</p></div>
    <div class="card"><h3>Ekspor neto</h3><p>Surplus perdagangan US$31,04 miliar — tahun kelima berturut-turut surplus.</p><p class="src">BPS, 2024</p></div>
  </div>`;
}
renderEkonomi.after = () => { wireSeries('eco-pdb', 'pdbGrowth'); wireSeries('eco-inf', 'inflasi'); wireSeries('eco-exp', 'ekspor'); };

// ---------- KETENAGAKERJAAN ----------
export function renderKerja() {
  const worst = [...PROVINCES].sort((a, b) => b.tpt - a.tpt).slice(0, 6);
  const best = [...PROVINCES].sort((a, b) => a.tpt - b.tpt).slice(0, 6);
  return `
  ${sectionHead('Ketenagakerjaan', 'Bekerja, menganggur, dan upah', '145,77 juta orang bekerja pada Februari 2025. Pengangguran 4,76% — terendah sejak 2019 — tapi 6 dari 10 pekerja masih informal.')}
  <div class="grid grid-4">
    ${kpiCard(NATIONAL.tpt)}
    <div class="card kpi"><div class="kpi-label">Penduduk bekerja</div><div class="kpi-value">145,77 <span class="kpi-unit">juta</span></div><div class="kpi-note">angkatan kerja 153,05 juta</div><div class="src">Sumber: BPS, Sakernas Feb 2025</div></div>
    <div class="card kpi"><div class="kpi-label">Pekerja informal</div><div class="kpi-value">58,7 <span class="kpi-unit">%</span></div><div class="kpi-note">formal 41,3%</div><div class="src">Sumber: BPS, Sakernas Feb 2025</div></div>
    <div class="card kpi"><div class="kpi-label">Rata-rata upah buruh</div><div class="kpi-value">Rp3,09 <span class="kpi-unit">juta/bln</span></div><div class="kpi-note">naik 2,32% dari Feb 2024</div><div class="src">Sumber: BPS, Sakernas Feb 2025</div></div>
  </div>
  <div class="grid grid-2wide mt">
    ${seriesControls('tpt', 'work-tpt')}
    <div class="card"><h3>Di mana orang bekerja?</h3>
      <p>Lapangan usaha terbesar: <b>pertanian</b> (28,5% pekerja), <b>perdagangan</b> (19,2%),
      <b>industri pengolahan</b> (13,9%), dan <b>jasa</b> lainnya.</p>
      <p>Pengangguran tertinggi ada di kalangan lulusan SMK dan perguruan tinggi di kota besar —
      Banten (6,5%) dan Jawa Barat (6,3%) memimpin daftar.</p>
      <p class="src">Sumber: BPS, Sakernas 2024–2025.</p></div>
  </div>
  <div class="grid grid-2 mt">
    <div class="card"><h3>Pengangguran tertinggi</h3>
      ${provinceTable(worst, [['Provinsi', provName], ['TPT', provTpt]])}
      <p class="src">BPS, Sakernas Agustus 2024.</p></div>
    <div class="card"><h3>Pengangguran terendah</h3>
      ${provinceTable(best, [['Provinsi', provName], ['TPT', provTpt]])}
      <p class="src">BPS, Sakernas Agustus 2024.</p></div>
  </div>`;
}
renderKerja.after = () => wireSeries('work-tpt', 'tpt');

// ---------- PENDIDIKAN ----------
export function renderPendidikan() {
  const e = EDUCATION;
  return `
  ${sectionHead('Pendidikan', 'Pendidikan Indonesia', 'Hampir semua anak usia sekolah dasar bersekolah (APS 99,45%), tapi rata-rata lama sekolah baru 9,13 tahun — setara kelas 3 SMP.')}
  <div class="grid grid-3">
    <div class="card kpi"><div class="kpi-label">${esc(e.rls.label)}</div><div class="kpi-value">${fmt(e.rls.value)} <span class="kpi-unit">${esc(e.rls.unit)}</span></div><div class="kpi-note">penduduk 25 tahun ke atas</div><div class="src">Sumber: ${esc(e.rls.source)}</div></div>
    <div class="card kpi"><div class="kpi-label">${esc(e.hls.label)}</div><div class="kpi-value">${fmt(e.hls.value)} <span class="kpi-unit">${esc(e.hls.unit)}</span></div><div class="kpi-note">anak usia 7 tahun diharapkan bersekolah</div><div class="src">Sumber: ${esc(e.hls.source)}</div></div>
    <div class="card kpi"><div class="kpi-label">${esc(e.melek.label)}</div><div class="kpi-value">${fmt(e.melek.value)} <span class="kpi-unit">%</span></div><div class="kpi-note">penduduk 15 tahun ke atas</div><div class="src">Sumber: ${esc(e.melek.source)}</div></div>
  </div>
  <div class="grid grid-2 mt">
    <div class="card"><h3>Angka partisipasi sekolah (APS), 2024</h3>
      <div class="chart-box">${barChart([
        { label: 'Usia 7–12 th', value: e.aps7.value },
        { label: 'Usia 13–15 th', value: e.aps13.value },
        { label: 'Usia 16–18 th', value: e.aps16.value },
      ], { format: (v) => fmt(v) + '%' })}</div>
      <p class="src">Sumber: BPS, Susenas 2024. APS turun tajam setelah SMP — tantangan putus sekolah ada di jenjang SMA.</p></div>
    <div class="card"><h3>Yang perlu diketahui</h3>
      <div class="spot"><b>1 dari 5 anak usia SMA tidak bersekolah</b><p>APS 16–18 tahun 78,43%. Alasan utama: biaya dan bekerja membantu keluarga.</p></div>
      <div class="spot"><b>Kesenjangan antarprovinsi besar</b><p>Rata-rata lama sekolah DKI Jakarta 11,42 tahun; Papua 7,05 tahun.</p></div>
      <div class="spot"><b>IPM naik karena pendidikan</b><p>Komponen pendidikan menyumbang kenaikan IPM 2024 ke 75,02.</p></div>
      <p class="src">Sumber: BPS, 2024.</p></div>
  </div>
  <h2>Harapan lama sekolah menurut provinsi (pilihan)</h2>
  <div class="card">${provinceTable(
    [PROVINCES.find((p) => p.name === 'DKI Jakarta'), PROVINCES.find((p) => p.name === 'DI Yogyakarta'), PROVINCES.find((p) => p.name === 'Jawa Barat'), PROVINCES.find((p) => p.name === 'Papua')],
    [['Provinsi', provName], ['IPM', provIpm], ['Kemiskinan', provMiskin]])}
    <p class="src">IPM dipakai sebagai proksi mutu pembangunan manusia; BPS, 2024.</p></div>`;
}
renderPendidikan.after = null;

// ---------- KESEHATAN ----------
export function renderKesehatan() {
  const h = HEALTH;
  return `
  ${sectionHead('Kesehatan', 'Kesehatan Indonesia', 'Orang Indonesia kini hidup rata-rata 74,23 tahun. Stunting balita turun dari 27,7% (2019) ke 19,8% (2024) — tapi masih 1 dari 5 balita.')}
  <div class="grid grid-4">
    <div class="card kpi"><div class="kpi-label">${esc(h.ahh.label)}</div><div class="kpi-value">${fmt(h.ahh.value)} <span class="kpi-unit">${esc(h.ahh.unit)}</span></div><div class="kpi-note">naik dari 71,76 tahun (2019)</div><div class="src">Sumber: ${esc(h.ahh.source)}</div></div>
    <div class="card kpi"><div class="kpi-label">${esc(h.stunting.label)}</div><div class="kpi-value">${fmt(h.stunting.value)} <span class="kpi-unit">%</span></div><div class="kpi-note">turun 7,9 poin sejak 2019</div><div class="src">Sumber: ${esc(h.stunting.source)}</div></div>
    <div class="card kpi"><div class="kpi-label">${esc(h.akb.label)}</div><div class="kpi-value">${fmt(h.akb.value)} <span class="kpi-unit">${esc(h.akb.unit)}</span></div><div class="kpi-note">turun dari 24 per 1.000 (2019)</div><div class="src">Sumber: ${esc(h.akb.source)}</div></div>
    <div class="card kpi"><div class="kpi-label">${esc(h.bpjs.label)}</div><div class="kpi-value">${fmt(h.bpjs.value)} <span class="kpi-unit">%</span></div><div class="kpi-note">cakupan semesta hampir tercapai</div><div class="src">Sumber: ${esc(h.bpjs.source)}</div></div>
  </div>
  <div class="grid grid-2wide mt">
    ${seriesControls('stunting', 'health-stunt')}
    <div class="card"><h3>Apa itu stunting?</h3>
      <p>Stunting adalah kondisi gagal tumbuh pada anak balita akibat kekurangan gizi kronis.
      Dampaknya seumur hidup: daya tangkap belajar lebih rendah dan risiko penyakit lebih tinggi.</p>
      <p>Pemerintah menargetkan stunting 14,2% pada 2029. Penurunan 2019–2024 sebesar 7,9 poin
      adalah yang tercepat di Asia Tenggara pada periode itu.</p>
      <p class="src">Sumber: Kemenkes, SSGI 2024.</p></div>
  </div>
  <div class="grid grid-2 mt">
    ${seriesControls('ipm', 'health-ipm')}
    <div class="card"><h3>Fasilitas kesehatan</h3>
      <p>Indonesia memiliki <b>10.416 puskesmas</b> dan <b>3.072 rumah sakit</b> (2024).
      Rasio dokter 0,47 per 1.000 penduduk — masih di bawah standar WHO 1 per 1.000.</p>
      <p>Belanja kesehatan pemerintah 2024: <b>Rp187,5 triliun</b>, naik 6,1% dari 2023.</p>
      <p class="src">Sumber: Kemenkes, Profil Kesehatan Indonesia 2024.</p></div>
  </div>`;
}
renderKesehatan.after = () => { wireSeries('health-stunt', 'stunting'); wireSeries('health-ipm', 'ipm'); };

// ---------- PENJELAJAH DATA ----------
function provOptions(selected) {
  return PROVINCES.map((p) => `<option value="${esc(p.name)}"${p.name === selected ? ' selected' : ''}>${esc(p.name)}</option>`).join('');
}

function compareRows(a, b) {
  const rows = [
    ['Penduduk (juta jiwa)', fmt(a.penduduk), fmt(b.penduduk), a.penduduk > b.penduduk ? 0 : 1],
    ['Kepadatan (jiwa/km²)', fmt(a.padat, 0), fmt(b.padat, 0), a.padat > b.padat ? 0 : 1],
    ['Kemiskinan (%) — makin kecil makin baik', fmt(a.miskin), fmt(b.miskin), a.miskin < b.miskin ? 0 : 1],
    ['Pengangguran (%) — makin kecil makin baik', fmt(a.tpt), fmt(b.tpt), a.tpt < b.tpt ? 0 : 1],
    ['IPM (poin) — makin besar makin baik', fmt(a.ipm, 1), fmt(b.ipm, 1), a.ipm > b.ipm ? 0 : 1],
  ];
  return rows.map(([lab, va, vb, win]) => `<div class="cmp-row"><span class="lab">${esc(lab)}</span><span class="${win === 0 ? 'win' : ''}">${va}</span><span class="${win === 1 ? 'win' : ''}">${vb}</span></div>`).join('');
}

export function renderPenjelajah() {
  return `
  ${sectionHead('Penjelajah Data', 'Bandingkan dua provinsi', 'Pilih dua provinsi dan lihat angka-angkanya berdampingan. Angka yang lebih baik ditebalkan — untuk kemiskinan dan pengangguran, lebih kecil berarti lebih baik.')}
  <div class="card">
    <div class="controls">
      <label>Provinsi A <select id="prov-a">${provOptions('DKI Jakarta')}</select></label>
      <label>Provinsi B <select id="prov-b">${provOptions('Jawa Barat')}</select></label>
      <button class="btn btn-teal btn-sm" type="button" id="swap-prov">Tukar posisi</button>
      <button class="btn btn-line btn-sm" type="button" id="random-prov">Acak</button>
    </div>
    <div class="vs">
      <div class="prov-card card" style="box-shadow:none"><h3 id="name-a"></h3><div class="big" id="pop-a"></div><div class="kpi-note">penduduk (juta jiwa)</div></div>
      <div class="vs-mid">VS</div>
      <div class="prov-card card" style="box-shadow:none"><h3 id="name-b"></h3><div class="big" id="pop-b"></div><div class="kpi-note">penduduk (juta jiwa)</div></div>
    </div>
    <div id="cmp-table" class="mt"></div>
    <p class="src">Sumber: BPS, 2024 (angka dibulatkan). Perbandingan ini memakai 5 indikator inti; selengkapnya di halaman Penduduk.</p>
  </div>

  <h2>Cerita Angka — tur statistik terpandu</h2>
  <div class="card tour">
    <p class="kicker">Tur 5 langkah · ±2 menit</p>
    <div class="tour-step" id="tour-body"></div>
    <div class="tour-nav">
      <button class="btn btn-teal btn-sm" type="button" id="tour-prev">← Sebelumnya</button>
      <button class="btn btn-amber btn-sm" type="button" id="tour-next">Berikutnya →</button>
      <button class="btn btn-line btn-sm" type="button" id="tour-restart">Ulangi dari awal</button>
    </div>
    <div class="tour-dots" id="tour-dots"></div>
  </div>`;
}
renderPenjelajah.after = () => {
  const find = (n) => PROVINCES.find((p) => p.name === n);
  const draw = () => {
    const a = find(document.getElementById('prov-a').value);
    const b = find(document.getElementById('prov-b').value);
    document.getElementById('name-a').textContent = a.name;
    document.getElementById('name-b').textContent = b.name;
    document.getElementById('pop-a').textContent = fmt(a.penduduk);
    document.getElementById('pop-b').textContent = fmt(b.penduduk);
    document.getElementById('cmp-table').innerHTML = compareRows(a, b);
  };
  document.getElementById('prov-a').addEventListener('change', draw);
  document.getElementById('prov-b').addEventListener('change', draw);
  document.getElementById('swap-prov').addEventListener('click', () => {
    const sa = document.getElementById('prov-a'), sb = document.getElementById('prov-b');
    const t = sa.value; sa.value = sb.value; sb.value = t; draw();
  });
  document.getElementById('random-prov').addEventListener('click', () => {
    const pick = () => PROVINCES[Math.floor(Math.random() * PROVINCES.length)].name;
    let a = pick(), b = pick();
    while (b === a) b = pick();
    document.getElementById('prov-a').value = a;
    document.getElementById('prov-b').value = b;
    draw();
  });
  draw();

  let step = 0;
  const body = document.getElementById('tour-body');
  const dots = document.getElementById('tour-dots');
  const show = () => {
    body.innerHTML = `<b>${esc(TOUR_STEPS[step].title)}</b><p style="margin:6px 0 0">${esc(TOUR_STEPS[step].body)}</p>`;
    dots.innerHTML = TOUR_STEPS.map((_, i) => `<i class="${i === step ? 'on' : ''}"></i>`).join('');
    document.getElementById('tour-prev').disabled = step === 0;
    document.getElementById('tour-next').textContent = step === TOUR_STEPS.length - 1 ? 'Selesai — kembali ke Beranda' : 'Berikutnya →';
  };
  document.getElementById('tour-prev').addEventListener('click', () => { if (step > 0) { step--; show(); } });
  document.getElementById('tour-next').addEventListener('click', () => {
    if (step < TOUR_STEPS.length - 1) { step++; show(); } else { location.hash = '#/'; }
  });
  document.getElementById('tour-restart').addEventListener('click', () => { step = 0; show(); });
  show();
};

// ---------- CARI ----------
export function renderCari(params) {
  const q = (params.get('q') || '').trim();
  const results = q ? SEARCH_INDEX.filter((r) => (r.title + ' ' + r.text + ' ' + r.kind).toLowerCase().includes(q.toLowerCase())) : SEARCH_INDEX;
  return `
  ${sectionHead('Cari data', q ? `Hasil untuk “${q}”` : 'Cari data Indonesia', q ? `${results.length} hasil ditemukan di seluruh indikator dan fitur situs.` : 'Ketik kata kunci — misalnya kemiskinan, PDB, IPM, atau nama provinsi — untuk menemukan angka dan penjelasannya.')}
  <div class="card">
    <form class="controls" id="search-form" style="margin:0">
      <label for="sq">Kata kunci</label>
      <input type="search" id="sq" value="${esc(q)}" placeholder="mis. kemiskinan" style="flex:1;min-width:200px">
      <button class="btn btn-teal btn-sm" type="submit">Cari</button>
    </form>
  </div>
  <div class="card mt" id="search-results">
    ${results.length ? results.map((r) => `<div class="result"><div class="r-kind">${esc(r.kind)}</div><h3><a href="${esc(r.route)}">${esc(r.title)}</a></h3><p>${esc(r.text)}</p></div>`).join('') : `<div class="empty">Tidak ada hasil untuk “${esc(q)}”. Coba kata lain: PDB, inflasi, stunting, Bali, upah.</div>`}
  </div>
  <p class="src">Indeks pencarian mencakup ${SEARCH_INDEX.length} entri: indikator nasional, provinsi, dan fitur situs.</p>`;
}
renderCari.after = (params) => {
  document.getElementById('search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('sq').value.trim();
    location.hash = '#/cari' + (q ? '?q=' + encodeURIComponent(q) : '');
  });
  document.getElementById('sq').addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    const list = q ? SEARCH_INDEX.filter((r) => (r.title + ' ' + r.text + ' ' + r.kind).toLowerCase().includes(q)) : SEARCH_INDEX;
    document.getElementById('search-results').innerHTML = list.length
      ? list.map((r) => `<div class="result"><div class="r-kind">${esc(r.kind)}</div><h3><a href="${esc(r.route)}">${esc(r.title)}</a></h3><p>${esc(r.text)}</p></div>`).join('')
      : `<div class="empty">Tidak ada hasil. Coba kata lain: PDB, inflasi, stunting, Bali, upah.</div>`;
  });
};

// ---------- SUMBER ----------
export function renderSumber() {
  return `
  ${sectionHead('Sumber & metode', 'Dari mana angka-angka ini?', 'Semua angka di Angka Nusantara diambil dari publikasi resmi. Situs ini bukan situs resmi BPS dan tidak berafiliasi dengannya — ia menyusun ulang data publik agar mudah dijelajahi.')}
  <div class="card">
    <h3>Sumber utama</h3>
    <ul>
      <li><b>Badan Pusat Statistik (BPS)</b> — bps.go.id: Berita Resmi Statistik, PDB, IHK, Sakernas, Susenas, Kemiskinan, IPM, Perdagangan Luar Negeri, Proyeksi Penduduk.</li>
      <li><b>Kementerian Kesehatan</b> — Survei Status Gizi Indonesia (SSGI) 2019–2024 dan Profil Kesehatan Indonesia 2024.</li>
      <li><b>BPJS Kesehatan</b> — cakupan kepesertaan JKN 2024.</li>
    </ul>
    <h3 class="mt">Metode &amp; catatan</h3>
    <ul>
      <li>Angka nasional memakai nilai yang dipublikasikan BPS untuk tahun yang tertulis di samping angka.</li>
      <li>Angka provinsi dibulatkan ke satu desimal; kepadatan dihitung dari penduduk dibagi luas daratan.</li>
      <li>Tingkat kemiskinan memakai garis kemiskinan BPS per Maret/September tahun berjalan.</li>
      <li>TPT memakai Survei Angkatan Kerja Nasional (Sakernas) Februari/Agustus.</li>
      <li>Situs ini berjalan sepenuhnya luring: semua data, gaya, dan grafik tersimpan dalam berkas situs sendiri.</li>
    </ul>
    <h3 class="mt">Pembaruan</h3>
    <p>Data terakhir diperbarui November 2026. Rilis BPS berikutnya yang dinantikan: inflasi Januari 2026 dan Sakernas Februari 2026.</p>
  </div>
  <div class="card mt">
    <h3>Tentang Angka Nusantara</h3>
    <p>Angka Nusantara dibuat sebagai portal statistik yang bisa dibuka siapa saja, di desktop maupun ponsel,
    tanpa akun dan tanpa koneksi internet. Tujuannya satu: angka negara ini mudah ditemukan, mudah dibaca, dan mudah dipercaya.</p>
    <p><a href="#/penjelajah">Buka Penjelajah Data →</a> &nbsp;·&nbsp; <a href="#/">Kembali ke Beranda →</a></p>
  </div>`;
}
renderSumber.after = null;
