// Japan in Figures — hand-drawn canvas charts. No libraries, no network.
// Each function takes a canvas element id and a series, and draws with the
// site's palette: indigo for the main series, vermilion for the highlight.
const INDIGO = '#2e3a87';
const VERMILION = '#c73e2c';
const GRID = '#ddd5c2';
const TEXT = '#3a352a';
const MUTED = '#6f6a5c';

function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  const height = canvas.clientHeight || 300;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio, ratio);
  ctx.font = '12px Georgia, "Times New Roman", serif';
  return { ctx, width, height };
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = step * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += size) ticks.push(v);
  return ticks;
}

function formatTick(v) {
  if (Math.abs(v) >= 100) return String(Math.round(v));
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// Line chart with points and a shaded area under the line.
export function drawLineChart(canvasId, series, opts) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { l: 48, r: 14, t: 14, b: 26 };
  const values = series.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const padV = (max - min) * 0.15 || 1;
  min -= padV;
  max += padV;
  const ticks = niceTicks(min, max, 4);
  const plotW = width - pad.l - pad.r;
  const plotH = height - pad.t - pad.b;
  const xAt = (i) => pad.l + (i / (series.length - 1)) * plotW;
  const yAt = (v) => pad.t + (1 - (v - min) / (max - min)) * plotH;

  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of ticks) {
    ctx.beginPath();
    ctx.moveTo(pad.l, yAt(t));
    ctx.lineTo(width - pad.r, yAt(t));
    ctx.stroke();
    ctx.fillText(formatTick(t), pad.l - 8, yAt(t));
  }
  // Zero line, when the range crosses zero.
  if (min < 0 && max > 0) {
    ctx.strokeStyle = '#b8ae96';
    ctx.beginPath();
    ctx.moveTo(pad.l, yAt(0));
    ctx.lineTo(width - pad.r, yAt(0));
    ctx.stroke();
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = MUTED;
  series.forEach((p, i) => {
    if (i % 2 === 0 || i === series.length - 1) ctx.fillText(String(p.year), xAt(i), height - pad.b + 8);
  });

  const colour = (opts && opts.colour) || INDIGO;
  ctx.beginPath();
  series.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
    else ctx.lineTo(xAt(i), yAt(p.value));
  });
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  // Shaded area.
  ctx.lineTo(xAt(series.length - 1), pad.t + plotH);
  ctx.lineTo(xAt(0), pad.t + plotH);
  ctx.closePath();
  ctx.fillStyle = colour === VERMILION ? 'rgba(199,62,44,0.08)' : 'rgba(46,58,135,0.08)';
  ctx.fill();
  // Points, with the last one in vermilion.
  series.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), i === series.length - 1 ? 5 : 3, 0, Math.PI * 2);
    ctx.fillStyle = i === series.length - 1 ? VERMILION : colour;
    ctx.fill();
    ctx.strokeStyle = '#f7f3ea';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
  // End labels: first and last values.
  ctx.textAlign = 'left';
  ctx.textBaseline = 'bottom';
  ctx.fillStyle = TEXT;
  ctx.font = 'bold 13px Georgia, "Times New Roman", serif';
  const last = series[series.length - 1];
  const first = series[0];
  ctx.fillText(String(last.value), Math.min(xAt(series.length - 1) - 34, width - pad.r - 40), yAt(last.value) - 8);
  ctx.fillText(String(first.value), pad.l + 4, yAt(first.value) - 8);
  ctx.font = '12px Georgia, "Times New Roman", serif';
}

// Vertical bar chart, one bar per point.
export function drawBarChart(canvasId, series, opts) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { l: 48, r: 14, t: 18, b: 26 };
  const values = series.map((p) => p.value);
  let min = Math.min(0, ...values);
  let max = Math.max(...values);
  const padV = (max - min) * 0.08 || 1;
  max += padV;
  const ticks = niceTicks(min, max, 4);
  const plotW = width - pad.l - pad.r;
  const plotH = height - pad.t - pad.b;
  const slot = plotW / series.length;
  const barW = Math.min(34, slot * 0.62);
  const yAt = (v) => pad.t + (1 - (v - min) / (max - min)) * plotH;

  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of ticks) {
    ctx.beginPath();
    ctx.moveTo(pad.l, yAt(t));
    ctx.lineTo(width - pad.r, yAt(t));
    ctx.stroke();
    ctx.fillText(formatTick(t), pad.l - 8, yAt(t));
  }
  if (min < 0) {
    ctx.strokeStyle = '#b8ae96';
    ctx.beginPath();
    ctx.moveTo(pad.l, yAt(0));
    ctx.lineTo(width - pad.r, yAt(0));
    ctx.stroke();
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = MUTED;
  series.forEach((p, i) => {
    ctx.fillText(String(p.year), pad.l + slot * (i + 0.5), height - pad.b + 8);
  });
  series.forEach((p, i) => {
    const cx = pad.l + slot * (i + 0.5);
    const top = yAt(Math.max(p.value, 0));
    const bottom = yAt(Math.min(p.value, 0));
    ctx.fillStyle = p.value < 0 ? VERMILION : (opts && opts.colour) || INDIGO;
    ctx.fillRect(cx - barW / 2, top, barW, Math.max(2, bottom - top));
  });
}

// Horizontal bars with a label and a value at the end of each bar.
export function drawHorizontalBars(canvasId, items, opts) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const { ctx, width, height } = setupCanvas(canvas);
  const labelW = (opts && opts.labelWidth) || 150;
  const rows = items.length;
  const rowH = height / rows;
  const max = Math.max(...items.map((d) => d.value));
  ctx.textBaseline = 'middle';
  items.forEach((d, i) => {
    const y = rowH * i + rowH / 2;
    ctx.textAlign = 'right';
    ctx.fillStyle = TEXT;
    ctx.font = '13px Georgia, "Times New Roman", serif';
    ctx.fillText(d.label, labelW - 10, y);
    const barX = labelW;
    const barW = ((width - labelW - 70) * d.value) / max;
    ctx.fillStyle = d.colour || INDIGO;
    ctx.fillRect(barX, y - 11, Math.max(2, barW), 22);
    ctx.textAlign = 'left';
    ctx.fillStyle = TEXT;
    ctx.font = 'bold 13px Georgia, "Times New Roman", serif';
    ctx.fillText(d.valueText, barX + barW + 8, y);
    ctx.font = '12px Georgia, "Times New Roman", serif';
  });
}

// One horizontal stacked bar showing shares that add to 100%.
export function drawStackedBar(canvasId, segments) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const { ctx, width, height } = setupCanvas(canvas);
  const barY = Math.round(height * 0.32);
  const barH = Math.round(height * 0.26);
  let x = 0;
  ctx.textBaseline = 'top';
  segments.forEach((s) => {
    const w = (width * s.share) / 100;
    ctx.fillStyle = s.colour;
    ctx.fillRect(x, barY, w, barH);
    ctx.fillStyle = TEXT;
    ctx.font = 'bold 13px Georgia, "Times New Roman", serif';
    ctx.textAlign = x + w / 2 < width / 2 ? 'left' : 'right';
    const tx = x + w / 2 < width / 2 ? x + 4 : x + w - 4;
    ctx.fillText(s.share.toFixed(1) + '%', tx, barY + barH + 8);
    ctx.font = '12px Georgia, "Times New Roman", serif';
    ctx.fillStyle = MUTED;
    ctx.fillText(s.group, tx, barY + barH + 26);
    x += w;
  });
}

// Donut chart with a centre label.
export function drawDonut(canvasId, slices, centreLabel) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const { ctx, width, height } = setupCanvas(canvas);
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) / 2 - 12;
  const inner = radius * 0.58;
  const total = slices.reduce((a, s) => a + s.share, 0);
  let angle = -Math.PI / 2;
  slices.forEach((s) => {
    const sweep = (s.share / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = s.colour;
    ctx.fill();
    angle += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#f7f3ea';
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = TEXT;
  ctx.font = 'bold 15px Georgia, "Times New Roman", serif';
  ctx.fillText(centreLabel, cx, cy - 8);
  ctx.font = '12px Georgia, "Times New Roman", serif';
  ctx.fillStyle = MUTED;
  ctx.fillText('electricity, FY2023', cx, cy + 12);
}
