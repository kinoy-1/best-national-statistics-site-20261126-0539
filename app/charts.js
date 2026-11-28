// Angka Nusantara — grafik SVG buatan sendiri (tanpa pustaka luar).
// barChart(data, opts) dan lineChart(series, opts) mengembalikan string SVG.

const TEAL = '#0e6b62';
const AMBER = '#c77f0a';
const RED = '#b3382e';
const GREY = '#c9c2ae';

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

export function barChart(items, { height = 300, color = TEAL, format = (v) => String(v), horizontal = false, highlight = null } = {}) {
  const W = 640;
  const padL = horizontal ? 150 : 44;
  const padB = 34, padT = 14, padR = 12;
  const max = niceMax(Math.max(...items.map((i) => i.value), 1));
  const innerW = W - padL - padR;
  const innerH = height - padT - padB;
  if (horizontal) {
    const rowH = innerH / items.length;
    const barH = Math.min(22, rowH * 0.6);
    let s = `<svg viewBox="0 0 ${W} ${height}" role="img" aria-label="Grafik batang">`;
    items.forEach((it, idx) => {
      const y = padT + idx * rowH + (rowH - barH) / 2;
      const w = (it.value / max) * innerW;
      const c = highlight !== null && idx === highlight ? AMBER : color;
      s += `<text x="${padL - 8}" y="${y + barH / 2 + 4}" text-anchor="end" font-size="12" fill="#3d4a45">${it.label}</text>`;
      s += `<rect x="${padL}" y="${y}" width="${w.toFixed(1)}" height="${barH}" rx="4" fill="${c}"/>`;
      s += `<text x="${padL + w + 6}" y="${y + barH / 2 + 4}" font-size="12" fill="#16211d" font-weight="700">${format(it.value)}</text>`;
    });
    s += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${height - padB}" stroke="#ddd8c8"/>`;
    s += `</svg>`;
    return s;
  }
  const slot = innerW / items.length;
  const barW = Math.min(46, slot * 0.62);
  let s = `<svg viewBox="0 0 ${W} ${height}" role="img" aria-label="Grafik batang">`;
  const zeroY = padT + innerH;
  const lo = Math.min(0, ...items.map((i) => i.value));
  const scale = innerH / (max - Math.min(0, lo));
  const baseY = padT + max * scale;
  for (let g = 0; g <= 4; g++) {
    const v = (max / 4) * g;
    const y = baseY - v * scale;
    s += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#eee9da"/>`;
    s += `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#6b7a73">${format(v)}</text>`;
  }
  items.forEach((it, idx) => {
    const x = padL + idx * slot + (slot - barW) / 2;
    const h = Math.abs(it.value) * scale;
    const y = it.value >= 0 ? baseY - h : baseY;
    const c = it.value < 0 ? RED : highlight !== null && idx === highlight ? AMBER : color;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="3" fill="${c}"/>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="12" fill="#16211d" font-weight="700">${format(it.value)}</text>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${zeroY + 16}" text-anchor="middle" font-size="12" fill="#3d4a45">${it.label}</text>`;
  });
  s += `<line x1="${padL}" y1="${baseY.toFixed(1)}" x2="${W - padR}" y2="${baseY.toFixed(1)}" stroke="#c9c2ae"/>`;
  s += `</svg>`;
  return s;
}

export function lineChart(series, { height = 280, color = TEAL, format = (v) => String(v), fill = true } = {}) {
  const W = 640;
  const padL = 48, padB = 32, padT = 16, padR = 16;
  const innerW = W - padL - padR, innerH = height - padT - padB;
  const vals = series.values;
  const min = Math.min(...vals, 0);
  const max = Math.max(...vals);
  const span = (max - min) || 1;
  const x = (i) => padL + (i / (vals.length - 1)) * innerW;
  const y = (v) => padT + (1 - (v - min) / span) * innerH;
  const pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  let s = `<svg viewBox="0 0 ${W} ${height}" role="img" aria-label="Grafik garis">`;
  for (let g = 0; g <= 4; g++) {
    const v = min + (span / 4) * g;
    s += `<line x1="${padL}" y1="${y(v).toFixed(1)}" x2="${W - padR}" y2="${y(v).toFixed(1)}" stroke="#eee9da"/>`;
    s += `<text x="${padL - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#6b7a73">${format(v)}</text>`;
  }
  if (fill) s += `<polygon points="${padL},${y(min)} ${pts} ${x(vals.length - 1)},${y(min)}" fill="${color}" opacity="0.10"/>`;
  s += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  vals.forEach((v, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>`;
    s += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 10).toFixed(1)}" text-anchor="middle" font-size="12" fill="#16211d" font-weight="700">${format(v)}</text>`;
    s += `<text x="${x(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="#3d4a45">${series.years[i]}</text>`;
  });
  s += `</svg>`;
  return s;
}

// Mini garis tren untuk kartu (sparkline).
export function sparkline(values, { width = 120, height = 36, color = TEAL } = {}) {
  const min = Math.min(...values), max = Math.max(...values), span = (max - min) || 1;
  const x = (i) => (i / (values.length - 1)) * width;
  const y = (v) => 3 + (1 - (v - min) / span) * (height - 6);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
export { GREY, AMBER };
