// Integer coordinates throughout. Only the final SVG needs to know about display size.
export class Canvas {
  private readonly rows: string[][];

  constructor(width: number, height: number) {
    this.rows = Array.from({ length: height }, () => Array<string>(width).fill(""));
  }

  get(x: number, y: number) {
    return this.rows[y]?.[x] ?? "";
  }

  rect(x: number, y: number, w: number, h: number, ink: string) {
    for (let row = Math.max(0, y); row < y + h && row < this.rows.length; row++) {
      this.rows[row].fill(ink, Math.max(0, x), Math.max(0, x + w));
    }
  }

  line(x: number, y: number, endX: number, endY: number, ink: string) {
    const dx = endX - x,
      dy = endY - y;
    const steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
    for (let i = 0; i <= steps; i++) {
      this.rect(x + Math.round((dx * i) / steps), y + Math.round((dy * i) / steps), 1, 1, ink);
    }
  }

  disc(x: number, y: number, r: number, ink: string) {
    for (let dy = -r; dy <= r; dy++) {
      const half = Math.round(Math.sqrt(r * r - dy * dy));
      this.rect(x - half, y + dy, 2 * half + 1, 1, ink);
    }
  }

  // Merge adjacent pixels into runs, then group runs of the same color into one path.
  paths() {
    const groups = new Map<string, string[]>();
    for (const [y, row] of this.rows.entries()) {
      for (let x = 0; x < row.length; ) {
        const ink = row[x];
        let end = x + 1;
        while (end < row.length && row[end] === ink) end++;
        if (ink) {
          if (!groups.has(ink)) groups.set(ink, []);
          groups.get(ink)!.push(`M${x} ${y}h${end - x}v1H${x}Z`);
        }
        x = end;
      }
    }
    return [...groups].map(([ink, runs]) => `<path fill="${ink}" d="${runs.join("")}"/>`).join("\n");
  }
}

// Repeatable variation for stars, ripples, clouds and grass.
export function random(seed: number) {
  return (limit: number) => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return Math.floor((seed / 2 ** 32) * limit);
  };
}
