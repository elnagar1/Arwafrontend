import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { EMPTY, Subject, catchError, debounceTime, switchMap, tap } from 'rxjs';

import { LanguageService } from '../../i18n/language.service';
import { STUDENT_API, StudentService } from '../../students/student.service';
import { Answer, Attempt } from '../../students/types';
import { QuestionCardComponent } from '../question-card/question-card.component';
import { IconComponent } from '../../icons/icon.component';

/** Takes a quiz or exam, then shows its correction. */
@Component({
  selector: 'app-attempt',
  standalone: true,
  imports: [IconComponent, QuestionCardComponent, RouterLink, TranslatePipe],
  templateUrl: './attempt.component.html',
  styleUrls: ['../../students/student-pages.css', './attempt.component.css']
})
export class AttemptComponent {
  private http = inject(HttpClient);
  private translate = inject(TranslateService);
  language = inject(LanguageService);
  students = inject(StudentService);

  attempt = signal<Attempt | null>(null);
  answers = signal<Answer[]>([]);
  /** Translation key. */
  error = signal('');
  submitting = signal(false);
  secondsLeft = signal<number | null>(null);

  answered = computed(() => this.answers().filter((answer) => answer !== null).length);
  percent = computed(() => Math.round(100 * (this.attempt()?.score ?? 0) / (this.attempt()?.total || 1)));
  /** The teacher's pass mark decides, if there is one. */
  good = computed(() => this.attempt()?.passed ?? this.percent() >= 60);
  clock = computed(() => {
    const seconds = this.secondsLeft() ?? 0;
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  });

  private changed = new Subject<void>();
  private deadline: number | null = null;
  /** The answers the server has. */
  private saved: Answer[] = [];

  constructor() {
    inject(ActivatedRoute).paramMap.pipe(
      switchMap((params) => {
        this.attempt.set(null);
        this.error.set('');
        this.deadline = null;
        return this.http.get<Attempt>(`${STUDENT_API}/attempts/${encodeURIComponent(params.get('id')!)}`).pipe(
          catchError((err: HttpErrorResponse) => {
            console.error('Failed to load the attempt', err);
            this.error.set(err.status === 404 ? 'EXAMS.NOT_FOUND' : 'COURSES.ERR_LOAD');
            return EMPTY;
          })
        );
      }),
      takeUntilDestroyed()
    ).subscribe((attempt) => this.show(attempt));

    // Answers are saved as they are given, so a lost connection or a closed page loses nothing.
    this.changed.pipe(
      debounceTime(500),
      switchMap(() => this.save()),
      takeUntilDestroyed()
    ).subscribe();

    const timer = setInterval(() => this.tick(), 1000);
    inject(DestroyRef).onDestroy(() => {
      clearInterval(timer);
      // Leaving cancels a save that is waiting or under way, so send it again.
      if (this.attempt() && !this.attempt()!.submitted_at && this.answers() !== this.saved) this.save().subscribe();
    });
  }

  choose(index: number, answer: number) {
    this.answers.update((answers) => answers.map((old, i) => (i === index ? answer : old)));
    this.changed.next();
  }

  finish() {
    const missing = this.answers().length - this.answered();
    if (missing && !confirm(this.translate.instant('EXAMS.CONFIRM_MISSING', { count: missing }))) return;
    this.submit();
  }

  submit() {
    if (this.submitting()) return;
    this.submitting.set(true);
    this.error.set('');
    this.http.post<Attempt>(`${this.url()}/submit`, { answers: this.answers() }).subscribe({
      next: (attempt) => {
        this.show(attempt);
        scrollTo({ top: 0 });
      },
      error: (err) => {
        console.error('Failed to submit', err);
        this.submitting.set(false);
        this.error.set('EXAMS.ERR_SUBMIT');
      },
      complete: () => this.submitting.set(false)
    });
  }

  retry(attempt: Attempt) {
    this.students.start({ type: attempt.type, video_id: attempt.video_id ?? undefined, exam_id: attempt.exam_id ?? undefined });
  }

  private save() {
    const answers = this.answers();
    return this.http.put(this.url(), { answers }).pipe(
      tap(() => (this.saved = answers)),
      catchError((err) => {
        console.error('Failed to save the answers', err);
        return EMPTY;
      })
    );
  }

  private show(attempt: Attempt) {
    this.attempt.set(attempt);
    this.answers.set(attempt.answers);
    this.saved = attempt.answers;
    this.deadline = attempt.seconds_left === null ? null : Date.now() + attempt.seconds_left * 1000;
    this.secondsLeft.set(attempt.seconds_left);
  }

  private tick() {
    if (this.deadline === null) return;
    this.secondsLeft.set(Math.max(0, Math.ceil((this.deadline - Date.now()) / 1000)));
    if (this.secondsLeft() === 0) {
      this.deadline = null; // once; if it fails, the button is still there
      this.submit();
    }
  }

  private url(): string {
    return `${STUDENT_API}/attempts/${this.attempt()!.id}`;
  }
}
