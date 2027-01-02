import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { environment } from '../../../../environments/environment';
import { Course, Lesson } from '../../../courses/course';
import { LanguageService } from '../../../i18n/language.service';
import { Question } from '../../../students/types';
import { QuestionCardComponent } from '../../question-card/question-card.component';
import { IMPORT_COLUMNS, ImportResult, parseQuestions } from './import';
import { IconComponent } from '../../../icons/icon.component';

const API = `${environment.apiUrl}/questions`;
const MAX_OPTIONS = 6;

interface AdminQuestion extends Question {
  course_id: number;
  correct: number;
  difficulty: string;
}

/** The form keeps each option's two languages together. */
interface QuestionForm extends Omit<AdminQuestion, 'id' | 'options' | 'options_en'> {
  id?: number;
  options: { ar: string; en: string }[];
}

@Component({
  selector: 'app-admin-questions',
  standalone: true,
  imports: [IconComponent, CommonModule, FormsModule, QuestionCardComponent, TranslatePipe],
  templateUrl: './admin-questions.component.html',
  styleUrls: ['../admin-table.css', '../admin-form.css', './admin-questions.component.css']
})
export class AdminQuestionsComponent {
  private http = inject(HttpClient);
  private translate = inject(TranslateService);
  language = inject(LanguageService);

  readonly difficulties = ['easy', 'medium', 'hard'];
  readonly maxOptions = MAX_OPTIONS;

  courses: Course[] = [];
  lessons: Lesson[] = [];
  questions: AdminQuestion[] = [];
  loading = true;
  saving = false;

  courseId: number | null = null;
  /** A lesson's id, "none" for questions without one, or empty for all. */
  lessonFilter: number | 'none' | '' = '';
  difficultyFilter = '';

  form: QuestionForm | null = null;
  importing = false;
  importLesson: number | null = null;
  importText = '';
  imported: ImportResult = { rows: [], errors: [] };
  headerCopied = false;

  constructor() {
    this.http.get<Course[]>(`${environment.apiUrl}/courses?admin=1`).subscribe({
      next: (courses) => {
        this.courses = courses;
        this.courseId = courses[0]?.id ?? null;
        this.loadCourse();
      },
      error: (err) => this.report(err, 'ADMIN.ERR_LOAD')
    });
  }

  get visible(): AdminQuestion[] {
    return this.questions.filter((question) =>
      (this.lessonFilter === '' || question.video_id === (this.lessonFilter === 'none' ? null : this.lessonFilter)) &&
      (!this.difficultyFilter || question.difficulty === this.difficultyFilter));
  }

  loadCourse() {
    this.lessonFilter = '';
    this.questions = this.lessons = [];
    this.loading = false;
    if (!this.courseId) return;
    this.load();
  }

  lessonTitle(id: number | null): string {
    const lesson = this.lessons.find((item) => item.id === id);
    return lesson ? this.language.pick(lesson.title, lesson.title_en) : this.translate.instant('ADMIN.WHOLE_COURSE');
  }

  openForm(question?: AdminQuestion) {
    this.form = question
      ? { ...question, options: question.options.map((ar, i) => ({ ar, en: question.options_en?.[i] ?? '' })) }
      : {
          course_id: this.courseId!, video_id: this.chosenLesson(), text: '', correct: 0, difficulty: 'medium',
          options: [{ ar: '', en: '' }, { ar: '', en: '' }, { ar: '', en: '' }, { ar: '', en: '' }]
        };
  }

  removeOption(index: number) {
    const form = this.form!;
    form.options.splice(index, 1);
    if (form.correct === index) form.correct = 0;
    if (form.correct > index) form.correct--;
  }

  save() {
    const form = this.form!;
    const translated = form.options.filter((option) => option.en.trim()).length;
    if (translated && translated < form.options.length) {
      alert(this.translate.instant('IMPORT.ERR_ENGLISH'));
      return;
    }
    const body = {
      ...form, options: form.options.map((option) => option.ar), options_en: translated ? form.options.map((option) => option.en) : null
    };
    this.saving = true;
    (form.id ? this.http.put(`${API}/${form.id}`, body) : this.http.post(API, body)).subscribe({
      next: () => {
        this.saving = false;
        this.form = null;
        this.load();
      },
      error: (err) => this.report(err, 'ADMIN.ERR_SAVE')
    });
  }

  remove(question: AdminQuestion) {
    if (!confirm(this.translate.instant('ADMIN.CONFIRM_DELETE_QUESTION'))) return;
    this.http.delete(`${API}/${question.id}`).subscribe({
      next: () => this.load(),
      error: (err) => this.report(err, 'ADMIN.ERR_DELETE')
    });
  }

  openImport() {
    this.importing = true;
    this.importLesson = this.chosenLesson();
    this.importText = '';
    this.headerCopied = false;
    this.parseImport();
  }

  parseImport() {
    this.imported = parseQuestions(this.importText);
  }

  copyHeader() {
    navigator.clipboard.writeText(IMPORT_COLUMNS.join('\t')).then(
      () => (this.headerCopied = true),
      (err) => this.report(err, 'ADMIN.ERR_COPY')
    );
  }

  saveImport() {
    this.saving = true;
    this.http.post(`${API}/import`, { course_id: this.courseId, video_id: this.importLesson, rows: this.imported.rows }).subscribe({
      next: () => {
        this.saving = false;
        this.importing = false;
        this.load();
      },
      error: (err) => this.report(err, 'ADMIN.ERR_SAVE')
    });
  }

  private chosenLesson(): number | null {
    return typeof this.lessonFilter === 'number' ? this.lessonFilter : null;
  }

  private load() {
    this.loading = true;
    const courseId = this.courseId;
    this.http.get<Course>(`${environment.apiUrl}/courses/${courseId}`).subscribe({
      next: ({ videos }) => {
        if (courseId === this.courseId) this.lessons = videos ?? [];
      },
      error: (err) => this.report(err, 'ADMIN.ERR_LOAD')
    });
    this.http.get<AdminQuestion[]>(`${API}?course_id=${courseId}`).subscribe({
      next: (questions) => {
        if (courseId !== this.courseId) return; // another course was chosen meanwhile
        this.questions = questions;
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
