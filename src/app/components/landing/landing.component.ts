import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { Lesson, youtubeId } from '../../courses/course';
import { environment } from '../../../environments/environment';
import { LanguageService } from '../../i18n/language.service';
import { Settings, SiteService } from '../../site/site.service';
import { CurriculumSceneComponent } from '../curriculum-scene/curriculum-scene.component';
import { TermGameComponent } from '../term-game/term-game.component';
import { IconComponent } from '../../icons/icon.component';
import { IconName } from '../../icons/icons';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CurriculumSceneComponent, IconComponent, RouterLink, TermGameComponent, TranslatePipe],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent implements OnInit {
  private http = inject(HttpClient);
  language = inject(LanguageService);
  site = inject(SiteService);

  /** Undefined until the lessons arrive, null when they couldn't be loaded. */
  lessons = signal<Lesson[] | null | undefined>(undefined);
  freeLessons = computed(() => (this.lessons() ?? []).filter((lesson) => lesson.is_free && !lesson.is_locked).slice(0, 6));
  /** The first course's opening lessons. */
  syllabus = computed(() => (this.lessons() ?? []).filter((lesson, _, all) => lesson.course_id === Math.min(...all.map((other) => other.course_id))).slice(0, 6).map((lesson) => {
    const title = this.language.pick(lesson.title, lesson.title_en);
    const [, code, name] = title.match(/^(\d+-\d+)\s+(.+)$/s) ?? [null, '', title];
    return { id: lesson.id, course: lesson.course_id, code, name };
  }));

  readonly benefits = [
    { text: 'FEATURE_3', action: 'EXPLORE_CURRICULUM', link: '/courses' },
    { text: 'FEATURE_2', action: 'GO_TO_TOOLS', link: '/tools' },
    { text: 'FEATURE_1', action: 'BOOK_NOW', link: '/book' }
  ];
  readonly tools: { id: string; icon: IconName }[] = [
    { id: 'gates', icon: 'circuit-board' },
    { id: 'compiler', icon: 'square-terminal' },
    { id: 'web', icon: 'app-window' },
    { id: 'encryption', icon: 'lock' },
    { id: 'regression', icon: 'chart-scatter' },
    { id: 'neuron', icon: 'network' }
  ];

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
      next: (lessons) => this.lessons.set(lessons.length ? lessons : null),
      error: (err) => {
        console.error('Error fetching lessons:', err); // the sections that list them just stay hidden
        this.lessons.set(null);
      }
    });
  }

  thumbnail(lesson: Lesson): string | null {
    const id = youtubeId(lesson.youtube_url);
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
  }
}
