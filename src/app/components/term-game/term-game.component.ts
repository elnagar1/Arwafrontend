import { Component, ElementRef, Injector, NgZone, afterNextRender, computed, effect, inject, input, signal, untracked, viewChild, viewChildren } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { CHAPTERS, LocalizedText } from '../../courses/chapters';
import { Lesson } from '../../courses/course';
import { LanguageService } from '../../i18n/language.service';
import { IconComponent } from '../../icons/icon.component';
import { ThemeService } from '../../site/theme.service';
import { SCENES } from '../curriculum-scene/scenes';
import { GLOSSARY_LESSONS, GLOSSARY_TERMS, GlossaryTerm } from '../glossary/glossary-terms';
import { Adventure, Key } from './adventure';
import { HEROES, PEOPLE, Person, drawPerson } from './people';

const STORAGE_KEY = 'game_terms';
const HERO_KEY = 'game_hero';
/** New terms in each stage, and how many answers to choose from. */
const SET_SIZE = 4;
const BLOCKS = 3;
const CHOICES = 4;

const KEYS: Record<string, Key> = {
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'jump', KeyW: 'jump', Space: 'jump'
};

interface Stop {
  code: string;
  chapter: number;
  title: LocalizedText;
  terms: GlossaryTerm[];
}

const STOPS: Stop[] = Object.entries(GLOSSARY_LESSONS).map(([code, title]) => ({
  code, title, chapter: Number(code[0]), terms: GLOSSARY_TERMS.filter((term) => term.lesson === code)
}));

function shuffled<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Storage can be blocked by the browser; the game then starts over on the next visit.
function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function save(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

/** Symbols of the terms collected before, kept on this device only. */
function readCollected(): Set<string> {
  try {
    const saved: unknown = JSON.parse(read(STORAGE_KEY) ?? '[]');
    return new Set(GLOSSARY_TERMS.map((term) => term.symbol).filter((symbol) => Array.isArray(saved) && saved.includes(symbol)));
  } catch {
    return new Set();
  }
}

/**
 * Walks through the book lesson by lesson. In each stage the hero meets people who explain a few terms, then beats
 * the bug at the gate by picking each term from its meaning. The same questions can be answered without the action.
 */
@Component({
  selector: 'app-term-game',
  standalone: true,
  imports: [IconComponent, NgTemplateOutlet, RouterLink, TranslatePipe],
  templateUrl: './term-game.component.html',
  styleUrl: './term-game.component.css'
})
export class TermGameComponent {
  private injector = inject(Injector);
  private zone = inject(NgZone);
  private theme = inject(ThemeService);
  private focusPoint = viewChild<ElementRef<HTMLElement>>('focusPoint');
  private stage = viewChild<ElementRef<HTMLElement>>('stage');
  private canvas = viewChild<ElementRef<HTMLCanvasElement>>('world');
  private portraits = viewChildren<ElementRef<HTMLCanvasElement>>('portrait');
  language = inject(LanguageService);

  /** The site's lessons, to link each stop to its video. */
  lessons = input<Lesson[]>([]);

  readonly total = GLOSSARY_TERMS.length;
  readonly heroes = HEROES;
  readonly controls: { key: Key; label: string }[] = [
    { key: 'left', label: 'GAME.LEFT' }, { key: 'right', label: 'GAME.RIGHTWARDS' }, { key: 'jump', label: 'GAME.JUMP' }
  ];
  readonly chapters = CHAPTERS.map((title, index) => ({ number: index + 1, title, stops: STOPS.filter((stop) => stop.chapter === index + 1) }));

  collected = signal(readCollected());
  stop = signal(STOPS.find((stop) => this.count(stop) < stop.terms.length) ?? STOPS[0]);
  hero = signal(HEROES.find(({ id }) => id === read(HERO_KEY))?.id ?? HEROES[0].id);
  /** 'play' is the adventure; 'learn' and 'ask' are the questions on their own. */
  view = signal<'map' | 'play' | 'learn' | 'ask' | 'end'>('map');
  /** What the stage is saying right now. */
  message = signal<'hint' | 'talk' | 'ready' | 'missing' | 'question' | 'wrong' | 'right' | 'open' | 'done' | 'end'>('hint');
  speaker = signal<{ person: Person; term: GlossaryTerm } | null>(null);
  missing = signal(0);

  /** The terms of the current set. */
  set = signal<GlossaryTerm[]>([]);
  /** Terms still to be asked about; a missed one goes back to the end. */
  private queue = signal<GlossaryTerm[]>([]);
  question = computed(() => this.queue()[0]);
  choices = signal<GlossaryTerm[]>([]);
  picked = signal<GlossaryTerm | null>(null);
  /** Terms of this lesson that have not come up yet since it was started. */
  private left: GlossaryTerm[] = [];
  private cardsOnly = false;
  private missed = signal(new Set<string>());
  private asked = signal(new Set<string>());
  firstTry = computed(() => this.asked().size - this.missed().size);
  askedCount = computed(() => this.asked().size);

  private adventure?: Adventure;
  private cast: number[] = [];
  /** How many people of this stage were met. */
  private heard = 0;
  /** A wrong block was hit during this question of the adventure. */
  private retry = false;

  video = computed(() => this.lessons().find((lesson) => lesson.title.startsWith(`${this.stop().code} `)));
  next = computed(() => {
    const after = STOPS.indexOf(this.stop()) + 1;
    return [...STOPS.slice(after), ...STOPS.slice(0, after)].find((stop) => this.count(stop) < stop.terms.length);
  });
  /** The meaning with the term's own name blanked out. */
  clue = computed(() => {
    const term = this.question();
    if (!term) return '';
    const lang = this.language.lang();
    const name = this.shortName(term).replace(/^ال/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return term.definition[lang].replace(new RegExp(`(?<!\\p{L})(ال)?${name}(?!\\p{L})`, 'giu'), '……');
  });

  constructor() {
    effect((cleanUp) => {
      const canvas = this.canvas()?.nativeElement;
      if (!canvas) return;
      const inside = <T>(work: () => T) => this.zone.run(work);
      const adventure = this.zone.runOutsideAngular(() => new Adventure(canvas, {
        met: (index) => inside(() => this.talk(index)),
        missing: (count) => inside(() => {
          this.missing.set(count);
          this.message.set('missing');
        }),
        challenged: () => inside(() => this.askWithBlocks()),
        hit: (index) => inside(() => this.hit(index)),
        landed: () => inside(() => this.afterHit()),
        finished: () => inside(() => this.finishStage())
      }));
      this.adventure = adventure;
      untracked(() => this.prepare());
      cleanUp(() => {
        adventure.destroy();
        this.adventure = undefined;
      });
    });
    effect(() => {
      this.canvas();
      this.adventure?.paint(SCENES[this.stop().chapter - 1].hue, this.theme.theme() === 'light');
      this.adventure?.dress(this.hero());
    });
    effect(() => {
      this.portraits().forEach(({ nativeElement: canvas }, index) => {
        const ctx = canvas.getContext('2d')!;
        ctx.setTransform(canvas.width / 48, 0, 0, canvas.width / 48, 0, 0);
        ctx.clearRect(0, 0, 48, 48);
        drawPerson(ctx, 24, 92, HEROES[index].look, { time: 1, facing: 1 });
      });
    });
  }

  count(stop: Stop): number {
    return stop.terms.filter((term) => this.collected().has(term.symbol)).length;
  }

  choose(stop: Stop): void {
    this.stop.set(stop);
    this.prepare();
  }

  chooseHero(id: string): void {
    this.hero.set(id);
    save(HERO_KEY, id);
  }

  start(stop: Stop, cardsOnly = this.cardsOnly): void {
    this.stop.set(stop);
    this.cardsOnly = cardsOnly;
    this.missed.set(new Set());
    this.asked.set(new Set());
    const waiting = stop.terms.filter((term) => !this.collected().has(term.symbol));
    // A finished lesson is played again from its beginning.
    this.left = waiting.length ? waiting : stop.terms;
    this.nextSet();
  }

  nextSet(): void {
    // Never leaves a single term for the last set.
    const size = this.left.length === SET_SIZE + 1 ? this.left.length : SET_SIZE;
    this.set.set(this.left.slice(0, size));
    this.left = this.left.slice(size);
    this.queue.set(shuffled(this.set()));
    if (this.cardsOnly) {
      this.open('learn');
      return;
    }
    this.message.set('hint');
    this.speaker.set(null);
    this.heard = 0;
    this.retry = false;
    this.view.set('play');
    this.prepare();
    this.adventure?.play();
    afterNextRender(() => {
      this.focusStage();
      this.stage()?.nativeElement.scrollIntoView({ block: 'nearest' });
    }, { injector: this.injector });
  }

  open(view: 'map' | 'learn' | 'ask' | 'end'): void {
    this.view.set(view);
    if (view === 'map') this.prepare();
    this.moveFocus();
  }

  // ---- The adventure

  key(event: KeyboardEvent, down: boolean): void {
    if (this.view() !== 'play' || event.target !== this.stage()?.nativeElement || event.ctrlKey || event.metaKey || event.altKey) return;
    if (down && !event.repeat && (event.code === 'Enter' || event.code === 'Space')) {
      if (this.message() === 'talk') {
        event.preventDefault();
        this.listened();
        return;
      }
      if (this.message() === 'done') {
        event.preventDefault();
        this.nextSet();
        return;
      }
    }
    const key = KEYS[event.code];
    if (!key) return;
    event.preventDefault();
    if (key !== 'jump' || !event.repeat) this.adventure?.press(key, down);
  }

  touch(event: Event, key: Key, down: boolean): void {
    event.preventDefault();
    this.adventure?.press(key, down);
  }

  letGo(): void {
    this.adventure?.release();
  }

  listened(): void {
    this.message.set(this.heard === this.set().length ? 'ready' : 'hint');
    this.adventure?.resume();
    this.focusStage();
  }

  shortName(term: GlossaryTerm): string {
    return term.term[this.language.lang()].replace(/\s*\(.*?\)/g, '');
  }

  /** Shows the chosen lesson's world. */
  private prepare(): void {
    const at = STOPS.indexOf(this.stop());
    const seed = at * 3 + this.count(this.stop());
    const people = this.view() === 'play' ? this.set().length : SET_SIZE;
    this.cast = Array.from({ length: people }, (_, i) => (seed + i * 3) % PEOPLE.length);
    this.adventure?.load(this.stop().chapter, seed, this.cast);
  }

  private talk(index: number): void {
    this.speaker.set({ person: PEOPLE[this.cast[index]], term: this.set()[index] });
    this.heard++;
    this.message.set('talk');
  }

  private askWithBlocks(): void {
    const term = this.question();
    const others = shuffled(this.stop().terms.filter((other) => other !== term)).slice(0, BLOCKS - 1);
    this.choices.set(shuffled([term, ...others]));
    this.adventure?.ask(this.choices().map((choice) => this.shortName(choice)));
    this.message.set('question');
  }

  private hit(index: number): boolean {
    const term = this.question();
    const right = this.choices()[index] === term;
    this.picked.set(this.choices()[index]);
    this.record(term, right);
    this.message.set(right ? 'right' : 'wrong');
    return right;
  }

  private afterHit(): void {
    const [term, ...rest] = this.queue();
    // Found only after a wrong block: it comes back once more.
    this.queue.set(this.retry ? [...rest, term] : rest);
    this.retry = false;
    if (this.queue().length) {
      this.askWithBlocks();
    } else {
      this.message.set('open');
      this.adventure?.defeat();
    }
  }

  private finishStage(): void {
    this.message.set(this.left.length ? 'done' : 'end');
  }

  private focusStage(): void {
    this.stage()?.nativeElement.focus({ preventScroll: true });
  }

  // ---- The questions on their own

  pick(choice: GlossaryTerm): void {
    if (this.picked()) return;
    this.picked.set(choice);
    this.record(this.question(), choice === this.question());
    this.moveFocus();
  }

  proceed(): void {
    const [term, ...rest] = this.queue();
    this.queue.set(this.picked() === term ? rest : [...rest, term]);
    if (this.queue().length) this.ask();
    else if (this.left.length) this.nextSet();
    else this.open('end');
  }

  ask(): void {
    const term = this.question();
    const others = shuffled(this.stop().terms.filter((other) => other !== term)).slice(0, CHOICES - 1);
    this.choices.set(shuffled([term, ...others]));
    this.picked.set(null);
    this.open('ask');
  }

  private record(term: GlossaryTerm, right: boolean): void {
    this.asked.update((asked) => new Set(asked).add(term.symbol));
    if (!right) {
      this.retry = true;
      this.missed.update((missed) => new Set(missed).add(term.symbol));
    } else if (!this.retry || this.cardsOnly) {
      this.collected.update((collected) => new Set(collected).add(term.symbol));
      save(STORAGE_KEY, JSON.stringify([...this.collected()]));
    }
  }

  /** For keyboards and screen readers: the button that was pressed is gone, so move on to what replaced it. */
  private moveFocus(): void {
    afterNextRender(() => this.focusPoint()?.nativeElement.focus({ preventScroll: true }), { injector: this.injector });
  }
}
