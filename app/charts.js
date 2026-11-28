// charts.js — small hand-rolled SVG charts. No library, no network: every
// chart is drawn from the numbers passed in, so the page stays light.

export function fmt(n) {
  return Number(n).toLocaleString('en-US');
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// A vertical bar chart. points: [{label, value}], unit is the axis label.
export function barChart(points, { width = 640, height = 280, colour = '#0b5d3b', unit = '' } = {}) {
  const padL = 56, padB = 34, padT = 26, padR = 12;
  const max = Math.max(...points.map((p) => p.value)) * 1.08;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const slot = innerW / points.length;
  const bw = Math.min(64, slot * 0.62);
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart${unit ? ' in ' + esc(unit) : ''}">`;
  s += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + innerH}" stroke="#c8c2b2"/>`;
  s += `<line x1="${padL}" y1="${padT + innerH}" x2="${width - padR}" y2="${padT + innerH}" stroke="#c8c2b2"/>`;
  for (let g = 0; g <= 4; g++) {
    const v = (max / 1.08) * (g / 4);
    const y = padT + innerH - (innerH * g) / 4;
    s += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="#e9e4d6" stroke-dasharray="3 3"/>`;
    s += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#5c665e">${fmt(Math.round(v * 10) / 10)}</text>`;
  }
  points.forEach((p, i) => {
    const h = (innerH * p.value) / max;
    const x = padL + i * slot + (slot - bw) / 2;
    const y = padT + innerH - h;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${colour}"><title>${esc(p.label)}: ${fmt(p.value)}${unit ? ' ' + esc(unit) : ''}</title></rect>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1d2b23">${fmt(p.value)}</text>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${padT + innerH + 20}" text-anchor="middle" font-size="12" fill="#3a453e">${esc(p.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

// A line chart with dots and value labels.
export function lineChart(points, { width = 640, height = 280, colour = '#0b5d3b', unit = '' } = {}) {
  const padL = 56, padB = 34, padT = 26, padR = 24;
  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = (max - min) * 1.25 || 1;
  const lo = min - span * 0.1;
  const hi = max + span * 0.15;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const x = (i) => padL + (innerW * i) / (points.length - 1);
  const y = (v) => padT + innerH - ((v - lo) / (hi - lo)) * innerH;
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart${unit ? ' in ' + esc(unit) : ''}">`;
  s += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + innerH}" stroke="#c8c2b2"/>`;
  s += `<line x1="${padL}" y1="${padT + innerH}" x2="${width - padR}" y2="${padT + innerH}" stroke="#c8c2b2"/>`;
  for (let g = 0; g <= 4; g++) {
    const v = lo + ((hi - lo) * g) / 4;
    const gy = y(v);
    s += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" stroke="#e9e4d6" stroke-dasharray="3 3"/>`;
    s += `<text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5c665e">${fmt(Math.round(v * 10) / 10)}</text>`;
  }
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  s += `<path d="${d}" fill="none" stroke="${colour}" stroke-width="3" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="5" fill="#fff" stroke="${colour}" stroke-width="3"><title>${esc(p.label)}: ${fmt(p.value)}${unit ? ' ' + esc(unit) : ''}</title></circle>`;
    s += `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 12).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1d2b23">${fmt(p.value)}</text>`;
    s += `<text x="${x(i).toFixed(1)}" y="${padT + innerH + 20}" text-anchor="middle" font-size="12" fill="#3a453e">${esc(p.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

// A grouped bar chart: two series side by side per label.
export function groupedBarChart(rows, series, { width = 640, height = 300, unit = '' } = {}) {
  const padL = 56, padB = 34, padT = 26, padR = 12;
  const max = Math.max(...rows.flatMap((r) => series.map((s) => r[s.key]))) * 1.08;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const slot = innerW / rows.length;
  const bw = Math.min(44, (slot * 0.62) / series.length);
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grouped bar chart${unit ? ' in ' + esc(unit) : ''}">`;
  s += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + innerH}" stroke="#c8c2b2"/>`;
  s += `<line x1="${padL}" y1="${padT + innerH}" x2="${width - padR}" y2="${padT + innerH}" stroke="#c8c2b2"/>`;
  for (let g = 0; g <= 4; g++) {
    const v = (max / 1.08) * (g / 4);
    const gy = padT + innerH - (innerH * g) / 4;
    s += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="#e9e4d6" stroke-dasharray="3 3"/>`;
    s += `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#5c665e">${fmt(Math.round(v))}</text>`;
  }
  rows.forEach((r, i) => {
    series.forEach((ser, j) => {
      const h = (innerH * r[ser.key]) / max;
      const x = padL + i * slot + (slot - series.length * bw) / 2 + j * bw;
      s += `<rect x="${x.toFixed(1)}" y="${(padT + innerH - h).toFixed(1)}" width="${(bw - 3).toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${ser.colour}"><title>${esc(r.label)} ${esc(ser.name)}: ${fmt(r[ser.key])}${unit ? ' ' + esc(unit) : ''}</title></rect>`;
    });
    s += `<text x="${(padL + i * slot + slot / 2).toFixed(1)}" y="${padT + innerH + 20}" text-anchor="middle" font-size="12" fill="#3a453e">${esc(r.label)}</text>`;
  });
  s += '<g font-size="12" fill="#3a453e">';
  series.forEach((ser, j) => {
    const lx = padL + j * 130;
    s += `<rect x="${lx}" y="${height - 2}" width="0" height="0"/>`;
    s += `<circle cx="${lx + 6}" cy="${height - 14}" r="5" fill="${ser.colour}"/><text x="${lx + 16}" y="${height - 10}">${esc(ser.name)}</text>`;
  });
  s += '</g></svg>';
  return s;
}

// A donut chart with a centre label and a legend.
export function donutChart(parts, { size = 240, centre = '' } = {}) {
  const r = 88;
  const c = 2 * Math.PI * r;
  let offset = 0;
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Share chart">`;
  const cx = size / 2;
  const cy = size / 2;
  parts.forEach((p) => {
    const frac = p.share / 100;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.colour}" stroke-width="34" stroke-dasharray="${(frac * c).toFixed(1)} ${(c - frac * c).toFixed(1)}" stroke-dashoffset="${(-offset * c).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"><title>${esc(p.name)}: ${p.share}%</title></circle>`;
    offset += frac;
  });
  s += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="15" font-weight="700" fill="#1d2b23">${esc(centre)}</text>`;
  s += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="#5c665e">share of workers</text>`;
  s += '</svg>';
  return s;
}

// A horizontal bar list, good for ranking divisions or cities.
export function rankBars(rows, { maxValue, unit = '' } = {}) {
  const max = maxValue ?? Math.max(...rows.map((r) => r.value));
  return rows.map((r) => {
    const pct = Math.max(2, (r.value / max) * 100);
    return `<div class="rank-row"><span class="rank-name">${esc(r.name)}</span>`
      + `<span class="rank-track"><span class="rank-fill" style="width:${pct.toFixed(1)}%"></span></span>`
      + `<span class="rank-value">${fmt(r.value)}${unit ? ' ' + esc(unit) : ''}</span></div>`;
  }).join('');
}
