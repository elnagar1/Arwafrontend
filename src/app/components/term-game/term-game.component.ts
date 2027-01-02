import { Component, ElementRef, Injector, afterNextRender, computed, inject, input, signal, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { CHAPTERS, LocalizedText } from '../../courses/chapters';
import { Lesson } from '../../courses/course';
import { LanguageService } from '../../i18n/language.service';
import { IconComponent } from '../../icons/icon.component';
import { GLOSSARY_LESSONS, GLOSSARY_TERMS, GlossaryTerm } from '../glossary/glossary-terms';

const STORAGE_KEY = 'game_terms';
/** New terms shown before each set of questions. */
const SET_SIZE = 4;
const CHOICES = 4;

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

/** Symbols of the terms collected before, kept on this device only. */
function readCollected(): Set<string> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return new Set(GLOSSARY_TERMS.map((term) => term.symbol).filter((symbol) => Array.isArray(saved) && saved.includes(symbol)));
  } catch {
    return new Set();
  }
}

/** Walks through the book lesson by lesson: meet a few terms, then pick each one from its meaning to collect it. */
@Component({
  selector: 'app-term-game',
  standalone: true,
  imports: [IconComponent, NgTemplateOutlet, RouterLink, TranslatePipe],
  templateUrl: './term-game.component.html',
  styleUrl: './term-game.component.css'
})
export class TermGameComponent {
  private injector = inject(Injector);
  private focusPoint = viewChild<ElementRef<HTMLElement>>('focusPoint');
  language = inject(LanguageService);

  /** The site's lessons, to link each stop to its video. */
  lessons = input<Lesson[]>([]);

  readonly total = GLOSSARY_TERMS.length;
  readonly chapters = CHAPTERS.map((title, index) => ({ number: index + 1, title, stops: STOPS.filter((stop) => stop.chapter === index + 1) }));

  collected = signal(readCollected());
  stop = signal(STOPS.find((stop) => this.count(stop) < stop.terms.length) ?? STOPS[0]);
  view = signal<'map' | 'learn' | 'ask' | 'end'>('map');

  /** The terms of the current set. */
  set = signal<GlossaryTerm[]>([]);
  /** Terms still to be asked about; a missed one goes back to the end. */
  private queue = signal<GlossaryTerm[]>([]);
  question = computed(() => this.queue()[0]);
  choices = signal<GlossaryTerm[]>([]);
  picked = signal<GlossaryTerm | null>(null);
  /** Going over a finished lesson again, without the introductions. */
  private reviewing = false;
  private missed = signal(new Set<string>());
  private asked = signal(new Set<string>());
  firstTry = computed(() => this.asked().size - this.missed().size);
  askedCount = computed(() => this.asked().size);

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
    const name = term.term[lang].replace(/\s*\(.*?\)/g, '').replace(/^ال/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return term.definition[lang].replace(new RegExp(`(?<!\\p{L})(ال)?${name}(?!\\p{L})`, 'giu'), '……');
  });

  count(stop: Stop): number {
    return stop.terms.filter((term) => this.collected().has(term.symbol)).length;
  }

  start(stop: Stop): void {
    this.stop.set(stop);
    this.missed.set(new Set());
    this.asked.set(new Set());
    this.reviewing = this.count(stop) === stop.terms.length;
    if (this.reviewing) {
      this.queue.set(shuffled(stop.terms));
      this.ask();
    } else {
      this.nextSet();
    }
  }

  beginQuestions(): void {
    this.queue.set(shuffled(this.set()));
    this.ask();
  }

  pick(choice: GlossaryTerm): void {
    const term = this.question();
    if (this.picked()) return;
    this.picked.set(choice);
    this.asked.update((asked) => new Set(asked).add(term.symbol));
    if (choice === term) {
      this.collected.update((collected) => new Set(collected).add(term.symbol));
      // Storage can be blocked by the browser; the game then starts over on the next visit.
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...this.collected()]));
      } catch {}
    } else {
      this.missed.update((missed) => new Set(missed).add(term.symbol));
    }
    this.moveFocus();
  }

  proceed(): void {
    const [term, ...rest] = this.queue();
    this.queue.set(this.picked() === term ? rest : [...rest, term]);
    if (this.queue().length) {
      this.ask();
    } else if (this.reviewing) {
      this.open('end');
    } else {
      this.nextSet();
    }
  }

  open(view: 'map' | 'learn' | 'ask' | 'end'): void {
    this.view.set(view);
    this.moveFocus();
  }

  private nextSet(): void {
    const left = this.stop().terms.filter((term) => !this.collected().has(term.symbol));
    if (!left.length) {
      this.open('end');
      return;
    }
    // Never leaves a single term for the last set.
    this.set.set(left.slice(0, left.length === SET_SIZE + 1 ? left.length : SET_SIZE));
    this.open('learn');
  }

  private ask(): void {
    const term = this.question();
    const others = shuffled(this.stop().terms.filter((other) => other !== term)).slice(0, CHOICES - 1);
    this.choices.set(shuffled([term, ...others]));
    this.picked.set(null);
    this.open('ask');
  }

  /** For keyboards and screen readers: the button that was pressed is gone, so move on to what replaced it. */
  private moveFocus(): void {
    afterNextRender(() => this.focusPoint()?.nativeElement.focus({ preventScroll: true }), { injector: this.injector });
  }
}
