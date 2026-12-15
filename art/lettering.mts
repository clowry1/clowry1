import type { Canvas } from "./pixels.mts";

// Hand-lettered on an eleven-row grid, with a three-row descender for the y.
const letters: Record<string, string[]> = {
  c: ["0011110", "0111111", "1100011", "1100000", "1100000", "1100011", "0111111", "0011110"],
  o: ["0011100", "0111110", "1100011", "1100011", "1100011", "1100011", "0111110", "0011100"],
  l: ["110", "110", "110", "110", "110", "110", "110", "110", "110", "111", "011"],
  t: [
    "01100",
    "01100",
    "01100",
    "11111",
    "11111",
    "01100",
    "01100",
    "01100",
    "01100",
    "01111",
    "00111",
  ],
  n: ["1101110", "1111111", "1110011", "1100011", "1100011", "1100011", "1100011", "1100011"],
  w: [
    "110000011",
    "110000011",
    "110010011",
    "110111011",
    "110111011",
    "111101111",
    "011101110",
    "011000110",
  ],
  r: ["110111", "111111", "111000", "110000", "110000", "110000", "110000", "110000"],
  y: [
    "1100011",
    "1100011",
    "1100011",
    "1100011",
    "1100011",
    "1100011",
    "1111111",
    "0111011",
    "0000011",
    "1111110",
    "0111100",
  ],
  ".": ["111", "111", "111"],
};

export function signature(canvas: Canvas, x: number, baseline: number, ink: string, accent: string) {
  for (const letter of "colton lowry.") {
    if (letter === " ") {
      x += 9;
      continue;
    }
    const glyph = letters[letter];
    const top = baseline - 2 * (letter === "y" ? 8 : glyph.length);
    glyph.forEach((row, i) => {
      for (let j = 0; j < row.length; j++) {
        if (row[j] === "1") canvas.rect(x + 2 * j, top + 2 * i, 2, 2, letter === "." ? accent : ink);
      }
    });
    x += glyph[0].length * 2 + 3;
  }
}
