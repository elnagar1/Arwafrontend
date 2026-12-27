import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../../i18n/language.service';
import { format, softmax } from './tools-logic';

/** Made-up scores for the textbook's example sentence. */
const SCORES = [3.2, 2.4, 1.6, 1.2, -1];

@Component({
  selector: 'app-next-word',
  standalone: true,
  imports: [FormsModule, TranslatePipe],
  template: `
    <p class="tool-result">{{ 'TOOLS.WORD_PROMPT' | translate }} <strong>{{ picked() === null ? '____' : word(picked()!) }}</strong></p>
    <div class="tool-fields">
      <label>{{ 'TOOLS.WORD_TEMPERATURE' | translate }} <bdi dir="ltr">{{ temperature() }}</bdi>
        <input type="range" dir="ltr" min="0.2" max="2" step="0.1" [ngModel]="temperature()" (ngModelChange)="temperature.set($event); clear()"></label>
    </div>
    <p class="tool-note">{{ (temperature() < 0.7 ? 'TOOLS.WORD_LOW' : temperature() > 1.3 ? 'TOOLS.WORD_HIGH' : 'TOOLS.WORD_MIDDLE') | translate }}</p>

    <div class="tool-table-wrap">
      <table class="tool-table">
        <tr><th>{{ 'TOOLS.WORD_CANDIDATE' | translate }}</th><th>{{ 'TOOLS.WORD_PROBABILITY' | translate }}</th><th>{{ 'TOOLS.WORD_TIMES' | translate }}</th></tr>
        @for (probability of probabilities(); track $index) {
          <tr [class.highlight]="picked() === $index">
            <td>{{ word($index) }}</td>
            <td><div class="word-bar" [style.width.%]="probability * 100"></div><span dir="ltr">{{ format(probability * 100, 1) }}%</span></td>
            <td>{{ counts()[$index] }}</td>
          </tr>
        }
      </table>
    </div>
    <div class="tool-pills" style="margin-top: 20px">
      <button type="button" class="tool-pill active" (click)="pick(1)">{{ 'TOOLS.WORD_PICK' | translate }}</button>
      <button type="button" class="tool-pill" (click)="pick(100)">{{ 'TOOLS.WORD_PICK_100' | translate }}</button>
      <button type="button" class="tool-pill" (click)="clear()">{{ 'TOOLS.WORD_CLEAR' | translate }}</button>
    </div>
    <p class="tool-note">{{ 'TOOLS.WORD_NOTE' | translate }}</p>
  `,
  styles: `
    td:nth-child(2) { width: 55%; text-align: start; }
    .word-bar { height: 10px; min-width: 2px; border-radius: 5px; background: var(--primary-blue); }
  `
})
export class NextWordComponent {
  private language = inject(LanguageService);
  readonly format = format;

  temperature = signal(1);
  picked = signal<number | null>(null);
  counts = signal(SCORES.map(() => 0));
  probabilities = computed(() => softmax(SCORES, this.temperature()));

  word(index: number): string {
    return (this.language.lang() === 'ar'
      ? ['مشمس', 'حار', 'لطيف', 'ممطر', 'أرجواني']
      : ['sunny', 'hot', 'mild', 'rainy', 'purple'])[index];
  }

  pick(times: number) {
    const counts = [...this.counts()];
    let index = 0;
    for (let i = 0; i < times; i++) {
      let rest = Math.random();
      index = this.probabilities().findIndex((probability) => (rest -= probability) < 0);
      index = index === -1 ? 0 : index; // rounding can leave a sliver past the last word
      counts[index]++;
    }
    this.counts.set(counts);
    this.picked.set(index);
  }

  clear() {
    this.counts.set(SCORES.map(() => 0));
    this.picked.set(null);
  }
}
