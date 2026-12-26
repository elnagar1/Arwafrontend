import { Injectable, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable, tap } from 'rxjs';

export type Lang = 'ar' | 'en';

const STORAGE_KEY = 'lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private translate = inject(TranslateService);
  private current = signal<Lang>('ar');

  /** The language on screen; changes only once its translations have loaded. */
  readonly lang = this.current.asReadonly();

  /** Loads the visitor's saved language, else their browser's, else Arabic. */
  init(): Observable<unknown> {
    const saved = this.readSaved();
    const preferred = saved ?? this.translate.getBrowserLang();
    return this.use(preferred === 'en' ? 'en' : 'ar');
  }

  toggle(): void {
    const next: Lang = this.lang() === 'ar' ? 'en' : 'ar';
    this.use(next).subscribe({
      next: () => this.save(next),
      error: (err) => console.error('Failed to load translations', err)
    });
  }

  /** Picks the text for the current language, or the other one when it is missing. */
  pick(ar?: string | null, en?: string | null): string {
    return (this.lang() === 'en' ? en || ar : ar || en) ?? '';
  }

  private use(lang: Lang): Observable<unknown> {
    return this.translate.use(lang).pipe(tap(() => {
      this.current.set(lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.title = this.translate.instant('NAVBAR.PAGE_TITLE');
    }));
  }

  // Storage can be blocked by the browser; the site still works, it just won't remember.
  private readSaved(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  private save(lang: Lang): void {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
  }
}
