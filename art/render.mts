import { writeFileSync } from "node:fs";
import { cabin } from "./cabin.mts";
import { signature } from "./lettering.mts";
import { Canvas, random } from "./pixels.mts";

const width = 480,
  height = 134;
const horizon = 87,
  sunX = 280;

function sky(c: Canvas, night: boolean) {
  const roll = random(54);
  const colors = night
    ? [
        "#101733",
        "#161e42",
        "#1b2852",
        "#253261",
        "#323d74",
        "#484c85",
        "#63588e",
        "#846295",
        "#a96c92",
        "#de8285",
      ]
    : [
        "#ffb274",
        "#ffbe80",
        "#ffc88a",
        "#ffd297",
        "#ffdc9d",
        "#ffe4a6",
        "#ffdc94",
        "#ffc274",
        "#ff9f65",
        "#fe8059",
      ];
  for (let y = 0; y < horizon; y++) {
    c.rect(0, y, width, 1, colors[Math.floor((y / horizon) * colors.length)]);
  }
  const pale = night ? "#b5cedb" : "#fff7c5";
  if (night) {
    for (let i = 0; i < 125; i++) {
      const x = roll(width),
        y = roll(70);
      if (x < 215 && y > 22 && y < 65) continue;
      c.rect(x, y, 1, 1, roll(3) ? "#637195" : pale);
    }
    for (const [x, y] of [
      [263, 16],
      [63, 18],
      [456, 41],
      [235, 50],
      [130, 65],
      [362, 27],
      [327, 46],
    ]) {
      c.rect(x - 1, y, 3, 1, pale);
      c.rect(x, y - 2, 1, 5, pale);
    }
    // Leave the sky visible through the unlit part of the moon.
    for (let y = -15; y <= 15; y++) {
      for (let x = -15; x <= 15; x++) {
        if (x * x + y * y <= 225 && (x - 6) ** 2 + (y + 5) ** 2 > 196) {
          c.rect(sunX + x, 41 + y, 1, 1, "#fff5ca");
        }
      }
    }
  } else {
    c.disc(sunX, 68, 26, "#ffdb85");
    c.disc(sunX, 68, 23, "#ffed9b");
    c.disc(sunX, 68, 20, pale);
  }

  function cloud(x: number, y: number, radii: number[]) {
    const base = night ? "#393d74" : "#fa9264";
    const edge = night ? "#63609a" : "#fff0ba";
    const shade = night ? "#262f5c" : "#f67c58";
    let cx = x;
    for (const r of radii) {
      const top = y - Math.round(r * 0.55);
      for (let i = -r; i <= r; i++) {
        const dy = Math.round(Math.sqrt(r * r - i * i) * 0.53);
        c.rect(cx + i, top - dy, 1, y - top + dy, base);
        c.rect(cx + i, top - dy, 1, 1, edge);
      }
      cx += r + 2;
    }
    c.rect(x - 8, y - 1, cx - x + 13, 1, base);
    for (let i = 0; i < 5; i++) c.rect(x + roll(cx - x) - 9, y - roll(5), 6 + roll(22), 1, shade);
    c.rect(x - 14, y + 2, cx - x + 4, 1, base);
  }
  cloud(370, 27, [2, 5, 10, 16, 9, 5, 3]);
  cloud(458, 51, [3, 6, 8, 17, 18]);
  cloud(221, 27, [2, 3, 6, 8, 5, 3]);
  cloud(305, 67, [2, 5, 8, 11, 6, 12, 15]);
  cloud(155, 78, [3, 5, 7, 9, 6, 4, 7, 4]);
  cloud(-18, 76, [13, 7, 5, 3, 6, 4, 2]);
  for (let i = 0; i < 24; i++) {
    const x = roll(width),
      y = 68 + roll(17);
    c.rect(x, y, 8 + roll(29), 1, night ? "#b26992" : "#ffce85");
  }
  if (!night) {
    for (const [x, y, s] of [
      [315, 34, 4],
      [328, 26, 5],
      [343, 31, 3],
      [232, 58, 3],
      [223, 54, 2],
    ]) {
      for (const d of [-1, 1]) {
        c.line(x, y, x + d * s, y - Math.ceil(s / 2), "#3a384d");
        c.rect(x + d * s - 1, y - Math.ceil(s / 2), 3, 1, "#3a384d");
      }
    }
  }
  // Distant shore, with a break where the sun hits the water.
  for (let x = 0; x < width; x++) {
    const rise = Math.round(3 + 1.3 * Math.sin(x / 18) + Math.sin(x / 7)) + roll(3);
    if (Math.abs(x - sunX) > 36) c.rect(x, horizon - rise, 1, rise, night ? "#494072" : "#c2645f");
    if (Math.abs(x - sunX) > 65) c.rect(x, horizon - roll(2) - 2, 1, 4, night ? "#1b2450" : "#75485c");
  }
}

function water(c: Canvas, night: boolean) {
  const roll = random(416);
  const colors = night
    ? ["#916794", "#605c90", "#455689", "#374d80", "#304371", "#283764", "#212e54", "#1e2949"]
    : ["#ff995e", "#ee7c62", "#c16a66", "#995d6a", "#7d5367", "#544964", "#394662", "#253d56"];
  const band = (y: number) => Math.floor(((y - horizon) * colors.length) / (height - horizon));
  for (let y = horizon; y < height; y++) c.rect(0, y, width, 1, colors[band(y)]);
  for (let i = 0; i < 760; i++) {
    const y = horizon + roll(height - horizon);
    c.rect(
      roll(width),
      y,
      1 + roll(18),
      1,
      colors[Math.min(colors.length - 1, Math.max(0, band(y) + roll(5) - 2))],
    );
  }
  // Broken reflection. The ripples spread as they approach the viewer.
  const glow = night ? ["#fffacb", "#86a4c3", "#667bb2"] : ["#fff5b1", "#ffce79", "#ff9764"];
  for (let y = horizon; y < height; y++) {
    const t = y - horizon;
    const spread = (night ? 9 : 20) + t;
    for (let i = 0; i < 4; i++) {
      const dx = roll(spread * 2) - spread;
      const index = Math.min(2, Math.floor((Math.abs(dx) + t * 0.45) / (night ? 9 : 18)));
      const length = 1 + roll(14);
      c.rect(sunX + dx - Math.floor(length / 2), y, length, 1, glow[index]);
    }
    if (t < 19 && !night) c.rect(sunX - 15 + roll(9), y, 25 - t + roll(9), 1, glow[roll(2)]);
  }
}

function foreground(c: Canvas, night: boolean) {
  const roll = random(430);
  // Sample the building, offsetting and breaking up its reflection in each row.
  for (let y = 104; y < height; y++) {
    const shift = roll(12) - 6;
    for (let x = 296; x <= 446; x += 3) {
      if (roll(4) === 0) continue;
      const source = c.get(x, 207 - y);
      const lit = source === "#ffe385" || source === "#ffc16b";
      if (x < 322 && y > 109) continue;
      c.rect(x + shift, y, 3 + roll(5), 1, lit ? "#ffab5a" : night ? "#121b39" : "#2b334c");
    }
  }
  // Salt marsh along the lower corners.
  for (const side of [1, -1]) {
    const reach = side === 1 ? 131 : 57;
    for (let i = 0; i < reach; i++) {
      const x = side === 1 ? i : width - i - 1;
      const h = Math.round((1 - i / reach) ** 2 * 23);
      const y = height - h;
      const ink = night ? "#0c142c" : "#19263e";
      c.rect(x, y, 1, h, ink);
      if (roll(3)) {
        const tall = roll(h + 3);
        const end = x + side * (roll(10) - 3);
        c.line(x, y, end, y - tall, ink);
        if (tall > 10 && roll(3) === 1) c.rect(end, y - tall - 3, 2, 5, ink);
      }
    }
  }
}

function render(night: boolean) {
  const c = new Canvas(width, height);
  sky(c, night);
  water(c, night);
  cabin(c, night);
  foreground(c, night);
  signature(c, 27, 52, night ? "#fff3d5" : "#27273e", night ? "#ff8f68" : "#d7462c");

  const glints = [
    [272, 93],
    [240, 112],
    [292, 101],
    [274, 122],
    [174, 106],
    [309, 117],
    [199, 98],
    [90, 117],
  ];
  const highlights = glints
    .map(
      ([x, y], i) => `<path style="animation-delay:-${(i * 0.7).toFixed(1)}s" d="M${x} ${y}h4v1h-4z"/>`,
    )
    .join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width * 3}" height="${height * 3}" shape-rendering="crispEdges">
<title>Colton Lowry · Baffin Bay at ${night ? "night" : "sunset"}</title>
<desc>A skiff tied to a floating cabin on the Texas coast. ${night ? "A crescent moon" : "The setting sun"} lights the water.</desc>
<style>
@media (prefers-reduced-motion: no-preference) {
  .light path { animation: shimmer 5.3s ease-in-out infinite }
  @keyframes shimmer { 0%, 44%, 100% {opacity: 0} 22% {opacity: 1} }
}
</style>
${c.paths()}
<g class="light" fill="${night ? "#acddfc" : "#fff6c2"}">
${highlights}
</g>
</svg>\n`;
}

for (const mode of ["sunset", "night"]) {
  writeFileSync(new URL(`./${mode}.svg`, import.meta.url), render(mode === "night"));
}
