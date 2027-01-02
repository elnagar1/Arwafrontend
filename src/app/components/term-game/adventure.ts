import { HEROES, PEOPLE, drawBug, drawCrawler, drawPerson } from './people';
import { ARENA_WIDTH, Colors, Rect, TILE, World, buildWorld, colorsFor, drawTile } from './world';

const STEP = 1 / 60;
const SPEED = 235;
const GRAVITY = 1900;
const JUMP = 620;
const HERO_W = 26;
const HERO_H = 76;
const BLOCK = { w: 104, h: 54, y: -194 };
/** The least of the world that is always visible, in world units. */
const VIEW_W = 360;
const VIEW_H = 452;

export type Key = 'left' | 'right' | 'jump';

export interface AdventureEvents {
  /** The hero walked up to person number `index`; the world waits for resume(). */
  met(index: number): void;
  /** Reached the gate while some people are still waiting to be met. */
  missing(count: number): void;
  /** Everyone is met and the bug blocks the way: time for ask(). */
  challenged(): void;
  /** Hit an answer block. Returns whether it was the right one. */
  hit(index: number): boolean;
  /** The blow landed; ask() again or call defeat(). */
  landed(): void;
  finished(): void;
}

interface Block { label: string; state: 'open' | 'wrong' | 'flying'; bump: number; }
interface Spark { x: number; y: number; vx: number; vy: number; life: number; color: string; }

/** The game itself: the world, its physics and its drawing. Knows nothing about terms. */
export class Adventure {
  private ctx: CanvasRenderingContext2D;
  private frame = 0;
  private lastTick = 0;
  private owed = 0;
  private visible = false;
  private observers: { disconnect(): void }[];

  private world: World = buildWorld(3, 0);
  private cast: number[] = [];
  private chapter = 1;
  private colors: Colors = colorsFor(215, false);
  private light = false;
  private look = HEROES[0].look;

  private mode: 'waiting' | 'playing' | 'talking' | 'finished' = 'waiting';
  private time = 0;
  private keys = { left: false, right: false };
  private hero = { x: 90, y: 0, vx: 0, vy: 0, facing: 1 as 1 | -1, stride: 0, walking: 0, grounded: true, safeX: 90, hurt: 0 };
  private camera = 0;
  private met = new Set<number>();
  private talkingTo = -1;
  private crawlers: { x: number; facing: number; squashed: number }[] = [];
  private taken = new Set<number>();
  private sparks: Spark[] = [];

  private fighting = false;
  private warned = false;
  private blocks: Block[] = [];
  private bug = { x: 0, y: 0, hurt: 0, laugh: 0, beaten: 0 };
  private flight = 0;
  private gateOpen = 0;

  constructor(private canvas: HTMLCanvasElement, private events: AdventureEvents) {
    this.ctx = canvas.getContext('2d')!;
    const resized = new ResizeObserver(() => {
      const sharpness = Math.min(2, devicePixelRatio);
      canvas.width = canvas.clientWidth * sharpness;
      canvas.height = canvas.clientHeight * sharpness;
      this.moveCamera(1);
      this.draw();
    });
    // No work while it is scrolled away.
    const seen = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      cancelAnimationFrame(this.frame);
      this.lastTick = 0;
      if (this.visible) this.frame = requestAnimationFrame((now) => this.tick(now));
    });
    resized.observe(canvas);
    seen.observe(canvas);
    this.observers = [resized, seen];
  }

  destroy(): void {
    cancelAnimationFrame(this.frame);
    this.observers.forEach((observer) => observer.disconnect());
  }

  dress(hero: string): void {
    this.look = (HEROES.find(({ id }) => id === hero) ?? HEROES[0]).look;
  }

  paint(hue: number, light: boolean): void {
    this.light = light;
    this.colors = colorsFor(hue, light);
  }

  /** Builds a stage and shows it, with the hero waiting at its start. `cast` are indexes into PEOPLE. */
  load(chapter: number, seed: number, cast: number[]): void {
    this.chapter = chapter;
    this.cast = cast;
    this.world = buildWorld(cast.length, seed);
    this.mode = 'waiting';
    this.hero = { x: 90, y: 0, vx: 0, vy: 0, facing: 1, stride: 0, walking: 0, grounded: true, safeX: 90, hurt: 0 };
    this.met.clear();
    this.taken.clear();
    this.talkingTo = -1;
    this.crawlers = this.world.crawlers.map(({ from, to }) => ({ x: (from + to) / 2, facing: -1, squashed: 0 }));
    this.sparks = [];
    this.fighting = this.warned = false;
    this.blocks = [];
    this.bug = { x: this.world.arena + ARENA_WIDTH / 2, y: -268, hurt: 0, laugh: 0, beaten: 0 };
    this.flight = this.gateOpen = 0;
    this.release();
    this.moveCamera(1);
  }

  play(): void {
    this.mode = 'playing';
  }

  press(key: Key, down: boolean): void {
    if (key !== 'jump') this.keys[key] = down;
    else if (down && this.mode === 'playing' && this.hero.grounded) {
      this.hero.vy = -JUMP;
      this.hero.grounded = false;
    } else if (!down && this.hero.vy < -260) {
      this.hero.vy = -260; // A short press is a small hop.
    }
  }

  release(): void {
    this.keys = { left: false, right: false };
  }

  /** After a conversation. */
  resume(): void {
    if (this.mode !== 'talking') return;
    this.talkingTo = -1;
    this.mode = 'playing';
  }

  ask(labels: string[]): void {
    this.fighting = true;
    this.blocks = labels.map((label) => ({ label, state: 'open', bump: 0 }));
  }

  defeat(): void {
    this.blocks = [];
    this.fighting = false;
    this.bug.beaten = 0.01;
  }

  private tick(now: number): void {
    // After a hidden tab comes back, carry on from where it was.
    this.owed += this.lastTick ? Math.min(0.1, (now - this.lastTick) / 1000) : 0;
    this.lastTick = now;
    while (this.owed >= STEP) {
      this.owed -= STEP;
      this.step();
    }
    this.draw();
    this.frame = requestAnimationFrame((next) => this.tick(next));
  }

  private step(): void {
    this.time += STEP;
    if (this.mode === 'playing') {
      this.moveHero();
      this.meetPeople();
      this.meetCrawlers();
      this.guardGate();
    } else if (!this.hero.grounded || this.mode === 'finished') {
      this.fall();
    }
    if (this.mode === 'talking') {
      // Stand face to face rather than on each other's toes.
      const place = this.world.people[this.talkingTo].x - this.hero.facing * 50;
      this.hero.x += (place - this.hero.x) * 0.15;
    }
    if (this.mode !== 'playing') this.hero.walking = Math.max(0, this.hero.walking - STEP * 6);
    this.moveBug();
    for (const spark of this.sparks) {
      spark.x += spark.vx * STEP;
      spark.y += spark.vy * STEP;
      spark.vy += 700 * STEP;
      spark.life -= STEP * 1.5;
    }
    this.sparks = this.sparks.filter(({ life }) => life > 0);
    this.moveCamera(0.1);
  }

  private moveHero(): void {
    const { hero, keys, world } = this;
    hero.hurt = Math.max(0, hero.hurt - STEP);
    const way = Number(keys.right) - Number(keys.left);
    // Right after bumping into a bug the push wins over the keys.
    if (hero.hurt < 0.8) hero.vx += (way * SPEED - hero.vx) * (hero.grounded ? 0.3 : 0.16);
    if (way) hero.facing = way as 1 | -1;
    hero.walking += ((way ? 1 : 0) - hero.walking) * 0.2;
    hero.stride += Math.abs(hero.vx) * STEP * 0.052;

    hero.x += hero.vx * STEP;
    for (const solid of world.solids) {
      if (this.touches(solid)) hero.x = hero.vx > 0 ? solid.x - HERO_W / 2 : solid.x + solid.w + HERO_W / 2;
    }
    for (const piece of world.ground) {
      if (hero.y > 1 && this.touches(piece)) hero.x = hero.x < piece.x + piece.w / 2 ? piece.x - HERO_W / 2 : piece.x + piece.w + HERO_W / 2;
    }
    let most = world.end;
    if (this.met.size < world.people.length) most = world.arena;
    else if (this.gateOpen < 1) most = world.arena + ARENA_WIDTH - 14;
    hero.x = Math.min(most, Math.max(this.fighting ? world.arena + 14 : 20, hero.x));
    if (hero.x === world.arena && !this.warned && most === world.arena) {
      this.warned = true;
      this.events.missing(world.people.length - this.met.size);
    } else if (hero.x < world.arena - 60) {
      this.warned = false;
    }

    this.fall();
    if (hero.y > 200) {
      hero.x = hero.safeX;
      hero.y = -30;
      hero.vx = hero.vy = 0;
      hero.hurt = 1;
      hero.grounded = false;
    }

    world.bits.forEach((bit, index) => {
      if (!this.taken.has(index) && Math.abs(bit.x - hero.x) < 24 && bit.y > hero.y - HERO_H - 10 && bit.y < hero.y + 8) {
        this.taken.add(index);
        this.burst(bit.x, bit.y, 5, this.colors.detail);
      }
    });
    if (this.gateOpen >= 1 && hero.x > world.gate + 125) {
      this.mode = 'finished';
      this.release();
      hero.facing = -1;
      hero.vx = 0;
      this.burst(hero.x, -120, 40, '');
      this.events.finished();
    }
  }

  /** Gravity, and whatever is under the feet or over the head. */
  private fall(): void {
    const { hero, world } = this;
    const before = hero.y;
    hero.vy = Math.min(900, hero.vy + GRAVITY * STEP);
    hero.y += hero.vy * STEP;
    hero.grounded = false;
    const overlaps = (rect: Rect) => hero.x + HERO_W / 2 > rect.x && hero.x - HERO_W / 2 < rect.x + rect.w;
    const land = (top: number) => {
      hero.y = top;
      hero.vy = 0;
      hero.grounded = true;
    };
    for (const rect of [...world.solids, ...world.ledges, ...world.ground]) {
      if (hero.vy >= 0 && overlaps(rect) && before <= rect.y + 0.5 && hero.y >= rect.y) land(rect.y);
    }
    if (hero.grounded && hero.y === 0) {
      // Somewhere with ground on both sides to come back to after a fall.
      const piece = world.ground.find((rect) => hero.x > rect.x + 40 && hero.x < rect.x + rect.w - 40);
      if (piece) hero.safeX = hero.x;
    }
    const head = BLOCK.y + BLOCK.h;
    if (hero.vy < 0 && before - HERO_H >= head && hero.y - HERO_H < head) this.bump();
  }

  private touches(rect: Rect): boolean {
    const { x, y } = this.hero;
    return x + HERO_W / 2 > rect.x && x - HERO_W / 2 < rect.x + rect.w && y > rect.y + 0.5 && y - HERO_H < rect.y + rect.h;
  }

  private blockX(index: number): number {
    return this.world.arena + ARENA_WIDTH / 2 + (index - (this.blocks.length - 1) / 2) * (BLOCK.w + 8);
  }

  /** The head reached the height of the answer blocks. */
  private bump(): void {
    const index = this.blocks.findIndex((_, i) => Math.abs(this.hero.x - this.blockX(i)) <= BLOCK.w / 2 + 4);
    const block = this.blocks[index];
    if (!block) return;
    this.hero.y = BLOCK.y + BLOCK.h + HERO_H;
    this.hero.vy = 60;
    block.bump = 1;
    if (block.state !== 'open' || this.flight) return;
    if (this.events.hit(index)) {
      block.state = 'flying';
      this.flight = 0.001;
    } else {
      block.state = 'wrong';
      this.bug.laugh = 1.4;
    }
  }

  private meetPeople(): void {
    const { hero, world } = this;
    const index = world.people.findIndex((person, i) => !this.met.has(i) && Math.abs(person.x - hero.x) < 56 && hero.y < person.y + 24 && hero.y > person.y - 130);
    if (index < 0) return;
    this.met.add(index);
    this.talkingTo = index;
    this.mode = 'talking';
    hero.vx = 0;
    hero.facing = world.people[index].x >= hero.x ? 1 : -1;
    this.release();
    this.burst(world.people[index].x, world.people[index].y - 90, 10, '');
    this.events.met(index);
  }

  private meetCrawlers(): void {
    const { hero, world } = this;
    this.crawlers.forEach((crawler, index) => {
      if (crawler.squashed) return;
      const { from, to } = world.crawlers[index];
      crawler.x += crawler.facing * 55 * STEP;
      if (crawler.x < from || crawler.x > to) crawler.facing = crawler.x < from ? 1 : -1;
      if (Math.abs(crawler.x - hero.x) > 28 || hero.y < -26 || hero.hurt) return;
      if (hero.vy > 60) {
        crawler.squashed = this.time;
        hero.vy = -380;
        hero.grounded = false;
        this.burst(crawler.x, -14, 12, '#e11d48');
      } else {
        hero.hurt = 1;
        hero.vx = hero.x < crawler.x ? -300 : 300;
        hero.vy = -260;
        hero.grounded = false;
      }
    });
  }

  private guardGate(): void {
    if (!this.fighting && !this.bug.beaten && this.met.size === this.world.people.length && this.hero.x > this.world.arena + 60) {
      this.fighting = true;
      this.events.challenged();
    }
  }

  private moveBug(): void {
    const { bug, world } = this;
    bug.hurt = Math.max(0, bug.hurt - STEP * 1.4);
    bug.laugh = Math.max(0, bug.laugh - STEP);
    this.blocks.forEach((block) => (block.bump = Math.max(0, block.bump - STEP * 5)));
    if (this.flight) {
      this.flight += STEP * 2.6;
      if (this.flight >= 1 && !bug.hurt && this.blocks.some(({ state }) => state === 'flying')) {
        this.burst(bug.x, bug.y, 18, '#f59e0b');
        bug.hurt = 1;
        this.blocks = this.blocks.filter(({ state }) => state !== 'flying').map((block) => ({ ...block, state: 'wrong' }));
      }
      // A breath before the next question.
      if (this.flight >= 4) {
        this.flight = 0;
        this.events.landed();
      }
    }
    if (bug.beaten) {
      bug.beaten += STEP;
      bug.x += 190 * STEP;
      bug.y = -268 - 260 * bug.beaten + 420 * bug.beaten ** 2;
      if (bug.beaten > 0.8) this.gateOpen = Math.min(1, this.gateOpen + STEP * 1.5);
    } else if (this.mode === 'waiting') {
      // Hangs around the start, so there is somebody to dislike before playing.
      const { width } = this.view();
      bug.x = this.camera + Math.min(width * 0.72, 620) + Math.sin(this.time * 0.9) * 26;
      bug.y = -150 + Math.sin(this.time * 2.1) * 12;
    } else {
      const home = world.arena + ARENA_WIDTH / 2;
      bug.x += (home + Math.sin(this.time * 0.9) * 34 - bug.x) * 0.02;
      bug.y += (-268 + Math.sin(this.time * 2.1) * 9 - bug.y) * 0.04;
    }
  }

  private burst(x: number, y: number, count: number, color: string): void {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const speed = 60 + Math.random() * 200;
      this.sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 120, life: 1, color: color || ['#f59e0b', '#e11d48', '#0ea5e9', '#16a34a'][i % 4] });
    }
  }

  private view(): { scale: number; width: number; height: number } {
    const scale = Math.min(this.canvas.width / VIEW_W, this.canvas.height / VIEW_H) || 1;
    return { scale, width: this.canvas.width / scale, height: this.canvas.height / scale };
  }

  private moveCamera(share: number): void {
    const { width } = this.view();
    const { arena, end } = this.world;
    const inArena = this.hero.x > arena && this.gateOpen < 1;
    const aim = inArena ? arena + (ARENA_WIDTH - width) / 2 : this.hero.x - width * 0.38;
    const target = Math.min(end - width, Math.max(0, aim));
    this.camera += (target - this.camera) * share;
  }

  private draw(): void {
    const { ctx, canvas, colors, world, hero, time } = this;
    if (!canvas.width) return;
    const { scale, width, height } = this.view();
    const soil = 56;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = colors.sky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // The background moves slower than the ground.
    ctx.setTransform(scale, 0, 0, scale, 0, (height - soil) * scale);
    const drift = this.camera * 0.35;
    for (let i = Math.floor(drift / TILE); i * TILE - drift < width; i++) drawTile(ctx, this.chapter, i, i * TILE - drift, colors, time);

    ctx.setTransform(scale, 0, 0, scale, -this.camera * scale, (height - soil) * scale);
    const from = this.camera - 120;
    const to = this.camera + width + 120;
    ctx.fillStyle = colors.pit;
    ctx.fillRect(from, 0, to - from, soil);
    for (const piece of world.ground) {
      const left = Math.max(piece.x, from);
      const right = Math.min(piece.x + piece.w, to);
      if (right <= left) continue;
      ctx.fillStyle = colors.soil;
      ctx.fillRect(left, 0, right - left, soil);
      ctx.fillStyle = colors.edge;
      ctx.fillRect(left, 0, right - left, 9);
    }
    for (const ledge of world.ledges) this.box(ledge.x, ledge.y, ledge.w, ledge.h, colors.edge, 5);
    for (const crate of world.solids) {
      this.box(crate.x, crate.y, crate.w, crate.h, '#a16207', 3);
      ctx.strokeStyle = '#713f12';
      ctx.lineWidth = 3;
      for (let top = crate.y; top < crate.y + crate.h; top += 42) {
        ctx.strokeRect(crate.x + 1.5, top + 1.5, 39, 39);
        ctx.beginPath();
        ctx.moveTo(crate.x + 4, top + 38);
        ctx.lineTo(crate.x + 38, top + 4);
        ctx.stroke();
      }
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const font = getComputedStyle(canvas).fontFamily;
    ctx.font = `800 19px ${font}`;
    ctx.fillStyle = this.light ? colors.soil : '#fde68a';
    world.bits.forEach((bit, index) => {
      if (!this.taken.has(index)) ctx.fillText(String(index % 2), bit.x, bit.y + Math.sin(time * 3 + index) * 3);
    });

    this.drawGate(world.gate);
    world.people.forEach((person, index) => {
      const met = this.met.has(index);
      const near = Math.abs(hero.x - person.x) < 260;
      drawPerson(ctx, person.x, person.y, PEOPLE[this.cast[index]], {
        time: time + index * 1.3, facing: hero.x < person.x ? -1 : 1, waving: this.talkingTo === index || (!met && near)
      });
      if (!met) {
        const y = person.y - 104 + Math.sin(time * 4) * 4;
        this.box(person.x - 13, y - 13, 26, 26, '#facc15', 8);
        ctx.fillStyle = '#1c1917';
        ctx.font = `800 18px ${font}`;
        ctx.fillText('!', person.x, y + 1);
      }
    });
    this.crawlers.forEach(({ x, facing, squashed }) => {
      if (!squashed || time - squashed < 0.6) drawCrawler(ctx, x, 0, facing, time, squashed > 0);
    });

    this.drawBlocks(font);
    const { bug } = this;
    if (bug.beaten < 2) drawBug(ctx, bug.x, bug.y, time, bug.hurt, bug.laugh > 0, bug.beaten > 0);
    // Blinks for a moment after a fall or a bump.
    if (!hero.hurt || Math.floor(time * 12) % 2) {
      drawPerson(ctx, hero.x, hero.y, this.look, {
        time, facing: hero.facing, stride: hero.stride, walking: hero.walking, inAir: !hero.grounded, cheering: this.mode === 'finished', waving: this.mode === 'waiting' && time % 6 < 1.6
      });
    }
    for (const spark of this.sparks) {
      ctx.globalAlpha = Math.min(1, spark.life * 2);
      ctx.fillStyle = spark.color;
      ctx.fillRect(spark.x - 3, spark.y - 3, 6, 6);
    }
    ctx.globalAlpha = 1;
  }

  private box(x: number, y: number, w: number, h: number, color: string, r: number): void {
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.roundRect(x, y, w, h, r);
    this.ctx.fill();
  }

  private drawGate(x: number): void {
    const { ctx, gateOpen } = this;
    this.box(x - 12, -150, 84, 150, '#475569', 8);
    this.box(x, -138, 60, 138, '#0f172a', 4);
    // The door slides up into the frame.
    const door = 138 * (1 - gateOpen);
    if (door > 1) {
      this.box(x, -138, 60, door, '#94a3b8', 3);
      if (door > 90) {
        this.box(x + 19, -82, 22, 18, '#334155', 3);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(x + 30, -82, 7, Math.PI, 0);
        ctx.stroke();
      }
    }
    this.box(x + 14, -147, 32, 5, gateOpen >= 1 ? '#22c55e' : '#ef4444', 2);
  }

  private drawBlocks(font: string): void {
    const { ctx, bug } = this;
    this.blocks.forEach((block, index) => {
      let x = this.blockX(index);
      let y = BLOCK.y - Math.sin(block.bump * Math.PI) * 10;
      let size = 1;
      if (block.state === 'flying') {
        const way = Math.min(1, this.flight) ** 2;
        x += (bug.x - x) * way;
        y += (bug.y - y) * way;
        size = 1 - way * 0.5;
      } else if (block.state === 'wrong') {
        ctx.globalAlpha = 0.35;
      }
      ctx.save();
      ctx.translate(x, y + BLOCK.h / 2);
      ctx.scale(size, size);
      this.box(-BLOCK.w / 2, -BLOCK.h / 2 + 4, BLOCK.w, BLOCK.h, '#92400e', 8);
      this.box(-BLOCK.w / 2, -BLOCK.h / 2, BLOCK.w, BLOCK.h, '#fbbf24', 8);
      ctx.fillStyle = '#1c1917';
      const { lines, height } = this.fit(block.label, font);
      lines.forEach((line, i) => ctx.fillText(line, 0, (i - (lines.length - 1) / 2) * height + 1));
      ctx.restore();
      ctx.globalAlpha = 1;
    });
  }

  /** Breaks a label into lines at the largest size that fits its block. */
  private fit(label: string, font: string): { lines: string[]; height: number } {
    const { ctx } = this;
    for (let size = 15; ; size--) {
      ctx.font = `700 ${size}px ${font}`;
      const lines: string[] = [];
      for (const word of label.split(' ')) {
        const longer = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
        if (lines.length && ctx.measureText(longer).width <= BLOCK.w - 10) lines[lines.length - 1] = longer;
        else lines.push(word);
      }
      const height = size * 1.25;
      const fits = lines.length * height <= BLOCK.h - 4 && lines.every((line) => ctx.measureText(line).width <= BLOCK.w - 8);
      if (fits || size <= 9) return { lines, height };
    }
  }
}
