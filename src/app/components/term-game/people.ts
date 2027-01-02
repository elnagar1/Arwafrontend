import { LocalizedText } from '../../courses/chapters';

type Ctx = CanvasRenderingContext2D;

export interface Look {
  skin: string;
  hair: string;
  style: 'short' | 'long' | 'scarf' | 'curly' | 'bun' | 'thin';
  top: string;
  legs: string;
  glasses?: boolean;
  beard?: boolean;
  /** A long open coat over the clothes. */
  coat?: string;
  backpack?: string;
}

export interface Person extends Look {
  name: LocalizedText;
  job: LocalizedText;
}

export interface Pose {
  /** Seconds, for breathing and blinking. */
  time: number;
  facing: 1 | -1;
  /** How far along the walk is, and how much of it shows (0 standing, 1 walking). */
  stride?: number;
  walking?: number;
  inAir?: boolean;
  waving?: boolean;
  cheering?: boolean;
}

/** The player picks one of these. */
export const HEROES: { id: string; name: LocalizedText; look: Look }[] = [
  { id: 'girl', name: { ar: 'سلمى', en: 'Salma' }, look: { skin: '#e8b48c', hair: '#0f766e', style: 'scarf', top: '#f59e0b', legs: '#334155', backpack: '#be123c' } },
  { id: 'boy', name: { ar: 'ياسين', en: 'Yassin' }, look: { skin: '#d99e73', hair: '#2b1d16', style: 'curly', top: '#dc2626', legs: '#1e3a5f', backpack: '#ca8a04' } }
];

/** Invented people who each explain one term along the way. */
export const PEOPLE: Person[] = [
  { name: { ar: 'كريم', en: 'Karim' }, job: { ar: 'مبرمج', en: 'programmer' }, skin: '#c98d62', hair: '#1f1612', style: 'short', top: '#2563eb', legs: '#374151', beard: true },
  { name: { ar: 'منى', en: 'Mona' }, job: { ar: 'مهندسة شبكات', en: 'network engineer' }, skin: '#edbd98', hair: '#7c3aed', style: 'scarf', top: '#1e293b', legs: '#475569' },
  { name: { ar: 'هشام', en: 'Hisham' }, job: { ar: 'طبيب', en: 'doctor' }, skin: '#d9a47c', hair: '#8b8b8b', style: 'thin', top: '#38bdf8', legs: '#334155', glasses: true, coat: '#f8fafc' },
  { name: { ar: 'دينا', en: 'Dina' }, job: { ar: 'مصممة', en: 'designer' }, skin: '#e3a981', hair: '#4a2414', style: 'long', top: '#e11d48', legs: '#1f2937' },
  { name: { ar: 'سمير', en: 'Samir' }, job: { ar: 'صاحب متجر', en: 'shop owner' }, skin: '#b87b50', hair: '#3b2a20', style: 'thin', top: '#16a34a', legs: '#57534e', beard: true },
  { name: { ar: 'نور', en: 'Nour' }, job: { ar: 'باحثة', en: 'researcher' }, skin: '#f0c4a0', hair: '#1c1917', style: 'bun', top: '#0891b2', legs: '#3f3f46', glasses: true, coat: '#e2e8f0' },
  { name: { ar: 'طارق', en: 'Tarek' }, job: { ar: 'محلل بيانات', en: 'data analyst' }, skin: '#a86b43', hair: '#171310', style: 'curly', top: '#9333ea', legs: '#1f2937', glasses: true },
  { name: { ar: 'هدى', en: 'Hoda' }, job: { ar: 'معلمة', en: 'teacher' }, skin: '#dca37a', hair: '#be185d', style: 'scarf', top: '#4338ca', legs: '#312e81' }
];

/** A darker version of a #rrggbb colour. */
function shade(hex: string, by = 0.72): string {
  const channel = (at: number) => Math.round(parseInt(hex.slice(at, at + 2), 16) * by);
  return `rgb(${channel(1)} ${channel(3)} ${channel(5)})`;
}

/** An arm or a leg: two segments from a joint. Angles are 0 for straight down, positive towards the front. */
function limb(ctx: Ctx, x: number, y: number, upper: number, lower: number, length: number, width: number, color: string): { x: number; y: number } {
  const midX = x + Math.sin(upper) * length;
  const midY = y + Math.cos(upper) * length;
  const end = { x: midX + Math.sin(lower) * length, y: midY + Math.cos(lower) * length };
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(midX, midY);
  ctx.lineTo(end.x, end.y);
  ctx.stroke();
  return end;
}

function disc(ctx: Ctx, x: number, y: number, r: number, color: string, ry = r): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, r, ry, 0, 0, 2 * Math.PI);
  ctx.fill();
}

/** Draws someone about 80 units tall, standing on (x, y). */
export function drawPerson(ctx: Ctx, x: number, y: number, look: Look, pose: Pose): void {
  const { time, walking = 0, stride = 0, inAir, waving, cheering } = pose;
  const swing = Math.sin(stride) * walking;
  const lift = walking ? Math.abs(Math.cos(stride)) * 2 * walking : 0;
  const breath = walking ? 0 : Math.sin(time * 2.2) * 0.7;

  ctx.save();
  ctx.translate(x, y - lift);
  ctx.scale(pose.facing, 1);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const leg = (front: boolean) => {
    const way = front ? 1 : -1;
    let hip = swing * 0.75 * way;
    // The knee bends while the leg comes forward.
    let knee = hip - Math.max(0, Math.cos(stride) * way) * 0.9 * walking;
    if (inAir) [hip, knee] = front ? [0.9, -0.4] : [-0.3, -0.9];
    const foot = limb(ctx, way * 3, -27, hip, knee, 12, 8.5, front ? look.legs : shade(look.legs));
    ctx.fillStyle = front ? '#f1f5f9' : '#cbd5e1';
    ctx.beginPath();
    ctx.roundRect(foot.x - 4.5, foot.y - 1, 13, 6, 3);
    ctx.fill();
  };
  const arm = (front: boolean) => {
    const way = front ? -1 : 1;
    let upper = swing * 0.8 * way;
    let lower = upper + 0.35;
    if (inAir) [upper, lower] = front ? [2.1, 2.5] : [-1.9, -2.4];
    if (cheering) [upper, lower] = [way * 1.8 + Math.sin(time * 9) * 0.15, way * 2.3];
    if (waving && front) [upper, lower] = [1.6, 2.3 + Math.sin(time * 9) * 0.4];
    const sleeve = look.coat ?? look.top;
    const hand = limb(ctx, 0, -46 + breath, upper, lower, 10, 7, front ? sleeve : shade(sleeve));
    disc(ctx, hand.x, hand.y, 3.9, front ? look.skin : shade(look.skin, 0.85));
  };

  arm(false);
  leg(false);
  if (look.backpack) {
    ctx.fillStyle = look.backpack;
    ctx.beginPath();
    ctx.roundRect(-18, -50 + breath, 13, 23, 5);
    ctx.fill();
    ctx.fillStyle = shade(look.backpack);
    ctx.fillRect(-18, -38 + breath, 9, 3);
  }
  leg(true);

  // Body
  ctx.fillStyle = look.top;
  ctx.beginPath();
  ctx.roundRect(-10, -52 + breath, 20, 29, 7);
  ctx.fill();
  if (look.coat) {
    ctx.fillStyle = look.coat;
    ctx.beginPath();
    ctx.roundRect(-11.5, -52 + breath, 14, 39, [7, 2, 4, 4]);
    ctx.roundRect(7, -51 + breath, 4.5, 38, [5, 5, 3, 1]);
    ctx.fill();
  }
  if (look.backpack) {
    ctx.strokeStyle = shade(look.backpack);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-5, -51 + breath);
    ctx.quadraticCurveTo(1, -42 + breath, -6, -31 + breath);
    ctx.stroke();
  }

  drawHead(ctx, look, -64 + breath, time);
  arm(true);
  ctx.restore();
}

function drawHead(ctx: Ctx, look: Look, y: number, time: number): void {
  const hair = look.hair;
  const dark = shade(hair);
  if (look.style === 'long') {
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.roundRect(-15, y - 8, 17, 31, [8, 3, 7, 9]);
    ctx.fill();
  } else if (look.style === 'bun') {
    disc(ctx, -11, y - 11, 7, dark);
  } else if (look.style === 'scarf') {
    // The cloth falls over the shoulders.
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-13, y);
    ctx.quadraticCurveTo(-17, y + 17, -11, y + 22);
    ctx.lineTo(9, y + 20);
    ctx.quadraticCurveTo(13, y + 12, 8, y + 6);
    ctx.fill();
  }

  if (look.style !== 'scarf') {
    ctx.fillStyle = shade(look.skin, 0.88);
    ctx.fillRect(-4, y + 8, 8, 8);
  }
  disc(ctx, 0, y, 14, look.style === 'scarf' ? hair : look.skin, 14.5);
  if (look.style === 'scarf') {
    disc(ctx, 4.5, y + 1, 9.8, look.skin, 11);
  } else {
    disc(ctx, -3.5, y + 2, 3, shade(look.skin, 0.88));
  }

  if (look.beard) {
    ctx.fillStyle = look.style === 'thin' ? shade(hair, 0.9) : hair;
    ctx.beginPath();
    ctx.moveTo(-5, y + 3);
    ctx.quadraticCurveTo(-5, y + 16, 5, y + 15.5);
    ctx.quadraticCurveTo(13, y + 13, 13, y + 5);
    ctx.quadraticCurveTo(7, y + 8, 2, y + 6);
    ctx.fill();
  }

  // Hair over the head
  ctx.fillStyle = hair;
  if (look.style === 'curly') {
    for (const [cx, cy, r] of [[-12, -3, 5.5], [-11, -10, 6.5], [-3, -14, 7], [5, -13, 6.5], [11, -8, 4.5]]) disc(ctx, cx, y + cy, r, hair);
  } else if (look.style === 'thin') {
    ctx.beginPath();
    ctx.ellipse(-10, y - 2, 5.5, 8, 0.2, 0, 2 * Math.PI);
    ctx.fill();
  } else if (look.style !== 'scarf') {
    ctx.beginPath();
    ctx.moveTo(-14, y + 4);
    ctx.quadraticCurveTo(-19, y - 17, 0, y - 17.5);
    ctx.quadraticCurveTo(14, y - 17, 14.5, y - 4);
    ctx.quadraticCurveTo(7, y - 5, 4, y - 10);
    ctx.quadraticCurveTo(-2, y - 4, -7, y - 4);
    ctx.quadraticCurveTo(-8, y + 1, -10, y + 5);
    ctx.fill();
  }

  // Face
  const eyes = time % 3.7 < 0.13 ? 0.4 : 2.3;
  disc(ctx, 3.5, y, 1.6, '#1c1917', eyes);
  disc(ctx, 10, y, 1.6, '#1c1917', eyes);
  ctx.strokeStyle = look.beard ? '#f5d0b5' : shade(look.skin, 0.5);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(7, y + 4.5, 3.2, 0.25, Math.PI - 0.4);
  ctx.stroke();
  if (look.glasses) {
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(-0.5, y - 3.5, 7, 7, 2.5);
    ctx.roundRect(7.8, y - 3.5, 6, 7, 2.5);
    ctx.moveTo(-0.5, y - 1);
    ctx.lineTo(-7, y - 2);
    ctx.stroke();
  }
}

/** The flying bug that guards the gate: a beetle with a grudge. `hurt` runs from 1 down to 0 after each hit. */
export function drawBug(ctx: Ctx, x: number, y: number, time: number, hurt: number, laughing: boolean, beaten: boolean): void {
  ctx.save();
  ctx.translate(x + (hurt ? Math.sin(time * 60) * 6 * hurt : 0), y);
  ctx.rotate(beaten ? time * 5 : Math.sin(time * 1.7) * 0.06);
  ctx.lineCap = 'round';

  // Wings
  const flap = beaten ? 0.3 : 0.55 + Math.sin(time * 38) * 0.35;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    ctx.rotate(-flap);
    disc(ctx, 42, -12, 27, 'rgb(186 230 253 / 0.55)', 11);
    ctx.restore();
  }
  // Legs
  ctx.strokeStyle = '#3b0764';
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (const side of [-1, 1]) {
    for (const leg of [0, 1, 2]) {
      const wiggle = Math.sin(time * 7 + leg) * 2;
      ctx.moveTo(side * 24, 6 + leg * 6);
      ctx.lineTo(side * (37 - leg * 4), 13 + leg * 8);
      ctx.lineTo(side * (35 - leg * 5), 22 + leg * 7 + wiggle);
    }
  }
  // Antennae
  for (const side of [-1, 1]) {
    ctx.moveTo(side * 9, -24);
    ctx.quadraticCurveTo(side * 13, -41, side * 25, -40 + Math.sin(time * 5) * 3);
  }
  ctx.stroke();
  disc(ctx, -25, -40 + Math.sin(time * 5) * 3, 4, '#f43f5e');
  disc(ctx, 25, -40 + Math.sin(time * 5) * 3, 4, '#f43f5e');

  disc(ctx, 0, 2, 33, hurt > 0.5 ? '#f43f5e' : '#6d28d9', 28);
  ctx.strokeStyle = '#3b0764';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(0, 30);
  ctx.stroke();
  for (const [sx, sy, r] of [[-22, 10, 4.5], [22, 10, 4.5], [-13, 21, 3.5], [13, 21, 3.5]]) disc(ctx, sx, sy, r, '#3b0764');

  // Face
  for (const side of [-1, 1]) {
    disc(ctx, side * 11, -7, 8.5, '#ffffff');
    if (hurt || beaten) {
      ctx.beginPath();
      ctx.moveTo(side * 11 - 4, -11);
      ctx.lineTo(side * 11 + 4, -3);
      ctx.moveTo(side * 11 + 4, -11);
      ctx.lineTo(side * 11 - 4, -3);
      ctx.stroke();
    } else {
      disc(ctx, side * 10, -6, 4, '#1c1917');
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(side * 21, -19);
      ctx.lineTo(side * 5, -13);
      ctx.stroke();
      ctx.lineWidth = 2.5;
    }
  }
  const open = laughing ? 5 + Math.sin(time * 22) * 2.5 : 1.5;
  disc(ctx, 0, 9, 8, '#3b0764', open);
  ctx.restore();
}

/** A small beetle walking on the ground. */
export function drawCrawler(ctx: Ctx, x: number, y: number, facing: number, time: number, squashed: boolean): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, squashed ? 0.3 : 1);
  ctx.strokeStyle = '#3b0764';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (const leg of [-9, 0, 9]) {
    ctx.moveTo(leg, -7);
    ctx.lineTo(leg + Math.sin(time * 16 + leg) * 4, -1);
  }
  ctx.moveTo(14, -17);
  ctx.quadraticCurveTo(20, -26, 25, -24);
  ctx.stroke();
  disc(ctx, 0, -12, 17, '#e11d48', 11);
  disc(ctx, 13, -12, 8, '#4c0519');
  disc(ctx, 16, -14, 3, '#ffffff');
  disc(ctx, 17, -14, 1.5, '#1c1917');
  disc(ctx, -6, -16, 3, '#4c0519');
  disc(ctx, 2, -10, 3, '#4c0519');
  ctx.restore();
}
