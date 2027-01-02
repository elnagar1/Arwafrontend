import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { environment } from '../../../../environments/environment';
import { Slot, StudyGroup, WEEK_DAYS, cairoNow, formatDate, formatDay, formatTime } from '../../../groups/schedule';
import { LanguageService } from '../../../i18n/language.service';
import { IconComponent } from '../../../icons/icon.component';

interface AdminGroup extends StudyGroup {
  capacity: number;
  is_active: boolean;
  active_bookings_count: number;
}

/** One row of the weekly schedule form; only the ticked days are saved. */
interface DayRow extends Slot {
  enabled: boolean;
}

@Component({
  selector: 'app-admin-groups',
  standalone: true,
  imports: [IconComponent, CommonModule, FormsModule, TranslatePipe],
  templateUrl: './admin-groups.component.html',
  styleUrls: ['../admin-table.css', './admin-groups.component.css']
})
export class AdminGroupsComponent implements OnInit {
  private http = inject(HttpClient);
  private translate = inject(TranslateService);
  language = inject(LanguageService);

  groups: AdminGroup[] = [];
  loading = true;
  saving = false;

  /** The group being added or edited, or null while the list is showing. */
  form: Partial<AdminGroup> | null = null;
  days: DayRow[] = [];

  ngOnInit() {
    this.load();
  }

  openForm(group?: AdminGroup) {
    this.form = group ? { ...group } : { start_date: cairoNow().slice(0, 10), capacity: 20, is_active: true };
    this.days = WEEK_DAYS.map((day) => {
      const slot = group?.schedule.find((item) => item.day === day);
      return { day, start: slot?.start ?? '16:00', end: slot?.end ?? '18:00', enabled: !!slot };
    });
  }

  get scheduleIsValid(): boolean {
    const chosen = this.days.filter((row) => row.enabled);
    return chosen.length > 0 && chosen.every((row) => row.start && row.end && row.start < row.end);
  }

  save() {
    if (!this.form) return;
    this.saving = true;
    const body = {
      ...this.form,
      end_date: this.form.end_date || null,
      schedule: this.days.filter((row) => row.enabled).map(({ day, start, end }) => ({ day, start, end }))
    };
    const url = `${environment.apiUrl}/groups`;
    const request = this.form.id ? this.http.put(`${url}/${this.form.id}`, body) : this.http.post(url, body);

    request.subscribe({
      next: () => {
        this.saving = false;
        this.form = null;
        this.load();
      },
      error: (err) => {
        this.saving = false;
        this.report(err, 'ADMIN.ERR_SAVE');
      }
    });
  }

  remove(group: AdminGroup) {
    if (!confirm(this.translate.instant('ADMIN.CONFIRM_DELETE_GROUP'))) return;
    this.http.delete(`${environment.apiUrl}/groups/${group.id}`).subscribe({
      next: () => this.load(),
      error: (err: HttpErrorResponse) =>
        this.report(err, err.status === 409 ? 'ADMIN.ERR_GROUP_HAS_BOOKINGS' : 'ADMIN.ERR_DELETE')
    });
  }

  dayName(day: number): string {
    return formatDay(day, this.language.lang());
  }

  time(value: string): string {
    return formatTime(value, this.language.lang());
  }

  date(value: string): string {
    return formatDate(value, this.language.lang(), { day: 'numeric', month: 'short', year: 'numeric' });
  }

  private load() {
    this.loading = true;
    this.http.get<AdminGroup[]>(`${environment.apiUrl}/groups?admin=1`).subscribe({
      next: (groups) => {
        this.groups = groups;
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
