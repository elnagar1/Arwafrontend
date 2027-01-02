import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { Course, GRADES } from '../../courses/course';
import { environment } from '../../../environments/environment';
import { LanguageService } from '../../i18n/language.service';
import { imageUrl } from '../../site/site.service';
import { IconComponent } from '../../icons/icon.component';
import { IconName } from '../../icons/icons';

const COVER_ICONS: IconName[] = ['code-xml', 'globe', 'chart-scatter', 'binary', 'network', 'workflow'];

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [IconComponent, RouterLink, TranslatePipe],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css'
})
export class CourseListComponent implements OnInit {
  private http = inject(HttpClient);
  private query = toSignal(inject(ActivatedRoute).queryParamMap);
  language = inject(LanguageService);

  courses = signal<Course[]>([]);
  loading = signal(true);
  failed = signal(false);

  /** Only the years that have courses. */
  grades = computed(() => GRADES.filter((grade) => this.courses().some((course) => course.grade === grade)));
  /** The chosen year, kept in the address so it can be shared. */
  grade = computed(() => {
    const grade = this.query()?.get('grade') ?? null;
    return grade && this.grades().includes(grade) ? grade : null;
  });
  visible = computed(() => this.courses().filter((course) => !this.grade() || course.grade === this.grade()));

  ngOnInit() {
    this.http.get<Course[]>(`${environment.apiUrl}/courses`).subscribe({
      next: (courses) => {
        this.courses.set(courses);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error fetching courses:', err);
        this.failed.set(true);
        this.loading.set(false);
      }
    });
  }

  image(course: Course): string | null {
    return imageUrl(course.image_url) || null;
  }

  /** Drawn on the cover when the course has no picture; neighbours get different ones. */
  icon(course: Course): IconName {
    return COVER_ICONS[course.id % COVER_ICONS.length];
  }
}
