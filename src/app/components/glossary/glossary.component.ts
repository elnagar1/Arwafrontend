import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateDirective } from '@ngx-translate/core';

import { LanguageService } from '../../i18n/language.service';
import { GLOSSARY_LESSONS, GLOSSARY_TERMS, GlossaryTerm } from './glossary-terms';

/** Lower-cases and evens out Arabic spelling variants, so "الالي" finds "الآلي". */
function searchable(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '') // diacritics and tatweel
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');
}

@Component({
  selector: 'app-glossary',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe, TranslateDirective],
  templateUrl: './glossary.component.html',
  styleUrl: './glossary.component.css'
})
export class GlossaryComponent {
  private language = inject(LanguageService);

  searchQuery = signal('');

  filteredGroups = computed(() => {
    const lang = this.language.lang();
    const query = searchable(this.searchQuery().trim());

    return Object.keys(GLOSSARY_LESSONS)
      .map((lesson) => ({
        chapter: GLOSSARY_LESSONS[lesson][lang],
        terms: GLOSSARY_TERMS
          .filter((term) => term.lesson === lesson && this.matches(term, query))
          .map((term) => ({ term: term.term[lang], definition: term.definition[lang] }))
      }))
      .filter((group) => group.terms.length > 0);
  });

  // Searches both languages: students often know only one name for a term.
  private matches(term: GlossaryTerm, query: string): boolean {
    return [term.term, term.definition, GLOSSARY_LESSONS[term.lesson]]
      .some((text) => searchable(text.ar).includes(query) || searchable(text.en).includes(query));
  }
}
