import { HttpClient } from '@angular/common/http';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

import { environment } from '../../environments/environment';
import { LanguageService } from '../i18n/language.service';

export type Settings = Record<string, string | null>;

const STORAGE_KEY = 'site_settings';
const DEFAULT_LOGO = '/assets/shafra_logo.jpg';
const DEFAULT_INSTRUCTOR_IMAGE = '/assets/arwa_profile.jpg';

/** Uploaded images are saved as a path on the backend; anything else is already a usable address. */
export function imageUrl(value?: string | null): string {
  return value?.startsWith('/api/images/') ? environment.apiUrl.replace(/\/api$/, '') + value : value ?? '';
}

/** The settings the admin controls: the platform's name and logo, the instructor and the contact details. */
@Injectable({ providedIn: 'root' })
export class SiteService {
  private http = inject(HttpClient);
  private language = inject(LanguageService);
  private translate = inject(TranslateService);

  // Starts from the last visit's settings, so the old name and logo don't flash while loading.
  private current = signal<Settings>(this.readSaved());
  readonly settings = this.current.asReadonly();

  private customName = computed(() => this.language.pick(this.settings()['platform_name_ar'], this.settings()['platform_name_en']));
  readonly name = computed(() => this.customName() || this.translated('NAVBAR.BRAND'));
  readonly logo = computed(() => imageUrl(this.settings()['platform_logo_url']) || DEFAULT_LOGO);
  readonly instructorImage = computed(() => imageUrl(this.settings()['instructor_image_url']) || DEFAULT_INSTRUCTOR_IMAGE);

  /** WhatsApp chat with the number from the settings. */
  readonly supportLink = computed(() => {
    const number = this.settings()['whatsapp_number']?.replace(/\D/g, '');
    return number ? `https://wa.me/${number.startsWith('0') ? '2' + number : number}` : null;
  });

  constructor() {
    effect(() => {
      document.title = this.customName() || this.translated('NAVBAR.PAGE_TITLE');
    });
    effect(() => {
      const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (icon) {
        const logo = this.logo();
        icon.removeAttribute('type');
        icon.href = logo === DEFAULT_LOGO ? 'favicon.ico' : logo;
      }
    });

    this.http.get<Settings>(`${environment.apiUrl}/settings`).subscribe({
      next: (settings) => this.set(settings),
      error: (err) => console.error('Failed to load settings', err)
    });
  }

  set(settings: Settings): void {
    this.current.set(settings);
    // Storage can be blocked by the browser; the site still works without it.
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {}
  }

  private translated(key: string): string {
    this.language.lang(); // re-read when the language changes
    return this.translate.instant(key);
  }

  private readSaved(): Settings {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') ?? {};
    } catch {
      return {};
    }
  }
}
