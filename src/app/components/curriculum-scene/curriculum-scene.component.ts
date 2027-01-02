import { Component, DestroyRef, ElementRef, NgZone, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { CHAPTERS } from '../../courses/chapters';
import { LanguageService } from '../../i18n/language.service';
import { IconComponent } from '../../icons/icon.component';
import { ThemeService } from '../../site/theme.service';
import { DOTS, Dot, HEIGHT, SCENES, WIDTH, ease } from './scenes';

/** Seconds each chapter stays. */
const STAY = 7;
/** By now a scene has finished building itself. */
const SETTLED = 4.5;

/** The same dots rearrange themselves into a picture from each of the book's chapters. */
@Component({
  selector: 'app-curriculum-scene',
  standalone: true,
  imports: [IconComponent, TranslatePipe],
  templateUrl: './curriculum-scene.component.html',
  styleUrl: './curriculum-scene.component.css'
})
export class CurriculumSceneComponent {
  private theme = inject(ThemeService);
  private zone = inject(NgZone);
  private canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private stillOnly = matchMedia('(prefers-reduced-motion: reduce)').matches;

  language = inject(LanguageService);
  readonly chapters = CHAPTERS;
  current = signal(0);
  playing = signal(!this.stillOnly);

  private time = this.stillOnly ? SETTLED : 0;
  private hue = SCENES[0].hue;
  /** Where the dots were when the scene began, and which place in the scene each one takes. */
  private start: Dot[] = Array.from({ length: DOTS }, () => ({ x: Math.random() * WIDTH, y: Math.random() * HEIGHT, r: 3, a: 0 }));
  private places = this.nearestPlaces(0);

  private frame = 0;
  private lastTick = 0;
  private onScreen = false;

  constructor() {
    const destroyed = inject(DestroyRef);
    afterNextRender(() => this.zone.runOutsideAngular(() => {
      const canvas = this.canvas().nativeElement;
      const resized = new ResizeObserver(() => {
        const sharpness = Math.min(2, devicePixelRatio);
        canvas.width = canvas.clientWidth * sharpness;
        canvas.height = canvas.clientHeight * sharpness;
        this.draw();
      });
      // No work while it is scrolled away.
      const seen = new IntersectionObserver(([entry]) => {
        this.onScreen = entry.isIntersecting;
        this.wake();
      });
      const themed = new MutationObserver(() => this.draw());
      resized.observe(canvas);
      seen.observe(canvas);
      themed.observe(document.documentElement, { attributeFilter: ['data-theme'] });
      destroyed.onDestroy(() => {
        cancelAnimationFrame(this.frame);
        [resized, seen, themed].forEach((observer) => observer.disconnect());
      });
    }));
  }

  show(chapter: number): void {
    this.start = this.dots();
    this.current.set(chapter);
    this.places = this.nearestPlaces(chapter);
    this.time = this.stillOnly && !this.playing() ? SETTLED : 0;
    this.draw();
    this.wake();
  }

  togglePlaying(): void {
    this.playing.update((playing) => !playing);
    this.wake();
  }

  private wake(): void {
    cancelAnimationFrame(this.frame);
    this.lastTick = 0;
    this.zone.runOutsideAngular(() => (this.frame = requestAnimationFrame((now) => this.tick(now))));
  }

  private tick(now: number): void {
    // When paused, a scene that was just picked still gets to build itself.
    if (!this.onScreen || (!this.playing() && this.time >= SETTLED)) return;
    // After a hidden tab comes back, carry on from where it was.
    this.time += this.lastTick ? Math.min(0.25, (now - this.lastTick) / 1000) : 0;
    this.lastTick = now;
    if (this.playing() && this.time >= STAY) {
      this.zone.run(() => this.show((this.current() + 1) % SCENES.length));
      return;
    }
    this.draw();
    this.frame = requestAnimationFrame((next) => this.tick(next));
  }

  /** Every dot at this moment: on its way from the last scene, then following this one. */
  private dots(): Dot[] {
    const scene = SCENES[this.current()];
    return this.start.map((from, index) => {
      const to = scene.dot(this.places[index], this.time);
      const delay = (index % 12) * 0.03;
      const arrived = ease(this.time, delay, delay + 1);
      const mix = (key: keyof Dot) => from[key] + (to[key] - from[key]) * arrived;
      return { x: mix('x'), y: mix('y'), r: mix('r'), a: mix('a') };
    });
  }

  /** Gives each place in a scene to the closest dot still free, so they don't all cross over. */
  private nearestPlaces(chapter: number): number[] {
    const free = new Set(this.start.keys());
    const places: number[] = [];
    for (let place = 0; place < DOTS; place++) {
      const { x, y } = SCENES[chapter].dot(place, 1);
      let best = -1;
      let distance = Infinity;
      for (const index of free) {
        const away = (this.start[index].x - x) ** 2 + (this.start[index].y - y) ** 2;
        if (away < distance) [best, distance] = [index, away];
      }
      free.delete(best);
      places[best] = place;
    }
    return places;
  }

  private draw(): void {
    const canvas = this.canvas().nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx || !canvas.width) return;
    const scene = SCENES[this.current()];
    // The short way around the colour wheel.
    const turn = ((scene.hue - this.hue + 540) % 360) - 180;
    this.hue = this.time >= 1 ? scene.hue : (this.hue + turn * 0.08 + 360) % 360;
    const color = `hsl(${this.hue} ${this.theme.theme() === 'light' ? '72% 38%' : '85% 72%'})`;

    ctx.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    ctx.strokeStyle = color;
    if (scene.lines) {
      ctx.globalAlpha = 0.4 * ease(this.time, 0.8, 1.6);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      scene.lines(ctx, this.time);
      ctx.stroke();
    }
    ctx.fillStyle = color;
    for (const { x, y, r, a } of this.dots()) {
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
    }
    if (scene.highlight) {
      ctx.globalAlpha = 1;
      ctx.lineWidth = 4;
      ctx.beginPath();
      scene.highlight(ctx, this.time);
      ctx.stroke();
    }
  }
}
