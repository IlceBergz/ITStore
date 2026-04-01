// ============================================
// IT Store — Canvas Charts (No Dependencies)
// ============================================

const ChartEngine = {
  // ─── Draw a Line/Area Chart ───
  drawLineChart(canvasId, labels, data, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    // High-DPI canvas
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.scale(dpr, dpr);

    const W = rect.width;
    const H = rect.height;
    const padding = { top: 30, right: 30, bottom: 50, left: 70 };
    const chartW = W - padding.left - padding.right;
    const chartH = H - padding.top - padding.bottom;

    const maxVal = Math.max(...data) * 1.15;
    const minVal = 0;

    ctx.clearRect(0, 0, W, H);

    // Grid lines
    const gridCount = 5;
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    for (let i = 0; i <= gridCount; i++) {
      const y = padding.top + (chartH / gridCount) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(W - padding.right, y);
      ctx.stroke();

      // Y-axis labels
      const val = maxVal - (maxVal / gridCount) * i;
      ctx.fillStyle = 'rgba(160,160,184,0.7)';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(formatChartValue(val), padding.left - 10, y + 4);
    }
    ctx.setLineDash([]);

    // Compute points
    const points = data.map((val, i) => ({
      x: padding.left + (chartW / (data.length - 1)) * i,
      y: padding.top + chartH - ((val - minVal) / (maxVal - minVal)) * chartH
    }));

    // Area gradient
    const gradient = ctx.createLinearGradient(0, padding.top, 0, H - padding.bottom);
    const color = options.color || '#6c5ce7';
    gradient.addColorStop(0, hexToRgba(color, 0.25));
    gradient.addColorStop(1, hexToRgba(color, 0.02));

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      const cp1x = points[i - 1].x + (points[i].x - points[i - 1].x) * 0.4;
      const cp1y = points[i - 1].y;
      const cp2x = points[i].x - (points[i].x - points[i - 1].x) * 0.4;
      const cp2y = points[i].y;
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, points[i].x, points[i].y);
    }
    ctx.lineTo(points[points.length - 1].x, H - padding.bottom);
    ctx.lineTo(points[0].x, H - padding.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line
    const lineGrad = ctx.createLinearGradient(padding.left, 0, W - padding.right, 0);
    lineGrad.addColorStop(0, color);
    lineGrad.addColorStop(1, options.colorEnd || '#a29bfe');
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      const cp1x = points[i - 1].x + (points[i].x - points[i - 1].x) * 0.4;
      const cp1y = points[i - 1].y;
      const cp2x = points[i].x - (points[i].x - points[i - 1].x) * 0.4;
      const cp2y = points[i].y;
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, points[i].x, points[i].y);
    }
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Dots
    points.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#0a0a0f';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // X-axis labels
    ctx.fillStyle = 'rgba(160,160,184,0.7)';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    labels.forEach((label, i) => {
      const x = padding.left + (chartW / (labels.length - 1)) * i;
      ctx.fillText(label, x, H - padding.bottom + 25);
    });
  },

  // ─── Draw a Bar Chart ───
  drawBarChart(canvasId, labels, data, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.scale(dpr, dpr);

    const W = rect.width;
    const H = rect.height;
    const padding = { top: 30, right: 30, bottom: 50, left: 70 };
    const chartW = W - padding.left - padding.right;
    const chartH = H - padding.top - padding.bottom;

    const maxVal = Math.max(...data) * 1.15;

    ctx.clearRect(0, 0, W, H);

    // Grid
    const gridCount = 5;
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    for (let i = 0; i <= gridCount; i++) {
      const y = padding.top + (chartH / gridCount) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(W - padding.right, y);
      ctx.stroke();

      const val = maxVal - (maxVal / gridCount) * i;
      ctx.fillStyle = 'rgba(160,160,184,0.7)';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(formatChartValue(val), padding.left - 10, y + 4);
    }
    ctx.setLineDash([]);

    // Bars
    const barSpacing = chartW / data.length;
    const barWidth = Math.min(barSpacing * 0.6, 50);
    const colors = options.colors || ['#6c5ce7', '#a29bfe', '#00cec9', '#55efc4', '#fd79a8', '#fdcb6e'];

    data.forEach((val, i) => {
      const x = padding.left + barSpacing * i + (barSpacing - barWidth) / 2;
      const barH = (val / maxVal) * chartH;
      const y = padding.top + chartH - barH;

      // Bar gradient
      const grad = ctx.createLinearGradient(x, y, x, y + barH);
      const c = colors[i % colors.length];
      grad.addColorStop(0, c);
      grad.addColorStop(1, hexToRgba(c, 0.5));

      // Rounded rect
      const radius = Math.min(6, barWidth / 3);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + barWidth - radius, y);
      ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
      ctx.lineTo(x + barWidth, y + barH);
      ctx.lineTo(x, y + barH);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Label
      ctx.fillStyle = 'rgba(160,160,184,0.7)';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(labels[i], x + barWidth / 2, H - padding.bottom + 25);
    });
  },

  // ─── Draw a Doughnut Chart ───
  drawDoughnutChart(canvasId, labels, data, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.scale(dpr, dpr);

    const W = rect.width;
    const H = rect.height;
    const cx = W / 2;
    const cy = H / 2 - 10;
    const radius = Math.min(cx, cy) - 20;
    const innerRadius = radius * 0.62;
    const total = data.reduce((a, b) => a + b, 0);

    const colors = options.colors || ['#6c5ce7', '#00cec9', '#fd79a8', '#fdcb6e', '#74b9ff', '#00b894'];

    ctx.clearRect(0, 0, W, H);

    let angle = -Math.PI / 2;
    data.forEach((val, i) => {
      const sliceAngle = (val / total) * Math.PI * 2;

      ctx.beginPath();
      ctx.arc(cx, cy, radius, angle, angle + sliceAngle);
      ctx.arc(cx, cy, innerRadius, angle + sliceAngle, angle, true);
      ctx.closePath();
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();

      angle += sliceAngle;
    });

    // Center text
    ctx.fillStyle = '#f0f0f5';
    ctx.font = 'bold 22px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(total + '%', cx, cy - 5);
    ctx.fillStyle = 'rgba(160,160,184,0.7)';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText('ยอดขาย', cx, cy + 18);

    // Legend
    const legendY = H - 30;
    const legendItemWidth = W / labels.length;
    labels.forEach((label, i) => {
      const x = legendItemWidth * i + legendItemWidth / 2;

      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.arc(x - 25, legendY, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(160,160,184,0.7)';
      ctx.font = '10px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(label, x - 18, legendY + 3);
    });
  }
};

// ─── Helpers ───
function hexToRgba(hex, alpha) {
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function formatChartValue(val) {
  if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
  if (val >= 1000) return (val / 1000).toFixed(0) + 'K';
  return Math.round(val).toString();
}
