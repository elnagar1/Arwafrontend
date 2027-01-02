import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { formatDate, formatTimestamp } from '../../groups/schedule';
import { LanguageService } from '../../i18n/language.service';
import { StudentService } from '../../students/student.service';
import { Progress, WEAK_BELOW } from '../../students/types';
import { QuestionCardComponent } from '../question-card/question-card.component';
import { IconComponent } from '../../icons/icon.component';
import { IconName } from '../../icons/icons';

const BADGES: Record<string, IconName> = {
  first_quiz: 'flag', perfect: 'badge-check', lessons_10: 'book-open', exams_3: 'graduation-cap', daily_7: 'flame', points_200: 'star'
};

/** A student's results, for themselves or (readonly) for the admin. */
@Component({
  selector: 'app-progress-view',
  standalone: true,
  imports: [IconComponent, QuestionCardComponent, RouterLink, TranslatePipe],
  templateUrl: './progress-view.component.html',
  styleUrls: ['../../students/student-pages.css', './progress-view.component.css']
})
export class ProgressViewComponent {
  language = inject(LanguageService);
  students = inject(StudentService);

  progress = input.required<Progress>();
  readonly = input(false);

  readonly weakBelow = WEAK_BELOW;
  average = computed(() => {
    const scores = this.progress().attempts.flatMap(({ score, total }) => (score === null ? [] : [score / total]));
    return scores.length ? Math.round(100 * scores.reduce((sum, score) => sum + score, 0) / scores.length) : null;
  });
  badges = computed(() => Object.entries(this.progress().badges ?? {}).map(([key, earned]) => ({
    earned, icon: BADGES[key] ?? 'award', label: `BADGES.${key.toUpperCase()}`
  })));

  day(date: string): string {
    return formatDate(date, this.language.lang(), { weekday: 'long', day: 'numeric', month: 'short' });
  }

  time(timestamp: string): string {
    return formatTimestamp(timestamp, this.language.lang());
  }

  /** The tag's colour for homework and attendance. */
  tone(status: string): string {
    return ['done', 'present'].includes(status) ? 'good' : ['missing', 'absent'].includes(status) ? 'bad' : '';
  }
}
