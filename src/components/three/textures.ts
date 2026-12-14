import * as THREE from "three";

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function finish(c: HTMLCanvasElement) {
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Soft radial glow used behind the sign. */
export function glowTexture() {
  const c = canvas(128, 128);
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,0.9)");
  g.addColorStop(0.35, "rgba(255,255,255,0.35)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return finish(c);
}

/** Top-to-bottom gradient (first colour at the top). */
export function verticalGradientTexture(colors: string[]) {
  const c = canvas(4, 128);
  const ctx = c.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  colors.forEach((col, i) => g.addColorStop(i / Math.max(1, colors.length - 1), col));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 128);
  return finish(c);
}

/** Liquid layers, bottom (stop 0) to top (stop 1), for a lathe whose v runs bottom to top. */
export function layeredLiquidTexture(layers: { color: string; stop: number }[]) {
  const c = canvas(4, 256);
  const ctx = c.getContext("2d")!;
  // Canvas y grows downwards and CanvasTexture flips Y, so canvas top = v 1 = top of cup.
  const g = ctx.createLinearGradient(0, 256, 0, 0);
  for (const l of layers) g.addColorStop(l.stop, l.color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 256);
  return finish(c);
}

function heart(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.3);
  ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s);
  ctx.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
  ctx.fill();
}

/**
 * Paper tape band wrapped round the cup: the name in marker on the front, a small
 * compliment beside it and doodled hearts. The texture wraps 360°; build the band with phiStart = -PI so u = 0.5 faces +z.
 */
export function drawBand(ctx: CanvasRenderingContext2D, name: string, note: string, fontFamily: string) {
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#f6f0e1";
  ctx.fillRect(0, 0, W, H);
  // Tape texture: faint fibres and darker torn edges.
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = "#7a6a48";
  for (let i = 0; i < 900; i++) ctx.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 10, 1);
  ctx.globalAlpha = 0.18;
  ctx.fillRect(0, 0, W, 4);
  ctx.fillRect(0, H - 4, W, 4);
  ctx.globalAlpha = 1;

  const front = W * 0.5; // faces the camera
  ctx.fillStyle = "#151515";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const label = (name.trim() || "YOUR NAME").toUpperCase();
  let size = H * 0.62;
  ctx.font = `700 ${size}px ${fontFamily}`;
  const max = W * 0.22;
  while (ctx.measureText(label).width > max && size > 40) {
    size -= 4;
    ctx.font = `700 ${size}px ${fontFamily}`;
  }
  ctx.save();
  ctx.translate(front, H * 0.54);
  ctx.rotate(-0.025);
  ctx.fillText(label, 0, 0);
  ctx.restore();

  // Little note to the right of the name, like the real cups.
  ctx.font = `700 ${H * 0.2}px ${fontFamily}`;
  ctx.textAlign = "left";
  const words = note.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > W * 0.09 && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  const nx = front + W * 0.145;
  lines.slice(0, 4).forEach((l, i) => ctx.fillText(l, nx, H * 0.24 + i * H * 0.2));

  // "hello" on the left, written sideways.
  ctx.save();
  ctx.translate(front - W * 0.165, H * 0.5);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = "center";
  ctx.font = `700 ${H * 0.2}px ${fontFamily}`;
  ctx.fillText("hello", 0, 0);
  ctx.restore();

  ctx.fillStyle = "#e0336f";
  heart(ctx, front + W * 0.115, H * 0.68, H * 0.16);
  ctx.fillStyle = "#151515";
  heart(ctx, front - W * 0.12, H * 0.14, H * 0.12);
  heart(ctx, front - W * 0.32, H * 0.4, H * 0.14);
  heart(ctx, front + W * 0.3, H * 0.55, H * 0.12);
}
