import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { environment } from '../../../../environments/environment';
import { formatDate } from '../../../groups/schedule';
import { SiteService } from '../../../site/site.service';
import { whatsappLink } from '../../../site/whatsapp';
import { Progress, WEAK_BELOW } from '../../../students/types';
import { ProgressViewComponent } from '../../progress-view/progress-view.component';
import { IconComponent } from '../../../icons/icon.component';

interface StudentDetails {
  id: number;
  name: string;
  username: string;
  parent_phone: string;
  grade: string;
  progress: Progress;
}

/** One student's results, with a report to send to their parent. */
@Component({
  selector: 'app-admin-student',
  standalone: true,
  imports: [IconComponent, FormsModule, ProgressViewComponent, RouterLink, TranslatePipe],
  templateUrl: './admin-student.component.html',
  styleUrls: ['../admin-table.css', '../admin-form.css', './admin-student.component.css']
})
export class AdminStudentComponent {
  private http = inject(HttpClient);
  private translate = inject(TranslateService);
  private router = inject(Router);
  private site = inject(SiteService);
  private url = `${environment.apiUrl}/students/${inject(ActivatedRoute).snapshot.params['id']}`;
  readonly whatsappLink = whatsappLink;

  student = signal<StudentDetails | null>(null);
  /** Translation key. */
  error = signal('');
  report = signal('');
  newPassword = signal('');

  constructor() {
    this.http.get<StudentDetails>(this.url).subscribe({
      next: (student) => {
        this.student.set(student);
        this.report.set(this.writeReport(student));
      },
      error: (err: HttpErrorResponse) => {
        console.error(err);
        this.error.set(err.status === 404 ? 'ADMIN.NO_STUDENT' : 'ADMIN.ERR_LOAD');
      }
    });
  }

  resetPassword() {
    if (!confirm(this.translate.instant('ADMIN.CONFIRM_RESET'))) return;
    this.http.post<{ password: string }>(`${this.url}/password`, {}).subscribe({
      next: ({ password }) => this.newPassword.set(password),
      error: (err) => this.fail(err, 'ADMIN.ERR_SAVE')
    });
  }

  remove() {
    if (!confirm(this.translate.instant('ADMIN.CONFIRM_DELETE_STUDENT', { name: this.student()!.name }))) return;
    this.http.delete(this.url).subscribe({
      next: () => this.router.navigate(['/admin/students']),
      error: (err) => this.fail(err, 'ADMIN.ERR_DELETE')
    });
  }

  /** Always in Arabic, whatever language the admin uses: it is for the parent. */
  private writeReport({ name, progress }: StudentDetails): string {
    const count = (items: { status: string }[] = [], ...statuses: string[]) => items.filter((item) => statuses.includes(item.status)).length;
    const weak = progress.topics.filter((topic) => topic.right / topic.total < WEAK_BELOW).slice(0, 3);
    // What is hidden from the student stays out of the message too.
    const results = progress.attempts.filter((attempt) => attempt.type !== 'mistakes' && !attempt.results_hidden).slice(0, 5);
    const { attendance = [], homework = [] } = progress;

    return [
      `السلام عليكم، تقرير متابعة: ${name}`,
      `بتاريخ ${formatDate(new Date().toISOString().slice(0, 10), 'ar', { day: 'numeric', month: 'long', year: 'numeric' })}`,
      '',
      attendance.length && `الحضور: حضر ${count(attendance, 'present', 'late')} من ${attendance.length} (تأخر ${count(attendance, 'late')}، غاب ${count(attendance, 'absent')})`,
      homework.length && `الواجبات: سلّم ${count(homework, 'done', 'late')} من ${homework.length} (لم يسلّم في الموعد ${count(homework, 'missing')})`,
      `الدروس المكتملة: ${progress.completed.length}`,
      results.length && 'آخر النتائج:',
      ...results.map((attempt) => `- ${attempt.title}: ${attempt.score} من ${attempt.total}`),
      weak.length && `يحتاج إلى مراجعة: ${weak.map((topic) => topic.title).join('، ')}`,
      '',
      this.site.settings()['platform_name_ar'] || this.site.name()
    ].filter((line) => typeof line === 'string').join('\n');
  }

  private fail(err: unknown, key: string) {
    console.error(err);
    alert(this.translate.instant(key));
  }
}
