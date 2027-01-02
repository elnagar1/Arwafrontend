type Ctx = CanvasRenderingContext2D;

/** The ground is at y = 0 and up is negative. A person is about 80 units tall. */
export interface Rect { x: number; y: number; w: number; h: number; }

export interface World {
  /** Solid from every side. */
  solids: Rect[];
  ground: Rect[];
  /** Can be jumped onto from below. */
  ledges: Rect[];
  people: { x: number; y: number }[];
  crawlers: { from: number; to: number }[];
  bits: { x: number; y: number }[];
  /** Left edge of the place where the bug waits. */
  arena: number;
  gate: number;
  end: number;
}

/** Narrow enough to fit on a phone. */
export const ARENA_WIDTH = 360;

/** Lays out a stage: something to get past, then somebody to meet, until the gate. */
export function buildWorld(people: number, seed: number): World {
  const world: World = { solids: [], ground: [], ledges: [], people: [], crawlers: [], bits: [], arena: 0, gate: 0, end: 0 };
  let x = 250;
  let groundFrom = -400;
  const pit = (from: number, width: number) => {
    world.ground.push({ x: groundFrom, y: 0, w: from - groundFrom, h: 400 });
    groundFrom = from + width;
  };
  const arc = (from: number, width: number, height: number) => {
    for (let i = 0; i < 4; i++) world.bits.push({ x: from + (width * i) / 3, y: -52 - height * Math.sin((Math.PI * (i + 0.5)) / 4) });
  };

  for (let i = 0; i < people; i++) {
    switch ((seed + i) % 5) {
      case 0: // Crates to climb
        world.solids.push({ x: x + 20, y: -42, w: 42, h: 42 }, { x: x + 62, y: -84, w: 42, h: 84 });
        arc(x + 20, 130, 90);
        x += 210;
        break;
      case 1: // A gap
        pit(x + 40, 95);
        arc(x + 30, 115, 75);
        x += 250;
        break;
      case 2: // Somebody's bug on the loose
        world.crawlers.push({ from: x + 20, to: x + 200 });
        arc(x + 50, 110, 60);
        x += 290;
        break;
      case 3: // A wide gap with a step in the middle
        pit(x + 30, 250);
        world.ledges.push({ x: x + 95, y: -40, w: 120, h: 14 });
        arc(x + 115, 80, 70);
        x += 380;
        break;
      case 4: // The person is up there
        world.solids.push({ x: x + 20, y: -42, w: 42, h: 42 });
        world.ledges.push({ x: x + 95, y: -88, w: 170, h: 14 });
        arc(x + 10, 90, 70);
        world.people.push({ x: x + 205, y: -88 });
        x += 330;
        continue;
    }
    world.people.push({ x, y: 0 });
    x += 90;
  }
  world.arena = x + 60;
  world.gate = world.arena + ARENA_WIDTH + 90;
  world.end = world.gate + 560;
  world.ground.push({ x: groundFrom, y: 0, w: world.end + 400 - groundFrom, h: 400 });
  return world;
}

export interface Colors { sky: string; far: string; near: string; detail: string; soil: string; edge: string; pit: string; }

export function colorsFor(hue: number, light: boolean): Colors {
  const hsl = (s: number, l: number) => `hsl(${hue} ${s}% ${l}%)`;
  return light
    ? { sky: hsl(60, 93), far: hsl(42, 86), near: hsl(38, 77), detail: hsl(55, 93), soil: hsl(28, 34), edge: hsl(42, 50), pit: hsl(30, 22) }
    : { sky: hsl(34, 12), far: hsl(30, 17), near: hsl(28, 24), detail: hsl(55, 46), soil: hsl(22, 30), edge: hsl(42, 46), pit: hsl(40, 5) };
}

/** Width of one repeating piece of the background. */
export const TILE = 300;

const noise = (n: number) => {
  const value = Math.sin(n * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

/** One piece of a chapter's background, standing on the ground between x and x + TILE. */
export function drawTile(ctx: Ctx, chapter: number, index: number, x: number, colors: Colors, time: number): void {
  const box = (bx: number, by: number, w: number, h: number, color: string, r: number | number[] = 0) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x + bx, by, w, h, r);
    ctx.fill();
  };
  const dot = (cx: number, cy: number, r: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x + cx, cy, r, 0, 2 * Math.PI);
    ctx.fill();
  };
  ctx.strokeStyle = colors.near;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const at = (n: number) => noise(index * 13 + n);

  switch (chapter) {
    case 1: // A connected city
      for (let i = 0; i < 3; i++) {
        const height = 130 + at(i) * 190;
        const left = 8 + i * 98;
        box(left, -height, 78, height, i % 2 ? colors.far : colors.near, [6, 6, 0, 0]);
        for (let row = 0; row < Math.floor(height / 34) - 1; row++) {
          for (let col = 0; col < 3; col++) {
            if (at(i * 40 + row * 3 + col) > 0.45) box(left + 13 + col * 20, -height + 18 + row * 32, 11, 15, colors.detail, 2);
          }
        }
        if (i === 1) {
          ctx.beginPath();
          ctx.moveTo(x + left + 39, -height);
          ctx.lineTo(x + left + 39, -height - 44);
          for (const r of [13, 24]) {
            ctx.moveTo(x + left + 39 + r * Math.cos(-0.7), -height - 44 + r * Math.sin(-0.7));
            ctx.arc(x + left + 39, -height - 44, r, -0.7, 0.7);
          }
          ctx.stroke();
        }
      }
      break;
    case 2: // A vault of servers
      for (const left of [10, 205]) {
        box(left, -230, 84, 230, colors.near, 6);
        for (let row = 0; row < 7; row++) {
          box(left + 9, -220 + row * 31, 66, 23, colors.far, 3);
          dot(left + 20, -208 + row * 31, 3.5, Math.sin(time * 3 + index + row * 1.9) > 0 ? colors.detail : colors.near);
          box(left + 34, -210 + row * 31, 32, 4, colors.near, 2);
        }
      }
      ctx.lineWidth = 11;
      ctx.strokeStyle = colors.far;
      ctx.beginPath();
      ctx.arc(x + 150, -178, 21, Math.PI, 0);
      ctx.lineTo(x + 171, -155);
      ctx.moveTo(x + 129, -178);
      ctx.lineTo(x + 129, -155);
      ctx.stroke();
      box(117, -160, 66, 56, colors.far, 8);
      dot(150, -138, 7, colors.sky);
      box(147, -136, 6, 15, colors.sky, 2);
      break;
    case 3: // Pages wired together
      for (let i = 0; i < 2; i++) {
        const top = -300 + at(i) * 70 + i * 60 + Math.sin(time * 0.8 + index + i) * 5;
        const left = 14 + i * 150;
        ctx.beginPath();
        ctx.moveTo(x + left + 62, top + 92);
        ctx.bezierCurveTo(x + left + 62, top + 160, x + left + 100, -90, x + left + 100, 0);
        ctx.stroke();
        box(left, top, 124, 94, i ? colors.far : colors.near, 8);
        for (const c of [0, 1, 2]) dot(left + 13 + c * 11, top + 11, 3, colors.sky);
        box(left + 7, top + 22, 110, 64, colors.sky, 4);
        box(left + 15, top + 31, 42, 46, colors.far, 3);
        for (const line of [0, 1, 2]) box(left + 65, top + 33 + line * 16, 44 - line * 9, 6, colors.detail, 3);
      }
      break;
    case 4: // A design studio
      box(20, -250, 150, 190, colors.near, 6);
      box(29, -241, 132, 172, colors.sky, 3);
      dot(66, -198, 21, colors.far);
      box(98, -220, 52, 44, colors.detail, 4);
      for (const line of [0, 1, 2]) box(42, -156 + line * 22, 106 - line * 22, 9, colors.far, 4);
      ctx.beginPath();
      ctx.moveTo(x + 50, -60);
      ctx.lineTo(x + 32, 0);
      ctx.moveTo(x + 140, -60);
      ctx.lineTo(x + 158, 0);
      ctx.stroke();
      box(208, -150, 70, 150, colors.far, 12);
      box(214, -138, 58, 122, colors.sky, 4);
      box(221, -131, 44, 36, colors.detail, 3);
      for (const line of [0, 1, 2]) box(221, -86 + line * 18, 44, 9, colors.far, 3);
      break;
    case 5: // Stores of data
      for (let i = 0; i < 2; i++) {
        const layers = 2 + Math.floor(at(i) * 3);
        for (let layer = 0; layer < layers; layer++) {
          const left = 12 + i * 110;
          const top = -(layer + 1) * 52;
          box(left, top, 92, 46, i ? colors.far : colors.near, 9);
          for (const c of [0, 1]) dot(left + 16 + c * 14, top + 23, 4, colors.detail);
        }
      }
      box(226, -210, 66, 210, colors.near, 5);
      for (let row = 0; row < 7; row++) {
        for (let col = 0; col < 3; col++) box(232 + col * 19, -203 + row * 29, 15, 22, at(row * 3 + col) > 0.8 ? colors.detail : colors.sky, 2);
      }
      break;
    case 6: // Hills made of a bar chart
      for (let i = 0; i < 6; i++) {
        const height = 60 + 110 * (0.5 + 0.5 * Math.sin(index * 2.1 + i * 0.55)) + at(i) * 50;
        box(6 + i * 50, -height, 38, height, i % 2 ? colors.far : colors.near, [5, 5, 0, 0]);
      }
      ctx.strokeStyle = colors.detail;
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) ctx.lineTo(x + i * 50, -250 - 30 * Math.sin(index * 2.1 + i * 0.55 + 0.6) * Math.sin((Math.PI * i) / 6));
      ctx.stroke();
      break;
    case 7: { // A network thinking
      const layers = [[-70, -160, -250], [-45, -115, -195, -275], [-80, -170, -260]];
      ctx.lineWidth = 2;
      ctx.beginPath();
      layers.forEach((layer, l) => {
        for (const from of layer) for (const to of layers[(l + 1) % 3]) {
          ctx.moveTo(x + 50 + l * 100, from);
          ctx.lineTo(x + 150 + l * 100, to);
        }
      });
      ctx.stroke();
      layers.forEach((layer, l) => layer.forEach((cy, n) => dot(50 + l * 100, cy, 15, Math.sin(time * 2 - l * 1.4 + n * 2 + index) > 0.6 ? colors.detail : colors.near)));
      break;
    }
  }
}
