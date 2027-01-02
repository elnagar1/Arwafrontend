import { Component, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { GRADES } from '../../courses/course';
import { formatDate, formatTime } from '../../groups/schedule';
import { LanguageService } from '../../i18n/language.service';
import { STUDENT_API, StudentService } from '../../students/student.service';
import { OpenExam } from '../../students/types';
import { StudentNavComponent } from '../student-nav/student-nav.component';
import { IconComponent } from '../../icons/icon.component';

@Component({
  selector: 'app-exams',
  standalone: true,
  imports: [IconComponent, RouterLink, StudentNavComponent, TranslatePipe],
  templateUrl: './exams.component.html',
  styleUrls: ['../../students/student-pages.css', './exams.component.css']
})
export class ExamsComponent {
  language = inject(LanguageService);
  students = inject(StudentService);

  private exams = signal<OpenExam[]>([]);
  status = signal<'loading' | 'ready' | 'failed'>('loading');
  grade = signal(this.students.student()?.grade ?? '');
  grades = computed(() => GRADES.filter((grade) => this.exams().some((exam) => exam.course.grade === grade)));
  /** The chosen year's exams and those meant for everyone. A student's year may have none of its own. */
  visible = computed(() => this.exams().filter((exam) =>
    !this.grades().includes(this.grade()) || !exam.course.grade || exam.course.grade === this.grade()));

  constructor() {
    inject(HttpClient).get<OpenExam[]>(`${STUDENT_API}/exams`).subscribe({
      next: (exams) => {
        this.exams.set(exams);
        this.status.set('ready');
      },
      error: (err) => {
        console.error('Failed to load exams', err);
        this.status.set('failed');
      }
    });
  }

  /** The server sends Egypt time as it reads on the clock. */
  time(value: string): string {
    const date = formatDate(value.slice(0, 10), this.language.lang(), { weekday: 'long', day: 'numeric', month: 'short' });
    return `${date} ${formatTime(value.slice(11, 16), this.language.lang())}`;
  }
}
