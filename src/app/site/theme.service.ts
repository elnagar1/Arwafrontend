import { Injectable, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

/** Also read by the script in index.html, which applies the theme before the page is drawn. */
const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private current = signal<Theme>(document.documentElement.dataset['theme'] === 'light' ? 'light' : 'dark');
  readonly theme = this.current.asReadonly();

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.current.set(next);
    document.documentElement.dataset['theme'] = next;
    // Storage can be blocked by the browser; the choice then lasts until the page is closed.
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }
}
