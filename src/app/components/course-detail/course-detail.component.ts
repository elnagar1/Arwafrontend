import { Component, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { EMPTY, catchError, finalize, switchMap } from 'rxjs';

import { Course, groupBySection, youtubeId } from '../../courses/course';
import { environment } from '../../../environments/environment';
import { LanguageService } from '../../i18n/language.service';
import { StudentService } from '../../students/student.service';
import { IconComponent } from '../../icons/icon.component';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [IconComponent, RouterLink, TranslatePipe],
  templateUrl: './course-detail.component.html',
  styleUrl: './course-detail.component.css'
})
export class CourseDetailComponent {
  private http = inject(HttpClient);
  private sanitizer = inject(DomSanitizer);
  private route = inject(ActivatedRoute);
  private query = toSignal(this.route.queryParamMap);
  language = inject(LanguageService);
  students = inject(StudentService);

  course = signal<Course | null>(null);
  error = signal<string | null>(null);

  lessons = computed(() => this.course()?.videos ?? []);
  sections = computed(() => groupBySection(this.lessons()));
  /** The lesson in the address, else the first one that can be watched. */
  selected = computed(() => {
    const id = Number(this.query()?.get('lesson'));
    return this.lessons().find((lesson) => lesson.id === id)
      ?? this.lessons().find((lesson) => !lesson.is_locked)
      ?? this.lessons()[0]
      ?? null;
  });
  videoUrl = computed(() => {
    const id = youtubeId(this.selected()?.youtube_url);
    return id ? this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${id}`) : null;
  });

  doneCount = computed(() => this.lessons().filter((lesson) => this.students.completed().has(lesson.id)).length);
  saving = signal(false);

  constructor() {
    // The service keeps the completed lessons; a visitor's are already on the device.
    if (this.students.student()) {
      this.students.progress().subscribe({ error: (err) => console.error('Failed to load progress', err) });
    }

    this.route.paramMap.pipe(
      switchMap((params) => {
        this.course.set(null);
        this.error.set(null);
        return this.http.get<Course>(`${environment.apiUrl}/courses/${encodeURIComponent(params.get('id')!)}`).pipe(
          catchError((err: HttpErrorResponse) => {
            console.error('Error fetching the course:', err);
            this.error.set(err.status === 404 ? 'COURSES.NOT_FOUND' : 'COURSES.ERR_LOAD');
            return EMPTY;
          })
        );
      }),
      takeUntilDestroyed()
    ).subscribe((course) => this.course.set(course));
  }

  toggleDone(lessonId: number) {
    this.saving.set(true);
    this.students.setCompleted(lessonId, !this.students.completed().has(lessonId)).pipe(finalize(() => this.saving.set(false)))
      .subscribe({ error: (err) => console.error('Failed to save the lesson', err) });
  }
}
