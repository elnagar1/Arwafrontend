import { Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../../icons/icon.component';

import { AlgorithmId, parseNumbers, runAlgorithm } from './tools-logic';

const MAX_ITEMS = 12;

@Component({
  selector: 'app-algorithms',
  standalone: true,
  imports: [IconComponent, FormsModule, TranslatePipe],
  template: `
    <div class="tool-pills">
      @for (id of algorithms; track id) {
        <button type="button" class="tool-pill" [class.active]="algorithm() === id" (click)="algorithm.set(id); reset()">{{ 'TOOLS.ALGO_' + id.toUpperCase() | translate }}</button>
      }
    </div>
    <p class="tool-note">{{ 'TOOLS.ALGO_ABOUT_' + algorithm().toUpperCase() | translate }}</p>

    <div class="tool-fields">
      <label style="flex: 3 1 240px">{{ 'TOOLS.ALGO_NUMBERS' | translate: { max: maxItems } }}
        <input type="text" dir="ltr" [ngModel]="text()" (ngModelChange)="text.set($event); reset()">
      </label>
      @if (isSearch()) {
        <label>{{ 'TOOLS.ALGO_TARGET' | translate }}<input type="number" dir="ltr" [ngModel]="target()" (ngModelChange)="target.set($event); reset()"></label>
      }
    </div>

    @if (step(); as current) {
      <div class="algo-bars" dir="ltr">
        @for (item of current.items; track $index) {
          <div class="algo-bar" [class.active]="current.active.includes($index)" [class.done]="current.done.includes($index)"
               [class.excluded]="current.excluded.includes($index)">
            <span>{{ item }}</span>
            <div [style.height.px]="barHeight(item)"></div>
          </div>
        }
      </div>
      <p class="tool-result" aria-live="polite">{{ 'TOOLS.ALGO_STEP_' + current.message | translate: current.params }}</p>

      <div class="tool-pills">
        <button type="button" class="tool-pill" [disabled]="index() === 0" (click)="move(-1)">{{ 'TOOLS.ALGO_PREV' | translate }}</button>
        <button type="button" class="tool-pill active" (click)="togglePlay()"><app-icon [name]="playing() ? 'pause' : 'play'" /> {{ (playing() ? 'TOOLS.ALGO_PAUSE' : 'TOOLS.ALGO_PLAY') | translate }}</button>
        <button type="button" class="tool-pill" [disabled]="isLast()" (click)="move(1)">{{ 'TOOLS.ALGO_NEXT' | translate }}</button>
        <button type="button" class="tool-pill" (click)="reset()">{{ 'TOOLS.ALGO_RESET' | translate }}</button>
      </div>

      <div class="tool-stats">
        <div class="tool-stat"><span>{{ 'TOOLS.ALGO_STEP' | translate }}</span><strong dir="ltr">{{ index() }} / {{ steps().length - 1 }}</strong></div>
        <div class="tool-stat"><span>{{ 'TOOLS.ALGO_COMPARISONS' | translate }}</span><strong>{{ current.comparisons }}</strong></div>
        @if (!isSearch()) {
          <div class="tool-stat"><span>{{ 'TOOLS.ALGO_SWAPS' | translate }}</span><strong>{{ current.swaps }}</strong></div>
        }
      </div>
    } @else {
      <p class="tool-error">{{ 'TOOLS.ALGO_ERR' | translate: { max: maxItems } }}</p>
    }
  `,
  styles: `
    .algo-bars { display: flex; align-items: flex-end; justify-content: center; gap: 6px; min-height: 190px; margin: 20px 0; }
    .algo-bar { flex: 0 1 48px; min-width: 0; text-align: center; font-family: var(--font-mono); }
    .algo-bar div { background: var(--accent); border-radius: 6px 6px 0 0; }
    .algo-bar.active div { background: var(--accent-orange); }
    .algo-bar.done div { background: #22c55e; }
    .algo-bar.excluded { opacity: 0.3; }
  `
})
export class AlgorithmsComponent implements OnDestroy {
  readonly algorithms: AlgorithmId[] = ['linear', 'binary', 'bubble', 'selection'];
  readonly maxItems = MAX_ITEMS;

  algorithm = signal<AlgorithmId>('linear');
  text = signal('23, 8, 42, 15, 4, 16, 31');
  target = signal<number | null>(16);
  index = signal(0);
  playing = signal(false);
  private timer?: ReturnType<typeof setInterval>;

  isSearch = computed(() => this.algorithm() === 'linear' || this.algorithm() === 'binary');
  private numbers = computed(() => {
    const { values, invalid } = parseNumbers(this.text());
    const numbers = values.filter((value) => value !== null);
    return invalid.length || numbers.length < values.length || !numbers.length || numbers.length > MAX_ITEMS ? null : numbers;
  });
  steps = computed(() => {
    const numbers = this.numbers();
    const target = this.isSearch() ? this.target() : 0;
    return numbers && target !== null ? runAlgorithm(this.algorithm(), numbers, target) : [];
  });
  step = computed(() => this.steps().at(this.index()));
  isLast = computed(() => this.index() >= this.steps().length - 1);

  barHeight(value: number): number {
    const numbers = this.numbers()!;
    const lowest = Math.min(...numbers);
    return 25 + (120 * (value - lowest)) / (Math.max(...numbers) - lowest || 1);
  }

  move(offset: number) {
    this.pause();
    this.index.update((index) => index + offset);
  }

  togglePlay() {
    if (this.playing()) {
      return this.pause();
    }
    if (this.isLast()) {
      this.index.set(0);
    }
    this.playing.set(true);
    this.timer = setInterval(() => {
      if (this.isLast()) {
        this.pause();
      } else {
        this.index.update((index) => index + 1);
      }
    }, 900);
  }

  reset() {
    this.pause();
    this.index.set(0);
  }

  ngOnDestroy() {
    this.pause();
  }

  private pause() {
    clearInterval(this.timer);
    this.playing.set(false);
  }
}
