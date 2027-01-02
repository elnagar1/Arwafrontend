import { Component, AfterViewInit, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslatePipe, TranslateDirective } from '@ngx-translate/core';

import { DEFAULT_COURSE_IMAGE, Lesson, youtubeId } from '../../courses/course';
import { environment } from '../../../environments/environment';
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
export class LandingComponent implements OnInit, AfterViewInit {
  private http = inject(HttpClient);
  language = inject(LanguageService);
  site = inject(SiteService);

  freeLessons = signal<Lesson[]>([]);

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

  ngOnInit() {
    this.http.get<Lesson[]>(`${environment.apiUrl}/videos`).subscribe({
      next: (lessons) => this.freeLessons.set(lessons.filter((lesson) => lesson.is_free && !lesson.is_locked).slice(0, 6)),
      error: (err) => console.error('Error fetching free lessons:', err) // the section just stays hidden
    });
  }

  thumbnail(lesson: Lesson): string {
    const id = youtubeId(lesson.youtube_url);
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : DEFAULT_COURSE_IMAGE;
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
