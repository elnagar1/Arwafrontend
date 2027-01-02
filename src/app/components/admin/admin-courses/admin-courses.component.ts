import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { Course, GRADES, Lesson } from '../../../courses/course';
import { LanguageService } from '../../../i18n/language.service';
import { shrinkImage } from '../../../site/shrink-image';
import { imageUrl } from '../../../site/site.service';
import { IconComponent } from '../../../icons/icon.component';

const API = `${environment.apiUrl}/courses`;

@Component({
  selector: 'app-admin-courses',
  standalone: true,
  imports: [IconComponent, CommonModule, FormsModule, TranslatePipe],
  templateUrl: './admin-courses.component.html',
  styleUrls: ['../admin-table.css', '../admin-form.css', './admin-courses.component.css']
})
export class AdminCoursesComponent implements OnInit {
  private http = inject(HttpClient);
  private translate = inject(TranslateService);
  language = inject(LanguageService);

  readonly grades = GRADES;
  readonly imageUrl = imageUrl;

  courses: Course[] = [];
  loading = true;
  saving = false;
  uploading = false;

  /** The course being added or edited, or null while the list is showing. */
  form: Partial<Course> | null = null;
  /** The course whose lessons are being put in order. */
  ordering: Course | null = null;
  lessons: Lesson[] = [];

  ngOnInit() {
    this.load();
  }

  openForm(course?: Course) {
    this.form = course ? { ...course } : { grade: null, is_published: true };
  }

  save() {
    if (!this.form) return;
    this.saving = true;
    const request = this.form.id ? this.http.put(`${API}/${this.form.id}`, this.form) : this.http.post(API, this.form);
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

  remove(course: Course) {
    if (!confirm(this.translate.instant('ADMIN.CONFIRM_DELETE_COURSE'))) return;
    this.http.delete(`${API}/${course.id}`).subscribe({
      next: () => this.load(),
      error: (err: HttpErrorResponse) =>
        this.report(err, err.status === 409 ? 'ADMIN.ERR_COURSE_HAS_VIDEOS' : 'ADMIN.ERR_DELETE')
    });
  }

  openLessons(course: Course) {
    this.http.get<Course>(`${API}/${course.id}`).subscribe({
      next: ({ videos }) => {
        this.ordering = course;
        this.lessons = videos ?? [];
      },
      error: (err) => this.report(err, 'ADMIN.ERR_LOAD')
    });
  }

  moveCourse(index: number, step: number) {
    this.move(this.courses, index, step, `${API}/order`);
  }

  moveLesson(index: number, step: number) {
    this.move(this.lessons, index, step, `${API}/${this.ordering!.id}/videos/order`);
  }

  async uploadImage(input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = ''; // lets the same file be picked again
    const form = this.form;
    if (!file || !form) return;

    this.uploading = true;
    try {
      const blob = await shrinkImage(file, 1280, 'image/jpeg').catch((err) => {
        this.report(err, 'ADMIN.ERR_IMAGE_TYPE');
        return null;
      });
      if (!blob) return;
      const body = new FormData();
      body.append('image', blob, 'image');
      // Null when the session has expired: the interceptor is already opening the login page.
      const saved = await firstValueFrom(this.http.post<{ path: string }>(`${environment.apiUrl}/images`, body), { defaultValue: null });
      if (saved) form.image_url = saved.path;
    } catch (err) {
      this.report(err, 'ADMIN.ERR_UPLOAD');
    } finally {
      this.uploading = false;
    }
  }

  /** Swaps an item with its neighbour and saves the whole order, putting it back if that fails. */
  private move(items: { id: number }[], index: number, step: number, url: string) {
    const swap = () => ([items[index], items[index + step]] = [items[index + step], items[index]]);
    swap();
    this.saving = true;
    this.http.put(url, { ids: items.map((item) => item.id) }).subscribe({
      next: () => (this.saving = false),
      error: (err) => {
        this.saving = false;
        swap();
        this.report(err, 'ADMIN.ERR_SAVE');
      }
    });
  }

  private load() {
    this.loading = true;
    this.http.get<Course[]>(`${API}?admin=1`).subscribe({
      next: (courses) => {
        this.courses = courses;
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
