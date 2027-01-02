import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { environment } from '../../../../environments/environment';
import { Course } from '../../../courses/course';
import { LanguageService } from '../../../i18n/language.service';
import { Exam } from '../../../students/types';
import { IconComponent } from '../../../icons/icon.component';

const API = `${environment.apiUrl}/exams`;

@Component({
  selector: 'app-admin-exams',
  standalone: true,
  imports: [IconComponent, CommonModule, FormsModule, TranslatePipe],
  templateUrl: './admin-exams.component.html',
  styleUrls: ['../admin-table.css', '../admin-form.css']
})
export class AdminExamsComponent {
  private http = inject(HttpClient);
  private translate = inject(TranslateService);
  language = inject(LanguageService);

  exams: Exam[] = [];
  courses: Course[] = [];
  loading = true;
  saving = false;
  form: Partial<Exam> | null = null;

  constructor() {
    this.load();
    this.http.get<Course[]>(`${environment.apiUrl}/courses?admin=1`).subscribe({
      next: (courses) => (this.courses = courses),
      error: (err) => this.report(err, 'ADMIN.ERR_LOAD')
    });
  }

  openForm(exam?: Exam) {
    // The time inputs don't accept seconds or a zone.
    this.form = exam ? { ...exam, available_from: exam.available_from?.slice(0, 16), available_until: exam.available_until?.slice(0, 16) } : { course_id: this.courses[0]?.id, duration_minutes: 30, question_count: 20, is_published: false, show_results: true };
  }

  save() {
    if (!this.form) return;
    const { available_from: from, available_until: until } = this.form;
    if (from && until && until <= from) {
      alert(this.translate.instant('ADMIN.ERR_EXAM_TIMES'));
      return;
    }
    this.saving = true;
    (this.form.id ? this.http.put(`${API}/${this.form.id}`, this.form) : this.http.post(API, this.form)).subscribe({
      next: () => {
        this.saving = false;
        this.form = null;
        this.load();
      },
      error: (err) => this.report(err, 'ADMIN.ERR_SAVE')
    });
  }

  remove(exam: Exam) {
    if (!confirm(this.translate.instant('ADMIN.CONFIRM_DELETE_EXAM'))) return;
    this.http.delete(`${API}/${exam.id}`).subscribe({
      next: () => this.load(),
      error: (err) => this.report(err, 'ADMIN.ERR_DELETE')
    });
  }

  private load() {
    this.loading = true;
    this.http.get<Exam[]>(`${API}?admin=1`).subscribe({
      next: (exams) => {
        this.exams = exams;
        this.loading = false;
      },
      error: (err) => this.report(err, 'ADMIN.ERR_LOAD')
    });
  }

  private report(err: unknown, key: string) {
    console.error(err);
    this.loading = this.saving = false;
    alert(this.translate.instant(key));
  }
}
