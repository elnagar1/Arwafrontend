import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { environment } from '../../../../environments/environment';
import { Lesson } from '../../../courses/course';
import { StudyGroup, addDays, cairoNow, formatDate } from '../../../groups/schedule';
import { LanguageService } from '../../../i18n/language.service';
import { AttendanceStatus, Exam, HomeworkStatus } from '../../../students/types';
import { IconComponent } from '../../../icons/icon.component';

interface AttendanceRow {
  /** The booking's id. */
  id: number;
  student_name: string;
  user_id: number | null;
  status: AttendanceStatus | null;
}

interface Homework {
  id: number;
  title: string;
  due_date: string;
  video: { title: string; title_en: string | null } | null;
  exam: { title: string; title_en: string | null } | null;
  students: { name: string; status: HomeworkStatus }[];
}

/** Attendance and homework of one study group. */
@Component({
  selector: 'app-admin-classroom',
  standalone: true,
  imports: [IconComponent, CommonModule, FormsModule, RouterLink, TranslatePipe],
  templateUrl: './admin-classroom.component.html',
  styleUrls: ['../admin-table.css', '../admin-form.css', './admin-classroom.component.css']
})
export class AdminClassroomComponent {
  private http = inject(HttpClient);
  private translate = inject(TranslateService);
  language = inject(LanguageService);

  readonly statuses: AttendanceStatus[] = ['present', 'late', 'absent'];
  readonly today = cairoNow().slice(0, 10);

  groups: StudyGroup[] = [];
  group: StudyGroup | null = null;
  loading = true;
  saving = false;

  date = this.today;
  rows: AttendanceRow[] = [];
  attendanceSaved = false;

  homeworks: Homework[] = [];
  lessons: Lesson[] = [];
  exams: Exam[] = [];
  /** target is "video:ID" or "exam:ID". */
  form = { title: '', target: '', due_date: addDays(this.today, 7) };

  constructor() {
    this.http.get<StudyGroup[]>(`${environment.apiUrl}/groups?admin=1`).subscribe({
      next: (groups) => {
        this.groups = groups;
        this.loading = false;
        this.group = groups[0] ?? null;
        this.loadGroup();
      },
      error: (err) => this.report(err, 'ADMIN.ERR_LOAD')
    });
    this.http.get<Lesson[]>(`${environment.apiUrl}/videos?admin=1`).subscribe({
      next: (lessons) => (this.lessons = lessons.filter((lesson) => !lesson.is_locked && lesson.questions_count)),
      error: (err) => this.report(err, 'ADMIN.ERR_LOAD')
    });
    this.http.get<Exam[]>(`${environment.apiUrl}/exams?admin=1`).subscribe({
      next: (exams) => (this.exams = exams.filter((exam) => exam.is_published)),
      error: (err) => this.report(err, 'ADMIN.ERR_LOAD')
    });
  }

  loadGroup() {
    if (!this.group) return;
    this.date = this.lastSession(this.group);
    this.loadAttendance();
    this.loadHomework();
  }

  loadAttendance() {
    this.rows = [];
    this.attendanceSaved = false;
    if (!this.date) return;
    const asked = `${this.group!.id} ${this.date}`;
    this.http.get<AttendanceRow[]>(`${this.groupUrl()}/attendance?date=${this.date}`).subscribe({
      next: (rows) => {
        if (asked === `${this.group!.id} ${this.date}`) this.rows = rows; // else something else was chosen meanwhile
      },
      error: (err) => this.report(err, 'ADMIN.ERR_LOAD')
    });
  }

  mark(row: AttendanceRow, status: AttendanceStatus) {
    row.status = row.status === status ? null : status; // a second click clears it
    this.attendanceSaved = false;
  }

  markAllPresent() {
    this.rows.forEach((row) => (row.status ??= 'present'));
    this.attendanceSaved = false;
  }

  saveAttendance() {
    this.saving = true;
    const records = this.rows.map((row) => ({ booking_id: row.id, status: row.status }));
    this.http.put(`${this.groupUrl()}/attendance`, { date: this.date, records }).subscribe({
      next: () => {
        this.saving = false;
        this.attendanceSaved = true;
      },
      error: (err) => this.report(err, 'ADMIN.ERR_SAVE')
    });
  }

  addHomework() {
    const [type, id] = this.form.target.split(':');
    this.saving = true;
    this.http.post(`${this.groupUrl()}/homework`, { title: this.form.title, due_date: this.form.due_date, [`${type}_id`]: Number(id) }).subscribe({
      next: () => {
        this.saving = false;
        this.form = { ...this.form, title: '', target: '' };
        this.loadHomework();
      },
      error: (err) => this.report(err, 'ADMIN.ERR_SAVE')
    });
  }

  removeHomework(homework: Homework) {
    if (!confirm(this.translate.instant('ADMIN.CONFIRM_DELETE_HOMEWORK'))) return;
    this.http.delete(`${environment.apiUrl}/homework/${homework.id}`).subscribe({
      next: () => this.loadHomework(),
      error: (err) => this.report(err, 'ADMIN.ERR_DELETE')
    });
  }

  count(homework: Homework, ...statuses: HomeworkStatus[]): number {
    return homework.students.filter((student) => statuses.includes(student.status)).length;
  }

  day(date: string): string {
    return formatDate(date, this.language.lang(), { weekday: 'long', day: 'numeric', month: 'long' });
  }

  private loadHomework() {
    const group = this.group;
    this.http.get<Homework[]>(`${this.groupUrl()}/homework`).subscribe({
      next: (homeworks) => {
        if (group === this.group) this.homeworks = homeworks;
      },
      error: (err) => this.report(err, 'ADMIN.ERR_LOAD')
    });
  }

  /** The group's latest meeting up to today, which is most likely the one to record. */
  private lastSession(group: StudyGroup): string {
    for (let back = 0; back < 7; back++) {
      const date = addDays(this.today, -back);
      const day = new Date(`${date}T00:00:00Z`).getUTCDay();
      if (date >= group.start_date && group.schedule.some((slot) => slot.day === day)) return date;
    }
    return this.today;
  }

  private groupUrl(): string {
    return `${environment.apiUrl}/groups/${this.group!.id}`;
  }

  private report(err: unknown, key: string) {
    console.error(err);
    this.loading = this.saving = false;
    alert(this.translate.instant(key));
  }
}
