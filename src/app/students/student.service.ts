import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Observable, catchError, finalize, map, of, switchMap, tap } from 'rxjs';

import { environment } from '../../environments/environment';
import { Attempt, AttemptType, Progress, Student } from './types';

export const STUDENT_API = `${environment.apiUrl}/student`;

interface Session {
  token: string;
  expires_at: string;
  student: Student;
}

/** What a visitor without an account has done, remembered on their device only. */
interface GuestWork {
  attempt_ids: string[];
  video_ids: number[];
}

const SESSION_KEY = 'student_session';
const GUEST_KEY = 'guest_progress';
/** The server accepts no more than this. */
const MAX_ATTEMPTS = 200;

// Storage can be blocked by the browser; then things last until the page is closed.
function read<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): void {
  try {
    value ? localStorage.setItem(key, JSON.stringify(value)) : localStorage.removeItem(key);
  } catch {}
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private translate = inject(TranslateService);

  private session = signal<Session | null>(read<Session>(SESSION_KEY));
  private guest = signal<GuestWork>({ attempt_ids: [], video_ids: [], ...read<GuestWork>(GUEST_KEY) });
  private accountLessons = signal<number[]>([]);

  student = computed(() => this.session()?.student ?? null);
  completed = computed(() => new Set(this.session() ? this.accountLessons() : this.guest().video_ids));
  starting = signal(false);

  get token(): string | null {
    return this.session()?.token ?? null;
  }

  register(details: object): Observable<unknown> {
    return this.signIn('register', details);
  }

  login(phone: string, password: string): Observable<unknown> {
    return this.signIn('login', { phone, password });
  }

  logout(): void {
    // Leave even if the server can't be reached; the token expires on its own.
    this.http.post(`${STUDENT_API}/logout`, {}).pipe(finalize(() => this.clearSession()))
      .subscribe({ error: (err) => console.error('Logout request failed', err) });
  }

  clearSession(): void {
    this.accountLessons.set([]);
    this.setSession(null);
  }

  updateProfile(details: object): Observable<Student> {
    return this.http.put<Student>(`${STUDENT_API}/me`, details).pipe(
      tap((student) => this.setSession({ ...this.session()!, student }))
    );
  }

  progress(): Observable<Progress> {
    return this.http.post<Progress>(`${STUDENT_API}/progress`, this.session() ? {} : this.guest()).pipe(
      tap((progress) => {
        if (this.session()) this.accountLessons.set(progress.completed);
      })
    );
  }

  setCompleted(lessonId: number, done: boolean): Observable<unknown> {
    const change = (ids: number[]) => [...ids.filter((id) => id !== lessonId), ...(done ? [lessonId] : [])];
    if (!this.session()) {
      this.setGuest({ ...this.guest(), video_ids: change(this.guest().video_ids) });
      return of(null);
    }
    const url = `${STUDENT_API}/lessons/${lessonId}`;
    return (done ? this.http.put(url, {}) : this.http.delete(url)).pipe(tap(() => this.accountLessons.update(change)));
  }

  /** Starts a quiz or exam and opens its page. */
  start(what: { type: AttemptType; video_id?: number | null; exam_id?: number | null }): void {
    if (this.starting()) return;
    this.starting.set(true);
    const body = what.type === 'mistakes' && !this.session() ? { ...what, attempt_ids: this.guest().attempt_ids } : what;
    this.http.post<Attempt>(`${STUDENT_API}/attempts`, body).pipe(finalize(() => this.starting.set(false))).subscribe({
      next: ({ id }) => {
        if (!this.session()) {
          this.setGuest({ ...this.guest(), attempt_ids: [...this.guest().attempt_ids, id].slice(-MAX_ATTEMPTS) });
        }
        this.router.navigate(['/attempt', id]);
      },
      error: (err: HttpErrorResponse) => {
        console.error(err);
        const code = err.status === 409 ? err.error?.code : null;
        alert(this.translate.instant(
          code && code !== 'no_questions' ? `EXAMS.BLOCKED_${code.toUpperCase()}`
            : code || err.status === 404 ? 'EXAMS.ERR_EMPTY' : 'EXAMS.ERR_START'
        ));
      }
    });
  }

  private signIn(path: string, body: object): Observable<unknown> {
    return this.http.post<Session>(`${STUDENT_API}/${path}`, body).pipe(
      tap((session) => this.setSession(session)),
      switchMap(() => this.claimGuestWork())
    );
  }

  /** Moves the device's results to the account. If that fails they stay, and are moved at the next sign-in. */
  private claimGuestWork(): Observable<unknown> {
    const work = this.guest();
    if (!work.attempt_ids.length && !work.video_ids.length) return of(null);
    return this.http.post(`${STUDENT_API}/claim`, work).pipe(
      map(() => this.setGuest({ attempt_ids: [], video_ids: [] })),
      catchError((err) => {
        console.error('Failed to move earlier results', err);
        return of(null);
      })
    );
  }

  private setSession(session: Session | null): void {
    this.session.set(session);
    write(SESSION_KEY, session);
  }

  private setGuest(work: GuestWork): void {
    this.guest.set(work);
    write(GUEST_KEY, work);
  }
}
