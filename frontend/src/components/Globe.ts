import land from "../config/land.json";

// Natural Earth 1:110m land, sampled as longitude intervals every 1.5°
// https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/
const rad = Math.PI / 180;
function sampleLand() {
  const points: number[] = [];
  for (const [latitude, ...edges] of land) {
    const r = Math.cos(latitude * rad);
    const step = 360 / Math.round(240 * r);
    for (let i = 0; i < edges.length; i += 2) {
      for (let lon = Math.ceil(edges[i] / step) * step; lon < edges[i+1]; lon += step) {
        points.push(r * Math.sin(lon * rad), -Math.sin(latitude * rad), r * Math.cos(lon * rad));
      }
    }
  }
  return new Float32Array(points);
}

// Orthographic projection. Only the hemisphere facing the camera needs drawing.
let points: Float32Array;
export function drawGlobe(canvas: HTMLCanvasElement, travel: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  points ??= sampleLand();
  const radius = canvas.width / 2;
  const angle = (72 + travel * 155) * rad;
  const c = Math.cos(angle), s = Math.sin(angle);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#b7e1ff";
  for (let i = 0; i < points.length; i += 3) {
    const x = points[i] * c - points[i+2] * s;
    const y = points[i+1];
    const z = points[i] * s + points[i+2] * c;
    if (z <= 0) continue;
    const size = 2 + 3.3 * z;
    ctx.globalAlpha = (.47 + z * .53) * (.77 - x * .2);
    ctx.fillRect((x + 1) * radius - size/2, (y + 1) * radius - size/2, size, size);
  }
}
