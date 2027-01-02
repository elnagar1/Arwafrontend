import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { environment } from '../../../../environments/environment';
import { formatDate, formatTime, formatTimestamp } from '../../../groups/schedule';
import { LanguageService } from '../../../i18n/language.service';
import { whatsappLink } from '../../../site/whatsapp';
import { IconComponent } from '../../../icons/icon.component';

type Status = 'pending' | 'confirmed' | 'cancelled';

interface Booking {
  id: number;
  study_group_id: number;
  group?: { name: string; name_en?: string | null } | null;
  date: string;
  time: string;
  status: Status;
  student_name: string;
  student_phone: string;
  parent_phone: string;
  grade: string;
  school: string;
  notes?: string | null;
  created_at: string;
  /** The student's account, when the booking is tied to one. */
  user_id: number | null;
  /** An account with the same number. Numbers aren't verified, so the admin decides. */
  matching_account?: { id: number; name: string } | null;
}

@Component({
  selector: 'app-admin-bookings',
  standalone: true,
  imports: [IconComponent, CommonModule, FormsModule, RouterLink, TranslatePipe],
  templateUrl: './admin-bookings.component.html',
  styleUrls: ['../admin-table.css', './admin-bookings.component.css']
})
export class AdminBookingsComponent implements OnInit {
  private http = inject(HttpClient);
  private translate = inject(TranslateService);
  language = inject(LanguageService);

  readonly statuses: Status[] = ['pending', 'confirmed', 'cancelled'];
  bookings: Booking[] = [];
  loading = true;
  readonly whatsappLink = whatsappLink;

  groupFilter = '';
  statusFilter = '';

  ngOnInit() {
    this.load();
  }

  get visibleBookings(): Booking[] {
    return this.bookings.filter((booking) =>
      (!this.groupFilter || String(booking.study_group_id) === this.groupFilter) &&
      (!this.statusFilter || booking.status === this.statusFilter));
  }

  /** The groups that have bookings, for the filter. */
  get groups(): { id: string; name: string }[] {
    const names = new Map(this.bookings.map((booking) => [String(booking.study_group_id), this.groupName(booking)]));
    return [...names].map(([id, name]) => ({ id, name }));
  }

  count(status: Status): number {
    return this.bookings.filter((booking) => booking.status === status).length;
  }

  setStatus(booking: Booking, status: Status) {
    this.http.put(`${environment.apiUrl}/bookings/${booking.id}`, { status }).subscribe({
      next: () => (booking.status = status),
      error: (err) => this.report(err, 'ADMIN.ERR_SAVE')
    });
  }

  linkAccount(booking: Booking) {
    const account = booking.matching_account!;
    if (!confirm(this.translate.instant('ADMIN.CONFIRM_LINK', { student: booking.student_name, account: account.name }))) return;
    this.http.put(`${environment.apiUrl}/bookings/${booking.id}`, { user_id: account.id }).subscribe({
      next: () => (booking.user_id = account.id),
      error: (err) => this.report(err, 'ADMIN.ERR_SAVE')
    });
  }

  remove(booking: Booking) {
    if (!confirm(this.translate.instant('ADMIN.CONFIRM_DELETE_BOOKING'))) return;
    this.http.delete(`${environment.apiUrl}/bookings/${booking.id}`).subscribe({
      next: () => (this.bookings = this.bookings.filter((item) => item !== booking)),
      error: (err) => this.report(err, 'ADMIN.ERR_DELETE')
    });
  }

  groupName(booking: Booking): string {
    return this.language.pick(booking.group?.name, booking.group?.name_en);
  }

  firstSession(booking: Booking): string {
    const lang = this.language.lang();
    return `${formatDate(booking.date, lang, { weekday: 'long', day: 'numeric', month: 'short' })} · ${formatTime(booking.time, lang)}`;
  }

  bookedAt(booking: Booking): string {
    return formatTimestamp(booking.created_at, this.language.lang());
  }

  private load() {
    this.http.get<Booking[]>(`${environment.apiUrl}/bookings`).subscribe({
      next: (bookings) => {
        this.bookings = bookings;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.report(err, 'ADMIN.ERR_LOAD');
      }
    });
  }

  private report(err: unknown, key: string) {
    console.error(err);
    alert(this.translate.instant(key));
  }
}
