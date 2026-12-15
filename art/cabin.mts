import type { Canvas } from "./pixels.mts";

export function cabin(c: Canvas, night: boolean) {
  const outline = night ? "#10172e" : "#242c44";
  const trim = night ? "#596189" : "#ffdda1";
  const wood = night ? "#343358" : "#985359";
  const wall = night ? "#314368" : "#46808a";
  const shadow = night ? "#1b2748" : "#2f5064";
  const sunny = night ? "#445784" : "#ffbd79";
  const roof = night ? "#413757" : "#bb4841";
  const rib = night ? "#684164" : "#ec6e45";
  const light = night ? "#ffe385" : "#ffc16b";

  // Pilings and deck
  c.rect(322, 96, 125, 4, outline);
  c.rect(322, 96, 125, 1, sunny);
  for (let x = 326; x < 447; x += 14) {
    c.rect(x, 100, 3, 4, outline);
    c.rect(x, 100, 1, 3, wood);
  }
  function rail(left: number, right: number) {
    for (let x = left; x <= right; x += 7) c.rect(x, 88, 2, 8, outline);
    c.rect(left, 88, right - left + 2, 1, outline);
    c.rect(left, 87, right - left + 2, 1, trim);
    c.rect(left, 91, right - left + 2, 1, wood);
  }
  rail(325, 346);
  rail(423, 444);

  // Antenna, pole and flag
  c.rect(393, 32, 2, 21, outline);
  c.rect(393, 32, 1, 17, trim);
  c.rect(392, 31, 3, 2, sunny);
  for (let i = 0; i < 15; i++) {
    const y = 34 + Math.round(1.1 * Math.sin(i * 0.45));
    c.rect(395 + i, y, 1, 4, i < 5 ? "#273b6a" : "#ffefcf");
    c.rect(395 + i, y + 4, 1, 4, i < 5 ? "#273b6a" : "#db4241");
  }
  c.rect(397, 37, 1, 3, "#ffefcf");
  c.rect(396, 38, 3, 1, "#ffefcf");
  c.rect(417, 36, 1, 32, outline);
  c.rect(413, 38, 9, 1, outline);
  c.rect(415, 41, 5, 1, outline);

  // Siding on the gable and the long wall
  c.rect(344, 68, 80, 28, outline);
  c.rect(345, 68, 36, 27, sunny);
  c.rect(382, 69, 41, 26, wall);
  for (let y = 73; y < 95; y += 3) {
    c.rect(345, y, 36, 1, night ? wall : "#eb985f");
    c.rect(382, y, 41, 1, shadow);
  }
  c.rect(346, 70, 1, 25, trim);
  c.rect(380, 70, 1, 25, trim);
  c.rect(422, 70, 1, 25, trim);
  c.rect(381, 70, 42, 4, shadow);
  c.rect(381, 70, 42, 1, outline);

  for (let i = 0; i < 22; i++) {
    const x = 363 - i;
    c.rect(x, 49 + i, i * 2 + 1, 1, sunny);
    if (i % 3 === 0) c.rect(x, 49 + i, i * 2 + 1, 1, night ? wall : "#eb985f");
    c.rect(363 + i, 49 + i, 44, 1, roof);
    for (let j = 1; j < 44; j += 5) {
      c.rect(363 + i + j, 49 + i, 1, 1, rib);
    }
    c.rect(405 + i, 49 + i, 2, 1, outline);
  }
  c.rect(363, 48, 43, 1, trim);
  c.rect(382, 70, 46, 2, outline);
  c.rect(382, 69, 46, 1, rib);
  for (let i = 0; i < 4; i++) {
    c.line(340, 70 + i, 363, 47 + i, [outline, trim, trim, wood][i]);
    c.line(363, 47 + i, 386, 70 + i, [outline, trim, trim, wood][i]);
  }
  c.rect(360, 59, 7, 6, wood);
  c.rect(361, 60, 5, 4, outline);
  c.rect(361, 62, 5, 1, trim);

  // Door, porch lamp and windows
  c.rect(358, 75, 11, 21, outline);
  c.rect(359, 76, 9, 19, shadow);
  c.rect(360, 77, 7, 8, light);
  c.rect(363, 77, 1, 8, wood);
  c.rect(360, 81, 7, 1, wood);
  c.rect(366, 88, 1, 1, trim);
  c.rect(362, 69, 3, 1, outline);
  c.rect(362, 70, 3, 2, "#fff3bf");
  for (const x of [349, 372, 388, 407]) {
    const w = x < 380 ? 6 : 10;
    c.rect(x - 1, 77, w + 2, 11, outline);
    c.rect(x, 78, w, 9, night || x < 380 ? light : "#678fa1");
    c.rect(x, 78, w, 3, night ? "#ff9b55" : "#43546b");
    c.rect(x + w / 2, 78, 1, 9, outline);
    c.rect(x, 82, w, 1, outline);
    c.rect(x - 1, 87, w + 2, 1, trim);
  }
  for (const x of [322, 339, 431, 444]) {
    c.rect(x, 82, 3, 22, outline);
    c.rect(x, 82, 1, 15, wood);
    c.rect(x, 82, 3, 1, trim);
  }
  // A small skiff tied up alongside.
  c.line(300, 98, 323, 92, wood);
  c.rect(316, 94, 11, 6, outline);
  c.rect(317, 94, 8, 4, shadow);
  c.line(314, 98, 317, 92, trim);
  c.rect(317, 92, 7, 1, trim);
  c.rect(337, 96, 5, 8, outline);
  for (let i = 0; i < 7; i++) {
    c.rect(296 + i, 99 + i, 42 - i, 1, [trim, sunny, roof, outline, shadow, outline, outline][i]);
  }
  c.rect(297, 98, 9, 1, trim);
}
