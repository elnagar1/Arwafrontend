import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { STUDENT_API, StudentService } from '../../students/student.service';
import { Answer, Question } from '../../students/types';
import { QuestionCardComponent } from '../question-card/question-card.component';
import { StudentNavComponent } from '../student-nav/student-nav.component';
import { IconComponent } from '../../icons/icon.component';

interface Daily {
  question: Question | null;
  answer: Answer;
}

interface Leader {
  rank: number;
  name: string;
  points: number;
  me: boolean;
}

/** The question of the day and the month's leaderboard. */
@Component({
  selector: 'app-challenge',
  standalone: true,
  imports: [IconComponent, QuestionCardComponent, RouterLink, StudentNavComponent, TranslatePipe],
  templateUrl: './challenge.component.html',
  styleUrls: ['../../students/student-pages.css', './challenge.component.css']
})
export class ChallengeComponent {
  private http = inject(HttpClient);
  students = inject(StudentService);

  daily = signal<Daily | null>(null);
  choice = signal<Answer>(null);
  leaders = signal<Leader[] | null>(null);
  sending = signal(false);
  /** Translation key. */
  error = signal('');

  constructor() {
    this.loadDaily();
    this.loadLeaders();
  }

  send(question: Question) {
    this.sending.set(true);
    this.error.set('');
    this.http.post<Daily>(`${STUDENT_API}/daily`, { question_id: question.id, answer: this.choice() }).subscribe({
      next: (daily) => {
        this.show(daily);
        this.loadLeaders();
      },
      error: (err: HttpErrorResponse) => {
        this.sending.set(false);
        if (err.status === 409) this.loadDaily(); // a new day has started
        this.error.set(err.status === 409 ? 'CHALLENGE.CHANGED' : 'CHALLENGE.ERR_SEND');
      },
      complete: () => this.sending.set(false)
    });
  }

  private show(daily: Daily) {
    this.daily.set(daily);
    this.choice.set(daily.answer);
  }

  private loadDaily() {
    this.http.get<Daily>(`${STUDENT_API}/daily`).subscribe({
      next: (daily) => this.show(daily),
      error: (err) => {
        console.error('Failed to load the question of the day', err);
        this.error.set('COURSES.ERR_LOAD');
      }
    });
  }

  private loadLeaders() {
    if (!this.students.student()) return;
    this.http.get<Leader[]>(`${STUDENT_API}/leaderboard`).subscribe({
      next: (leaders) => this.leaders.set(leaders),
      error: (err) => console.error('Failed to load the leaderboard', err)
    });
  }
}
