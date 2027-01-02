import { Component, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { environment } from '../../../../environments/environment';
import { GRADES } from '../../../courses/course';
import { formatTimestamp } from '../../../groups/schedule';
import { LanguageService } from '../../../i18n/language.service';
import { whatsappLink } from '../../../site/whatsapp';

interface StudentRow {
  id: number;
  name: string;
  /** The mobile number. */
  username: string;
  parent_phone: string;
  grade: string;
  points_sum_points: number | null;
  completions_count: number;
  attempts_count: number;
  attempts_max_submitted_at: string | null;
}

@Component({
  selector: 'app-admin-students',
  standalone: true,
  imports: [FormsModule, RouterLink, TranslatePipe],
  templateUrl: './admin-students.component.html',
  styleUrls: ['../admin-table.css', '../admin-form.css']
})
export class AdminStudentsComponent {
  language = inject(LanguageService);
  readonly grades = GRADES;
  readonly whatsappLink = whatsappLink;

  students = signal<StudentRow[]>([]);
  status = signal<'loading' | 'ready' | 'failed'>('loading');
  search = signal('');
  grade = signal('');
  visible = computed(() => {
    const text = this.search().trim().toLowerCase();
    return this.students().filter((student) =>
      (!this.grade() || student.grade === this.grade()) &&
      [student.name.toLowerCase(), student.username, student.parent_phone].some((value) => value.includes(text)));
  });

  constructor() {
    inject(HttpClient).get<StudentRow[]>(`${environment.apiUrl}/students`).subscribe({
      next: (students) => {
        this.students.set(students);
        this.status.set('ready');
      },
      error: (err) => {
        console.error(err);
        this.status.set('failed');
      }
    });
  }

  lastSeen(student: StudentRow): string {
    // The database gives this one without a time zone; it is UTC.
    const time = student.attempts_max_submitted_at;
    return time ? formatTimestamp(`${time.replace(' ', 'T')}Z`, this.language.lang()) : '—';
  }
}
