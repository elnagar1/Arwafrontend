/** The drawings are laid out on a board of this size and scaled to fit. */
export const WIDTH = 600;
export const HEIGHT = 480;

/** 1 + 2 + 4 + ... + 64, so the first scene's columns can double exactly. Every scene places all of them. */
export const DOTS = 127;

export interface Dot {
  x: number;
  y: number;
  /** Radius. */
  r: number;
  /** Opacity. */
  a: number;
}

export interface Scene {
  /** The chapter's colour; the same hue as in the glossary. */
  hue: number;
  /** Where a dot belongs, this many seconds into the scene. */
  dot(index: number, time: number): Dot;
  /** Lines behind the dots. The caller sets the colour. */
  lines?(ctx: CanvasRenderingContext2D, time: number): void;
  /** The line the scene is about, drawn bold over the dots. */
  highlight?(ctx: CanvasRenderingContext2D, time: number): void;
}

/** 0 before the start, 1 after the end, and smooth in between. */
export function ease(time: number, start: number, end: number): number {
  const x = Math.min(1, Math.max(0, (time - start) / (end - start)));
  return x * x * (3 - 2 * x);
}

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

/** Looks random, but is the same every time. From 0 to 1. */
function noise(seed: number): number {
  const x = Math.sin(seed * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
}

const dot = (x: number, y: number, r = 4.5, a = 1): Dot => ({ x, y, r, a });

/** The index-th of count points spread along the edge of a rectangle. */
function onEdge(index: number, count: number, x: number, y: number, w: number, h: number): Dot {
  let along = (index / count) * 2 * (w + h);
  if (along < w) return dot(x + along, y);
  along -= w;
  if (along < h) return dot(x + w, y + along);
  along -= h;
  if (along < w) return dot(x + w - along, y + h);
  return dot(x, y + h - (along - w));
}

/** The index-th cell of a block of cells, filled row by row. */
function inBlock(index: number, columns: number, rows: number, x: number, y: number, w: number, h: number): [number, number] {
  return [x + ((index % columns) / (columns - 1)) * w, y + (rows > 1 ? (Math.floor(index / columns) / (rows - 1)) * h : 0)];
}

/** Fades something in at the start of its trip and out at the end. */
const trip = (progress: number) => Math.min(1, 6 * progress, 6 * (1 - progress));

/** Chapter 1: Moore's law. Each column has twice the dots of the one before. */
const mooresLaw: Scene = {
  hue: 215,
  dot(index, time) {
    const column = Math.floor(Math.log2(index + 1));
    const place = index + 1 - 2 ** column;
    const grown = ease(time, 0.5 + column * 0.28, 1.3 + column * 0.28);
    return dot(57 + column * 74 + (place % 4) * 14, 425 - Math.floor(place / 4) * 22 * grown, 5);
  },
  lines(ctx) {
    ctx.moveTo(40, 442);
    ctx.lineTo(560, 442);
  }
};

const KEYHOLE = [27, 38, 49];
const LOCK_BODY = Array.from({ length: 88 }, (_, cell) => cell).filter((cell) => !KEYHOLE.includes(cell));

/** Chapter 2: a padlock that closes. */
const padlock: Scene = {
  hue: 352,
  dot(index, time) {
    if (index < LOCK_BODY.length) {
      const [x, y] = inBlock(LOCK_BODY[index], 11, 8, 190, 245, 220, 154);
      return dot(x, y, 5.5);
    }
    const place = index - LOCK_BODY.length;
    const radius = place % 2 ? 64 : 84;
    const leg = 50;
    const arc = Math.PI * radius;
    const lift = 36 * (1 - ease(time, 2.1, 2.5));
    let along = (Math.floor(place / 2) / 20) * (arc + 2 * leg);
    if (along < leg) return dot(300 - radius, 222 - along - lift);
    along -= leg;
    if (along < arc) return dot(300 - radius * Math.cos(along / radius), 222 - leg - radius * Math.sin(along / radius) - lift);
    return dot(300 + radius, 222 - leg + (along - arc) - lift);
  }
};

/** Chapter 3: a browser and a server, with requests going out and responses coming back. */
const clientServer: Scene = {
  hue: 184,
  dot(index, time) {
    if (index < 45) {
      return index < 38 ? onEdge(index, 38, 30, 150, 190, 150) : dot(80 + (index - 38) * 15, 330);
    }
    if (index < 105) {
      const rack = Math.floor((index - 45) / 20);
      const place = (index - 45) % 20;
      const y = 115 + rack * 100;
      return place < 18 ? onEdge(place, 18, 420, y, 150, 44) : dot(444 + (place - 18) * 20, y + 22, 5.5, 0.45 + 0.55 * Math.abs(Math.sin(time * 2 + rack + place)));
    }
    const packet = index - 105;
    const reply = packet % 2 === 1;
    // Packets travel in groups of four.
    const place = Math.floor(packet / 2);
    const progress = (Math.floor(place / 4) / 3 + (place % 4) * 0.07 + time * 0.25) % 1;
    return dot(mix(240, 400, reply ? 1 - progress : progress), reply ? 255 : 205, 4, trip(progress));
  },
  lines(ctx) {
    ctx.moveTo(30, 178);
    ctx.lineTo(220, 178);
  }
};

/** The same page's blocks, as [count, columns, rows, wide screen's box, phone's box]. */
const PAGE: [number, number, number, number[], number[]][] = [
  [16, 16, 1, [118, 102, 364, 0], [242, 78, 116, 0]],
  [40, 8, 5, [118, 145, 165, 100], [242, 108, 116, 72]],
  [39, 13, 3, [318, 155, 164, 80], [242, 212, 116, 40]],
  [16, 8, 2, [118, 300, 165, 50], [242, 286, 116, 26]],
  [16, 8, 2, [318, 300, 164, 50], [242, 346, 116, 26]]
];
const toPhone = (time: number) => ease(time, 2.8, 3.8);

/** Chapter 4: responsive design. A page rearranges itself to fit a phone. */
const responsivePage: Scene = {
  hue: 268,
  dot(index, time) {
    let place = index;
    for (const [count, columns, rows, wide, phone] of PAGE) {
      if (place < count) {
        const box = wide.map((value, side) => mix(value, phone[side], toPhone(time)));
        const [x, y] = inBlock(place, columns, rows, box[0], box[1], box[2], box[3]);
        return dot(x, y, mix(5, 3.6, toPhone(time)));
      }
      place -= count;
    }
    return dot(300, 240, 0, 0);
  },
  lines(ctx, time) {
    const narrow = toPhone(time);
    ctx.roundRect(mix(90, 216, narrow), mix(70, 46, narrow), mix(420, 168, narrow), mix(320, 370, narrow), mix(12, 24, narrow));
  }
};

const ROWS = 11;

/** Chapter 5: untidy data lines up, and the outliers are dropped. */
const cleaning: Scene = {
  hue: 36,
  dot(index, time) {
    const tidy = ease(time, 2.2 + noise(index) * 0.5, 3.2 + noise(index) * 0.5);
    const x = 60 + noise(index + 300) * 480 + Math.sin(time * 1.3 + index) * 4;
    const y = 60 + noise(index + 700) * 360 + Math.cos(time * 1.1 + index) * 4;
    if (index >= ROWS * ROWS) {
      const gone = ease(time, 1.5, 2.3);
      return dot(x, y + gone * 60, 9, 1 - gone);
    }
    const [cellX, cellY] = inBlock(index, ROWS, ROWS, 130, 80, 340, 320);
    return dot(mix(x, cellX, tidy), mix(y, cellY, tidy), 5);
  },
  lines(ctx, time) {
    const length = 380 * ease(time, 3.2, 4);
    for (let row = 0; row < ROWS - 1; row++) {
      ctx.moveTo(110, 96 + row * 32);
      ctx.lineTo(110 + length, 96 + row * 32);
    }
  }
};

/** Chapter 6: the regression line that fits the points. */
const regression: Scene = {
  hue: 146,
  dot(index) {
    const across = (index + 0.5) / DOTS;
    const error = (noise(index + 50) + noise(index + 90) + noise(index + 130) - 1.5) * 90;
    return dot(95 + across * 430, 372 - across * 255 + error, 4.5);
  },
  lines(ctx) {
    ctx.moveTo(70, 50);
    ctx.lineTo(70, 425);
    ctx.lineTo(550, 425);
  },
  highlight(ctx, time) {
    const drawn = ease(time, 1.5, 3);
    if (drawn > 0) {
      ctx.moveTo(85, 378);
      ctx.lineTo(mix(85, 540, drawn), mix(378, 108, drawn));
    }
  }
};

const LAYERS = [3, 5, 5, 3];
const NODES = LAYERS.flatMap((size, layer) =>
  Array.from({ length: size }, (_, place) => ({ layer, x: 90 + layer * 140, y: 240 + (place - (size - 1) / 2) * 80 })));
const inLayer = (layer: number, pick: number) => {
  const nodes = NODES.filter((node) => node.layer === layer);
  return nodes[Math.floor(pick * nodes.length)];
};

/** Chapter 7: a neural network, with signals crossing it. */
const network: Scene = {
  hue: 318,
  dot(index, time) {
    if (index < NODES.length * 7) {
      const node = NODES[Math.floor(index / 7)];
      const petal = index % 7;
      const angle = (petal * Math.PI) / 3 + time * 0.4;
      return petal === 6 ? dot(node.x, node.y, 5) : dot(node.x + 15 * Math.cos(angle), node.y + 15 * Math.sin(angle), 4);
    }
    const travelled = time * 0.3 + noise(index);
    const run = Math.floor(travelled);
    const along = (travelled - run) * 3;
    const layer = Math.floor(along);
    const from = inLayer(layer, noise(index * 31 + run * 7 + layer));
    const to = inLayer(layer + 1, noise(index * 31 + run * 7 + layer + 1));
    return dot(mix(from.x, to.x, along - layer), mix(from.y, to.y, along - layer), 5, trip(along / 3));
  },
  lines(ctx) {
    for (const from of NODES) {
      for (const to of NODES) {
        if (to.layer === from.layer + 1) {
          ctx.moveTo(from.x + 22, from.y);
          ctx.lineTo(to.x - 22, to.y);
        }
      }
    }
  }
};

/** One per chapter, in the book's order. */
export const SCENES: Scene[] = [mooresLaw, padlock, clientServer, responsivePage, cleaning, regression, network];
