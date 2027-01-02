import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet, RouterModule } from '@angular/router';
import { TranslatePipe, TranslateDirective } from '@ngx-translate/core';
import { CommonModule, ViewportScroller } from '@angular/common';
import { filter, map } from 'rxjs';

import { LanguageService } from './i18n/language.service';
import { SiteService } from './site/site.service';
import { ThemeService } from './site/theme.service';
import { StudentService } from './students/student.service';
import { IconComponent } from './icons/icon.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IconComponent, RouterOutlet, RouterModule, TranslatePipe, TranslateDirective, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
  language = inject(LanguageService);
  site = inject(SiteService);
  theme = inject(ThemeService);
  students = inject(StudentService);
  isMobileMenuOpen = false;

  private router = inject(Router);
  private url = toSignal(this.router.events.pipe(filter((event) => event instanceof NavigationEnd), map(() => this.router.url)), { initialValue: '' });
  /** WhatsApp chat with the number from the settings; left out of the admin area, where it would cover the forms. */
  supportLink = computed(() => (this.url().startsWith('/admin') ? null : this.site.supportLink()));

  constructor() {
    // Links to a section stop below the sticky header instead of under it.
    inject(ViewportScroller).setOffset([0, 80]);
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}
