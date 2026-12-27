import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { TranslatePipe, TranslateDirective } from '@ngx-translate/core';
import { CommonModule, ViewportScroller } from '@angular/common';

import { LanguageService } from './i18n/language.service';
import { SiteService } from './site/site.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, TranslatePipe, TranslateDirective, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
  language = inject(LanguageService);
  site = inject(SiteService);
  isMobileMenuOpen = false;

  constructor() {
    // Links to a section stop below the sticky header instead of under it.
    inject(ViewportScroller).setOffset([0, 80]);
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}
