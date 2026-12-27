import { Component, AfterViewInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslatePipe, TranslateDirective } from '@ngx-translate/core';

import { LanguageService } from '../../i18n/language.service';
import { Settings, SiteService } from '../../site/site.service';

declare var AOS: any;

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, CommonModule, TranslatePipe, TranslateDirective],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent implements AfterViewInit {
  private language = inject(LanguageService);
  site = inject(SiteService);

  private readonly defaults = {
    instructor_name_ar: 'أ. أروى عبد الرحمن',
    instructor_name_en: 'Ms. Arwa Abdulrahman',
    instructor_role_ar: 'أستاذة علوم الحاسب',
    instructor_role_en: 'Computer Science Instructor'
  };

  private get settings(): Settings {
    return { ...this.defaults, ...this.site.settings() };
  }

  get localizedName() {
    return this.language.pick(this.settings['instructor_name_ar'], this.settings['instructor_name_en']);
  }

  get localizedRole() {
    return this.language.pick(this.settings['instructor_role_ar'], this.settings['instructor_role_en']);
  }

  get localizedBio() {
    return this.language.pick(this.settings['instructor_bio_ar'], this.settings['instructor_bio_en']);
  }

  ngAfterViewInit() {
    if (typeof AOS !== 'undefined') {
      setTimeout(() => {
        AOS.init({
          duration: 800,
          once: true,
          offset: 100
        });
        AOS.refresh();
      }, 100);
    }
  }
}
