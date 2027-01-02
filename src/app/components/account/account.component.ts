import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable } from 'rxjs';

import { SiteService } from '../../site/site.service';
import { STUDENT_API, StudentService } from '../../students/student.service';
import { AccountFieldsComponent } from './account-fields.component';
import { StudentNavComponent } from '../student-nav/student-nav.component';

/** Signing in and up, and the details of a signed-in student. */
@Component({
  selector: 'app-account',
  standalone: true,
  imports: [AccountFieldsComponent, FormsModule, NgTemplateOutlet, RouterLink, StudentNavComponent, TranslatePipe],
  templateUrl: './account.component.html',
  styleUrls: ['../../students/student-pages.css', './account.component.css']
})
export class AccountComponent {
  private http = inject(HttpClient);
  private router = inject(Router);
  site = inject(SiteService);
  students = inject(StudentService);

  mode = signal<'login' | 'register'>('login');
  details = { name: '', phone: '', parent_phone: '', grade: '', on_leaderboard: true, ...this.students.student() };
  password = '';
  newPassword = '';

  sending = signal(false);
  /** Translation keys. */
  error = signal('');
  saved = signal('');
  rejected = signal<string[]>([]);

  signIn() {
    const request = this.mode() === 'login'
      ? this.students.login(this.details.phone, this.password)
      : this.students.register({ ...this.details, password: this.password });
    this.send(request, () => this.router.navigate(['/progress']), { 401: 'ACCOUNT.ERR_LOGIN' });
  }

  saveDetails() {
    this.send(this.students.updateProfile(this.details), () => this.saved.set('ACCOUNT.SAVED'));
  }

  changePassword() {
    this.send(this.http.put(`${STUDENT_API}/password`, { current: this.password, password: this.newPassword }), () => {
      this.password = this.newPassword = '';
      this.saved.set('ACCOUNT.PASSWORD_CHANGED');
    }, { 409: 'ACCOUNT.ERR_CURRENT' });
  }

  logout() {
    this.details = { name: '', phone: '', parent_phone: '', grade: '', on_leaderboard: true };
    this.password = '';
    this.saved.set('');
    this.students.logout();
  }

  private send(request: Observable<unknown>, done: () => void, messages: Record<number, string> = {}) {
    if (this.sending()) return;
    this.sending.set(true);
    this.error.set('');
    this.saved.set('');
    this.rejected.set([]);
    request.subscribe({
      next: done,
      error: (err: HttpErrorResponse) => {
        this.sending.set(false);
        const fields = Object.keys(err.error?.errors ?? {});
        this.rejected.set(fields);
        this.error.set(messages[err.status]
          ?? ({ 422: 'BOOKING.ERR_FIELDS', 429: 'BOOKING.ERR_THROTTLED' } as Record<number, string>)[err.status]
          ?? 'ADMIN.ERR_SERVER');
      },
      complete: () => this.sending.set(false)
    });
  }
}
