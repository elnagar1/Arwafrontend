import { Component, ElementRef, OnInit, computed, inject, signal, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

import { environment } from '../../../environments/environment';
import {
  GRADES, OpenGroup, Session, WEEK_DAYS, addDays, cairoNow, formatDate, formatDay, formatTime, monthCells, monthStart, sessionsOn
} from '../../groups/schedule';
import { LanguageService } from '../../i18n/language.service';
import { SiteService } from '../../site/site.service';
import { STUDENT_API, StudentService } from '../../students/student.service';
import { IconComponent } from '../../icons/icon.component';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [IconComponent, CommonModule, FormsModule, TranslatePipe],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css'
})
export class BookingComponent implements OnInit {
  private http = inject(HttpClient);
  language = inject(LanguageService);
  private site = inject(SiteService);
  private students = inject(StudentService);

  readonly grades = GRADES;
  private now = signal(cairoNow());
  today = computed(() => this.now().slice(0, 10));

  groups = signal<OpenGroup[]>([]);
  status = signal<'loading' | 'ready' | 'failed'>('loading');
  whatsappNumber = computed(() => this.site.settings()['whatsapp_number'] ?? '');

  month = signal(monthStart(this.today()));
  selectedDate = signal(this.today());
  session = signal<Session | null>(null);
  booked = signal<Session | null>(null);

  student = this.emptyStudent();
  submitted = signal(false);
  sending = signal(false);
  /** Translation key of the last booking error. */
  error = signal('');
  rejectedFields = signal<string[]>([]);

  weekDays = computed(() => WEEK_DAYS.map((day) => formatDay(day, this.language.lang(), 'short')));
  monthTitle = computed(() => formatDate(this.month(), this.language.lang(), { month: 'long', year: 'numeric' }));
  isFirstMonth = computed(() => this.month() <= monthStart(this.today()));
  days = computed(() => monthCells(this.month()).map((date) => date && {
    date,
    number: Number(date.slice(8)),
    label: formatDate(date, this.language.lang(), { weekday: 'long', day: 'numeric', month: 'long' }),
    sessions: sessionsOn(this.groups(), date, this.now())
  }));
  daySessions = computed(() => sessionsOn(this.groups(), this.selectedDate(), this.now()));

  private formCard = viewChild<ElementRef<HTMLElement>>('formCard');
  private successCard = viewChild<ElementRef<HTMLElement>>('successCard');

  ngOnInit() {
    this.loadGroups(true);
  }

  changeMonth(offset: number) {
    this.month.set(monthStart(this.month(), offset));
  }

  selectDate(date: string) {
    this.selectedDate.set(date);
    this.session.set(null);
  }

  chooseSession(session: Session) {
    this.session.set(session);
    this.booked.set(null);
    this.error.set('');
    this.scrollTo(this.formCard);
  }

  submit(form: NgForm) {
    const session = this.session();
    this.submitted.set(true);
    this.rejectedFields.set([]);
    this.error.set('');
    if (!session || this.sending()) return;
    if (form.invalid) {
      this.error.set('BOOKING.ERR_FIELDS');
      return;
    }

    this.sending.set(true);
    // A signed-in student's booking is tied to their account.
    this.http.post(`${this.students.student() ? STUDENT_API : environment.apiUrl}/bookings`, {
      ...this.student, study_group_id: session.group.id, date: session.date
    }).subscribe({
      next: () => {
        this.sending.set(false);
        this.booked.set(session);
        this.session.set(null);
        this.student = this.emptyStudent();
        this.submitted.set(false);
        this.scrollTo(this.successCard);
        this.loadGroups();
      },
      error: (err: HttpErrorResponse) => {
        this.sending.set(false);
        this.showError(err);
      }
    });
  }

  dateText(date: string): string {
    return formatDate(date, this.language.lang(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  timeText(session: Session): string {
    const lang = this.language.lang();
    return `${formatTime(session.start, lang)} - ${formatTime(session.end, lang)}`;
  }

  startText(session: Session): string {
    return formatTime(session.start, this.language.lang());
  }

  private emptyStudent() {
    const account = this.students.student();
    return {
      student_name: account?.name ?? '', student_phone: account?.phone ?? '', parent_phone: account?.parent_phone ?? '',
      grade: account?.grade ?? '', school: '', notes: ''
    };
  }

  /** Waits a tick, because the card has only just been added to the page. */
  private scrollTo(card: () => ElementRef<HTMLElement> | undefined) {
    setTimeout(() => card()?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  private loadGroups(pickDate = false) {
    this.now.set(cairoNow());
    this.http.get<OpenGroup[]>(`${environment.apiUrl}/groups`).subscribe({
      next: (groups) => {
        this.groups.set(groups);
        this.status.set('ready');
        if (pickDate) this.openFirstAvailableDay();
      },
      error: (err) => {
        console.error('Failed to load groups', err);
        this.status.set('failed');
      }
    });
  }

  /** Starts the calendar on the next day with a free seat, looking up to a year ahead. */
  private openFirstAvailableDay() {
    for (let i = 0; i < 366; i++) {
      const date = addDays(this.today(), i);
      if (sessionsOn(this.groups(), date, this.now()).some((session) => session.group.seats_left > 0)) {
        this.selectedDate.set(date);
        this.month.set(monthStart(date));
        return;
      }
    }
  }

  private showError(err: HttpErrorResponse) {
    switch (err.status) {
      case 409:
        this.error.set(`BOOKING.ERR_${String(err.error?.code).toUpperCase()}`);
        this.loadGroups(); // the calendar was out of date
        break;
      case 422:
        this.error.set('BOOKING.ERR_FIELDS');
        this.rejectedFields.set(Object.keys(err.error?.errors ?? {}));
        break;
      case 429:
        this.error.set('BOOKING.ERR_THROTTLED');
        break;
      default:
        this.error.set('BOOKING.ERR_SERVER');
    }
  }
}
