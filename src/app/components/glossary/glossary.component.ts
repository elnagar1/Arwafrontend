import { Component, computed, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { environment } from '../../../environments/environment';
import { Lesson } from '../../courses/course';
import { LanguageService } from '../../i18n/language.service';
import { CHAPTERS } from '../../courses/chapters';
import { GLOSSARY_LESSONS, GLOSSARY_TERMS, GlossaryTerm } from './glossary-terms';
import { IconComponent } from '../../icons/icon.component';

/** Lower-cases and evens out Arabic spelling variants, so "الالي" finds "الآلي". */
function searchable(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '') // diacritics and tatweel
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[()،,.:؛\-–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Drops "ال" from the start of words, so "تشفير" and "التشفير" find the same terms. */
function withoutArticle(text: string): string {
  return ` ${text}`.replace(/ ال(?=\S{2})/g, ' ');
}

interface Entry {
  term: GlossaryTerm;
  number: number;
  chapter: number;
  names: string;
  everything: string;
}

const ENTRIES: Entry[] = GLOSSARY_TERMS.map((term, index) => {
  const names = searchable(`${term.symbol} ${term.term.ar} ${term.term.en}`);
  const lesson = GLOSSARY_LESSONS[term.lesson];
  return {
    term,
    number: index + 1,
    chapter: Number(term.lesson[0]),
    names: withoutArticle(names),
    everything: withoutArticle(`${names} ${searchable(`${term.definition.ar} ${term.definition.en} ${lesson.ar} ${lesson.en}`)}`)
  };
});

/** Best matches only: words of a name, else parts of a name, else the meanings. Both languages count. */
function search(entries: Entry[], text: string): Entry[] {
  const query = withoutArticle(searchable(text));
  const ways: ((entry: Entry) => boolean)[] = [
    (entry) => entry.names.includes(query),
    (entry) => entry.names.includes(query.trim()),
    (entry) => entry.everything.includes(query.trim())
  ];
  for (const matches of ways) {
    const found = entries.filter(matches);
    if (found.length) {
      return found;
    }
  }
  return [];
}

@Component({
  selector: 'app-glossary',
  standalone: true,
  imports: [IconComponent, NgTemplateOutlet, FormsModule, RouterLink, TranslatePipe],
  templateUrl: './glossary.component.html',
  styleUrl: './glossary.component.css'
})
export class GlossaryComponent {
  language = inject(LanguageService);

  readonly total = ENTRIES.length;
  readonly chapters = CHAPTERS.map((title, index) => ({ number: index + 1, title }));

  query = signal('');
  /** 0 shows every chapter. */
  chapter = signal(0);
  view = signal<'table' | 'cards'>('table');
  picked = signal<Entry | null>(null);

  searching = computed(() => searchable(this.query()) !== '');
  // Someone who searches wants the meaning, so results always come with it.
  showCards = computed(() => this.searching() || this.view() === 'cards');

  visible = computed(() => {
    const entries = ENTRIES.filter((entry) => !this.chapter() || entry.chapter === this.chapter());
    return this.searching() ? search(entries, this.query()) : entries;
  });

  groups = computed(() => this.chapters
    .map((chapter) => ({
      ...chapter,
      lessons: Object.keys(GLOSSARY_LESSONS)
        .filter((code) => code.startsWith(`${chapter.number}-`))
        .map((code) => ({ code, title: GLOSSARY_LESSONS[code], entries: this.visible().filter((entry) => entry.term.lesson === code) }))
        .filter((lesson) => lesson.entries.length)
    }))
    .filter((chapter) => chapter.lessons.length));

  /** The term beside the table: the picked one while it is on screen, else the first. */
  current = computed(() => {
    const picked = this.picked();
    return picked && this.visible().includes(picked) ? picked : this.visible()[0];
  });

  /** Live lessons by their number ("2-1"), taken from the start of their titles. */
  private liveLessons = signal<Record<string, Lesson>>({});

  constructor() {
    // Only adds links; the page is complete without them.
    inject(HttpClient).get<Lesson[]>(`${environment.apiUrl}/videos`).subscribe({
      next: (lessons) => this.liveLessons.set(Object.fromEntries(
        lessons.map((lesson) => [lesson.title.match(/^\d-\d(?!\d)/)?.[0] ?? '', lesson]))),
      error: () => {}
    });
  }

  lessonOf(code: string): Lesson | undefined {
    return this.liveLessons()[code];
  }

  lessonTitle(code: string): string {
    return this.language.pick(GLOSSARY_LESSONS[code].ar, GLOSSARY_LESSONS[code].en);
  }

  step(by: number): void {
    const entries = this.visible();
    const index = entries.indexOf(this.current());
    this.picked.set(entries[(index + by + entries.length) % entries.length]);
  }
}
